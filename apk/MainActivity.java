package il.plusminus.citi;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.widget.TextView;
import android.os.Handler;
import android.graphics.Bitmap;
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
  static volatile long netBad = 0;
  static final String LIST = "script.google.com/macros/s/";
  WebView web;
  TextView diag;
  final StringBuilder log = new StringBuilder();
  final Handler h = new Handler();
  boolean finished = false, fellBack = false, healthy = false;
  long t0;

  // v1.3: שורת אבחון על המסך, כדי לראות למה המסך לבן במכשיר מסונן
  void note(final String m) {
    final String line = ((System.currentTimeMillis() - t0) / 100) / 10.0 + "s " + m;
    android.util.Log.i("citi", line);
    runOnUiThread(new Runnable() { public void run() {
      if (log.length() > 3500) log.delete(0, log.length() - 2500);
      log.append(line).append('\n');
      if (diag != null) diag.setText(log.toString());
    }});
  }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    t0 = System.currentTimeMillis();
    getWindow().setStatusBarColor(Color.parseColor("#17123F"));
    web = new WebView(this);
    // אנדרואיד 15 מצייר מתחת לפס העליון ולמקלדת: שומרים מרווח לפי הגודל שלהם
    final android.widget.FrameLayout box = new android.widget.FrameLayout(this);
    box.setBackgroundColor(Color.parseColor("#17123F"));
    web.setBackgroundColor(Color.parseColor("#17123F"));
    box.addView(web, new android.widget.FrameLayout.LayoutParams(-1, -1));
    diag = new TextView(this);
    diag.setTextSize(11); diag.setTextColor(Color.WHITE); diag.setBackgroundColor(0xCC000000);
    diag.setPadding(16, 12, 16, 12); diag.setTextDirection(android.view.View.TEXT_DIRECTION_LTR);
    diag.setOnClickListener(new android.view.View.OnClickListener() { public void onClick(android.view.View v) { v.setVisibility(android.view.View.GONE); } });
    box.addView(diag, new android.widget.FrameLayout.LayoutParams(-1, -2, android.view.Gravity.BOTTOM));
    note("Citi v1.3 | Android " + android.os.Build.VERSION.RELEASE + " (SDK " + android.os.Build.VERSION.SDK_INT + ") | " + android.os.Build.MANUFACTURER + " " + android.os.Build.MODEL);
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
    String ua = s.getUserAgentString(); int ci = ua.indexOf("Chrome/");
    note("WebView " + (ci >= 0 ? ua.substring(ci, Math.min(ua.length(), ua.indexOf(' ', ci) > 0 ? ua.indexOf(' ', ci) : ua.length())) : ua));
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onConsoleMessage(ConsoleMessage c) {
        if (c.messageLevel() == ConsoleMessage.MessageLevel.ERROR || c.messageLevel() == ConsoleMessage.MessageLevel.WARNING)
          note("JS " + c.messageLevel() + ": " + c.message() + " @" + tail(c.sourceId()) + ":" + c.lineNumber());
        return true;
      }
    });
    web.setWebViewClient(new WebViewClient() {
      @SuppressWarnings("deprecation") @Override public boolean shouldOverrideUrlLoading(WebView v, String u) { return go(u); }
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        String u = r.getUrl().toString();
        WebResourceResponse res = serve(u, r.getMethod());
        if (r.isForMainFrame()) note("main frame " + tail(u) + " -> " + (res == null ? "NETWORK" : res.getStatusCode() + ""));
        else if (res != null && res.getStatusCode() == 404) note("missing " + tail(u));
        else if (res == null) note("net " + host(u));
        return res;
      }
      @Override public void onPageStarted(WebView v, String u, Bitmap f) { note("page start " + tail(u)); }
      @Override public void onPageFinished(WebView v, String u) { finished = true; note("page finished " + tail(u)); h.postDelayed(new Runnable() { public void run() { probe(); } }, 1500); }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { note("ERROR " + e.getErrorCode() + " " + e.getDescription() + " " + tail(r.getUrl().toString())); }
      @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) { note("HTTP " + e.getStatusCode() + " " + tail(r.getUrl().toString())); }
    });
    web.loadUrl(BASE + "index.html?app=1");
    // אם הדף לא נגמר תוך 12 שניות: טוענים את אותו קובץ ישירות מהזיכרון
    h.postDelayed(new Runnable() { public void run() {
      if (finished || fellBack) return;
      fellBack = true; note("no finish after 12s: fallback loadDataWithBaseURL");
      try {
        InputStream in = getAssets().open("www/index.html"); ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
        while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
        in.close();
        web.loadDataWithBaseURL(BASE + "index.html?app=1", o.toString("UTF-8"), "text/html", "utf-8", null);
      } catch (Exception e) { note("fallback failed " + e); }
    }}, 12000);
  }

  static String tail(String u) { if (u == null) return ""; int i = u.lastIndexOf('/'); String t = i >= 0 ? u.substring(i + 1) : u; return t.length() > 60 ? t.substring(0, 60) : t; }
  static String host(String u) { try { return Uri.parse(u).getHost(); } catch (Exception e) { return u; } }

  // בדיקה מה באמת מצויר בדף
  void probe() {
    web.evaluateJavascript("(function(){try{var b=document.body,c=document.getElementById('chatpop'),r=c?c.getBoundingClientRect():null;"
      + "return 'html='+document.documentElement.className+' kids='+(b?b.children.length:-1)+' bodyBg='+(b?getComputedStyle(b).backgroundColor:'-')"
      + "+' vp='+innerWidth+'x'+innerHeight+' chat='+(c?(c.className+' '+Math.round(r.width)+'x'+Math.round(r.height)+' disp='+getComputedStyle(c).display):'none')"
      + "+' app='+window.CITI_APP+' fonts='+(document.fonts?document.fonts.status:'?')}catch(e){return 'probe error '+e}})()",
      new android.webkit.ValueCallback<String>() { public void onReceiveValue(String v) {
        note("probe " + v);
        healthy = v != null && v.contains("chat=") && !v.contains("chat=none") && !v.contains("0x0");
        if (healthy && !log.toString().contains("ERROR") && !log.toString().contains("JS ERROR")) h.postDelayed(new Runnable() { public void run() { diag.setVisibility(android.view.View.GONE); } }, 5000);
      }});
  }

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
        // קודם הגרסה העדכנית מהאתר (כך תיקונים באתר מגיעים גם לאפליקציה), ואם אין גישה – מהעותק שבתוך הקובץ
        if ("GET".equals(method) && !p.endsWith(".mp4") && !p.endsWith(".glb") && System.currentTimeMillis() > netBad) {
          try {
            HttpURLConnection c = (HttpURLConnection) new URL(BASE + p + "?l=" + (System.currentTimeMillis() / 60000)).openConnection();
            c.setConnectTimeout(5000); c.setReadTimeout(8000); c.setUseCaches(false);
            if (c.getResponseCode() == 200) {
              InputStream in = c.getInputStream(); ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
              while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
              in.close();
              String m = mime(p);
              return new WebResourceResponse(m, m.startsWith("text/") || m.contains("javascript") ? "utf-8" : null, 200, "OK", cors(), new ByteArrayInputStream(o.toByteArray()));
            }
          } catch (Exception e) { netBad = System.currentTimeMillis() + 60000; } // אין גישה לאתר: דקה מהעותק שבקובץ
        }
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
