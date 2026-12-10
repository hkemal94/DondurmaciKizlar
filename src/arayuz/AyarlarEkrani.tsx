import { useEffect, useRef, useState, type ReactNode } from 'react';
import { bastanBasla, egitimiYenidenGoster, kisiGosterAcik, kisiGosterAyarla } from '../oyun/durum';
import { DILLER, dilSec, m, useDil, type MetinAnahtari } from '../metinler';
import { logoAdresi } from '../sahne/logo';
import { sesAyariniOku, sesAyariniYaz, type SesAyari } from '../ses/ses';
import { titresimAyarla, useTitresim, titret } from '../ses/titresim';
import { ANIMASYONLAR, GRAFIK_KALITELERI, YAZI_BOYLARI, ekranAyariniYaz, useEkranAyari } from './ekranAyari';
import { denemeKoduDene, denemeModuAcik, denemeModuAyarla, surumDokunusu } from '../oyun/denemeAnahtari';
import { useGeriTusu } from './geriTusu';
import { DESTEK_EPOSTASI, HUKUKI_SAYFALAR, herkeseAcikAdres, hukukiSayfa, type HukukiSayfaId } from '../hukuki/hukuki';

// Ayarlar (Kemal, 14 Ekim; çıkışa hazırlık 8 Aralık 2026, belge 0.29): gruplu, ferah ve kompakt.
// Yatay ekranda üç sütun: Ses ve Titreşim · Görünüm · Oyun, Dil ve Hakkında. Tamam üst satırda.
// Hakkında tek alt sayfa (en çok bir alt seviye): oyunun adı, Kems Company, sürüm, destek ve
// aynı sayfada açılıp kapanan hukuki metinler ve lisanslar. Açılış ekranından ve mola menüsünden açılır.
export function AyarlarEkrani({ kapat, egitimSonrasi }: { kapat: () => void; egitimSonrasi?: () => void }) {
  const [sayfa, setSayfa] = useState<'ayarlar' | 'hakkinda'>('ayarlar');
  const [kodAcik, setKodAcik] = useState(false);
  // Gizli deneme anahtarı (Kemal, 5 Aralık 2026; src/oyun/denemeAnahtari.ts): Hakkında → Sürüm satırı
  const [deneme, setDeneme] = useState(denemeModuAcik);
  const hakkinda = sayfa === 'hakkinda';
  // Telefonun geri tuşu (belge 0.30): Hakkında → Ayarlar → pencere kapanır (açık metin ve kod penceresi kendi işini taşır)
  useGeriTusu(kapat);
  useGeriTusu(() => setSayfa('ayarlar'), hakkinda);
  return (
    <div className="gun-sonu-zemin ayarlar-zemin">
      <div className={`gelistir ayarlar ${hakkinda ? 'hakkinda-sayfa' : ''}`} role="dialog" aria-labelledby="ayarlar-baslik">
        <div className="gel-ust">
          {hakkinda ? (
            <button className="ayar-geri" onClick={() => setSayfa('ayarlar')} aria-label={m('hakkinda.geri')}>
              <span aria-hidden>‹</span> {m('hakkinda.geri')}
            </button>
          ) : (
            <img className="baslik-logo" src={logoAdresi('yazi')} alt="" aria-hidden />
          )}
          <h2 id="ayarlar-baslik">{m(hakkinda ? 'ayarlar.hakkinda' : 'ayarlar.baslik')}</h2>
          <button className="dugme gel-tamam dugme-yeni-gun" onClick={kapat}>
            {m('ayarlar.kapat')}
          </button>
        </div>
        {hakkinda ? (
          <Hakkinda deneme={deneme} setDeneme={setDeneme} kodAc={() => setKodAcik(true)} />
        ) : (
          <AyarlarIcerik kapat={kapat} egitimSonrasi={egitimSonrasi} hakkindaAc={() => setSayfa('hakkinda')} />
        )}
      </div>
      {kodAcik && (
        <DenemeKodu
          kapat={() => setKodAcik(false)}
          acildi={() => {
            setKodAcik(false);
            setDeneme(true);
          }}
        />
      )}
    </div>
  );
}

// Grup kartı: küçük başlık, içinde satırlar. Tek ayarlı grupta başlık satırın adı olur (kompakt).
function Grup({ ad, children, tek }: { ad?: string; children: ReactNode; tek?: boolean }) {
  return (
    <section className={`ayar-grup ${tek ? 'tek' : ''}`}>
      {ad && <div className="ayar-grup-ad">{ad}</div>}
      {children}
    </section>
  );
}

