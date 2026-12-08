import { useSyncExternalStore } from 'react';

// Titreşim (çıkışa hazırlık, 8 Aralık 2026; belge 0.29). Oyunun uygun anlarında kısa titreşim;
// Ayarlar → Titreşim'den kapatılır. Bu cihazda saklanır (oyun kaydından ayrı).
// Telefon desteklemiyorsa (web'de iPhone Safari) hiçbir şey olmaz. Oynanışı değiştirmez.

export type TitresimAni = 'top' | 'mukemmel' | 'jeton';

// Süreler milisaniye (titreşim, ara, titreşim ...). DENEME: Kemal telefonda deneyince kesinleşir.
const DESENLER: Record<TitresimAni, number | number[]> = {
  top: 12, // kepçeyle top konunca
  mukemmel: [18, 40, 18], // MÜKEMMEL top
  jeton: 25, // servis sonrası ödeme
};

const ANAHTAR = 'dondurmaci-kizlar-titresim';
function oku(): boolean {
  try {
    return localStorage.getItem(ANAHTAR) !== 'kapali';
  } catch {
    return true;
  }
}
let acik = oku();
const dinleyiciler = new Set<() => void>();

export const titresimDestekli = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

export function titresimAyarla(yeni: boolean) {
  acik = yeni;
  try {
    localStorage.setItem(ANAHTAR, yeni ? 'acik' : 'kapali');
  } catch {
    // yalnız bu açılışta geçerli
  }
  dinleyiciler.forEach((d) => d());
}

export function useTitresim() {
  return useSyncExternalStore(
    (d) => {
      dinleyiciler.add(d);
      return () => dinleyiciler.delete(d);
    },
    () => acik,
  );
}

export function titret(an: TitresimAni) {
  if (!acik || !titresimDestekli) return;
  try {
    navigator.vibrate(DESENLER[an]);
  } catch {
    // titreşim yoksa sessizce geçilir
  }
}
