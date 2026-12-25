// Oyunu tarayıcıda telefon boyunda dener (23 Aralık 2026 hata avı; örnek kart oyunundaki denetim). Gerçek telefonun yerine geçmez.
// Bakılanlar: ilk sipariş dokunarak baştan sona; elde yarım dondurma ya da biten malzemeyle kapanışta gün biter; eğitim yeniden
// açıkken waffle ve içecek gününde saat akar; molada ve arka planda waffle, saat ve sabır durur; başka dükkâna geçince eski haber
// kalmaz; malzemesi biten müşteri yıldızsız gider; yarım gün sabaha döner; arka plandan dönünce mola; kaydetmeyen tarayıcıda uyarı; giden müşteri ekran kartında iz bırakmaz; paneller her telefon boyunda ekranın içinde; saklama yasakken ve bozuk kayıtla oyun açılır; geri tuşu; giden müşterinin tepsisi boşalır; inmeyen model bir kez yeniden denenir; eski tarayıcıda uyarı sayfası; "İpucunu geç" düğmelere binmez; eşya, model ve öbür görseller bulunur; konsolda hata yok.
// Çalıştırma: npx vite --port 5173, node araclar/tarayici-denetimi.cjs   (ADRES=… başka adres, CIKTI=klasör görüntü kaydeder)
// Oyunun durumuna kaynak dosyadan baktığı için yeni açılmış geliştirme sunucusunda çalışır (dosya değişince sunucu yeniden açılır). Playwright bu depoda kurulu
// değildir; bilgisayarda kurulu olanı kullanır (NODE_PATH=$(npm root -g)).
const { chromium } = require('playwright');
const { readdirSync, statSync } = require('node:fs');
const { join, relative } = require('node:path');
const ADRES = process.env.ADRES || 'http://localhost:5173/';
const CIKTI = process.env.CIKTI;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const hatalar = [];
  let bakilan = 0;
  const bekle = (kosul, yazi) => {
    bakilan++;
    if (!kosul) hatalar.push(yazi);
  };
  const ac = async ({ boy = [844, 390], kayit, once, yolla, dil = 'tr', yaziBoyu = 'normal' } = {}) => {
    const c = await b.newContext({ viewport: { width: boy[0], height: boy[1] }, hasTouch: true, isMobile: true, locale: 'tr-TR' });
    await c.addInitScript(([k, dil, yaziBoyu]) => {
      let gizli = false;
      Object.defineProperty(document, 'hidden', { get: () => gizli });
      Object.defineProperty(document, 'visibilityState', { get: () => (gizli ? 'hidden' : 'visible') });
      window.arkaPlan = (g) => {
        gizli = g;
        document.dispatchEvent(new Event('visibilitychange'));
      };
      try {
        if (sessionStorage.getItem('kuruldu')) return;
        sessionStorage.setItem('kuruldu', '1');
        localStorage.setItem('dondurmaci-kizlar-ekran', JSON.stringify({ grafik: 'dusuk', yaziBoyu }));
        localStorage.setItem('dondurmaci-kizlar-dil', dil);
        if (k !== null) localStorage.setItem('dondurmaci-kizlar-kayit-1', k);
      } catch {
        // saklama yasak denemesi
      }
    }, [kayit ?? null, dil, yaziBoyu]);
    if (once) await c.addInitScript(once);
    if (yolla) await yolla(c);
    const p = await c.newPage();
    p.on('pageerror', (e) => hatalar.push(`sayfa hatası: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && hatalar.push(`konsol: ${m.text()}`));
    p.on('response', (r) => r.status() >= 400 && hatalar.push(`bulunamadı: ${r.url()}`));
    await p.goto(ADRES);
    await p.waitForSelector('.acilis', { timeout: 20000 }).catch(() => hatalar.push('açılış ekranı gelmedi'));
    return p;
  };
  // Oyunun içindeki aynı durum dosyası; kod "D" ile yazılır
  const oyun = (p, kod) => p.evaluate(`(async () => { const D = await import('/src/oyun/durum.ts'); const bekle = (f, ms = 30000) => new Promise((r) => { const t = performance.now(); const z = setInterval(() => { const d = f(); if (d || performance.now() - t > ms) { clearInterval(z); r(!!d); } }, 50); }); const ilerlet = (n) => { for (let i = 0; i < n && !D.durumuOku().gunSonu; i++) D.zamanIlerlet(1000); }; ${kod} })()`);
  const cek = (p, ad) => (CIKTI ? p.screenshot({ path: join(CIKTI, `${ad}.png`) }) : null);
  const deneme = 'D.denemeDukkani(); D.guneBasla();';

  // 1. İlk sipariş parmakla: Yeni oyun → Güne başla → Külah → küvete basılı tut → Servis et
  {
    const p = await ac();
    await p.locator('.acilis-oyna').click();
    await p.locator('.sag-dugmeler .dugme-servis').click();
    bekle(await oyun(p, "return bekle(() => D.durumuOku().kamera === 'tezgah')"), 'ilk müşteri gelmedi');
    await p.waitForTimeout(1500);
    await p.locator('[data-egitim="altlik-kulah"]').click();
    await p.waitForTimeout(800);
    const el = await p.evaluate(() => document.querySelector('.egitim-el').getBoundingClientRect().toJSON());
    await p.mouse.move(el.left, el.top);
    await p.mouse.down();
    await p.waitForTimeout(400);
    await p.mouse.up();
    bekle((await oyun(p, 'return D.durumuOku().toplar.length')) === 1, 'küvete basılı tutunca top gelmedi');
    await p.locator('[data-egitim="servis"]').click();
    bekle((await oyun(p, 'return D.durumuOku().gunluk.musteri')) === 1, 'ilk müşteriye servis edilemedi');
    await p.context().close();
  }
  // 2. Müşteri yokken seçilmiş altlık ve konmuş topla kapanış: gün yine biter, top küvete döner
  {
    const p = await ac();
    const s = await oyun(p, `D.yeniOyun(); D.egitimiAtla(); D.guneBasla(); D.kameraSec('tezgah'); D.altlikSec('kulah'); D.kuveteBas(0); D.birak();
      const once = D.durumuOku().stok['dondurma.0']; ilerlet(3000); const d = D.durumuOku(); return { bitti: d.gunSonu, saat: D.saatYazisi(), once, sonra: d.stok['dondurma.0'] };`);
    await p.waitForTimeout(500);
    await cek(p, 'yarim-dondurmayla-kapanis');
    bekle(s.bitti, `elde yarım dondurma varken gün bitmedi (saat ${s.saat})`);
    bekle(!s.bitti || s.sonra === s.once + 1, 'verilmeyen top küvete dönmedi');
    await p.context().close();
  }
  // 3. Öndekinin istediği çeşit bitti ve dükkân kapandı: müşteri cezasız gider, gün biter
  {
    const p = await ac();
    const s = await oyun(p, `D.yeniOyun(); D.egitimiAtla(); D.guneBasla(); await bekle(() => D.ondekiMusteri());
      const m = D.ondekiMusteri(); D.durumuOku().stok['dondurma.' + m.siparis.kuvetler[0]] = 0; D.durumuOku().dakika = 5000; ilerlet(600);
      const d = D.durumuOku(); return { bitti: d.gunSonu, puan: d.gunluk.puanlar.filter((x) => x === 0).length };`);
    bekle(s.bitti, 'istediği çeşit biten müşteri kapanıştan sonra sonsuza dek bekliyor');
    bekle(s.puan === 0, 'kapanıştan sonra giden müşteri sıfır yıldız verdi');
    await p.context().close();
  }
  // 4. "Eğitimi yeniden göster" açıkken makine istasyonunda gün akar
  for (const ist of ['waffle', 'icecek']) {
    const p = await ac();
    const s = await oyun(p, `D.denemeDukkani(); D.egitimiYenidenGoster(); D.guneBasla(); D.istasyonSec('${ist}'); D.istasyonlaBasla();
      await bekle(() => D.durumuOku().musteriler.length); const once = D.durumuOku().dakika; ilerlet(60); return D.durumuOku().dakika - once;`);
    bekle(s > 0, `eğitim yeniden açıkken ${ist} gününde saat durdu`);
    await p.context().close();
  }
  // 5. Waffle pişerken mola ve arka plan: pişme, saat ve sabır durur
  for (const nasil of ['mola', 'arka plan']) {
    const p = await ac();
    const git = nasil === 'mola' ? 'D.duraklat()' : 'window.arkaPlan(true)';
    const don = nasil === 'mola' ? 'D.devamEt()' : 'window.arkaPlan(false)';
    const s = await oyun(p, `${deneme} D.istasyonSec('waffle'); D.istasyonlaBasla(); await bekle(() => D.durumuOku().sabirMusteri !== null, 60000);
      D.makineBas(); await new Promise((r) => setTimeout(r, 400)); D.birak(); const olc = () => ({ pisme: D.pismeOrani(performance.now()), dakika: D.durumuOku().dakika });
      const once = olc(); ${git}; await new Promise((r) => setTimeout(r, 5000)); ${don}; return { once, sonra: olc() };`);
    bekle(s.sonra.pisme - s.once.pisme < 0.1, `${nasil}: waffle pişmeye devam etti (${s.once.pisme.toFixed(2)} → ${s.sonra.pisme.toFixed(2)})`);
    bekle(s.sonra.dakika - s.once.dakika <= 5, `${nasil}: saat ${s.sonra.dakika - s.once.dakika} dakika ilerledi`);
    await p.context().close();
  }
  // 6. Çıkıp yeni oyun açınca önceki dükkânın haberi şeritte geçmez
  {
    const p = await ac();
    const s = await oyun(p, "D.denemeDukkani(); D.haberVer('haber.sikildi'); D.anaSayfayaDon(); D.yeniOyun(); return D.durumuOku().haberler.map((h) => h.anahtar)");
    bekle(s.length === 0, `yeni oyunda eski dükkânın haberi: ${s}`);
    await p.context().close();
  }
  // 7. Saklama yasak: oyun açılır ve ilk gün oynanır
  {
    const p = await ac({ once: () => ['localStorage', 'sessionStorage', 'indexedDB'].forEach((a) => Object.defineProperty(window, a, { configurable: true, get() { throw new DOMException('Access is denied', 'SecurityError'); } })) });
    await p.locator('.acilis-oyna').click({ timeout: 5000 }).catch(() => {});
    await p.locator('.sag-dugmeler .dugme-servis').click({ timeout: 5000 }).catch(() => {});
    bekle(await oyun(p, 'return bekle(() => D.durumuOku().musteriler.length)').catch(() => false), 'saklama yasakken gün başlamadı');
    await p.context().close();
  }
  // 8. Bozuk ve eksik kayıtlar: oyun açılır, ekranda "NaN" yok, gün başlar
  for (const kayit of ['{', 'null', '[]', '{}', '{"gun":"x","para":null,"memnuniyetler":[null,"a",5],"yerlesim":[null,{}],"yardimcilar":[null,{}],"tezgahParcalari":[null],"stok":7,"exp":"x"}', '{"gun":-3,"para":-50,"vitrin":[99],"acikCesitler":[99],"parseller":"x","calisan":null,"gunSonu":true,"satislar":"x"}', '{"gun":2.5,"para":10.5,"gorunus":7,"tezgah":{"c":99,"r":99,"boy":99},"hedefler":1,"havaPlani":{"sabah":"kar"}}']) {
    const p = await ac({ kayit });
    await p.locator('.acilis-oyna').click({ timeout: 5000 }).catch(() => {});
    const s = await oyun(p, "D.guneBasla(); const d = D.durumuOku(); return { gun: d.gun, para: d.para, puan: D.ortalamaMemnuniyet(), hazirlik: d.hazirlik }").catch((e) => ({ hata: e.message }));
    const yazi = await p.locator('.arayuz').innerText().catch(() => '');
    bekle(!s.hata && Number.isInteger(s.gun) && s.gun >= 1 && Number.isInteger(s.para) && s.para >= 0 && (s.puan === null || Number.isFinite(s.puan)) && !s.hazirlik && !/NaN|undefined/.test(yazi), `bozuk kayıt ${kayit.slice(0, 40)}: ${JSON.stringify(s)}`);
    await p.context().close();
  }
  // 9. Geri tuşu: oyun → mola → oyun; açılışta çıkış sorusu
  {
    const p = await ac();
    await p.locator('.acilis-oyna').click();
    await p.goBack();
    bekle(await p.locator('.duraklat-menu').isVisible(), 'geri tuşu mola menüsünü açmadı');
    await p.goBack();
    await p.waitForTimeout(200);
    bekle(!(await p.locator('.duraklat-menu').count()), 'geri tuşu mola menüsünü kapatmadı');
    await oyun(p, 'D.anaSayfayaDon()');
    await p.goBack();
    bekle(await p.locator('.cikis-sorusu').isVisible(), 'açılışta geri tuşu çıkış sorusunu açmadı');
    await p.context().close();
  }
  // 10. Eşya görselleri ve bütün modeller, görseller okunur
  {
    const p = await ac();
    const kok = join(__dirname, '..', 'public');
    const gez = (k) => readdirSync(k).flatMap((a) => (statSync(join(k, a)).isDirectory() ? gez(join(k, a)) : [relative(kok, join(k, a))]));
    const s = await p.evaluate(async (dosyalar) => {
      const { ESYALAR } = await import('/src/oyun/dekorasyon.ts');
      const kotu = [];
      const resimler = [...new Set([...ESYALAR.map((e) => `gorseller/esyalar/${e.id}.webp`), ...dosyalar.filter((d) => /\.(png|webp|jpg|svg)$/.test(d))])];
      for (const r of resimler) await new Promise((bitti) => { const i = new Image(); i.onload = () => { if (!i.naturalWidth) kotu.push(r); bitti(); }; i.onerror = () => { kotu.push(r); bitti(); }; i.src = r; });
      for (const d of dosyalar.filter((x) => /\.(glb|gltf)$/.test(x))) { const y = await fetch(d); const bas = new TextDecoder().decode((await y.arrayBuffer()).slice(0, 4)); if (!y.ok || (d.endsWith('.glb') && bas !== 'glTF')) kotu.push(d); }
      return { kotu, sayi: resimler.length };
    }, gez(kok));
    bekle(s.kotu.length === 0 && s.sayi > 0, `açılmayan görsel ya da model: ${s.kotu}`);
    await p.context().close();
  }
  // 11. Uzun oyun: gelip giden müşteriler ekran kartında doku biriktirmez
  {
    const p = await ac({ once: () => {
      window.doku = 0;
      const g = WebGL2RenderingContext.prototype;
      const [ac, sil] = [g.createTexture, g.deleteTexture];
      g.createTexture = function () { window.doku++; return ac.call(this); };
      g.deleteTexture = function (d) { if (d) window.doku--; return sil.call(this, d); };
    } });
    await p.waitForTimeout(3000);
    const s = await oyun(p, `D.denemeDukkani(); D.guneBasla(); D.istasyonSec('dondurma'); D.istasyonlaBasla();
      const tur = async (n) => { while (n > 0) { D.durumuOku().sonrakiGelis = 0; D.musteriDongusu(performance.now() + 1e6); await new Promise((r) => setTimeout(r, 250)); const l = D.durumuOku().musteriler; if (l.length > 4) { D.musteriyiKaldir(l[0].id); n--; } } return window.doku; };
      const once = await tur(15); return { once, sonra: await tur(20) };`);
    bekle(s.sonra - s.once < 60, `yirmi müşteri gelip gidince ${s.sonra - s.once} doku kaldı`);
    await p.context().close();
  }
  // 12. Yatay ve dik telefon, dar ekran, iki dil, büyük yazı: panellerin düğmeleri ekranda, haber şeridi saate ve jetona binmez
  for (const boy of [[640, 360], [844, 390], [915, 412], [360, 640], [390, 844]])
    for (const [dil, yaziBoyu] of [['tr', 'normal'], ['tr', 'buyuk'], ['en', 'buyuk']]) {
      const ad = `${boy.join('x')} ${dil} ${yaziBoyu}`;
      const p = await ac({ boy, dil, yaziBoyu });
      const bak = async (ekran) => {
        await p.waitForTimeout(500);
        await cek(p, `${ekran}-${ad.replace(/ /g, '-')}`);
        const s = await p.evaluate(() => {
          const kutu = (e) => e.getBoundingClientRect();
          const kotu = [];
          for (const e of document.querySelectorAll('.arayuz button')) {
            let kayar = false;
            for (let a = e.parentElement; a; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflow) && (a.scrollHeight > a.clientHeight + 1 || a.scrollWidth > a.clientWidth + 1) && a.className !== 'gun-sonu-zemin') kayar = true;
            const r = kutu(e);
            // Kayan listenin içindekiler sayılmaz; "Tamam" ve sekmeler her zaman ekranda olmalı
            if (!kayar && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)) kotu.push(`"${(e.innerText || e.ariaLabel || '').slice(0, 20)}" ekranın dışında`);
          }
          const serit = document.querySelector('.haber-seridi');
          if (serit) for (const e of document.querySelectorAll('.gun-saat, .ust-bilgi')) { const a = kutu(serit), c = kutu(e); if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1) kotu.push('haber şeridi üst kutulara biniyor'); }
          return kotu;
        });
        bekle(s.length === 0, `${ad}, ${ekran}: ${s.join(', ')}`);
      };
      await p.locator('.acilis-ikili button').first().click();
      await bak('yenilikler');
      bekle(await p.locator('.yenilikler-ekrani h2').evaluate((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }), `${ad}: Yenilikler penceresinin başı ekranın dışında`);
      await p.goBack();
      await oyun(p, 'D.denemeDukkani()');
      await bak('dukkan');
      await p.locator('.menu-seridi > button').nth(3).click({ timeout: 5000 }).catch(() => hatalar.push(`${ad}: düğmeye dokunulamadı`));
      await bak('magaza');
      await p.locator('.gelistir .gel-sekmeler button').nth(3).click({ timeout: 5000 }).catch(() => hatalar.push(`${ad}: düğmeye dokunulamadı`));
      await bak('gorunus');
      await p.goBack();
      for (const [grup, is, ekran] of [[1, 1, 'yetenekler'], [2, 1, 'stok']]) {
        await p.locator('.menu-seridi > button').nth(grup).click();
        await p.locator('.menu-alt button').nth(is).click();
        await bak(ekran);
        await p.goBack();
      }
      await p.context().close();
    }
  // 13. Dükkân açıkken malzemesi biten siparişin müşterisi yıldız vermeden gider
  {
    const p = await ac();
    const s = await oyun(p, `D.yeniOyun(); D.egitimiAtla(); D.guneBasla(); await bekle(() => D.durumuOku().sabirMusteri !== null);
      const m = D.ondekiMusteri(); D.durumuOku().stok['dondurma.' + m.siparis.kuvetler[0]] = 0; await new Promise((r) => setTimeout(r, 3000));
      const d = D.durumuOku(); return { acik: d.acik, puan: d.gunluk.puanlar.length, yorum: d.yorumlar.length, duruyor: d.musteriler.some((x) => x.id === m.id && x.hal === 'sirada'), haber: d.haberler.some((h) => h.anahtar === 'haber.malzemeBitti') };`);
    bekle(s.acik && s.puan === 0 && s.yorum === 0 && !s.duruyor && s.haber, `malzemesi biten sipariş cezasız gitmedi: ${JSON.stringify(s)}`);
    await p.context().close();
  }
  // 14. Yarım gün: Çıkış ve sayfa yenileme aynı; para, exp, stok, hediye sabahki hâline döner, sabahın alışverişi ve görülen eğitim kalır
  for (const nasil of ['Çıkış', 'yenileme']) {
    const p = await ac();
    const ozet = '(() => { const d = D.durumuOku(); return JSON.stringify([d.gun, d.para, d.exp, d.stok, d.depo, d.memnuniyetler, d.gedikliler, d.enIyiOrtalama]); })()';
    const sabah = await oyun(p, `D.yeniOyun(); D.egitimiAtla(); D.expEkle(500, 500); D.esyaAl('saksi'); D.guneBasla(); const o = ${ozet}; await bekle(() => D.durumuOku().sabirMusteri !== null);
      D.kameraSec('tezgah'); D.altlikSec('kulah'); D.kuveteBas(0); D.birak(); D.expEkle(3000, 3000); D.egitimiYenidenGoster(); D.egitimGor('susleme'); return o;`);
    if (nasil === 'Çıkış') {
      await p.locator('.duraklat-dugme').click();
      await p.locator('.duraklat-menu .dugme').last().click();
      await p.waitForTimeout(300);
      await cek(p, 'cikis-onayi');
      const onay = p.locator('.cikis-sorusu');
      bekle(await onay.isVisible(), 'gün ortasında Çıkış sormadan çıktı');
      if (await onay.isVisible()) {
        await onay.locator('.dugme-yeni-gun').click();
        bekle(await p.locator('.duraklat-menu').isVisible(), 'çıkış sorusunda Hayır molaya dönmedi');
        await p.locator('.duraklat-menu .dugme').last().click();
        await onay.locator('.dugme').first().click();
      }
    } else await p.reload();
    await p.locator('.acilis-oyna').click();
    const s = await oyun(p, `return { ozet: ${ozet}, egitim: D.durumuOku().egitimGoruldu, hazirlik: D.durumuOku().hazirlik }`);
    bekle(s.ozet === sabah, `yarım gün, ${nasil}: sabah ${sabah}, sonra ${s.ozet}`);
    bekle(s.hazirlik && s.egitim.includes('susleme'), `yarım gün, ${nasil}: görülen eğitim unutuldu`);
    await p.context().close();
  }
  // 15. Arka plandan dönünce mola menüsü: yalnız gün akarken; açılışta, sabah, eğitimde ve gün sonunda gelmez
  {
    const p = await ac();
    const gitGel = async () => {
      await p.evaluate(() => window.arkaPlan(true));
      await p.waitForTimeout(300);
      await p.evaluate(() => window.arkaPlan(false));
      await p.waitForTimeout(300);
      return (await p.locator('.duraklat-menu').count()) > 0;
    };
    bekle(!(await gitGel()), 'arka plandan dönünce açılışta mola menüsü geldi');
    await oyun(p, 'D.yeniOyun()');
    bekle(!(await gitGel()), 'arka plandan dönünce sabah mola menüsü geldi');
    await oyun(p, 'D.guneBasla(); await bekle(() => D.durumuOku().sabirMusteri !== null)');
    bekle(!(await gitGel()), 'arka plandan dönünce eğitimde mola menüsü geldi');
    await oyun(p, "D.egitimiAtla(); D.kameraSec('tezgah'); D.altlikSec('kulah'); D.kuveteBas(0)");
    bekle(await gitGel(), 'arka plandan dönünce gün akarken mola menüsü gelmedi');
    await cek(p, 'arka-plandan-donus');
    bekle((await oyun(p, "const d = D.durumuOku(); return d.asama === 'kepceBos' && d.toplar.length === 0")), 'arkaya geçince kepçe elde kaldı');
    await oyun(p, "D.devamEt(); D.durumuOku().dakika = 5000; D.durumuOku().musteriler.length = 0; ilerlet(3000)");
    bekle(await oyun(p, 'return D.durumuOku().gunSonu') && !(await gitGel()), 'arka plandan dönünce gün sonunda mola menüsü geldi');
    await p.context().close();
  }
  // 16. Tarayıcı kaydetmiyorsa Çıkış önce uyarır
  for (const dil of ['tr', 'en']) {
    const p = await ac({ boy: [640, 360], dil, once: () => { Storage.prototype.setItem = () => { throw new DOMException('Quota', 'QuotaExceededError'); }; } });
    await oyun(p, 'D.yeniOyun(); D.duraklat()');
    await p.locator('.duraklat-menu .dugme').last().click();
    await p.waitForTimeout(300);
    await cek(p, `kayit-yok-${dil}`);
    bekle((await p.locator('.cikis-kayip').count()) === 1, 'tarayıcı kaydetmiyor, Çıkış uyarmadı');
    await p.context().close();
  }
  // 17. İki dondurmalı siparişin müşterisi ilk dondurma tepsideyken giderse (sıkılınca, malzeme bitince) tepsi boşalır, topu stoğa döner;
  // sıradakinin doğru siparişi doğru sayılır, tek hazırlanan dondurma iki dondurma parası getirmez
  for (const neden of ['sıkıldı', 'malzeme bitti'])
    for (const sonraki of ['tek', 'iki']) {
      const p = await ac();
      const s = await oyun(p, `D.yeniOyun(); D.egitimiAtla(); D.guneBasla(); const d = () => D.durumuOku(); const [a, b] = d().vitrin;
        const gelsin = async () => { d().sonrakiGelis = 0; D.musteriDongusu(performance.now() + 1e6); await bekle(() => D.ondekiMusteri() && d().sabirMusteri === D.ondekiMusteri().id); return D.ondekiMusteri(); };
        const hazirla = (altlik, c) => { D.altlikSec(altlik); D.kuveteBas(c); D.birak(); };
        const bir = { altlik: 'kulah', kuvetler: [a], susleme: [] }, iki = { altlik: 'kap', kuvetler: [b], susleme: [] };
        D.durumuOku().tepsiAcik = true; D.kameraSec('tezgah');
        const ilk = await gelsin(); ilk.siparis = { ...bir, ikinci: iki };
        const stokA = (d().stok['dondurma.' + a] = 10); hazirla('kulah', a); D.tepsiyeKoy(); const kondu = d().tepsi.length === 1;
        const stokB = d().stok['dondurma.' + b];
        if (${neden === 'sıkıldı'}) d().sabirBasi = -1e6; else d().stok['dondurma.' + b] = 0;
        const gitti = await bekle(() => d().musteriler.find((m) => m.id === ilk.id)?.hal !== 'sirada'); d().stok['dondurma.' + b] = stokB;
        const tepsi = d().tepsi.length, stokDondu = d().stok['dondurma.' + a] === stokA;
        const yeni = await gelsin(); yeni.siparis = ${sonraki === 'tek'} ? iki : { ...bir, ikinci: iki }; D.kameraSec('tezgah');
        const para = d().para; hazirla('kap', b); D.servisEt();
        return { kondu, gitti, tepsi, stokDondu, bildirim: d().bildirim.tur, para: d().para - para };`);
      const dogru = sonraki === 'tek' ? s.bildirim === 'para' && s.para > 0 : s.bildirim === 'ikiDondurma' && s.para === 0;
      bekle(s.kondu && s.gitti && s.tepsi === 0 && s.stokDondu && dogru, `giden müşterinin tepsisi (${neden}, sonraki sipariş ${sonraki}): ${JSON.stringify(s)}`);
      await p.context().close();
    }
  // 18. Model inemezse bir kez kendiliğinden yeniden denenir; ikincide inerse yerine gelir, inmezse denemek sürmez
  for (const yol of ['insanlar/kadin-casual', 'karakterler/aid-glasses'])
    for (const kesik of [1, 99]) {
      const onceki = hatalar.length;
      let istek = 0;
      const p = await ac({ yolla: (c) => c.route(`**/modeller/${yol}.glb`, (r) => (++istek <= kesik ? r.abort() : r.continue())) });
      const geldi = await p.evaluate(async () => (await import('/src/sahne/karakterler.ts')).karakterleriYukle().then(() => true, () => false));
      await p.waitForTimeout(4000);
      hatalar.length = onceki; // kesilen isteğin kendi konsol hatası beklenen
      bekle(istek === 2 && geldi === (kesik === 1), `${yol} ${kesik} kez inmeyince: ${istek} istek, geldi: ${geldi}`);
      await p.context().close();
    }
  // 19. "İpucunu geç" yakınlaştırma düğmelerine, günlük hedeflere ve üst kutulara binmez, ekrandan taşmaz
  for (const boy of [[568, 320], [640, 360], [844, 390], [320, 568]])
    for (const [dil, yaziBoyu] of [['tr', 'normal'], ['tr', 'buyuk'], ['en', 'buyuk']]) {
      const p = await ac({ boy, dil, yaziBoyu });
      await oyun(p, 'D.yeniOyun(); D.guneBasla(); await bekle(() => D.durumuOku().sabirMusteri !== null)');
      await p.waitForSelector('.egitim-gec', { timeout: 10000 }).catch(() => {});
      await p.waitForTimeout(500);
      for (const kamera of ['tezgah', 'dukkan']) {
        await oyun(p, `D.kameraSec('${kamera}')`);
        await p.waitForTimeout(500);
        await cek(p, `ipucunu-gec-${kamera}-${boy.join('x')}-${dil}-${yaziBoyu}`);
        const s = await p.evaluate(() => {
          const gec = document.querySelector('.egitim-gec');
          if (!gec) return ['düğme yok'];
          const a = gec.getBoundingClientRect();
          const kotu = [];
          if (a.left < 0 || a.top < 0 || a.right > innerWidth || a.bottom > innerHeight) kotu.push('ekranın dışında');
          for (const e of document.querySelectorAll('.arayuz button:not(.egitim-gec), .gunluk-hedefler, .gun-saat, .ust-bilgi, .haber-seridi')) {
            const b = e.getBoundingClientRect();
            if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) kotu.push(`"${e.ariaLabel || e.className}" üstüne biniyor`);
          }
          return kotu;
        });
        bekle(s.length === 0, `"İpucunu geç" ${boy.join('x')} ${dil} ${yaziBoyu} ${kamera}: ${s.join(', ')}`);
      }
      await p.context().close();
    }
  // 20. Ayarlar → Hakkında metinlerinde doldurulmamış "[Kemal: …]" satırı görünmez
  for (const dil of ['tr', 'en']) {
    const p = await ac({ dil });
    await p.locator('.acilis button', { hasText: dil === 'tr' ? 'Ayarlar' : 'Settings' }).click();
    await p.locator('.arayuz button', { hasText: dil === 'tr' ? 'Hakkında' : 'About' }).first().click();
    await p.locator('button', { hasText: dil === 'tr' ? 'Lisanslar ve emeği geçenler' : 'Licenses and credits' }).click();
    await p.waitForTimeout(300);
    await cek(p, `lisanslar-${dil}`);
    const yazi = await p.locator('.metin-govde').innerText();
    bekle(yazi.includes('Kems Company') && !yazi.includes('['), `Lisanslar'da (${dil}) doldurulmamış satır görünüyor`);
    await p.context().close();
  }
  // 21. Tarayıcı çok eskiyse (burada öyleymiş gibi yapılır) oyun yerine "Tarayıcını güncelle" sayfası çıkar, oyunun dilinde
  for (const [dil, baslik] of [['tr', 'Tarayıcını güncelle'], ['en', 'Update your browser']]) {
    const c = await b.newContext({ viewport: { width: 640, height: 360 }, locale: 'tr-TR' });
    await c.addInitScript((d) => { delete String.prototype.replaceAll; localStorage.setItem('dondurmaci-kizlar-dil', d); }, dil);
    const p = await c.newPage();
    await p.goto(ADRES).catch(() => {}); // sayfa açılırken uyarıya geçer
    await p.waitForURL('**/tarayici-guncelle.html', { timeout: 10000 }).catch(() => {});
    await cek(p, `eski-tarayici-${dil}`);
    bekle((await p.locator('h1').innerText().catch(() => '')) === baslik, `eski tarayıcıda uyarı sayfası gelmedi (${dil})`);
    await c.close();
  }
  await b.close();
  const tek = [...new Set(hatalar)];
  if (tek.length) {
    console.error(`${tek.length} hata:\n  ${tek.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`Tarayıcı denetimi temiz (${bakilan} kontrol)`);
})();
