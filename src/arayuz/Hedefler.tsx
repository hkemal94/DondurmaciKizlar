import { hedefIlerlemesi, useDurum, yildizYazisi, type Hedef, type Yorum } from '../oyun/durum';
import { AYAR } from '../oyun/ayarlar';
import { m, type MetinAnahtari } from '../metinler';

// Günlük hedefler ve müşteri yorumları (belge 0.12, 8c).

function HedefSatiri({ h }: { h: Hedef }) {
  const durum = useDurum();
  const ilerleme = Math.min(h.hedef, Math.floor(hedefIlerlemesi(h, durum)));
  return (
    <li className={h.tamam ? 'tamam' : ''}>
      <span className="hedef-isaret" aria-hidden>
        {h.tamam ? '✓' : ''}
      </span>
      <span className="hedef-ad">{m(`hedef.${h.tur}` as MetinAnahtari, { hedef: h.hedef })}</span>
      <span className="hedef-sayi">
        {ilerleme}/{h.hedef}
      </span>
    </li>
  );
}

// Gün içinde küçük liste: genel görünümde sol üstte, tezgahta sol altta
// (Kemal, 15 Ekim akşam: "tezgahtayken de solda göster")
export function GunlukHedefler() {
  const durum = useDurum();
  if (durum.hazirlik || durum.gunSonu || durum.hedefler.length === 0) return null;
  return (
    <div className={`gunluk-hedefler ${durum.kamera === 'tezgah' ? 'tezgahta' : ''}`} aria-label={m('hedef.baslik')}>
      <div className="hedef-baslik">{m('hedef.baslik')}</div>
      <ul>
        {durum.hedefler.map((h) => (
          <HedefSatiri key={h.tur} h={h} />
        ))}
      </ul>
    </div>
  );
}

// Gün sonu kartı: hedefler
export function GunSonuHedefleri() {
  const { hedefler } = useDurum();
  if (hedefler.length === 0) return null;
  return (
    <div className="gun-sonu-kutu">
      <div className="gun-yeni-baslik">{m('hedef.baslik')}</div>
      <ul className="hedef-liste">
        {hedefler.map((h) => (
          <HedefSatiri key={h.tur} h={h} />
        ))}
      </ul>
      <p className="gel-not">{m('hedef.odul', { jeton: AYAR.hedef.odulJeton, exp: AYAR.hedef.odulExp })}</p>
    </div>
  );
}

// Müşterinin küçük yüzü: görünümüne göre renkli daire (kurgu yok)
const YUZ_RENKLERI = ['#f3cfae', '#c98e66', '#e3b08a', '#9a6545', '#6b4430'];

// Yorum cümlesi (Kemal onayladı, 1 Aralık 2026: "Hepsi girsin"): her nedenin beş cümlesinden biri.
// "Güzeldi" ekranda 3 yıldız ya da altındaysa olumlu cümle yıldızla çelişmesin diye ayrı dört cümle.
// Seçim kararlı: yorumun günün listesindeki sırası ve müşterinin görünümünden; ekran yenilenince,
// dil değişince aynı cümle (aynı sıradaki karşılığı) kalır.
const CUMLE_SAYISI = 5;
const DUSUK_CUMLE_SAYISI = 4;
function yorumCumlesi(y: Yorum, sira: number) {
  const dusuk = y.neden === 'iyi' && Math.round(y.yildiz) <= 3;
  const liste = dusuk ? 'iyiDusuk' : y.neden;
  const sayi = dusuk ? DUSUK_CUMLE_SAYISI : CUMLE_SAYISI;
  const n = ((sira * 7 + y.gorunum * 3) % sayi) + 1;
  return m(`yorum.cumle.${liste}.${n}` as MetinAnahtari);
}

// Gün sonu kartı: en iyi ve en düşük iki yorum
export function GunSonuYorumlari() {
  const { yorumlar } = useDurum();
  const sirali = yorumlar.map((y, sira) => ({ y, sira })).sort((a, b) => b.y.yildiz - a.y.yildiz);
  const secilen = sirali.length <= 4 ? sirali : [...sirali.slice(0, 2), ...sirali.slice(-2)];
  return (
    <div className="gun-sonu-kutu">
      <div className="gun-yeni-baslik">{m('yorum.baslik')}</div>
      {secilen.length === 0 ? (
        <p className="gel-not">{m('yorum.yok')}</p>
      ) : (
        <ul className="yorum-liste">
          {secilen.map(({ y, sira }) => (
            <li key={sira}>
              <span className="yorum-yuz" style={{ background: YUZ_RENKLERI[y.gorunum % YUZ_RENKLERI.length] }} aria-hidden />
              <span className="yorum-govde">
                <span className="yorum-yildiz">{yildizYazisi(y.yildiz)}</span> {m(`yorum.${y.neden}` as MetinAnahtari)}
                <span className="yorum-cumle">{yorumCumlesi(y, sira)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
