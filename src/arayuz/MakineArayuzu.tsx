import { useEffect, useRef, useState } from 'react';
import { m, type MetinAnahtari } from '../metinler';
import { AYAR } from '../oyun/ayarlar';
import { arabaHavaCarpani } from '../oyun/hava';
import { CESITLER } from '../oyun/kuvetler';
import { Kilit } from './Seviye';
import { adOner } from '../oyun/adOnerileri';
import { rastgeleVaryant } from '../sahne/karakterler';
import {
  yardimciKilidi,
  IYI_PAYI,
  mukemmelAraligi,
  adaylariGetir,
  arabaCesidiDegistir,
  arabaCesitSayisi,
  arabaCesitleri,
  arabaModuSec,
  arabaOtomatikSec,
  arabaSec,
  havaNe,
  arabaSecilebilir,
  arabaYerinde,
  kisMi,
  menudekiIcecekler,
  menudekiWaffleGruplari,
  durumuOku,
  istasyonKurulu,
  istasyonSec,
  istasyonSeciminiKapat,
  istasyonlaBasla,
  icecekAl,
  makineBas,
  makineDolumu,
  makineServisEt,
  makineServisHazir,
  makineSifirla,
  ondekiMusteri,
  pismeOrani,
  useDurum,
  waffleAc,
  waffleSusle,
  yardimciAl,
  yardimciAlinabilir,
  yardimciCikar,
  yardimciYeriniDegistir,
  type Musteri,
} from '../oyun/durum';
import {
  ALTIN_ALT,
  ALTIN_UST,
  EN_COK_ICECEK,
  EN_COK_YARDIMCI,
  ICECEK_RENGI,
  ICECEK_TANIMI,
  ISTASYONLAR,
  YARDIMCI_FIYATI,
  YEVMIYE,
  type Icecek,
  type Istasyon,
  type WaffleSusleme,
} from '../oyun/makine';
import { AD_EN_UZUN } from '../oyun/calisan';
import { useGeriTusu } from './geriTusu';

// Waffle (belge 0.5) ve içecek standı (0.6): tezgah yakın planındaki düğmeler, gösterge,
// sipariş resmi; güne başlarken istasyon seçimi; yardımcı işe alma.

// ---- Gösterge: hamur dolumu (MÜKEMMEL aralığı) ya da pişme (altın sarı) ----
const YAY_R = 70;
function yayNoktasi(oran: number) {
  const aci = Math.PI * (1 - Math.min(1, Math.max(0, oran)));
  return [90 + YAY_R * Math.cos(aci), 86 - YAY_R * Math.sin(aci)] as const;
}
function yayYolu(bas: number, son: number) {
  const [x1, y1] = yayNoktasi(bas);
  const [x2, y2] = yayNoktasi(son);
  return `M ${x1} ${y1} A ${YAY_R} ${YAY_R} 0 0 1 ${x2} ${y2}`;
}

export function MakineGostergesi() {
  const durum = useDurum();
  const ibre = useRef<SVGLineElement>(null);
  const pisme = durum.makine.asama === 'pisiyor';
  useEffect(() => {
    let istek = 0;
    const dongu = () => {
      const simdi = performance.now();
      const d = durumuOku();
      const [x, y] = yayNoktasi(d.makine.asama === 'pisiyor' ? pismeOrani(simdi, d) : makineDolumu(simdi, d));
      ibre.current?.setAttribute('x2', String(x));
      ibre.current?.setAttribute('y2', String(y));
      istek = requestAnimationFrame(dongu);
    };
    dongu();
    return () => cancelAnimationFrame(istek);
  }, []);
  const h = durum.makine.hazirlanan;
  const yazi = pisme ? m('makine.gostergePisme') : h ? m(`icecek.${h}` as MetinAnahtari).toLocaleUpperCase() : m('makine.gostergeHamur');
  return (
    <div className="gosterge">
      <svg viewBox="0 0 180 100" aria-hidden>
        <path d={yayYolu(0, 1)} className="yay-zemin" />
        {pisme ? (
          <>
            <path d={yayYolu(0.02, ALTIN_ALT)} style={{ stroke: '#f3dca6', fill: 'none', strokeWidth: 16 }} />
            <path d={yayYolu(ALTIN_ALT, ALTIN_UST)} style={{ stroke: '#ffb627', fill: 'none', strokeWidth: 16 }} />
            <path d={yayYolu(ALTIN_UST, 0.98)} style={{ stroke: '#6b3f1d', fill: 'none', strokeWidth: 16 }} />
          </>
        ) : (
          <>
            <path d={yayYolu(mukemmelAraligi(durum).alt - IYI_PAYI, mukemmelAraligi(durum).ust + IYI_PAYI)} className="yay-iyi" />
            <path d={yayYolu(mukemmelAraligi(durum).alt, mukemmelAraligi(durum).ust)} className="yay-mukemmel" />
          </>
        )}
        <line ref={ibre} x1="90" y1="86" x2="20" y2="86" className="ibre" />
        <circle cx="90" cy="86" r="6" className="ibre-merkez" />
      </svg>
      <div className="gosterge-yazi">{yazi}</div>
    </div>
  );
}

