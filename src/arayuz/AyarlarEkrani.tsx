import { useState } from 'react';
import { bastanBasla, egitimiYenidenGoster, kisiGosterAcik, kisiGosterAyarla } from '../oyun/durum';
import { DILLER, dilSec, m, useDil, type MetinAnahtari } from '../metinler';
import { logoAdresi } from '../sahne/logo';
import { sesAyariniOku, sesAyariniYaz, type SesAyari } from '../ses/ses';
import { GRAFIK_KALITELERI, ekranAyariniYaz, useEkranAyari } from './ekranAyari';
import { denemeKoduDene, denemeModuAcik, denemeModuAyarla, surumDokunusu } from '../oyun/denemeAnahtari';

// Ayarlar (Kemal, 14 Ekim): müzik ve ses, ekran (etiketler), eğitimi yeniden
// göster, dil (Türkçe / İngilizce, 6. adım), baştan başla (onaylı). Açılış ekranından ve
// mola menüsünden açılır.
export function AyarlarEkrani({ kapat, egitimSonrasi }: { kapat: () => void; egitimSonrasi?: () => void }) {
  const [ses, setSes] = useState(sesAyariniOku);
  const ekran = useEkranAyari();
  const dil = useDil();
  const [silmeOnayi, setSilmeOnayi] = useState(false);
  // Gizli deneme anahtarı (Kemal, 5 Aralık 2026; src/oyun/denemeAnahtari.ts)
  const [deneme, setDeneme] = useState(denemeModuAcik);
  const [kodAcik, setKodAcik] = useState(false);
  const [kisGoster, setKisGoster] = useState(kisiGosterAcik);
  const sesDegistir = (yeni: SesAyari) => {
    setSes(yeni);
    sesAyariniYaz(yeni);
  };
  return (
    <div className="gun-sonu-zemin ayarlar-zemin">
      <div className="gelistir ayarlar" role="dialog" aria-labelledby="ayarlar-baslik">
        <div className="gel-ust">
          <img className="baslik-logo" src={logoAdresi('yazi')} alt="" aria-hidden />
          <h2 id="ayarlar-baslik">{m('ayarlar.baslik')}</h2>
          <span />
        </div>
        <div className="gel-icerik ayarlar-icerik">
          <section>
            <div className="gel-baslik">{m('ayarlar.ses')}</div>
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
          </section>
          <section>
            <div className="gel-baslik">{m('ayarlar.ekran')}</div>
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
            <div className="ekran-satir">
              <span>{m('ekran.grafik')}</span>
              {GRAFIK_KALITELERI.map((g) => (
                <button key={g} className={`cip ${ekran.grafik === g ? 'secili' : ''}`} onClick={() => ekranAyariniYaz({ grafik: g })}>
                  {m(`ekran.grafik.${g}` as MetinAnahtari)}
                </button>
              ))}
            </div>
            <p className="gel-not">{m('ekran.grafikNot')}</p>
          </section>
          <section>
            <div className="gel-baslik">{m('ayarlar.oyun')}</div>
            <div className="ayarlar-satir">
              <button
                className="dugme"
                onClick={() => {
                  egitimiYenidenGoster();
                  kapat();
                  egitimSonrasi?.();
                }}
              >
                {m('egitim.yeniden')}
              </button>
            </div>
            {/* Dil (belge 0.12): dil adları her dilde kendi yazılışıyla */}
            <div className="ekran-satir">
              <span>{m('ayarlar.dil')}</span>
              {DILLER.map((d) => (
                <button key={d} className={`cip ${dil === d ? 'secili' : ''}`} onClick={() => dilSec(d)}>
                  {m(`dil.${d}` as MetinAnahtari)}
                </button>
              ))}
            </div>
            {silmeOnayi ? (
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
            ) : (
              <button className="gel-bag" onClick={() => setSilmeOnayi(true)}>
                {m('bastan.dugme')}
              </button>
            )}
          </section>
          {/* Sürüm satırı: 7 kez art arda dokununca gizli deneme kodu penceresi */}
          <section>
            <div
              className="ekran-satir surum-satir"
              data-deneme="surum-satiri"
              onClick={() => {
                if (surumDokunusu() && !deneme) setKodAcik(true);
              }}
            >
              <span>{m('ayarlar.surum')}</span>
              <b>{m('ayarlar.surumDeger')}</b>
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
          </section>
        </div>
        <div className="gel-alt">
          <span />
          <button className="dugme dugme-yeni-gun" onClick={kapat}>
            {m('ayarlar.kapat')}
          </button>
        </div>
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

// Küçük kod penceresi: 4 haneli kod; doğruysa bu telefon deneme olur.
function DenemeKodu({ kapat, acildi }: { kapat: () => void; acildi: () => void }) {
  const [kod, setKod] = useState('');
  const [yanlis, setYanlis] = useState(false);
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
