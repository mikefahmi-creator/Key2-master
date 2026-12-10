package com.key2app.key2

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.provider.MediaStore
import android.webkit.*
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.ActiveCaloriesBurnedRecord
import androidx.health.connect.client.records.ExerciseSessionRecord
import androidx.health.connect.client.records.TotalCaloriesBurnedRecord
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.time.Instant

/* Key2 for Android: opens Key2 itself (same account, same sync) and lets Key2 read workouts
   that a watch records in Health Connect. Key2 only reads; it never writes to Health Connect. */
class MainActivity : AppCompatActivity() {
    private lateinit var web: WebView
    private val home = "https://key2app.com/?key2_app=android"
    private val perms = setOf(
        HealthPermission.getReadPermission(ExerciseSessionRecord::class),
        HealthPermission.getReadPermission(ActiveCaloriesBurnedRecord::class),
        HealthPermission.getReadPermission(TotalCaloriesBurnedRecord::class)
    )
    private var permReq: String? = null
    private val permLauncher = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        val id = permReq ?: return@registerForActivityResult
        permReq = null
        done(id, JSONObject().put("granted", granted.containsAll(perms)))
    }

    // photo picking / camera for Key2's Photo buttons
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    private var cameraUri: Uri? = null
    private val fileLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { res ->
        val cb = fileCallback ?: return@registerForActivityResult
        fileCallback = null
        var result: Array<Uri>? = null
        if (res.resultCode == RESULT_OK) {
            val data = res.data
            result = when {
                data?.clipData != null -> Array(data.clipData!!.itemCount) { data.clipData!!.getItemAt(it).uri }
                data?.data != null -> arrayOf(data.data!!)
                cameraUri != null -> arrayOf(cameraUri!!)
                else -> null
            }
        }
        cb.onReceiveValue(result)
    }
    private var pendingWebPerm: PermissionRequest? = null
    private var pendingGeo: Pair<String, GeolocationPermissions.Callback>? = null
    private val runtimePerm = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { res ->
        pendingWebPerm?.let { req ->
            if (res[Manifest.permission.CAMERA] == true) req.grant(req.resources) else req.deny()
            pendingWebPerm = null
        }
        pendingGeo?.let { (origin, cb) ->
            cb.invoke(origin, res[Manifest.permission.ACCESS_COARSE_LOCATION] == true, false)
            pendingGeo = null
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        web = WebView(this)
        /* Key2 sits inside a frame that is padded clear of the phone's status bar (top) and navigation bar (bottom).
           Padding the web view itself does not work - the page still draws under the bars. */
        val frame = android.widget.FrameLayout(this)
        frame.setBackgroundColor(android.graphics.Color.parseColor("#E6EEFA"))
        frame.addView(web, android.widget.FrameLayout.LayoutParams(-1, -1))
        setContentView(frame)
        androidx.core.view.WindowCompat.getInsetsController(window, frame).apply {
            isAppearanceLightStatusBars = true; isAppearanceLightNavigationBars = true
        }
        ViewCompat.setOnApplyWindowInsetsListener(frame) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            v.setPadding(b.left, b.top, b.right, b.bottom); WindowInsetsCompat.CONSUMED
        }
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            textZoom = 100 /* same text size as Key2 in Chrome; the phone's font-size setting otherwise enlarges every word and breaks the layout */
            setGeolocationEnabled(true)
            userAgentString = "$userAgentString Key2Android/${BuildConfigInfo.version(this@MainActivity)}"
        }
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true)
        web.addJavascriptInterface(Bridge(), "Key2Health")
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, req: WebResourceRequest): Boolean {
                val host = req.url.host ?: return false
                if (host == "key2app.com" || host.endsWith(".key2app.com")) return false
                startActivity(Intent(Intent.ACTION_VIEW, req.url)); return true
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(request: PermissionRequest) {
                if (request.resources.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE)) {
                    if (has(Manifest.permission.CAMERA)) request.grant(request.resources)
                    else { pendingWebPerm = request; runtimePerm.launch(arrayOf(Manifest.permission.CAMERA)) }
                } else request.deny()
            }
            override fun onGeolocationPermissionsShowPrompt(origin: String, callback: GeolocationPermissions.Callback) {
                if (has(Manifest.permission.ACCESS_COARSE_LOCATION)) callback.invoke(origin, true, false)
                else { pendingGeo = origin to callback; runtimePerm.launch(arrayOf(Manifest.permission.ACCESS_COARSE_LOCATION)) }
            }
            override fun onShowFileChooser(view: WebView, cb: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = cb
                cameraUri = null
                val pick = params.createIntent().apply {
                    if (params.mode == FileChooserParams.MODE_OPEN_MULTIPLE) putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                }
                val wantsImage = params.acceptTypes.any { it.isBlank() || it.startsWith("image") }
                val intent = if (wantsImage && has(Manifest.permission.CAMERA)) {
                    val dir = File(cacheDir, "photos").apply { mkdirs() }
                    val f = File.createTempFile("k2_", ".jpg", dir)
                    cameraUri = FileProvider.getUriForFile(this@MainActivity, "$packageName.files", f)
                    val cam = Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, cameraUri)
                        .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                    if (params.isCaptureEnabled) cam
                    else Intent.createChooser(pick, null).putExtra(Intent.EXTRA_INITIAL_INTENTS, arrayOf(cam))
                } else pick
                return try { fileLauncher.launch(intent); true } catch (e: Exception) { fileCallback = null; false }
            }
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() { if (web.canGoBack()) web.goBack() else finish() }
        })
        if (!has(Manifest.permission.CAMERA)) runtimePerm.launch(arrayOf(Manifest.permission.CAMERA))
        if (savedInstanceState != null) web.restoreState(savedInstanceState) else web.loadUrl(home)
    }

    override fun onSaveInstanceState(outState: Bundle) { super.onSaveInstanceState(outState); web.saveState(outState) }
    override fun onPause() { super.onPause(); CookieManager.getInstance().flush() }

    private fun has(p: String) = ContextCompat.checkSelfPermission(this, p) == PackageManager.PERMISSION_GRANTED

    private fun done(id: String, payload: JSONObject) {
        val js = "window.__k2HcDone&&window.__k2HcDone(${JSONObject.quote(id)},${payload})"
        runOnUiThread { web.evaluateJavascript(js, null) }
    }

    /* Health Connect's exercise type numbers -> their names (e.g. 79 -> "WALKING") */
    private val typeNames: Map<Int, String> by lazy {
        ExerciseSessionRecord::class.java.fields
            .filter { it.name.startsWith("EXERCISE_TYPE_") && it.type == Int::class.javaPrimitiveType }
            .associate { (it.getInt(null)) to it.name.removePrefix("EXERCISE_TYPE_") }
    }

    inner class Bridge {
        /* "available", "not_installed" or "update_required" */
        @JavascriptInterface fun status(): String = when (HealthConnectClient.getSdkStatus(this@MainActivity)) {
            HealthConnectClient.SDK_AVAILABLE -> "available"
            HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> "update_required"
            else -> "not_installed"
        }

        @JavascriptInterface fun hasPermission(id: String) {
            lifecycleScope.launch {
                try {
                    val g = HealthConnectClient.getOrCreate(this@MainActivity).permissionController.getGrantedPermissions()
                    done(id, JSONObject().put("granted", g.containsAll(perms)))
                } catch (e: Exception) { done(id, JSONObject().put("error", e.message ?: "error")) }
            }
        }

        @JavascriptInterface fun requestPermission(id: String) {
            runOnUiThread {
                permReq = id
                try { permLauncher.launch(perms) } catch (e: Exception) { permReq = null; done(id, JSONObject().put("error", e.message ?: "error")) }
            }
        }

        /* opens Health Connect (or its Play Store page) so the person can install it or manage access */
        @JavascriptInterface fun openHealthConnect() {
            runOnUiThread {
                val s = status()
                val i = if (s == "available") Intent(HealthConnectClient.ACTION_HEALTH_CONNECT_SETTINGS)
                else Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.apps.healthdata&url=healthconnect%3A%2F%2Fonboarding"))
                try { startActivity(i) } catch (_: Exception) {}
            }
        }

        /* workouts that started at or after sinceMs, each with the calories the watch recorded for it */
        @JavascriptInterface fun readWorkouts(sinceMs: Double, id: String) {
            lifecycleScope.launch {
                try {
                    val hc = HealthConnectClient.getOrCreate(this@MainActivity)
                    val out = JSONArray()
                    var token: String? = null
                    do {
                        val res = hc.readRecords(ReadRecordsRequest(ExerciseSessionRecord::class,
                            TimeRangeFilter.after(Instant.ofEpochMilli(sinceMs.toLong())), pageToken = token))
                        for (s in res.records) {
                            val agg = hc.aggregate(AggregateRequest(
                                setOf(ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL, TotalCaloriesBurnedRecord.ENERGY_TOTAL),
                                TimeRangeFilter.between(s.startTime, s.endTime)))
                            val active = agg[ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL]?.inKilocalories
                            val total = agg[TotalCaloriesBurnedRecord.ENERGY_TOTAL]?.inKilocalories
                            out.put(JSONObject()
                                .put("id", s.metadata.id)
                                .put("type", typeNames[s.exerciseType] ?: "OTHER_WORKOUT")
                                .put("title", s.title ?: JSONObject.NULL)
                                .put("start", s.startTime.toEpochMilli())
                                .put("end", s.endTime.toEpochMilli())
                                .put("activeCalories", active ?: JSONObject.NULL)
                                .put("totalCalories", total ?: JSONObject.NULL)
                                .put("source", s.metadata.dataOrigin.packageName))
                        }
                        token = res.pageToken
                    } while (!token.isNullOrEmpty())
                    done(id, JSONObject().put("workouts", out))
                } catch (e: Exception) { done(id, JSONObject().put("error", e.message ?: "error")) }
            }
        }
    }
}

object BuildConfigInfo {
    fun version(a: AppCompatActivity): String = try { a.packageManager.getPackageInfo(a.packageName, 0).versionName ?: "?" } catch (_: Exception) { "?" }
}
