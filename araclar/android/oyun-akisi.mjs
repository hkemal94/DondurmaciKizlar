// Oyunun kendi akışı, oyuncu gibi (25 Aralık 2026): yeni oyun, güne başla, ilk müşterinin külahı parmakla hazırlanır (altlık, küvete
// basılı tut, servis), para kasaya girer; geri tuşu tezgahtan dükkâna, dükkândan molaya döner; uygulama kapatılıp uçak modunda açılınca
// "Devam et" ile sürer; telefon öbür yana dönünce oyun da döner; geri tuşu → "Çıkmak istiyor musun?" → "Evet" uygulamayı kapatır.
// Simülatör İngilizce olduğu için oyun İngilizce açılır. Dokunuşlar ekrana; oyunun sayfası yalnız okunur (yazısından bulunan düğmeye bir işaret konur). Küvetin yerini oyunun kendi eğitim eli gösterir.
import AYAR from './deneme-ayari.mjs';
import { adb, bekle, kabuk } from './ortak.mjs';

const varMi = (secici) => `!!document.querySelector(${JSON.stringify(secici)})`;
const SAHNE_SN = 240; // simülatörde ekran kartı yok, 3B sahneyi işlemci çizer
const EKRAN_SN = 60;
const para = `Number(document.querySelector('.para-sayi')?.textContent ?? NaN)`;
const EL = '.egitim-el';
const KUVETTE = `${EL}.basiliTut`;
const CIKIS = '.cikis-sorusu [data-cikis-evet]';
const TEZGAHTA = '[data-egitim="servis"]';
const DUKKANDA = '[data-egitim="tezgah"]';
const kayit = `JSON.parse(localStorage.getItem('dondurmaci-kizlar-kayit-1') ?? 'null')`;

export default async function oyunAkisi(d, { ucak, ozet }) {
  const adim = async (ad, is) => {
    const once = d.hatalar.length;
    await is();
    d.gunlukBak();
    ozet.push([ad, d.hatalar.length === once ? 'temiz' : 'HATA']);
  };
  let s;
  await adim('Hakkında ekranı ve geri tuşu', async () => {
    await d.ac('4-oyun', 20);
    s = await d.sayfa();
    await geriTusu(s, CIKIS);
    await geriTusu(s, '.acilis-oyna', CIKIS); // ikinci geri soruyu kapatır, oyun açık kalır
    await bas(s, await yazili(s, 'Settings', '.acilis button'), '#ayarlar-hakkinda');
    if (await s.oku(`document.querySelector('.ayarlar').textContent.includes('iPhone')`)) throw new Error("Ayarlar'da web'e özgü iPhone notu görünüyor");
    await s.oku(`document.querySelector('#ayarlar-hakkinda').scrollIntoView({ block: 'center' }); 1`);
    await bas(s, '#ayarlar-hakkinda', '.hakkinda-sayfa');
    await s.cizildi();
    d.goruntu('4-hakkinda');
    const surum = await s.oku(`document.querySelector('[data-deneme="surum-numarasi"]')?.textContent`);
    const paket = /versionName=([\d.]+)/.exec(kabuk(`dumpsys package ${AYAR.uygulama}`))?.[1];
    if (!surum || (surum !== paket && `${surum}.0` !== paket)) throw new Error(`Hakkında'da sürüm "${surum}", pakette "${paket}"`);
    console.log(`Hakkında'da sürüm ${surum}, pakette ${paket}`);
    await geriTusu(s, '#ayarlar-hakkinda', '.hakkinda-sayfa');
    await geriTusu(s, '.acilis-oyna', '.ayarlar');
  });
  await adim('Yeni oyun, bir dondurma, servis; geri tuşu', () => dondurma(d, s));
  await adim('Kapat, uçak modunda aç, devam et', async () => {
    // Tarayıcı kaydı diske birkaç saniye sonra yazar; oyuncu gibi önce ana ekrana çıkılır.
    const once = await s.oku(kayit);
    kabuk('input keyevent KEYCODE_HOME');
    await bekle(12);
    s.kapat();
    d.gunlukBak(); // açılış günlüğü siler
    await ucak(true);
    await d.ac('5-devam', 20);
    s = await d.sayfa();
    await devam(d, s, once);
    kabuk('input keyevent KEYCODE_HOME'); // çizim dursun; tezgah ekranda uzun kalınca simülatörün çizicisi çöküyor (RenderThread)
    await bekle(5);
    s.kapat();
    await ucak(false);
  });
  await adim('Telefon iki yana da döner', () => dondur(d));
  await adim('Çıkış: geri tuşu, "Evet" uygulamayı kapatır', () => cikis(d));
}

