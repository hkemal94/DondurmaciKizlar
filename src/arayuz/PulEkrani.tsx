import { KoleksiyonSayfasi, type PulYazilari } from '../pul/KoleksiyonSayfasi';
import { PUL_BASLANGIC } from '../pul/pullar';
import { kazanilanAylar, siradakiPul } from '../pul/kazanma';
import { toplamlar } from '../oyun/toplamlar';
import type { PulDurumu } from '../pul/seri';
import { acilisKurulumu } from '../pul/acilis';
import { m, useDil, yerel, type MetinAnahtari } from '../metinler';

// Galeri → Pullar (belge 0.19; 1 Aralık 2026): pul koleksiyonu. Yazılar metin dosyasından,
// ay adları telefonun diline göre (Türkçe / İngilizce). Üstte sıradaki pulun eşiği ve toplam sayacın
// ilerlemesi (pul toplam kazanımla gelir; sayaçlar gün sonunda işlenir). Gün sonunda kazanılan yeni pul
// burada ilk görünüşünde bir kez açılır (src/pul/acilis.ts; 1 Aralık 2026).
const ayAdi = (yil: number, ay: number) => new Date(yil, ay - 1, 1).toLocaleDateString(yerel(), { month: 'long' });
const durumAdi = (d: PulDurumu) => m(`pul.durum.${d}` as MetinAnahtari);

export function PulEkrani() {
  useDil();
  const kazanilan = kazanilanAylar();
  acilisKurulumu(kazanilan); // pulun açılışı yalnız bundan sonra kazanılan pulda (acilis.ts)
  const siradaki = siradakiPul(kazanilan);
  const { tur, hedef } = siradaki.esik;
  const ilerleme = m(`pul.sirada.${tur}`, { simdi: Math.min(toplamlar()[tur], hedef), hedef });
  const yazilar: PulYazilari = {
    yil: (yil) => String(yil),
    ceyrek: (yil, ilk, son) => m('pul.ceyrek', { ilk: ayAdi(yil, ilk), son: ayAdi(yil, son), yil }),
    ayEtiketi: (yil, ay, d) => m('pul.ayEtiketi', { ay: ayAdi(yil, ay), yil, durum: durumAdi(d) }),
    buyukEtiketi: (yil, c, d) => m('pul.buyukEtiketi', { ceyrek: c, yil, durum: durumAdi(d) }),
    sayac: (ayPulu, buyukPul) => m('pul.sayac', { ay: ayPulu, buyuk: buyukPul }),
    not: m('pul.not'),
  };
  return <KoleksiyonSayfasi kazanilanAylar={kazanilan} siradaki={siradaki.ay} ilkAy={PUL_BASLANGIC} ilerleme={ilerleme} yazilar={yazilar} />;
}
