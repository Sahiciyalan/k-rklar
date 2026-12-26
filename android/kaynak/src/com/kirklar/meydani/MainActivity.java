package com.kirklar.meydani;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;

/**
 * Kırklar Meydanı — WebView kabuğu.
 * Oyunun tüm içeriği (hub + 7 bölüm) assets/icinden file:// olarak yüklenir;
 * çevrimdışı çalışır, ilerleme localStorage'da saklanır.
 */
public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);          // oyun JS'i
        s.setDomStorageEnabled(true);          // localStorage (ilerleme)
        s.setAllowFileAccess(true);            // file:///android_asset
        s.setAllowContentAccess(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);  // guncel dosyayi her acilista oku
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setBackgroundColor(0xFFFBF8F1);    // parşömen krem
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);

        if (savedInstanceState == null) {
            web.loadUrl("file:///android_asset/index.html");
        } else {
            web.restoreState(savedInstanceState);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        /* Oyun sayfasindaysa once meydana don, meydanda cik */
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
