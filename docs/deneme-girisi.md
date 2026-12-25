# Gizli deneme girişi: web'de var, mağaza derlemesinde yok

Yöntem DK Lite, Minigolf ve Cards Club'dakiyle aynı (22 Aralık 2026).

| Derleme | Komut | Giriş |
|---|---|---|
| Web sürümü (GitHub Pages) | `npm run build` | **Var:** Ayarlar → Hakkında → Sürüm → Deneme kodu |
| Mağaza paketi (`docs/magaza/android-paketi.md`) | `npm run build:magaza` | **Yok** |

Ayar tek bir derleme değişkeni: `VITE_DENEME_GIRISI` (`src/oyun/denemeAnahtari.ts`); `kapali` ise giriş yok. `npm run build:magaza`
onu `.env.magaza` dosyasından okur. O derlemede Sürüm satırı düz yazıdır; telefonda eskiden açık kalmış deneme modu da çalışmaz;
akıcılık göstergesi ve "Kışı göster" görünmez. Derlemenin sonunda `araclar/deneme-denetimi.mjs` paketi tarar, kod ya da giriş
kalmışsa hata verir.

Aynı ayar mağaza derlemesinde 10.000 geliştirme jetonunu da kaldırır (oyun 0 jetonla başlar; dolu stokla açıldığı için ilk gün
oynanır) ve açılıştaki **Deneme dükkânı** düğmesini hazır kaydıyla birlikte pakete koymaz (22 Aralık 2026). Web'de ikisi de durur.

Web denemesinde kazanılan para **Kayıt kodu** ile mağaza sürümüne taşınabilir; kod kilitli değildir.
