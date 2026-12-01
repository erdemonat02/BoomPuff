package com.boompuff.game;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(BpMediaPlugin.class); // v12.1: en iyi atış videosu → galeri / paylaş
        super.onCreate(savedInstanceState);
    }
}