// ---- Sipariş resmi: waffle (süslemeleriyle) ya da içecekler ----
// Süsleme simgesi (balonda ve düğmelerde)
const SUSLEME_RENGI: Record<WaffleSusleme, string> = {
  sutluCikolata: '#7b4a2a',
  bitterCikolata: '#3b1f12',
  beyazCikolata: '#f3e6cf',
  cilek: '#e2384b',
  muz: '#f3e27a',
  kivi: '#7cbf3a',
  bogurtlen: '#3b1d4a',
  findik: '#9a6233',
  renkliSeker: '#ff6f7d',
  hindistanCevizi: '#fffaf0',
  pudra: '#ffffff',
  // Kış süsleri (belge 0.27): resimleri Canva ikonu (KIS_IKONU); renk yalnız yedek
  camBali: '#d9902a',
  ceviz: '#8a5a2b',
  tarcin: '#a0522d',
};
// Kış menüsünün ikonları (belge 0.27): Canva AI ile üretilmiş saydam PNG'ler, public/kis/ altında
export const KIS_IKONU = {
  salep: 'salep',
  adacayi: 'adacayi',
  kisWaffle: 'kis-waffle',
  helva: 'irmik-helvasi',
  camBali: 'susleme-cam-bali',
  ceviz: 'susleme-ceviz',
  tarcin: 'susleme-tarcin',
} as const;
export function kisIkonuAdresi(ad: keyof typeof KIS_IKONU) {
  return `${import.meta.env.BASE_URL}kis/${KIS_IKONU[ad]}.png`;
}

export function WaffleSuslemeIsareti({ s, x, y }: { s: WaffleSusleme; x: number; y: number }) {
  const renkAdi = SUSLEME_RENGI[s];
  if (s === 'camBali' || s === 'ceviz' || s === 'tarcin') return <image href={kisIkonuAdresi(s)} x={x - 9} y={y - 9} width="18" height="18" />;
  if (s.endsWith('Cikolata')) return <path d={`M${x - 11} ${y - 2} Q${x} ${y + 8} ${x + 11} ${y - 2}`} stroke={renkAdi} strokeWidth="5" fill="none" strokeLinecap="round" />;
  if (s === 'muz' || s === 'kivi')
    return (
      <g>
        <circle cx={x} cy={y} r="7" fill={renkAdi} stroke="rgba(0,0,0,0.25)" strokeWidth="1" />
        <circle cx={x} cy={y} r="2" fill={s === 'kivi' ? '#2f2a1f' : '#e6d27a'} />
      </g>
    );
  if (s === 'renkliSeker')
    return (
      <g>
        {['#ff6f7d', '#ffc928', '#5fd08a', '#7ec8e8'].map((r, i) => (
          <rect key={r} x={x - 9 + i * 5} y={y - 3 + (i % 2) * 4} width="5" height="2" fill={r} />
        ))}
      </g>
    );
  if (s === 'pudra' || s === 'hindistanCevizi') return <ellipse cx={x} cy={y} rx="11" ry="5" fill={renkAdi} stroke="#cfc7ba" strokeWidth="1" />;
  // Tane tane: çilek, böğürtlen, fındık
  return (
    <g>
      {[-6, 0, 6].map((dx) => (
        <circle key={dx} cx={x + dx} cy={y + (dx ? 2 : -2)} r={s === 'cilek' ? 4.5 : 3.5} fill={renkAdi} />
      ))}
    </g>
  );
}

