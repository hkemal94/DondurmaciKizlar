import { Pul } from './Pul';
import { ceyreginAylari, pulDurumu, type Ceyrek, type PulDurumu } from './seri';

// Pul koleksiyonu sayfası (ortak standart: Kems Ajans docs/pul-koleksiyonu.md; kart oyunundaki
// src/pul/KoleksiyonSayfasi.tsx'in uyarlaması). Oyundan bağımsız: girdi "kazanılan aylar"
// ("YYYY-AA"), sıradaki pulun ayı ve koleksiyonun ilk ayı. Yazılar oyunun metin dosyasından gelir; oyun onları
// `yazilar` ile verir (bu klasör metin dosyasını kendisi okumaz).
// Sayfa: her yıl bir bölüm (yeniden eskiye); her çeyrek: üç aylık pul ve yanında büyük 4. pul,
// altında çeyreğin ayları ve yılı. Yatay ekranda çeyrekler yan yana dizilir. Pullar yazısız.
// Bu oyunda pul takvimle değil toplam kazanımla gelir (belge 0.19, 1 Aralık 2026): sıradaki pul
// "kazanılmadı", ondan sonrakiler kilitli; üstte sıradaki pulun eşiği ve ilerlemesi (`ilerleme`).
// Yeni kazanılan pul burada ilk kez görünüyorsa açılışı bir kez oynar (acilis.ts).

export interface PulYazilari {
  yil: (yil: number) => string; // bölüm başlığı
  ceyrek: (yil: number, ilkAy: number, sonAy: number) => string; // "Ocak–Mart 2027"
  ayEtiketi: (yil: number, ay: number, durum: PulDurumu) => string; // ekran okuyucu
  buyukEtiketi: (yil: number, ceyrek: Ceyrek, durum: PulDurumu) => string; // ekran okuyucu
  sayac: (ayPulu: number, buyukPul: number) => string;
  not: string; // sayfanın altında kısa kural
}

interface Ozellik {
  kazanilanAylar: string[];
  siradaki: string; // sıradaki pulun ayı "YYYY-AA"; ondan sonraki pullar kilitli
  ilkAy: string; // "YYYY-AA"
  ilerleme: string; // "Sıradaki pul: 64 / 100 müşteri"
  yazilar: PulYazilari;
}

export function KoleksiyonSayfasi({ kazanilanAylar, siradaki, ilkAy, ilerleme, yazilar }: Ozellik) {
  // İlk aydan önceki aylar koleksiyonda sayılmaz
  const k = pulDurumu(kazanilanAylar.filter((a) => a >= ilkAy), siradaki, Number(ilkAy.slice(0, 4)));
  return (
    <div className="pul-koleksiyonu">
      <p className="pul-sayac">{yazilar.sayac(k.ayPulu, k.buyukPul)}</p>
      <p className="pul-ilerleme">{ilerleme}</p>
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
                      <Pul key={a.anahtar} anahtar={a.anahtar} durum={a.durum} acilabilir etiket={yazilar.ayEtiketi(a.yil, a.ay, a.durum)} />
                    ))}
                    <Pul anahtar={c.anahtar} durum={c.buyuk} buyuk acilabilir etiket={yazilar.buyukEtiketi(c.yil, c.ceyrek, c.buyuk)} />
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