// Satır: solda ad, sağda seçenek çipleri; uzun satırda çipler alta iner.
function Secim<T extends string>({
  ad,
  secenekler,
  secili,
  sec,
  yazi,
  alta,
  buyukAd,
}: {
  ad: string;
  secenekler: readonly T[];
  secili: T;
  sec: (s: T) => void;
  yazi: (s: T) => string;
  alta?: boolean;
  buyukAd?: boolean;
}) {
  return (
    <div className={`ayar-satir ${alta ? 'alta' : ''}`}>
      <span className={buyukAd ? 'ayar-grup-ad satir-ad' : 'ayar-satir-ad'}>{ad}</span>
      <div className="ayar-cipler" role="group" aria-label={ad}>
        {secenekler.map((s) => (
          <button key={s} className={`cip ${secili === s ? 'secili' : ''}`} aria-pressed={secili === s} onClick={() => sec(s)}>
            {yazi(s)}
          </button>
        ))}
      </div>
    </div>
  );
}

function AyarlarIcerik({ kapat, egitimSonrasi, hakkindaAc }: { kapat: () => void; egitimSonrasi?: () => void; hakkindaAc: () => void }) {
  const [ses, setSes] = useState(sesAyariniOku);
  const ekran = useEkranAyari();
  const titresim = useTitresim();
  const dil = useDil();
  const [silmeOnayi, setSilmeOnayi] = useState(false);
  const sesDegistir = (yeni: SesAyari) => {
    setSes(yeni);
    sesAyariniYaz(yeni);
  };
  return (
    <div className="gel-icerik ayarlar-icerik">
      <div className="ayar-sutun">
        {/* Ses: müzik ve efekt ayrı çubuklar (14 Ekim'den beri; sıfıra çekince kapanır) */}
        <Grup ad={m('ayarlar.ses')}>
          {(['muzik', 'efekt'] as const).map((tur) => (
            <label key={tur} className="ses-satir" htmlFor={`ayar-ses-${tur}`}>
              <span>{m(tur === 'muzik' ? 'ses.muzik' : 'ses.efekt')}</span>
              <input
                id={`ayar-ses-${tur}`}
                type="range"
                min={0}
                max={100}
                value={ses[tur]}
                onChange={(e) => sesDegistir({ ...ses, [tur]: Number(e.target.value) })}
              />
              <span className="ses-deger">{ses[tur]}</span>
            </label>
          ))}
          <p className="gel-not">{m('ses.not')}</p>
        </Grup>
        {/* Titreşim (belge 0.29): kepçeyle top, MÜKEMMEL top, ödeme anlarında kısa titreşim */}
        <Grup tek>
          <Secim
            ad={m('ayarlar.titresim')}
            buyukAd
            secenekler={['acik', 'kapali'] as const}
            secili={titresim ? 'acik' : 'kapali'}
            sec={(s) => {
              titresimAyarla(s === 'acik');
              if (s === 'acik') titret('jeton'); // açınca küçük bir örnek
            }}
            yazi={(s) => m(s === 'acik' ? 'ayarlar.acik' : 'ayarlar.kapali')}
          />
          <p className="gel-not">{m('titresim.not')}</p>
        </Grup>
      </div>
      <div className="ayar-sutun">
        {/* Görünüm (belge 0.29): yazı boyu, animasyonları azalt; grafik kalitesi (belge 0.12) */}
        <Grup ad={m('ayarlar.gorunum')}>
          <Secim
            ad={m('gorunum.yaziBoyu')}
            secenekler={YAZI_BOYLARI}
            secili={ekran.yaziBoyu}
            sec={(s) => ekranAyariniYaz({ yaziBoyu: s })}
            yazi={(s) => m(`gorunum.yaziBoyu.${s}` as MetinAnahtari)}
          />
          <Secim
            ad={m('gorunum.animasyon')}
            alta
            secenekler={ANIMASYONLAR}
            secili={ekran.animasyon}
            sec={(s) => ekranAyariniYaz({ animasyon: s })}
            yazi={(s) => m(`gorunum.animasyon.${s}` as MetinAnahtari)}
          />
          <p className="gel-not">{m('gorunum.animasyonNot')}</p>
          <Secim
            ad={m('ekran.grafik')}
            alta
            secenekler={GRAFIK_KALITELERI}
            secili={ekran.grafik}
            sec={(s) => ekranAyariniYaz({ grafik: s })}
            yazi={(s) => m(`ekran.grafik.${s}` as MetinAnahtari)}
          />
          <p className="gel-not">{m('ekran.grafikNot')}</p>
        </Grup>
      </div>
      <div className="ayar-sutun">
        <Grup ad={m('ayarlar.oyun')}>
          <label className="ekran-satir">
            <input type="checkbox" checked={ekran.kuvetEtiketi} onChange={(e) => ekranAyariniYaz({ kuvetEtiketi: e.target.checked })} />
            <span>{m('ekran.kuvetEtiketi')}</span>
          </label>
          <label className="ekran-satir">
            <input type="checkbox" checked={ekran.balonAdlari} onChange={(e) => ekranAyariniYaz({ balonAdlari: e.target.checked })} />
            <span>{m('ekran.balonAdlari')}</span>
          </label>
          {/* Otomatik kamera (belge 0.12, 8c): başta açık */}
          <label className="ekran-satir">
            <input type="checkbox" checked={ekran.otoKamera} onChange={(e) => ekranAyariniYaz({ otoKamera: e.target.checked })} />
            <span>{m('ekran.otoKamera')}</span>
          </label>
          <div className="ayarlar-satir">
            <button
              className="dugme gel-kucuk"
              onClick={() => {
                egitimiYenidenGoster();
                kapat();
                egitimSonrasi?.();
              }}
            >
              {m('egitim.yeniden')}
            </button>
            {silmeOnayi ? null : (
              <button className="gel-bag" onClick={() => setSilmeOnayi(true)}>
                {m('bastan.dugme')}
              </button>
            )}
          </div>
          {silmeOnayi && (
            <span className="gel-sil">
              {m('bastan.soru')}
              <button
                className="dugme gel-kucuk tehlike"
                onClick={() => {
                  bastanBasla();
                  kapat();
                }}
              >
                {m('bastan.evet')}
              </button>
              <button className="dugme gel-kucuk" onClick={() => setSilmeOnayi(false)}>
                {m('bastan.hayir')}
              </button>
            </span>
          )}
        </Grup>
        {/* Dil (belge 0.12): dil adları her dilde kendi yazılışıyla */}
        <Grup tek>
          <Secim ad={m('ayarlar.dil')} buyukAd secenekler={DILLER} secili={dil} sec={dilSec} yazi={(d) => m(`dil.${d}` as MetinAnahtari)} />
        </Grup>
        <button className="ayar-git" id="ayarlar-hakkinda" onClick={hakkindaAc}>
          <span>{m('ayarlar.hakkinda')}</span>
          <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  );
}

