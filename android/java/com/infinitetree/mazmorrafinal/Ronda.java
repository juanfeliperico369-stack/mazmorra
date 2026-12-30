package com.infinitetree.mazmorrafinal;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.util.Base64;
import android.widget.RemoteViews;
import java.io.File;
import java.io.FileOutputStream;
import org.json.JSONArray;
import org.json.JSONObject;

/** La ronda: un combate por turnos dentro de una notificación. Las mismas cuentas de src/ronda.js. Sin servicio ni reloj: solo trabaja cuando se toca un botón. */
public class Ronda extends BroadcastReceiver {
    static final int ID = 31;
    static final String CANAL = "ronda";

    static SharedPreferences pref(Context c) { return c.getSharedPreferences("ronda", 0); }

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getStringExtra("a");
        if ("g".equals(a) || "c".equals(a) || "n".equals(a)) turno(c, a);
    }

    static boolean preparar(Context c, String textos, String cuadros) {
        try {
            if (textos.length() > 6000 || cuadros.length() > 4 * 1024 * 1024) return false;
            new JSONObject(textos).getJSONArray("e").getString(5);
            String[] l = cuadros.split(",");
            for (int i = 0; i < l.length && i < 12; i++) try (FileOutputStream o = new FileOutputStream(new File(c.getFilesDir(), "ronda" + i + ".png"))) { o.write(Base64.decode(l[i], Base64.DEFAULT)); }
            pref(c).edit().putString("t", textos).apply();
            return true;
        } catch (Exception e) { return false; }
    }

    static synchronized String cobrar(Context c) {
        try {
            String g = pref(c).getString("s", null);
            if (g == null) return "";
            JSONObject s = new JSONObject(g);
            String b = s.getJSONArray("b").toString();
            s.put("b", new JSONArray("[0,0,0,0]"));
            pref(c).edit().putString("s", s.toString()).commit();
            return b;
        } catch (Exception e) { return ""; }
    }

    static synchronized void turno(Context c, String a) {
        try {
            String t = pref(c).getString("t", null), g = pref(c).getString("s", null);
            if (t == null) return;
            JSONObject s = g == null ? null : new JSONObject(g);
            s = jugar(s, a);
            pref(c).edit().putString("s", s.toString()).commit();
            mostrar(c, s, new JSONObject(t));
        } catch (Exception e) { }
    }

    static JSONObject jugar(JSONObject s, String a) throws Exception {
        if ("n".equals(a) || s == null || s.getInt("fin") == 1) {
            JSONArray b = s != null ? s.getJSONArray("b") : new JSONArray("[0,0,0,0]");
            s = new JSONObject().put("v", 10).put("n", 0).put("e", 0).put("h", 5).put("g", 0).put("fin", 0).put("b", b).put("ya", 0);
        } else {
            int v = s.getInt("v"), h = s.getInt("h"), q = s.getInt("q"), gu = s.getInt("g"), n = s.getInt("n");
            s.put("ya", 0);
            if ("g".equals(a)) {
                h -= (q == 1 ? 2 : 3) + (gu == 1 ? 2 : 0);
                gu = 0;
                if (h > 0 && q == 1) v -= 3;
            } else if (q == 1) gu = 1;
            else v = Math.min(10, v + 1);
            if (h <= 0) {
                JSONArray b = s.getJSONArray("b");
                b.put(0, b.getInt(0) + 2).put(2, b.getInt(2) + 1);
                if (n % 3 == 2) b.put(3, b.getInt(3) + 1);
                n++;
                s.put("ya", 1).put("e", n % 6);
                h = 5 + Math.min(9, n);
            }
            s.put("v", v).put("h", h).put("g", gu).put("n", n);
            if (v <= 0 || n >= 18) s.put("fin", 1);
        }
        return s.put("q", Math.random() < .55 ? 1 : 0);
    }

    static PendingIntent toque(Context c, String a) {
        return PendingIntent.getBroadcast(c, a.charAt(0), new Intent(c, Ronda.class).setAction("ronda." + a).putExtra("a", a), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static Notification.Action boton(Context c, String a, String t) { return new Notification.Action.Builder(Icon.createWithResource(c, R.drawable.ronda), t, toque(c, a)).build(); }

    static void mostrar(Context c, JSONObject s, JSONObject t) throws Exception {
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel k = new NotificationChannel(CANAL, "Mazmorra Final", NotificationManager.IMPORTANCE_LOW);
            k.setShowBadge(false);
            m.createNotificationChannel(k);
        }
        boolean fin = s.getInt("fin") == 1;
        int e = s.getInt("e");
        JSONArray nom = t.getJSONArray("e"), b = s.getJSONArray("b");
        String tit = fin ? t.getString("cae") : (s.getInt("ya") == 1 ? t.getString("gana").replace("{n}", nom.getString((e + 5) % 6)) + " " : "") + t.getString(s.getInt("q") == 1 ? "fuerte" : "abre").replace("{n}", nom.getString(e));
        String txt = "\u2665 " + Math.max(0, s.getInt("v")) + "/10 \u00b7 \u2694 " + Math.max(0, s.getInt("h")) + " \u00b7 " + t.getString("trajo") + " " + b.getInt(0) + " " + t.getString("m0") + ", " + b.getInt(2) + " " + t.getString("m2") + (b.getInt(3) > 0 ? ", " + b.getInt(3) + " " + t.getString("m3") : "");
        RemoteViews chica = new RemoteViews(c.getPackageName(), R.layout.ronda), grande = new RemoteViews(c.getPackageName(), R.layout.ronda_grande);
        for (RemoteViews r : new RemoteViews[] { chica, grande }) {
            r.setTextViewText(R.id.tit, tit);
            r.setTextViewText(R.id.txt, txt);
        }
        for (int i = 0; i < 2; i++) {
            Bitmap q = BitmapFactory.decodeFile(new File(c.getFilesDir(), "ronda" + (e * 2 + i) + ".png").getPath());
            if (q != null) grande.setImageViewBitmap(i == 0 ? R.id.a : R.id.b, q);
        }
        Notification.Builder n = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CANAL) : new Notification.Builder(c);
        n.setSmallIcon(R.drawable.ronda).setContentTitle(tit).setContentText(txt).setOnlyAlertOnce(true).setShowWhen(false).setColor(0xffb8893f)
            .setStyle(new Notification.DecoratedCustomViewStyle()).setCustomContentView(chica).setCustomBigContentView(grande)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE));
        if (fin) n.addAction(boton(c, "n", t.getString("otra"))); else n.addAction(boton(c, "g", t.getString("golpe"))).addAction(boton(c, "c", t.getString("cubre")));
        m.notify(ID, n.build());
    }
}
