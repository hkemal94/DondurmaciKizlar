// GEÇİCİ ölçüm: node olcum-gecici.mjs <serit|ev|algilayici> <dakika>
import AYAR from './deneme-ayari.mjs';
import { adb, bekle, denemeKur, emulatorDursun, kabuk } from './ortak.mjs';
const [, , kip, dk] = process.argv; const d = denemeKur(AYAR, `cikti-${kip}`); const son = Date.now() + dk * 60000;
const yaz = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const canli = () => { try { return adb('get-state').includes('device'); } catch { return false; } };
kabuk(`wm size ${AYAR.ekran.boy}; wm density ${AYAR.ekran.sikilik}`);
if (kip !== 'ev0') await emulatorDursun();
let tur = 0;
if (kip === 'serit') {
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