// İçecek kabına göre çizilir (9d): kutu, şişe, bardak, ince belli çay bardağı, fincan
const CIZGI = 'rgba(0,0,0,0.28)';
export function IcecekResmi({ i, x = 0, y = 0 }: { i: Icecek; x?: number; y?: number }) {
  // Kış içecekleri (belge 0.27): Canva ikonu
  if (i === 'salep' || i === 'adacayi') return <image href={kisIkonuAdresi(i)} x={x - 12} y={y - 13} width="24" height="24" />;
  const renk = ICECEK_RENGI[i];
  const kap = ICECEK_TANIMI[i].kap;
  let ic;
  if (kap === 'kutu')
    ic = (
      <>
        <rect x="-7" y="-14" width="14" height="28" rx="3" fill={renk} stroke={CIZGI} strokeWidth="1.2" />
        <rect x="-6" y="-16" width="12" height="3" rx="1" fill="#c9d0d6" />
        <rect x="-7" y="-4" width="14" height="6" fill="rgba(255,255,255,0.55)" />
      </>
    );
  else if (kap === 'sise')
    ic = (
      <>
        <path d="M-3 -16 H3 V-9 Q7 -6 7 -1 V14 H-7 V-1 Q-7 -6 -3 -9 Z" fill={renk} stroke={CIZGI} strokeWidth="1.2" />
        <rect x="-3.5" y="-17" width="7" height="3" rx="1" fill="#c9d0d6" />
        <rect x="-7" y="1" width="14" height="6" fill="rgba(255,255,255,0.55)" />
      </>
    );
  else if (kap === 'cayBardagi')
    ic = (
      <>
        <ellipse cx="0" cy="13" rx="9" ry="2.5" fill="#d8dde2" stroke={CIZGI} strokeWidth="1" />
        <path d="M-6 -10 Q-2 0 -5 11 H5 Q2 0 6 -10 Z" fill="rgba(220,235,245,0.6)" stroke={CIZGI} strokeWidth="1.1" />
        <path d="M-5.3 -6 Q-1.6 0 -4.6 10 H4.6 Q1.6 0 5.3 -6 Z" fill={renk} />
      </>
    );
  else if (kap === 'fincan')
    ic = (
      <>
        <ellipse cx="0" cy="12" rx="10" ry="2.5" fill="#f4f1ea" stroke={CIZGI} strokeWidth="1" />
        <path d="M7 -1 Q12 0 11 4 Q10 7 6 6" fill="none" stroke="#f4f1ea" strokeWidth="2.2" />
        <path d="M-7 -3 H7 L5 10 H-5 Z" fill="#f4f1ea" stroke={CIZGI} strokeWidth="1.1" />
        <ellipse cx="0" cy="-3" rx="7" ry="1.8" fill={renk} />
      </>
    );
  else
    // bardak: dolu uzun bardak ve pipet
    ic = (
      <>
        <line x1="2" y1="-17" x2="-1" y2="4" stroke="#ff6f7d" strokeWidth="2" strokeLinecap="round" />
        <path d="M-7 -12 H7 L5.5 14 H-5.5 Z" fill="rgba(220,235,245,0.6)" stroke={CIZGI} strokeWidth="1.1" />
        <path d="M-6.6 -8 H6.6 L5.5 13 H-5.5 Z" fill={renk} />
      </>
    );
  return <g transform={`translate(${x} ${y})`}>{ic}</g>;
}

export function MakineSiparisResmi({ musteri }: { musteri: Musteri }) {
  if (musteri.urun === 'waffle') {
    const susler = musteri.makine.susleme;
    return (
      <svg viewBox="0 0 60 90" className="siparis-resmi" aria-label={m('urun.waffle')}>
        <rect x="10" y="34" width="40" height="40" rx="6" fill="#e0a64a" stroke="#a8743f" strokeWidth="2" />
        {[20, 30, 40].map((v) => (
          <g key={v}>
            <line x1={v} y1="36" x2={v} y2="72" stroke="#b8792f" strokeWidth="2" />
            <line x1="12" y1={v + 14} x2="48" y2={v + 14} stroke="#b8792f" strokeWidth="2" />
          </g>
        ))}
        {susler.map((s, i) => (
          <WaffleSuslemeIsareti key={s} s={s} x={30} y={44 + i * 10} />
        ))}
      </svg>
    );
  }
  const liste = musteri.makine.icecekler;
  return (
    <svg viewBox={`0 0 ${Math.max(60, liste.length * 22 + 16)} 90`} className="siparis-resmi" aria-label={m('urun.icecek')}>
      {liste.map((i, n) => (
        <IcecekResmi key={n} i={i} x={19 + n * 22} y={55} />
      ))}
    </svg>
  );
}

