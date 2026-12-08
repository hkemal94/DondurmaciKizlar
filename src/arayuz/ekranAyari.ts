import { useSyncExternalStore } from 'react';

// Ekran ayarları (Kemal, 14 Ekim): küvet etiketleri ve sipariş balonundaki
// çeşit adları kapatılabilir. Bu cihazda saklanır (oyun kaydından ayrı).
// Grafik kalitesi (belge 0.12): düşükte gölge ve uzak mahalle kapanır, kalabalık azalır
export type GrafikKalitesi = 'dusuk' | 'orta' | 'yuksek';
export const GRAFIK_KALITELERI: GrafikKalitesi[] = ['dusuk', 'orta', 'yuksek'];
// Görünüm (çıkışa hazırlık, 8 Aralık 2026; belge 0.29): yazı boyu ve animasyonları azalt.
// 'sistem': telefonun "hareketi azalt" ayarına uyar; 'azalt': her zaman azaltır; 'normal': hiç azaltmaz.
export type YaziBoyu = 'normal' | 'buyuk';
export type Animasyon = 'sistem' | 'azalt' | 'normal';
export const YAZI_BOYLARI: YaziBoyu[] = ['normal', 'buyuk'];
export const ANIMASYONLAR: Animasyon[] = ['sistem', 'azalt', 'normal'];

export interface EkranAyari {
  kuvetEtiketi: boolean;
  balonAdlari: boolean;
  grafik: GrafikKalitesi;
  // Sipariş gelince tezgaha kendiliğinden geçiş (belge 0.12, 8c; başta açık)
  otoKamera: boolean;
  yaziBoyu: YaziBoyu;
  animasyon: Animasyon;
}

const ANAHTAR = 'dondurmaci-kizlar-ekran';
let ayar: EkranAyari = oku();
const dinleyiciler = new Set<() => void>();

function oku(): EkranAyari {
  try {
    const k = JSON.parse(localStorage.getItem(ANAHTAR) ?? '{}') as Partial<EkranAyari>;
    return {
      kuvetEtiketi: k.kuvetEtiketi !== false,
      balonAdlari: k.balonAdlari !== false,
      grafik: GRAFIK_KALITELERI.includes(k.grafik as GrafikKalitesi) ? (k.grafik as GrafikKalitesi) : 'orta',
      otoKamera: k.otoKamera !== false,
      yaziBoyu: k.yaziBoyu === 'buyuk' ? 'buyuk' : 'normal',
      animasyon: ANIMASYONLAR.includes(k.animasyon as Animasyon) ? (k.animasyon as Animasyon) : 'sistem',
    };
  } catch {
    return { kuvetEtiketi: true, balonAdlari: true, grafik: 'orta', otoKamera: true, yaziBoyu: 'normal', animasyon: 'sistem' };
  }
}

// Görünüm sayfanın köküne sınıf olarak gider: stil.css "yazi-buyuk" ile menü ve bilgi yazılarını
// büyütür (oyun alanı, 3B sahne ve sipariş balonu aynı kalır), "hareket-az" ile süs hareketlerini durdurur.
const sistemHareketi = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
function gorunumUygula() {
  if (typeof document === 'undefined') return;
  const k = document.documentElement.classList;
  k.toggle('yazi-buyuk', ayar.yaziBoyu === 'buyuk');
  k.toggle('hareket-az', ayar.animasyon === 'azalt' || (ayar.animasyon === 'sistem' && !!sistemHareketi?.matches));
}
gorunumUygula();
// Telefonun ayarı oyun açıkken değişirse "Sistem" hemen uyar
sistemHareketi?.addEventListener?.('change', gorunumUygula);

export function ekranAyariniYaz(yeni: Partial<EkranAyari>) {
  ayar = { ...ayar, ...yeni };
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(ayar));
  } catch {
    // tarayıcı izin vermezse yalnız bu açılışta geçerli
  }
  gorunumUygula();
  dinleyiciler.forEach((d) => d());
}

export function useEkranAyari() {
  return useSyncExternalStore(
    (d) => {
      dinleyiciler.add(d);
      return () => dinleyiciler.delete(d);
    },
    () => ayar,
  );
}

// Sahne her karede okur (React dışında)
export function ekranAyariniOku() {
  return ayar;
}
