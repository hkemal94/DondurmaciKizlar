import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Oyunda yazan sürüm mağazadakiyle hep aynı olsun: tek yerden, Android paketinin ayarından okunur (src/oyun/surum.ts).
const surum = /versionName "([\d.]+)"/.exec(readFileSync(new URL('./android/app/build.gradle', import.meta.url), 'utf8'))?.[1]?.replace(/^(\d+\.\d+)\.0$/, '$1');
if (!surum) throw new Error('android/app/build.gradle içinde versionName bulunamadı');

// En eski tarayıcı: Chrome 85 (Android'in içindeki tarayıcı da odur; gerçek eski Chromium'larla ölçüldü, docs/magaza/android-paketi.md).
// index.html'deki bakış bu sınırla aynı olmalı.
const TARAYICILAR = ['es2020', 'chrome85', 'edge85', 'firefox78', 'safari15'];

// base './': oyun hangi adreste açılırsa açılsın dosyalarını bulsun
// (GitHub Pages alt klasörü dahil).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: TARAYICILAR },
  define: { __SURUM__: JSON.stringify(surum) },
});
