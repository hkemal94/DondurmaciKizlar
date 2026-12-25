import { Capacitor } from '@capacitor/core';

// Oyun Android uygulamasının içinde mi (docs/magaza/android-paketi.md); web'de false.
export const TELEFON = Capacitor.isNativePlatform();
