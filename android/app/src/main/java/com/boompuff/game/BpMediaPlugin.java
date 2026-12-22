package com.boompuff.game;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * v12.1 — "En iyi atış" videosunu galeriye kaydeder (Filmler/BOOMPUFF) ve Android paylaşım penceresini açar.
 * WebView'de <a download> ile blob indirme çalışmadığı için video parça parça (base64) buraya aktarılır.
 * Android 10+ (API 29+) MediaStore ile izin istemeden kaydeder; daha eskilerde yalnızca paylaşım penceresi açılır.
 */
@CapacitorPlugin(name = "BpMedia")
public class BpMediaPlugin extends Plugin {
    private File file;
    private FileOutputStream out;
    private String mime = "video/mp4";

    private void closeOut() {
        try { if (out != null) out.close(); } catch (Exception ignored) { }
        out = null;
    }

    @PluginMethod
    public void begin(PluginCall call) {
        closeOut();
        String name = call.getString("name", "boompuff.mp4").replaceAll("[^A-Za-z0-9._-]", "_");
        mime = call.getString("mime", "video/mp4");
        try {
            File dir = new File(getContext().getCacheDir(), "bpvid");
            if (!dir.exists()) dir.mkdirs();
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) f.delete();
            file = new File(dir, name);
            out = new FileOutputStream(file, false);
            call.resolve();
        } catch (Exception e) {
            call.reject("begin: " + e.getMessage());
        }
    }

    @PluginMethod
    public void append(PluginCall call) {
        if (out == null) { call.reject("not started"); return; }
        try {
            out.write(Base64.decode(call.getString("data", ""), Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            closeOut();
            call.reject("append: " + e.getMessage());
        }
    }

    @PluginMethod
    public void finish(PluginCall call) {
        closeOut();
        JSObject r = new JSObject();
        if (file == null || !file.exists()) { call.reject("no file"); return; }
        if (Build.VERSION.SDK_INT < 29) { r.put("saved", false); call.resolve(r); return; }
        Context ctx = getContext();
        ContentResolver cr = ctx.getContentResolver();
        try {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Video.Media.DISPLAY_NAME, file.getName());
            v.put(MediaStore.Video.Media.MIME_TYPE, mime);
            v.put(MediaStore.Video.Media.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/BOOMPUFF");
            v.put(MediaStore.Video.Media.IS_PENDING, 1);
            Uri uri = cr.insert(MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
            if (uri == null) throw new Exception("insert failed");
            try (InputStream in = new FileInputStream(file); OutputStream os = cr.openOutputStream(uri)) {
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) os.write(buf, 0, n);
            }
            v.clear();
            v.put(MediaStore.Video.Media.IS_PENDING, 0);
            cr.update(uri, v, null, null);
            r.put("saved", true);
            r.put("folder", "Movies/BOOMPUFF");
            call.resolve(r);
        } catch (Exception e) {
            r.put("saved", false);
            r.put("error", e.getMessage());
            call.resolve(r);
        }
    }

    @PluginMethod
    public void share(PluginCall call) {
        if (file == null || !file.exists()) { call.reject("no file"); return; }
        try {
            Context ctx = getContext();
            Uri u = FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", file);
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType(mime);
            i.putExtra(Intent.EXTRA_STREAM, u);
            i.putExtra(Intent.EXTRA_TEXT, call.getString("text", ""));
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent ch = Intent.createChooser(i, call.getString("title", "Paylaş"));
            ch.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(ch);
            call.resolve();
        } catch (Exception e) {
            call.reject("share: " + e.getMessage());
        }
    }

    /** v12.4 — Ayarlar › Oyunu Değerlendir: Play Store uygulamasında oyunun sayfasını açar (yoksa tarayıcıda). */
    @PluginMethod
    public void openStore(PluginCall call) {
        String pkg = getContext().getPackageName();
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg));
            i.setPackage("com.android.vending");
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getActivity().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            try {
                Intent w = new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg));
                w.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getActivity().startActivity(w);
                call.resolve();
            } catch (Exception e2) {
                call.reject("openStore: " + e2.getMessage());
            }
        }
    }

    /** v12.4 — Ayarlar › Arkadaşına Gönder: oyunun bağlantısını Android paylaşım penceresiyle gönderir. */
    @PluginMethod
    public void shareText(PluginCall call) {
        try {
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType("text/plain");
            i.putExtra(Intent.EXTRA_SUBJECT, call.getString("title", "BOOMPUFF"));
            i.putExtra(Intent.EXTRA_TEXT, call.getString("text", ""));
            getActivity().startActivity(Intent.createChooser(i, call.getString("title", "Paylaş")));
            call.resolve();
        } catch (Exception e) {
            call.reject("shareText: " + e.getMessage());
        }
    }
}
