package dev.portfolio.tutorwindow;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;

public final class DirectoryActivity extends Activity {
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        WebView directory = new WebView(this);
        directory.getSettings().setJavaScriptEnabled(true);
        directory.getSettings().setDomStorageEnabled(true);
        directory.getSettings().setAllowContentAccess(false);
        directory.getSettings().setBlockNetworkLoads(true);
        directory.loadUrl("file:///android_asset/index.html");
        setContentView(directory);
    }
}