async function dondurma(d, s) {
  await guneBasla(d, s, 'New game');
  if ((await s.oku(para)) !== 0) throw new Error(`mağaza paketinde oyun 0 parayla başlamadı: ${await s.oku(para)}`);
  // İlk müşteri tezgaha gelince kamera yaklaşır, eğitim eli külahı gösterir. Eğitimde saat ve sabır durur.
  if (!(await s.olana(varMi('[data-egitim="altlik-kulah"]'), SAHNE_SN))) throw new Error('ilk müşteri tezgaha gelmedi');
  await s.cizildi();
  d.goruntu('4-tezgah');
  await geriTusu(s, DUKKANDA, TEZGAHTA);
  await geriTusu(s, '.duraklat-menu');
  await s.cizildi();
  d.goruntu('4-mola');
  await geriTusu(s, DUKKANDA, '.duraklat-menu');
  await bas(s, DUKKANDA, '[data-egitim="altlik-kulah"]');
  await bas(s, '[data-egitim="altlik-kulah"]', KUVETTE);
  // Kamera yerine oturana kadar el de küvetle birlikte kayar
  let yer = null;
  for (let i = 0; i < 40; i++) {
    const y = await s.oku(`(() => { const e = document.querySelector('${KUVETTE}'); if (!e || getComputedStyle(e).opacity < 0.9) return null; const r = e.getBoundingClientRect(); return [r.x, r.y]; })()`, 60);
    if (y && yer && Math.hypot(y[0] - yer[0], y[1] - yer[1]) < 1) break;
    yer = y;
    await bekle(1.5);
  }
  if (!yer) throw new Error('eğitim eli küveti göstermedi');
  await s.surukle(yer, yer, 800); // küvete basılı tut, bırak
  if (!(await s.olana(`document.querySelector('${TEZGAHTA}')?.disabled === false && !${varMi(KUVETTE)}`, EKRAN_SN))) {
    d.goruntu('4-top-yok');
    throw new Error(`küvete basılı tutunca top konmadı (${JSON.stringify(yer)})`);
  }
  await s.cizildi();
  d.goruntu('4-dondurma');
  if (!(await s.dokunOlana(TEZGAHTA, `${para} > 0`, EKRAN_SN))) throw new Error('servisten sonra para gelmedi');
  await s.cizildi();
  d.goruntu('4-servis');
  console.log(`bir dondurma servis edildi, kasada ${await s.oku(para)}`);
}

// Açılıştaki büyük düğme → sahne → "Güne başla"
async function guneBasla(d, s, yazi) {
  const dugme = await yazili(s, yazi, '.acilis-oyna');
  const once = Date.now();
  await bas(s, dugme, '.menu-seridi');
  const basla = await yazili(s, 'Start the day');
  const kare = await s.oku('new Promise((r) => { const a = performance.now(); let n = 5; const k = () => (n-- ? requestAnimationFrame(k) : r((performance.now() - a) / 5)); requestAnimationFrame(k); })', 120);
  console.log(`dükkân ${Math.round((Date.now() - once) / 1000)} sn'de geldi, kare ${Math.round(kare)} ms (simülatör işlemciyle çiziyor; telefonun hızı değil)`);
  await s.cizildi();
  d.goruntu(yazi === 'New game' ? '4-sabah' : '5-sabah');
  if (!(await s.dokunOlana(basla, `!${varMi(basla)} && ${varMi('.duraklat-dugme')}`, EKRAN_SN))) throw new Error('"Güne başla" günü başlatmadı');
}

// Yarım kalan gün sabahki hâline döner (belge 0.35): aynı gün, sabahki para; görülen eğitim saklanır, el bir daha çıkmaz.
async function devam(d, s, once) {
  const simdi = await s.oku(kayit);
  if (!simdi || simdi.gun !== once.gun || simdi.oyuncuId !== once.oyuncuId || !simdi.egitimGoruldu?.includes('ilkSiparis')) throw new Error('kapatıp açınca kayıt durmuyor');
  await guneBasla(d, s, 'Continue');
  if ((await s.oku(para)) !== 0) throw new Error('yarım kalan gün sabahki parayla başlamadı');
  if (!(await s.olana(varMi(TEZGAHTA), SAHNE_SN))) throw new Error('kapatıp açınca müşteri tezgaha gelmedi');
  if (await s.oku(varMi('[data-egitim="altlik-kulah"]') + ` && ${varMi(KUVETTE)}`)) throw new Error('görülen eğitim yeniden çıktı');
  await s.cizildi();
  d.goruntu('5-tezgah');
}

