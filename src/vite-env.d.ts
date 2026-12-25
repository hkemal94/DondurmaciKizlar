/// <reference types="vite/client" />

// Derleme ayarları (docs/deneme-girisi.md).
interface ImportMetaEnv {
  // "kapali": mağaza derlemesi, gizli deneme girişi yok. Boş: web sürümü, giriş açık.
  readonly VITE_DENEME_GIRISI?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
// Android paketinin sürümü (vite.config.ts → src/oyun/surum.ts)
declare const __SURUM__: string;