// Balondaki adlar: süslemeler ya da içecekler
export function makineSiparisAdlari(musteri: Musteri) {
  if (musteri.urun === 'waffle') return [m('urun.waffle'), ...musteri.makine.susleme.map((s) => m(`waffle.${s}` as MetinAnahtari))].join(' · ');
  const sayilar = new Map<Icecek, number>();
  for (const i of musteri.makine.icecekler) sayilar.set(i, (sayilar.get(i) ?? 0) + 1);
  return [...sayilar].map(([i, n]) => (n > 1 ? `${n}× ${m(`icecek.${i}` as MetinAnahtari)}` : m(`icecek.${i}` as MetinAnahtari))).join(' · ');
}

// ---- Tezgah yakın planındaki düğmeler (makine istasyonunda) ----
export function makineIpucu(durum: ReturnType<typeof useDurum>): MetinAnahtari | null {
  if (!ondekiMusteri(durum)) return null;
  const a = durum.makine.asama;
  if (durum.istasyon === 'waffle') return a === 'bos' || a === 'dokuluyor' ? 'ipucu.hamur' : a === 'pisiyor' ? 'ipucu.pisiyor' : a === 'acildi' ? 'ipucu.waffleSusle' : null;
  return a === 'bos' ? 'ipucu.icecek' : null;
}

