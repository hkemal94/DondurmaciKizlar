// YER TUTUCU DENETİMİ (Kemal, 1 Aralık 2026: ekrana "[YER TUTUCU: …]" ve "[Kemal]" yazıları çıkıyordu).
// Derlemeden önce ekranda görünen yazı dosyalarını tarar; "[YER TUTUCU", "[PLACEHOLDER", "[Kemal]" bulursa
// açık bir UYARI yazar. Derlemeyi durdurmaz (her zaman 0 ile biter). Ad ve kurgu ekranda gizlenir, adayları Kemal'e sorulur.
// Hukuk ve lisans metinlerindeki doldurulmamış "[Kemal: …]" satırı ekranda gizlidir (src/hukuki/hukuki.ts); burada
// yine sayılır. `npm run build:magaza` bu denetimi en sonda --magaza ile bir daha çalıştırır, uyarı gözden kaçmaz.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Taranan dosyalar: ekrandaki yazıların tek kaynağı ve sayfa başlığı.
const KLASORLER = ['src/metinler'];
const TEK_DOSYALAR = ['index.html', 'src/hukuki/hukuki.json'];
const KALIP = /\[(YER TUTUCU|PLACEHOLDER)|\[Kemal\b|\[ad: ?Kemal\]/i;

const dosyalar = [];
for (const k of KLASORLER) {
  if (!existsSync(k)) continue;
  for (const ad of readdirSync(k)) if (ad.endsWith('.json')) dosyalar.push(join(k, ad));
}
for (const d of TEK_DOSYALAR) if (existsSync(d)) dosyalar.push(d);

const magaza = process.argv.includes('--magaza');
const bulunan = [];
for (const d of dosyalar) {
  readFileSync(d, 'utf8')
    .split('\n')
    .forEach((satir, i) => {
      if (KALIP.test(satir)) bulunan.push(`  ${d}:${i + 1}  ${satir.trim()}`);
    });
}

if (bulunan.length) {
  console.warn(
    magaza
      ? `\nUYARI (MAĞAZA PAKETİ): ${bulunan.length} yer tutucu doldurulmadan paket mağazaya gitmesin:`
      : `\nUYARI: yazılarda ${bulunan.length} yer tutucu var (derleme sürüyor):`,
  );
  console.warn(bulunan.join('\n'));
  console.warn('Düz metni yaz; ad ve kurgu ise ekranda gizle, adaylarını Kemal\'e sor.\n');
} else {
  console.log('Yer tutucu denetimi: yazılarda yer tutucu yok.');
}
process.exit(0);
