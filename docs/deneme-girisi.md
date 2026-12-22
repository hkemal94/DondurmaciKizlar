# Gizli deneme girişi: web'de var, mağaza derlemesinde yok

Yöntem DK Lite, Minigolf ve Cards Club'dakiyle aynı (22 Aralık 2026).

| Derleme | Komut | Giriş |
|---|---|---|
| Web sürümü (GitHub Pages) | `npm run build` | **Var:** Ayarlar → Hakkında → Sürüm → Deneme kodu |
| Mağaza paketi (ileride) | `npm run build:magaza` | **Yok** |

Ayar tek bir derleme değişkeni: `VITE_DENEME_GIRISI` (`src/oyun/denemeAnahtari.ts`); `kapali` ise giriş yok. `npm run build:magaza`
onu `.env.magaza` dosyasından okur. O derlemede Sürüm satırı düz yazıdır; telefonda eskiden açık kalmış deneme modu da çalışmaz;
akıcılık göstergesi ve "Kışı göster" görünmez. Derlemenin sonunda `araclar/deneme-denetimi.mjs` paketi tarar, kod ya da giriş
kalmışsa hata verir.

**Bu ayarın kapatmadıkları** (yayından önce ayrıca kalkacak, `docs/yol-haritasi.md` → "Yayından önce"): açılıştaki 10.000 geliştirme
jetonu ve Deneme dükkânı düğmesi.
