plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }
android {
    namespace = "com.key2app.key2"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.key2app.key2.test"
        minSdk = 28
        targetSdk = 35
        versionCode = (System.getenv("K2_VERSION_CODE") ?: "1").toInt()
        versionName = System.getenv("K2_BUILD_ID") ?: "dev"
    }
    signingConfigs {
        create("k2test") { storeFile = file("k2test.jks"); storePassword = "key2test"; keyAlias = "k2test"; keyPassword = "key2test" }
    }
    buildTypes {
        getByName("release") { isMinifyEnabled = false; signingConfig = signingConfigs.getByName("k2test") }
        getByName("debug") { signingConfig = signingConfigs.getByName("k2test") }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
}
dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.7")
    implementation("androidx.webkit:webkit:1.12.1")
    implementation("androidx.health.connect:connect-client:1.1.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
}
