package com.infinitetree.mazmorrafinal;

import android.app.Activity;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Puente "AndroidApp": exportar datos del jugador a Descargas. */
public class Puente {
    final Activity act;
    Puente(Activity a) { act = a; }

    /** Manda la ronda a la barra de notificaciones. Textos y cuadros vienen del juego, ya en su idioma. */
    @JavascriptInterface
    public void ronda(String textos, String cuadros) { act.runOnUiThread(() -> ((MainActivity) act).ronda(textos, cuadros)); }

    /** Lo que trajo la ronda, una sola vez. */
    @JavascriptInterface
    public String cobrarRonda() { return Ronda.cobrar(act); }

    @JavascriptInterface
    public String guardar(String nombre, String contenido) throws Exception {
        // Seguridad: nombre de archivo limpio (sin rutas) y tamaño acotado
        nombre = nombre == null ? "" : nombre.replaceAll("[^A-Za-z0-9._-]", "");
        if (!nombre.endsWith(".json") || nombre.length() > 80) nombre = "mazmorra-final.json";
        if (contenido == null || contenido.length() > 4 * 1024 * 1024) throw new Exception("datos demasiado grandes");
        byte[] datos = contenido.getBytes(StandardCharsets.UTF_8);
        if (Build.VERSION.SDK_INT >= 29) {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Downloads.DISPLAY_NAME, nombre);
            v.put(MediaStore.Downloads.MIME_TYPE, "application/json");
            Uri u = act.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            if (u == null) throw new Exception("sin acceso a Descargas");
            try (OutputStream o = act.getContentResolver().openOutputStream(u)) { o.write(datos); }
            return "Descargas/" + nombre;
        }
        File d = act.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
        if (d == null) d = act.getFilesDir();
        File f = new File(d, nombre);
        try (FileOutputStream o = new FileOutputStream(f)) { o.write(datos); }
        return f.getAbsolutePath();
    }
}
