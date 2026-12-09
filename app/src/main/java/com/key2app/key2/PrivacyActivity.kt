package com.key2app.key2

import android.os.Bundle
import android.webkit.WebView
import androidx.appcompat.app.AppCompatActivity

/* Shown from Health Connect's permission screen: how Key2 uses health data (Key2's privacy page). */
class PrivacyActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val web = WebView(this)
        setContentView(web)
        web.loadUrl("https://key2app.com/consumer-health-data-privacy.html")
    }
}
