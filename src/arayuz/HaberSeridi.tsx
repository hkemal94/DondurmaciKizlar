import { useEffect, useState } from 'react';
import { oncelikliHaberBitti, useDurum } from '../oyun/durum';
import { m, type MetinAnahtari } from '../metinler';

// Haber şeridi (belge 0.8; Kemal, 14 Ekim gece): üstte saat ile jeton
// arasında. Yeni bir haber ya da ipucu gelince makul bir hızda 3 kez geçer,
// sonra kaybolur ("sürekli aynı yazının dönmesini sevmedim"). Yeni pul duyurusu iki kez geçer.
const GECIS_SAYISI = 3;
const HARF_SURESI = 0.12; // saniye: okunur bir hız

export function HaberSeridi({ ipucu }: { ipucu: string | null }) {
  const { haberler } = useDurum();
  // Öncelikli haber (yeni pul, belge 0.19; Kemal, 1 Aralık 2026): ipucusuz, tek başına kendi geçiş
  // sayısı kadar (iki kez) geçer, sonra kaybolur; ipucu değişse ya da yeni haber gelse de kesilmez
  const [bitenOncelikli, setBitenOncelikli] = useState<number[]>([]);
  const [biten, setBiten] = useState<string | null>(null);
  const oncelikli = haberler.find((h) => h.gecis && !bitenOncelikli.includes(h.zaman));
  const enYeni = haberler.find((h) => !h.gecis);
  const oncelikliMetin = oncelikli ? m(oncelikli.anahtar as MetinAnahtari, oncelikli.degerler) : '';
  const oncelikliSure = Math.max(6, oncelikliMetin.length * HARF_SURESI);
  // Biten öncelikli haber şeritten ve (yeni pulsa) bekleyen duyuru kaydından düşer (belge 0.19a)
  const bitir = (zaman: number) => {
    setBitenOncelikli((b) => (b.includes(zaman) ? b : [...b, zaman]));
    oncelikliHaberBitti(zaman);
  };
  // Hareket kapalıysa (erişilebilirlik ayarı) kayma bitmez; süresi dolunca yine kalkar
  useEffect(() => {
    if (!oncelikli) return;
    const zaman = oncelikli.zaman;
    const z = setTimeout(() => bitir(zaman), oncelikliSure * (oncelikli.gecis ?? 1) * 1000 + 500);
    return () => clearTimeout(z);
  }, [oncelikli, oncelikliSure]);
  if (oncelikli) {
    const metin = oncelikliMetin;
    return (
      <div className="haber-seridi" aria-live="polite">
        <div
          key={`oncelikli|${oncelikli.zaman}`}
          className="haber-kayan"
          style={{ animationDuration: `${oncelikliSure}s`, animationIterationCount: oncelikli.gecis }}
          onAnimationEnd={() => bitir(oncelikli.zaman)}
        >
          <span>{metin}</span>
          <span aria-hidden>{metin}</span>
        </div>
      </div>
    );
  }
  // Yorumun nedeni bir yazı anahtarı olarak gelir; o anki dilde yazılır (8c)
  const degerler = enYeni?.degerler && { ...enYeni.degerler, ...(typeof enYeni.degerler.neden === 'string' ? { neden: m(enYeni.degerler.neden as MetinAnahtari) } : {}), ...(typeof enYeni.degerler.cesit === 'string' ? { cesit: m(enYeni.degerler.cesit as MetinAnahtari) } : {}) };
  const yazilar = [...(ipucu ? [ipucu] : []), ...(enYeni ? [m(enYeni.anahtar as MetinAnahtari, degerler)] : [])];
  const metin = yazilar.join('   •   ');
  // Hangi yazının geçişi bitti: metin ya da yeni haber değişince şerit yeniden başlar
  const anahtar = `${metin}|${enYeni?.zaman ?? 0}`;
  if (!metin || biten === anahtar) return null;
  const sure = Math.max(6, metin.length * HARF_SURESI);
  return (
    <div className="haber-seridi" aria-live="polite">
      <div
        key={anahtar}
        className="haber-kayan"
        style={{ animationDuration: `${sure}s`, animationIterationCount: GECIS_SAYISI }}
        onAnimationEnd={() => setBiten(anahtar)}
      >
        <span>{metin}</span>
        <span aria-hidden>{metin}</span>
      </div>
    </div>
  );
}
