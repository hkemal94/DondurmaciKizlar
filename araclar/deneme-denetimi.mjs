// Mağaza derlemesinde gizli deneme girişi kalmış mı (öbür üç oyundaki yöntem, docs/deneme-girisi.md).
// `npm run build:magaza` derledikten sonra çalışır: dist/ içindeki dosyalarda deneme kodu ya da girişin parçaları
// kalmışsa hata verir ve derleme başarısız sayılır.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(KOK, 'dist');
const KOD_DOSYASI = 'src/oyun/denemeAnahtari.ts';

const kaynak = readFileSync(join(KOK, KOD_DOSYASI), 'utf8');
const kod = kaynak.match(/export const DENEME_KODU\s*=\s*'([^']+)'/)?.[1];
if (!kod) {
  console.error(`deneme-denetimi: ${KOD_DOSYASI} içinde DENEME_KODU bulunamadı`);
  process.exit(1);
}
// Pakette bulunmaması gerekenler: kodun kendisi ve girişin ekrandaki parçalarının kimlikleri (src/arayuz/AyarlarEkrani.tsx);
// Deneme dükkânının düğmesi (AcilisEkrani.tsx) ve hazır kaydı (denemeDukkani.ts).
const ARANANLAR = [`"${kod}"`, `'${kod}'`, `\`${kod}\``, 'deneme-kodu-dugme', 'deneme-kodu-giris', 'deneme-acik', 'acilis-deneme', '11,5,d'];

function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.(js|html)$/.test(ad)) liste.push(yol);
  }
  return liste;
}

const bulunan = [];
for (const yol of dosyalar(DIST)) {
  const ic = readFileSync(yol, 'utf8');
  for (const a of ARANANLAR) if (ic.includes(a)) bulunan.push(`${yol.slice(KOK.length + 1)}: ${a}`);
}
// Eski tarayıcı uyarısı pakette ve eski yazımla mı (index.html oyundan önce bakar)
const uyari = join(DIST, 'tarayici-guncelle.html');
if (!/<script>\s*if \(!''\.replaceAll[^]*location\.replace\('tarayici-guncelle\.html'\)[^]*<\/script>[^]*id="kok"/.test(readFileSync(join(DIST, 'index.html'), 'utf8'))) bulunan.push('index.html: eski tarayıcı bakışı yok');
const uyariBetigi = existsSync(uyari) ? readFileSync(uyari, 'utf8').split('<script>')[1] : '';
if (!uyariBetigi || /=>|`|\b(const|let|class|async)\b|\?\.|\?\?/.test(uyariBetigi)) bulunan.push('tarayici-guncelle.html: yok ya da betiği eski yazımla değil');
if (bulunan.length) {
  console.error('deneme-denetimi: mağaza paketinde sorun (gizli deneme girişi ya da eksik uyarı sayfası):\n  ' + bulunan.join('\n  '));
  process.exit(1);
}
console.log('Mağaza paketinde deneme girişi yok');