export function MakineDugmeleri() {
  const durum = useDurum();
  const a = durum.makine.asama;
  const musteri = ondekiMusteri(durum);
  const waffle = durum.istasyon === 'waffle';
  const dolu = !waffle && durum.makine.icecekler.length > 0;
  return (
    <>
      {/* Waffle süslemeleri: üç grup yan yana, birden çok seçilebilir (belge 0.6) */}
      {waffle && a === 'acildi' && (
        <div className="waffle-susleme-paneli">
          {/* Kış süsleri yalnız kışın ve açıksa (belge 0.27) */}
          {menudekiWaffleGruplari(durum).map((g) => (
            <div key={g.grup} className="waffle-grup">
              <div className="waffle-grup-ad">{m(`waffle.grup.${g.grup}` as MetinAnahtari)}</div>
              {g.suslemeler.map((s) => (
                <button key={s} className={`dugme susleme-dugme ${durum.makine.susleme.includes(s) ? 'secili' : ''}`} onClick={() => waffleSusle(s)}>
                  <svg viewBox="0 0 30 24" aria-hidden className="susleme-simge">
                    <WaffleSuslemeIsareti s={s} x={15} y={12} />
                  </svg>
                  {m(`waffle.${s}` as MetinAnahtari)}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      {/* İçecek standı: dolaptan istenenleri al */}
      {!waffle && a === 'bos' && (
        <div className="icecek-paneli">
          {/* Kış içecekleri yalnız kışın (belge 0.27) */}
          {menudekiIcecekler(durum).map((i) => (
            // Hazırlanan içecek (kahve, milkshake, taze sıkma): basılı tut, aralıkta bırak (9d)
            <button
              key={i}
              className={`dugme icecek-dugme ${ICECEK_TANIMI[i].hazirlik ? 'hazirlanan' : ''}`}
              disabled={!musteri || durum.makine.icecekler.length >= EN_COK_ICECEK}
              onClick={ICECEK_TANIMI[i].hazirlik ? undefined : () => icecekAl(i)}
              onPointerDown={
                ICECEK_TANIMI[i].hazirlik
                  ? (e) => {
                      e.preventDefault();
                      icecekAl(i);
                    }
                  : undefined
              }
            >
              <svg viewBox="-12 -18 24 34" aria-hidden className="icecek-simge">
                <IcecekResmi i={i} />
              </svg>
              {m(`icecek.${i}` as MetinAnahtari)}
              {ICECEK_TANIMI[i].hazirlik && <small className="icecek-tut" title={m('icecek.basiliTut')}>⏱</small>}
              {durum.makine.icecekler.filter((x) => x === i).length > 0 && <span className="esya-sayi">{durum.makine.icecekler.filter((x) => x === i).length}</span>}
            </button>
          ))}
        </div>
      )}
      <div className="sag-dugmeler">
        {(a === 'pisiyor' || a === 'acildi' || dolu) && (
          <button className="dugme" onClick={makineSifirla}>
            {m('makine.bastan')}
          </button>
        )}
        {waffle && a === 'pisiyor' ? (
          // Her düğmenin ayrı anahtarı var: parmak kalkınca yerine gelen düğme kendiliğinden basılmasın
          <button key="ac" className="dugme dugme-servis dikkat" onClick={waffleAc}>
            {m('makine.ac')}
          </button>
        ) : waffle && (a === 'bos' || a === 'dokuluyor') ? (
          // Basılı tut: hamur dökülür; parmak kalkınca bırakılır
          <button
            key="bas"
            className="dugme dugme-servis makine-bas"
            disabled={!musteri}
            onPointerDown={(e) => {
              e.preventDefault();
              makineBas();
            }}
          >
            {m('makine.hamur')}
          </button>
        ) : (
          <button key="servis" className="dugme dugme-servis" disabled={!makineServisHazir(durum)} onClick={makineServisEt}>
            {m('servis.dugme')}
          </button>
        )}
      </div>
    </>
  );
}

// ---- İstasyon seçimi (güne başlarken) ----
function Hiz({ n }: { n: number }) {
  return (
    <span className="yardimci-hiz" aria-label={`${m('yardimci.hiz')} ${n}`}>
      {'★'.repeat(n)}
      <span className="sonuk">{'★'.repeat(3 - n)}</span>
    </span>
  );
}

export function IstasyonSecimi() {
  const durum = useDurum();
  if (!durum.istasyonSecimi) return null;
  return (
    <div className="gun-sonu-zemin">
      <div className="gun-sonu istasyon-secimi" role="dialog" aria-labelledby="istasyon-baslik">
        <h2 id="istasyon-baslik">{m('istasyon.baslik')}</h2>
        <div className="istasyon-kartlar">
          {ISTASYONLAR.map((i) => (
            <button key={i} className={`istasyon-kart ${!durum.arabada && durum.istasyon === i ? 'secili' : ''}`} disabled={!istasyonKurulu(i, durum)} onClick={() => istasyonSec(i)}>
              <IstasyonResmi ist={i} />
              <span>{m(`istasyon.${i}` as MetinAnahtari)}</span>
              {!istasyonKurulu(i, durum) && <small>{m('istasyon.kurulmadi')}</small>}
            </button>
          ))}
          {/* Seyyar araba (belge 0.18): yere konmuşsa görünür; yardımcı yoksa ya da kışsa kapalı */}
          {arabaYerinde(durum) && (
            <button className={`istasyon-kart ${durum.arabada ? 'secili' : ''}`} disabled={!arabaSecilebilir(durum)} onClick={arabaSec}>
              <ArabaResmi />
              <span>{m('istasyon.araba')}</span>
              {/* Kışın araba depoda (belge 0.25): kart kapalı, yaz gelince açılır */}
              {!arabaSecilebilir(durum) && <small>{m(kisMi(durum) ? 'istasyon.arabaKis' : 'istasyon.arabaYardimci')}</small>}
            </button>
          )}
        </div>
        {/* Araba seçiliyken: bugün ne olacağı ve arabadaki çeşitler */}
        {durum.arabada && <ArabaSecimi />}
        {durum.yardimcilar.length > 0 && (
          <>
            <div className="gel-baslik">{m('istasyon.yardimcilar')}</div>
            <div className="istasyon-yardimcilar">
              {durum.yardimcilar.map((y) => (
                <button key={y.id} className="dugme yardimci-cip" onClick={() => yardimciYeriniDegistir(y.id)}>
                  <b>{y.ad}</b> <Hiz n={y.hiz} /> → {y.istasyon ? m(`istasyon.${y.istasyon}` as MetinAnahtari) : m('istasyon.dinleniyor')}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="gun-sonu-dugmeler">
          <button className="dugme" onClick={istasyonSeciminiKapat}>
            {m('istasyon.geri')}
          </button>
          <button className="dugme dugme-yeni-gun" onClick={istasyonlaBasla}>
            {m('istasyon.basla')}
          </button>
        </div>
      </div>
    </div>
  );
}

// Seyyar araba, 2. parça (belge 0.18b; Kemal, 5 Aralık 2026): elle servis ya da araba kendi
// satar; arabadaki çeşitler bugünkü vitrinden elle ya da "Otomatik" (vitrin ekranı gibi).
// Hava satışı hafifçe değiştirir; oranı burada görünür.
function ArabaSecimi() {
  const durum = useDurum();
  const elle = durum.arabaModu === 'elle';
  const secili = arabaCesitleri(durum);
  const boy = arabaCesitSayisi(durum);
  const hava = havaNe(durum);
  const oran = Math.round(arabaHavaCarpani(hava) * 100);
  return (
    <div className="araba-secimi">
      <div className="araba-mod" role="group">
        {(['elle', 'kendi'] as const).map((mod) => (
          <button key={mod} className={`dugme araba-mod-dugme ${durum.arabaModu === mod ? 'secili' : ''}`} aria-pressed={durum.arabaModu === mod} onClick={() => arabaModuSec(mod)}>
            {m(mod === 'elle' ? 'istasyon.arabaElle' : 'istasyon.arabaKendi')}
          </button>
        ))}
      </div>
      <p className="gel-not istasyon-araba-not">
        {m(elle ? 'istasyon.arabaElleNot' : 'istasyon.arabaNot', { carpan: AYAR.araba.rolanti })} ·{' '}
        {m('istasyon.arabaHava', { hava: m(`hava.${hava}` as MetinAnahtari), oran })}
      </p>
      <div className="araba-cesitler">
        <span className="gel-baslik araba-cesit-baslik">{m('istasyon.arabaCesitBaslik', { sayi: secili.length, boy })}</span>
        <button
          className={`vitrin-cesit araba-otomatik ${durum.arabaOtomatik ? 'secili' : ''}`}
          aria-pressed={durum.arabaOtomatik}
          title={m('istasyon.arabaOtomatikAciklama')}
          onClick={() => arabaOtomatikSec(!durum.arabaOtomatik)}
        >
          <span className="vitrin-kutu" aria-hidden>
            {durum.arabaOtomatik ? '✓' : ''}
          </span>
          {m('vitrin.otomatik')}
        </button>
        {/* Arabadakiler önde: yana kaydırmadan görünsünler */}
        {[...secili, ...durum.vitrin.filter((c) => !secili.includes(c))].map((c) => {
          const icinde = secili.includes(c);
          return (
            <button
              key={c}
              className={`vitrin-cesit ${icinde ? 'secili' : ''}`}
              aria-pressed={icinde}
              disabled={!icinde && secili.length >= boy}
              onClick={() => arabaCesidiDegistir(c)}
            >
              <span className="gel-renk" style={{ background: CESITLER[c].renk }} aria-hidden />
              {m(`cesit.${CESITLER[c].ad}` as MetinAnahtari)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Seyyar araba simgesi: mor sandık, iki teker, mor-sarı şemsiye
export function ArabaResmi() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className="istasyon-simge">
      <path d="M8 14 Q20 4 32 14 Z" fill="#ffc928" stroke="#7a3fa8" strokeWidth="1.5" />
      <line x1="20" y1="14" x2="20" y2="20" stroke="#7a3fa8" strokeWidth="1.5" />
      <rect x="8" y="20" width="24" height="10" rx="2" fill="#7a3fa8" />
      <rect x="10" y="23" width="20" height="2.5" fill="#ffc928" />
      <circle cx="12" cy="33" r="3.5" fill="#2a2830" />
      <circle cx="28" cy="33" r="3.5" fill="#2a2830" />
    </svg>
  );
}

function IstasyonResmi({ ist }: { ist: Istasyon }) {
  if (ist === 'dondurma')
    return (
      <svg viewBox="0 0 40 40" aria-hidden className="istasyon-simge">
        <circle cx="20" cy="14" r="8" fill="#ff6f7d" />
        <path d="M12 18 L28 18 L20 36 Z" fill="#d9a066" />
      </svg>
    );
  if (ist === 'waffle')
    return (
      <svg viewBox="0 0 40 40" aria-hidden className="istasyon-simge">
        <rect x="8" y="10" width="24" height="24" rx="4" fill="#e0a64a" stroke="#a8743f" strokeWidth="2" />
        <path d="M16 10 V34 M24 10 V34 M8 18 H32 M8 26 H32" stroke="#b8792f" strokeWidth="2" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" aria-hidden className="istasyon-simge">
      <path d="M12 8 L28 8 L26 36 L14 36 Z" fill="#f7e36a" stroke="#9cc4d2" strokeWidth="2" />
      <circle cx="28" cy="10" r="5" fill="#ffe14d" />
    </svg>
  );
}

// ---- Yardımcı işe alma (menü şeridinden) ----
export function YardimciEkrani({ kapat }: { kapat: () => void }) {
  useGeriTusu(kapat); // telefonun geri tuşu pencereyi kapatır (belge 0.30)
  const durum = useDurum();
  const [adlar, setAdlar] = useState<Record<number, string>>({});
  // Adaylar hazır adla gelir (görünüşüne uyan, dükkânda olmayan); kutudan değişir
  const hazirAdlar: Record<number, string> = {};
  const kullanilan = durum.yardimcilar.map((y) => y.ad);
  for (const a of durum.adaylar) {
    const ad = adOner(a.tohum, rastgeleVaryant(a.tohum).cinsiyet === 'kadin', kullanilan);
    hazirAdlar[a.id] = ad;
    kullanilan.push(ad);
  }
  return (
    <div className="gun-sonu-zemin sag-zemin">
      <div className="gun-sonu yardimci-ekrani" role="dialog" aria-labelledby="yardimci-baslik">
        <div className="gel-ust">
          <h2 id="yardimci-baslik">{m('yardimci.baslik')}</h2>
          <span className="gel-bosluk" />
          <span className="gel-para">
            <span className="para-simge" aria-hidden /> {durum.para}
          </span>
          <button className="dugme gel-tamam" onClick={kapat}>
            {m('yardimci.tamam')}
          </button>
        </div>
        <p className="gel-not">{m('yardimci.not', { fiyat: YARDIMCI_FIYATI, yevmiye: YEVMIYE, sayi: EN_COK_YARDIMCI })}</p>
        {durum.yardimcilar.length === 0 && <p className="gel-not">{m('yardimci.yok')}</p>}
        <div className="yardimci-liste">
          {durum.yardimcilar.map((y) => (
            <div key={y.id} className="yardimci-kart">
              <b>{y.ad}</b>
              <span>{m('yardimci.yetenek', { yer: m(`istasyon.${y.yetenek}` as MetinAnahtari) })}</span>
              <Hiz n={y.hiz} />
              <button className="dugme gel-kucuk" onClick={() => yardimciCikar(y.id)}>
                {m('yardimci.cikar')}
              </button>
            </div>
          ))}
        </div>
        <div className="gel-baslik">{m('yardimci.adaylar')}</div>
        {durum.yardimcilar.length >= EN_COK_YARDIMCI ? (
          <p className="gel-not">{m('yardimci.dolu')}</p>
        ) : durum.adaylar.length === 0 ? (
          yardimciKilidi(durum) !== null ? (
            <Kilit seviye={yardimciKilidi(durum)!} />
          ) : (
            <button className="dugme" onClick={adaylariGetir}>
              {m('yardimci.getir')}
            </button>
          )
        ) : (
          <div className="yardimci-liste">
            {durum.adaylar.map((a) => (
              <div key={a.id} className="yardimci-kart">
                <span>{m('yardimci.yetenek', { yer: m(`istasyon.${a.yetenek}` as MetinAnahtari) })}</span>
                <Hiz n={a.hiz} />
                <input
                  className="yardimci-ad"
                  maxLength={AD_EN_UZUN}
                  placeholder={m('yardimci.adYaz')}
                  value={adlar[a.id] ?? hazirAdlar[a.id]}
                  onChange={(e) => setAdlar({ ...adlar, [a.id]: e.target.value })}
                />
                <button
                  className="dugme gel-al"
                  disabled={!yardimciAlinabilir(durum) || !(adlar[a.id] ?? hazirAdlar[a.id]).trim()}
                  onClick={() => yardimciAl(a.id, adlar[a.id] ?? hazirAdlar[a.id])}
                >
                  {m('yardimci.al')} <span className="para-simge" aria-hidden /> {YARDIMCI_FIYATI}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
