// GEÇİCİ ölçüm: node olcum-gecici.mjs <serit|ev|algilayici> <dakika>
import AYAR from './deneme-ayari.mjs';
import { adb, bekle, denemeKur, emulatorDursun, kabuk } from './ortak.mjs';
const [, , kip, dk] = process.argv; const d = denemeKur(AYAR, `cikti-${kip}`); const son = Date.now() + dk * 60000;
const yaz = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const canli = () => { try { return adb('get-state').includes('device'); } catch { return false; } };
if (kip !== 'yerli') kabuk(`wm size ${AYAR.ekran.boy}; wm density ${AYAR.ekran.sikilik}`);
yaz('ekran', kabuk('wm size; wm density').replace(/\n/g, ' '), /DisplayCutout\{insets=Rect\([^)]*\)/.exec(kabuk('dumpsys window displays'))?.[0]);
if (kip !== 'ev0') await emulatorDursun();
let tur = 0;
if (kip === 'ilk' || kip === 'boy' || kip === 'yerli') {
  // Denemenin ilk açılışı, her seferinde kayıtsız: 45 sn, ekran ağacı, görüntü
  while (Date.now() < son && canli()) {
    tur++;
    try {
      // boy: tam denemedeki gibi, ekran boyu her açılıştan hemen önce değişir
      if (kip === 'boy') { kabuk('wm size reset; wm density reset'); await bekle(4); kabuk(`wm size ${AYAR.ekran.boy}; wm density ${AYAR.ekran.sikilik}`); await emulatorDursun(); }
      kabuk(`pm clear ${AYAR.uygulama}`); kabuk(`am start -W -n ${AYAR.uygulama}/${AYAR.etkinlik}`); await bekle(40);
      for (let i = 0; i < 12 && !d.ekranAgaci().includes('New game'); i++) await bekle(3);
      d.goruntu(`a-${String(tur).padStart(2, '0')}`); yaz(tur, 'tamam');
      kabuk('input keyevent KEYCODE_HOME'); await bekle(3);
    } catch (e) { yaz(tur, 'hata', e.message.slice(0, 120)); }
  }
} else if (kip.startsWith('bos')) {
  while (Date.now() < son && canli()) {
    tur++;
    try {
      kabuk('input keyevent KEYCODE_HOME'); await bekle(3); kabuk(`am force-stop ${AYAR.uygulama}`); await bekle(2); kabuk(`am start -W -n ${AYAR.uygulama}/${AYAR.etkinlik}`); await bekle(kip === 'bosA' ? 8 : 22);
      if (kip === 'bosA') for (let i = 0; i < 12 && !d.ekranAgaci().includes('New game') && !d.ekranAgaci().includes('Continue'); i++) await bekle(3);
      if (kip === 'bosA') await bekle(5);
      d.goruntu(`a-${String(tur).padStart(2, '0')}`);
      const s = await d.sayfa(); await s.oku(`document.querySelector('.acilis-oyna').click()`, 60); await bekle(10); await s.cizildi();
      d.goruntu(`b-${String(tur).padStart(2, '0')}`); s.kapat(); yaz(tur, 'tamam');
    } catch (e) { yaz(tur, 'hata', e.message.slice(0, 120)); }
  }
} else if (kip[0] === 'T') {
  // Denemenin 5. adımı: uçak modunda aç, güne başla, müşteri gelsin, görüntü al, ana ekrana çık. T: aynen · T0: haber şeridinin geçişli maskesi kapalı · T1: ana ekrana çıkmadan kapat
  const ucak = (a) => kabuk(`cmd connectivity airplane-mode ${a ? 'enable' : 'disable'}`);
  while (Date.now() < son && canli()) {
    tur++;
    try {
      ucak(true); await bekle(3); kabuk(`am force-stop ${AYAR.uygulama}`); await bekle(3); kabuk(`am start -W -n ${AYAR.uygulama}/${AYAR.etkinlik}`); await bekle(14);
      const s = await d.sayfa(); const tik = (k) => s.oku(k, 90);
      if (kip === 'T0') await tik(`document.head.insertAdjacentHTML('beforeend', '<style>.haber-seridi{mask-image:none!important;-webkit-mask-image:none!important}</style>')`);
      await tik(`document.querySelector('.acilis-oyna').click()`); await bekle(6);
      await tik(`[...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Start the day').click()`);
      if (!(await s.olana(`!!document.querySelector('[data-egitim="servis"]')`, 90))) yaz('müşteri gelmedi');
      await s.cizildi(); d.goruntu('tezgah'); yaz(kip, tur, 'şerit', await tik(`!!document.querySelector('.haber-seridi')`), 'çıkılıyor');
      if (kip !== 'T1') { kabuk('input keyevent KEYCODE_HOME'); await bekle(6); }
      yaz(kip, tur, canli() ? 'tamam' : 'KAPANDI'); s.kapat(); ucak(false); await bekle(4);
    } catch (e) { yaz(kip, tur, 'hata', e.message.slice(0, 120)); await bekle(3); }
  }
} else if (kip === 'serit') {
  // Haber şeridi ekrandayken bekle; ana ekrana hiç çıkılmaz
  while (Date.now() < son && canli()) {
    tur++; kabuk(`am force-stop ${AYAR.uygulama}`); await bekle(2); kabuk(`am start -W -n ${AYAR.uygulama}/${AYAR.etkinlik}`); await bekle(15);
    try {
      const s = await d.sayfa();
      const tik = (k) => s.oku(k, 60);
      await tik(`document.querySelector('.acilis-oyna').click()`); await bekle(8);
      await tik(`[...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Start the day').click()`);
      for (let i = 0; i < 9 && canli(); i++) { await bekle(10); yaz(kip, tur, i, 'şerit', await tik(`!!document.querySelector('.haber-seridi')`)); }
      s.kapat();
    } catch (e) { yaz(kip, tur, 'hata', e.message.slice(0, 120)); }
  }
} else {
  // Ana ekrana çık, geri dön. ev: oyunla; ayar: Android'in Ayarlar'ıyla (oyun hiç açılmaz)
  const ac = kip === 'ayar' ? 'am start -W -a android.settings.SETTINGS' : `am start -W -n ${AYAR.uygulama}/${AYAR.etkinlik}`;
  while (Date.now() < son && canli()) {
    tur++; kabuk(ac); await bekle(8); yaz(kip, tur, 'ana ekrana'); kabuk('input keyevent KEYCODE_HOME'); await bekle(6); yaz(kip, tur, 'döndü');
  }
}
await bekle(3);
yaz('BİTTİ', kip, 'tur', tur, canli() ? 'simülatör ayakta' : 'SİMÜLATÖR KAPANDI');