// Android'in ekran yönü: 1 ve 3 iki yatay yön. Telefon simülatörde çevrilir; oyun hiç dik kalmaz.
async function dondur(d) {
  await d.ac('6-donus', 20);
  const s = await d.sayfa();
  const yon = () => Number(/mCurrentRotation=ROTATION_(\d+)|mRotation=(\d)/.exec(kabuk('dumpsys window displays'))?.slice(1).find(Boolean) ?? NaN);
  const gorulen = new Set([yon()]);
  for (let i = 0; i < 4; i++) {
    adb('emu', 'rotate');
    await bekle(8);
    if (!(await s.olana('innerWidth > innerHeight', 30))) throw new Error('telefon çevrilince oyun yatay kalmadı');
    const y = yon();
    if (!gorulen.has(y)) {
      gorulen.add(y);
      await s.cizildi();
      d.goruntu(`6-yon-${y}`);
    }
  }
  s.kapat();
  console.log(`görülen ekran yönleri: ${[...gorulen].join(', ')}`);
  if (gorulen.size !== 2) throw new Error(`oyun iki yatay yöne dönmedi: ${[...gorulen]}`);
}

async function cikis(d) {
  await d.ac('7-cikis', 20);
  const s = await d.sayfa();
  await geriTusu(s, CIKIS);
  await s.cizildi();
  d.goruntu('7-cikis-sorusu');
  // Açık ekranın kaydı. "source=" satırları Android'in eski yön istekleri günlüğüdür (kapanmış ekranları da yazar), sayılmaz.
  const kayitli = () => kabuk('dumpsys activity activities').split('\n').filter((x) => !x.includes('source=') && new RegExp(`ActivityRecord\\{[^}]*${AYAR.uygulama.replaceAll('.', '\\.')}/`).test(x));
  if (!kayitli().length) throw new Error('açık oyunun kaydı bulunamadı; çıkış denetimi boşa çalışıyor');
  const acik = () => new RegExp(`(topResumedActivity|ResumedActivity).*${AYAR.uygulama.replaceAll('.', '\\.')}/`).test(kabuk('dumpsys activity activities'));
  if (!acik()) throw new Error('oyun önde görünmüyor; çıkış denetimi boşa çalışıyor');
  if (!(await s.dokunOlana(CIKIS, () => !acik(), 15))) throw new Error('"Evet"ten sonra uygulama kapanmadı');
  s.kapat();
  for (let i = 0; i < 30 && kayitli().length; i++) await bekle(2);
  d.goruntu('7-cikis-sonrasi');
  if (kayitli().length) console.log(kayitli().join('\n'));
  if (kayitli().length) throw new Error('"Evet"ten sonra uygulamanın ekranı arkada açık kaldı');
}

// Düğmeyi üstündeki yazıdan bulur, seçicisini verir.
async function yazili(s, yazi, icinde = 'button') {
  const ad = yazi.replaceAll(' ', '-');
  const bul = `(() => { const b = [...document.querySelectorAll(${JSON.stringify(icinde)})].find((x) => x.textContent.trim().startsWith(${JSON.stringify(yazi)})); b?.setAttribute('data-bot', '${ad}'); return !!b; })()`;
  if (!(await s.olana(bul, SAHNE_SN))) throw new Error(`düğme gelmedi: ${yazi}`);
  return `[data-bot="${ad}"]`;
}

// Düğmeye basar, beklenen ekran gelene kadar bekler.
async function bas(s, dugme, gelen) {
  if (!(await s.olana(varMi(dugme), EKRAN_SN))) throw new Error(`düğme gelmedi: ${dugme}`);
  await bekle(0.5);
  if (!(await s.dokunOlana(dugme, varMi(gelen), EKRAN_SN))) throw new Error(`"${dugme}" düğmesinden sonra ekran gelmedi: ${gelen}`);
}

// Telefonun geri tuşu. `giden`: kapanması gereken pencere.
async function geriTusu(s, gelen, giden) {
  kabuk('input keyevent 4');
  if (!(await s.olana(`${varMi(gelen)}${giden ? ` && !${varMi(giden)}` : ''}`, EKRAN_SN))) throw new Error(`geri tuşu çalışmadı, gelmeyen ekran: ${gelen}`);
}