// Hakkında: solda oyun, şirket, sürüm ve destek; sağda aynı sayfada açılıp kapanan metinler.
function Hakkinda({ deneme, setDeneme, kodAc }: { deneme: boolean; setDeneme: (a: boolean) => void; kodAc: () => void }) {
  useDil(); // dil değişince metinler yenilensin
  const [acik, setAcik] = useState<HukukiSayfaId | null>(null);
  const [kisGoster, setKisGoster] = useState(kisiGosterAcik);
  const sag = useRef<HTMLDivElement>(null);
  useGeriTusu(() => setAcik(null), acik !== null); // geri tuşu açık metni kapatır
  // Açılan metin sağ sütunun başına kayar (alttaki başlık açılınca metni görünsün)
  useEffect(() => {
    const kap = sag.current;
    const bolum = acik && kap?.querySelector<HTMLElement>(`[data-sayfa="${acik}"]`);
    if (kap && bolum) kap.scrollTop = bolum.offsetTop - kap.offsetTop;
  }, [acik]);
  return (
    <div className="gel-icerik hakkinda-icerik">
      <div className="hakkinda-sol">
        <img className="hakkinda-logo" src={logoAdresi('kulahli')} alt="" aria-hidden />
        <div className="hakkinda-oyun">{m('hakkinda.oyunAdi')}</div>
        <div className="hakkinda-sirket">{m('hakkinda.yapim')}</div>
        {/* Sürüm satırı: 7 kez art arda dokununca gizli deneme kodu penceresi (belge 0.24) */}
        <div
          className="ekran-satir surum-satir"
          data-deneme="surum-satiri"
          onClick={() => {
            if (surumDokunusu() && !deneme) kodAc();
          }}
        >
          <span>{m('ayarlar.surum')}</span>
          <b>{m('ayarlar.surumDeger')}</b>
        </div>
        {/* Destek e-postası Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal); dokununca e-posta açılır */}
        <div className="ekran-satir destek-satir">
          <span>{m('hakkinda.destek')}</span>
          <a href={`mailto:${DESTEK_EPOSTASI}`}>{DESTEK_EPOSTASI}</a>
        </div>
        {deneme && (
          <div className="ekran-satir deneme-satir" data-deneme="deneme-acik">
            <span>{m('denemeAnahtari.acik')}</span>
            <button
              className="dugme gel-kucuk"
              onClick={() => {
                denemeModuAyarla(false);
                setDeneme(false);
              }}
            >
              {m('denemeAnahtari.kapat')}
            </button>
          </div>
        )}
        {/* Deneme modunda kışı beklemeden görmek için (belge 0.25) */}
        {deneme && (
          <label className="ekran-satir" data-deneme="kisi-goster">
            <input
              type="checkbox"
              checked={kisGoster}
              onChange={(e) => {
                kisiGosterAyarla(e.target.checked);
                setKisGoster(e.target.checked);
              }}
            />
            <span>{m('denemeAnahtari.kisiGoster')}</span>
          </label>
        )}
      </div>
      <div className="hakkinda-sag" ref={sag}>
        {HUKUKI_SAYFALAR.map((id) => {
          const s = hukukiSayfa(id);
          const adres = herkeseAcikAdres(id);
          const acikMi = acik === id;
          return (
            <section key={id} className={`hakkinda-metin ${acikMi ? 'acik' : ''}`} data-sayfa={id}>
              <button className="ayar-git" aria-expanded={acikMi} onClick={() => setAcik(acikMi ? null : id)}>
                <span>{s.baslik}</span>
                <span className="ok" aria-hidden>›</span>
              </button>
              {acikMi && (
                <div className="metin-govde">
                  {s.taslak && <div className="metin-taslak">{s.taslak}</div>}
                  {s.bolumler.map((b) => (
                    <div key={b.baslik}>
                      <h3>{b.baslik}</h3>
                      {b.paragraflar.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  ))}
                  {s.not && <p className="metin-not">{s.not}</p>}
                  {adres && (
                    <a className="gel-bag" href={adres} target="_blank" rel="noopener">
                      {m('hakkinda.webdeAc')}
                    </a>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

// Küçük kod penceresi: 4 haneli kod; doğruysa bu telefon deneme olur.
function DenemeKodu({ kapat, acildi }: { kapat: () => void; acildi: () => void }) {
  const [kod, setKod] = useState('');
  const [yanlis, setYanlis] = useState(false);
  useGeriTusu(kapat); // geri tuşu kod penceresini kapatır
  const dene = () => {
    if (denemeKoduDene(kod)) acildi();
    else {
      setYanlis(true);
      setKod('');
    }
  };
  return (
    <div className="deneme-kodu-zemin" onClick={kapat}>
      <div className="deneme-kodu" role="dialog" aria-label={m('denemeAnahtari.kodBaslik')} onClick={(e) => e.stopPropagation()}>
        <div className="gel-baslik">{m('denemeAnahtari.kodBaslik')}</div>
        <p className="gel-not">{m('denemeAnahtari.kodNot')}</p>
        <input
          className="deneme-kodu-giris"
          type="password"
          inputMode="numeric"
          maxLength={4}
          autoComplete="off"
          autoFocus
          aria-label={m('denemeAnahtari.kodBaslik')}
          value={kod}
          onChange={(e) => setKod(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') dene();
          }}
        />
        <div className="deneme-kodu-hata">{yanlis ? m('denemeAnahtari.yanlis') : ''}</div>
        <div className="deneme-kodu-dugmeler">
          <button className="dugme gel-kucuk" onClick={kapat}>
            {m('denemeAnahtari.vazgec')}
          </button>
          <button className="dugme gel-kucuk dugme-yeni-gun" onClick={dene}>
            {m('denemeAnahtari.ac')}
          </button>
        </div>
      </div>
    </div>
  );
}
