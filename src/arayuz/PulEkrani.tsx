import { KoleksiyonSayfasi, type PulYazilari } from '../pul/KoleksiyonSayfasi';
import { PUL_BASLANGIC } from '../pul/pullar';
import { buAy, kazanilanAylar } from '../pul/kazanma';
import type { PulDurumu } from '../pul/seri';
import { m, useDil, yerel, type MetinAnahtari } from '../metinler';

// Galeri → Pullar (belge 0.19; 1 Aralık 2026): pul koleksiyonu. Yazılar metin dosyasından,
// ay adları telefonun diline göre (Türkçe / İngilizce).
const ayAdi = (yil: number, ay: number) => new Date(yil, ay - 1, 1).toLocaleDateString(yerel(), { month: 'long' });
const durumAdi = (d: PulDurumu) => m(`pul.durum.${d}` as MetinAnahtari);

export function PulEkrani() {
  useDil();
  const [y, a] = PUL_BASLANGIC.split('-').map(Number);
  const yazilar: PulYazilari = {
    yil: (yil) => String(yil),
    ceyrek: (yil, ilk, son) => m('pul.ceyrek', { ilk: ayAdi(yil, ilk), son: ayAdi(yil, son), yil }),
    ayEtiketi: (yil, ay, d) => m('pul.ayEtiketi', { ay: ayAdi(yil, ay), yil, durum: durumAdi(d) }),
    buyukEtiketi: (yil, c, d) => m('pul.buyukEtiketi', { ceyrek: c, yil, durum: durumAdi(d) }),
    sayac: (ayPulu, buyukPul) => m('pul.sayac', { ay: ayPulu, buyuk: buyukPul }),
    baslamadi: m('pul.baslamadi', { ay: `${ayAdi(y, a)} ${y}` }),
    not: m('pul.not'),
  };
  return <KoleksiyonSayfasi kazanilanAylar={kazanilanAylar()} bugun={buAy()} ilkAy={PUL_BASLANGIC} yazilar={yazilar} />;
}
