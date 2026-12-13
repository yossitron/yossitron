package il.plusminus.citi;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;

// ציטי פלוס מינוס: כל קבצי האפליקציה בתוך הקובץ, כך שלא צריך קישור לאתר.
// בקשות לכתובת האתר נענות מתוך הקובץ; רק השאלות לציטי ורשימת העסקים יוצאות לאינטרנט.
public class MainActivity extends Activity {
  static final String BASE = "https://yossitron.github.io/yossitron/";
  static final String LIST = "script.google.com/macros/s/";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().setStatusBarColor(Color.parseColor("#17123F"));
    web = new WebView(this);
    // אנדרואיד 15 מצייר מתחת לפס העליון ולמקלדת: שומרים מרווח לפי הגודל שלהם
    final android.widget.FrameLayout box = new android.widget.FrameLayout(this);
    box.setBackgroundColor(Color.parseColor("#17123F"));
    box.addView(web, new android.widget.FrameLayout.LayoutParams(-1, -1));
    box.setOnApplyWindowInsetsListener(new android.view.View.OnApplyWindowInsetsListener() {
      @Override public android.view.WindowInsets onApplyWindowInsets(android.view.View v, android.view.WindowInsets w) {
        int l = w.getSystemWindowInsetLeft(), t = w.getSystemWindowInsetTop(), r = w.getSystemWindowInsetRight(), bt = w.getSystemWindowInsetBottom();
        try {
          if (android.os.Build.VERSION.SDK_INT >= 30) {
            Class<?> T = Class.forName("android.view.WindowInsets$Type");
            int mask = (Integer) T.getMethod("systemBars").invoke(null) | (Integer) T.getMethod("ime").invoke(null) | (Integer) T.getMethod("displayCutout").invoke(null);
            Object in = android.view.WindowInsets.class.getMethod("getInsets", int.class).invoke(w, mask);
            Class<?> I = in.getClass();
            l = I.getField("left").getInt(in); t = I.getField("top").getInt(in); r = I.getField("right").getInt(in); bt = I.getField("bottom").getInt(in);
          }
        } catch (Exception e) {}
        v.setPadding(l, t, r, bt);
        return w;
      }
    });
    setContentView(box);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new WebViewClient() {
      @SuppressWarnings("deprecation") @Override public boolean shouldOverrideUrlLoading(WebView v, String u) { return go(u); }
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r.getUrl().toString(), r.getMethod()); }
    });
    if (b != null) web.restoreState(b); else web.loadUrl(BASE + "index.html?app=1");
  }

  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

  // קישורים חיצוניים (וואטסאפ, טלפון, מייל): נפתחים באפליקציה המתאימה
  boolean go(String u) {
    if (u.startsWith(BASE)) return false;
    try { Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(u)); i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); startActivity(i); } catch (Exception e) {}
    return true;
  }

  static String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "application/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
    if (p.endsWith(".svg")) return "image/svg+xml";
    if (p.endsWith(".woff2")) return "font/woff2";
    if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
    return "application/octet-stream";
  }

  static Map<String, String> cors() { Map<String, String> h = new HashMap<>(); h.put("Access-Control-Allow-Origin", "*"); h.put("Cache-Control", "no-store"); return h; }

  WebResourceResponse serve(String u, String method) {
    try {
      if (u.startsWith(BASE)) {
        String p = u.substring(BASE.length());
        int q = p.indexOf('?'); if (q >= 0) p = p.substring(0, q);
        q = p.indexOf('#'); if (q >= 0) p = p.substring(0, q);
        if (p.isEmpty()) p = "index.html";
        if (p.equals("sw.js")) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", cors(), new ByteArrayInputStream(new byte[0]));
        try {
          InputStream in = getAssets().open("www/" + p);
          String m = mime(p);
          return new WebResourceResponse(m, m.startsWith("text/") || m.contains("javascript") ? "utf-8" : null, 200, "OK", cors(), in);
        } catch (Exception e) { // קבצים כבדים שלא נכללו (סרטונים וכו'): לא טוענים
          return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", cors(), new ByteArrayInputStream(new byte[0]));
        }
      }
      // גופנים: מתוך הקובץ, כדי שסינון שחוסם את גוגל לא ישאיר מסך לבן
      if (u.startsWith("https://fonts.googleapis.com/")) return new WebResourceResponse("text/css", "utf-8", 200, "OK", cors(), getAssets().open("www/fonts.css"));
      if (u.startsWith("https://fonts.gstatic.com/")) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", cors(), new ByteArrayInputStream(new byte[0]));
      // רשימת העסקים: קודם מהאינטרנט, ואם אין גישה – מהעותק שבתוך הקובץ
      if (u.contains(LIST) && u.contains("list=1") && "GET".equals(method)) {
        byte[] data = null;
        try {
          HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
          c.setConnectTimeout(7000); c.setReadTimeout(10000); c.setInstanceFollowRedirects(true);
          if (c.getResponseCode() == 200) {
            InputStream in = c.getInputStream(); ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            in.close(); data = o.toByteArray();
            if (data.length < 20 || data[0] != '{') data = null;
          }
        } catch (Exception e) { data = null; }
        if (data == null) return new WebResourceResponse("application/json", "utf-8", 200, "OK", cors(), getAssets().open("www/biz.json"));
        return new WebResourceResponse("application/json", "utf-8", 200, "OK", cors(), new ByteArrayInputStream(data));
      }
    } catch (Exception e) {}
    return null;
  }

  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
}
