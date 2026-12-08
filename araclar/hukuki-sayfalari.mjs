// Herkese açık hukuki sayfalar (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.29).
// src/hukuki/hukuki.json'dan public/gizlilik.html, public/kosullar.html, public/kvkk.html üretir: tek sayfa düz
// HTML, Türkçe ve İngilizce aynı sayfada, oyunun renkleri (mor, sarı, krem) ve oyunla gelen Poppins.
// Dış adrese istek yok. Oyun yayınlanınca https://hkemal94.github.io/DondurmaciKizlar/gizlilik.html gibi
// adreslerde açılır. Sayfalar elle düzenlenmez; oyun içindeki metinle aynı kaynaktan gelir.
// Çalıştırma: node araclar/hukuki-sayfalari.mjs            (sayfaları yeniden yazar)
//             node araclar/hukuki-sayfalari.mjs --denetle  (npm run build: sayfalar JSON'la aynı değilse durur)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERI = JSON.parse(readFileSync(join(KOK, 'src/hukuki/hukuki.json'), 'utf8'));
const denetle = process.argv.includes('--denetle');

const kacir = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const doldur = (s) => s.split('{veriSorumlusu}').join(VERI.veriSorumlusu).split('{destek}').join(VERI.destek);
// Metindeki https:// adresleri bağlantı olur.
const metin = (s) => kacir(doldur(s)).replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}" rel="noopener">${u}</a>`);

function bolum(dil, s) {
  const parcalar = [`<section lang="${dil}" id="${dil}">`, `<h1>${kacir(s.baslik)}</h1>`];
  if (s.taslak) parcalar.push(`<p class="taslak">${kacir(s.taslak)}</p>`);
  for (const b of s.bolumler) {
    parcalar.push(`<h2>${kacir(doldur(b.baslik))}</h2>`);
    for (const p of b.paragraflar) parcalar.push(`<p>${metin(p)}</p>`);
  }
  if (s.not) parcalar.push(`<p class="not">${metin(s.not)}</p>`);
  parcalar.push('</section>');
  return parcalar.join('\n');
}

// Yazı tipi oyunla gelen dosyalardan (public/yazitipi/), aynı adresten; internet gerekmez.
const yaziTipi = [400, 700]
  .flatMap((k) => [
    `@font-face { font-family: 'Poppins'; font-weight: ${k}; font-display: swap; src: url('yazitipi/poppins-latin-${k}-normal.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+2000-206F; }`,
    `@font-face { font-family: 'Poppins'; font-weight: ${k}; font-display: swap; src: url('yazitipi/poppins-latin-ext-${k}-normal.woff2') format('woff2'); unicode-range: U+0100-0130, U+0132-02FF; }`,
  ])
  .join('\n  ');

function sayfa(s) {
  return `<!doctype html>
<!-- Bu sayfa src/hukuki/hukuki.json'dan üretildi (araclar/hukuki-sayfalari.mjs); elle düzenlemeyin. -->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${kacir(s.tr.baslik)} · ${kacir(s.en.baslik)} · Dondurmacı Kızlar</title>
<link rel="icon" href="ikon/favicon.ico" sizes="48x48">
<style>
  ${yaziTipi}
  :root { --mor: #7a3fa8; --mor-koyu: #4e2470; --sari: #ffc928; --krem: #fbf1e3; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--krem); color: var(--mor-koyu); font-family: Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif; line-height: 1.55; }
  main { max-width: 680px; margin: 0 auto; padding: 20px 18px 40px; }
  nav { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 700; font-size: 14px; }
  nav a { color: var(--mor-koyu); background: #fff; border: 1.5px solid var(--mor-koyu); border-radius: 999px; padding: 4px 12px; text-decoration: none; }
  h1 { font-size: 24px; line-height: 1.25; margin: 22px 0 8px; color: var(--mor); }
  h2 { font-size: 16px; margin: 20px 0 4px; }
  p { margin: 0 0 8px; font-size: 15px; color: #3b2a4a; }
  a { color: var(--mor); word-break: break-word; }
  .taslak { display: inline-block; background: var(--sari); color: var(--mor-koyu); font-weight: 700; font-size: 13px; letter-spacing: 0.02em; border-radius: 8px; padding: 4px 10px; }
  .not { font-size: 13px; opacity: 0.75; }
  hr { border: 0; border-top: 1.5px solid rgba(78, 36, 112, 0.25); margin: 32px 0 8px; }
  footer { margin-top: 28px; font-size: 13px; opacity: 0.75; }
</style>
</head>
<body>
<main>
<nav><span>Kems Company</span><a href="#en">English</a></nav>
${bolum('tr', s.tr)}
<hr>
${bolum('en', s.en)}
<footer>Kems Company · Dondurmacı Kızlar</footer>
</main>
</body>
</html>
`;
}

const farkli = [];
for (const [id, s] of Object.entries(VERI.sayfalar)) {
  if (!s.dosya) continue; // lisanslar yalnız oyunun içinde
  const yol = join(KOK, 'public', s.dosya);
  const yeni = sayfa(s);
  if (denetle) {
    if (!existsSync(yol) || readFileSync(yol, 'utf8') !== yeni) farkli.push(`public/${s.dosya} (${id})`);
  } else {
    writeFileSync(yol, yeni);
    console.log(`yazıldı: public/${s.dosya}`);
  }
}
if (denetle) {
  if (farkli.length) {
    console.error('Herkese açık hukuki sayfalar src/hukuki/hukuki.json ile aynı değil; "node araclar/hukuki-sayfalari.mjs" çalıştırın:');
    for (const f of farkli) console.error('  - ' + f);
    process.exit(1);
  }
  console.log('Hukuki sayfalar güncel.');
}
