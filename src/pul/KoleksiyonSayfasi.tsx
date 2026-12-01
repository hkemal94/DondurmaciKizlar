import { Pul } from './Pul';
import { ceyreginAylari, pulDurumu, type Ceyrek, type PulDurumu } from './seri';

// Pul koleksiyonu sayfası (ortak standart: Kems Ajans docs/pul-koleksiyonu.md; kart oyunundaki
// src/pul/KoleksiyonSayfasi.tsx'in uyarlaması). Oyundan bağımsız: girdi "kazanılan aylar"
// ("YYYY-AA"), bugün ve koleksiyonun ilk ayı. Yazılar oyunun metin dosyasından gelir; oyun onları
// `yazilar` ile verir (bu klasör metin dosyasını kendisi okumaz).
// Sayfa: her yıl bir bölüm (yeniden eskiye); her çeyrek: üç aylık pul ve yanında büyük 4. pul,
// altında çeyreğin ayları ve yılı. Yatay ekranda çeyrekler yan yana dizilir. Pullar yazısız.
// Koleksiyon başlamadan (bugün ilk aydan önce) ilk yıl kilitli görünür, üstte "henüz başlamadı".

export interface PulYazilari {
  yil: (yil: number) => string; // bölüm başlığı
  ceyrek: (yil: number, ilkAy: number, sonAy: number) => string; // "Ocak–Mart 2027"
  ayEtiketi: (yil: number, ay: number, durum: PulDurumu) => string; // ekran okuyucu
  buyukEtiketi: (yil: number, ceyrek: Ceyrek, durum: PulDurumu) => string; // ekran okuyucu
  sayac: (ayPulu: number, buyukPul: number) => string;
  baslamadi: string; // koleksiyon henüz başlamadıysa
  not: string; // sayfanın altında kısa kural
}

interface Ozellik {
  kazanilanAylar: string[];
  bugun: string; // "YYYY-AA" ya da "YYYY-AA-GG"
  ilkAy: string; // "YYYY-AA"
  yazilar: PulYazilari;
}

export function KoleksiyonSayfasi({ kazanilanAylar, bugun, ilkAy, yazilar }: Ozellik) {
  // İlk aydan önceki aylar koleksiyonda sayılmaz
  const k = pulDurumu(kazanilanAylar.filter((a) => a >= ilkAy), bugun, Number(ilkAy.slice(0, 4)));
  const basladi = bugun.slice(0, 7) >= ilkAy;
  return (
    <div className="pul-koleksiyonu">
      <p className="pul-sayac">{basladi ? yazilar.sayac(k.ayPulu, k.buyukPul) : yazilar.baslamadi}</p>
      {[...k.yillar].reverse().map((y) => (
        <section key={y.yil} className="pul-yil">
          <h3>{yazilar.yil(y.yil)}</h3>
          <div className="pul-ceyrekler">
            {y.ceyrekler.map((c) => {
              const [ilk, , son] = ceyreginAylari(c.ceyrek);
              return (
                <figure key={c.anahtar} className="pul-ceyrek">
                  <div className="pul-seri">
                    {c.aylar.map((a) => (
                      <Pul key={a.anahtar} anahtar={a.anahtar} durum={a.durum} etiket={yazilar.ayEtiketi(a.yil, a.ay, a.durum)} />
                    ))}
                    <Pul anahtar={c.anahtar} durum={c.buyuk} buyuk etiket={yazilar.buyukEtiketi(c.yil, c.ceyrek, c.buyuk)} />
                  </div>
                  <figcaption>{yazilar.ceyrek(c.yil, ilk, son)}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      ))}
      <p className="pul-not">{yazilar.not}</p>
    </div>
  );
}
