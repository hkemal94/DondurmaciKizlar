# src/pul: pul koleksiyonu

Kems'in bütün oyunlarında ortak olan pul koleksiyonunun (Kemal, 15 Kasım 2026) Dondurmacı Kızlar'daki
uygulaması. Ortak standart: Kems Ajans deposunda `docs/pul-koleksiyonu.md`. Kart oyunundaki
`src/pul/` klasöründen kopyalandı (1 Aralık 2026); belge 0.19.

- `seri.ts`: 3+1 hesabı. Girdi: kazanılan aylar (`"YYYY-AA"` listesi) ve kilit sınırı (bu oyunda sıradaki pulun ayı). Saf; ekrana dokunmaz.
- `Pul.tsx`: pul çerçevesi (tırtıklı kenar, krem zemin, lacivert ince çizgi) ve büyük pul (çift çerçeve). Soluk pulda
  kenar tam, resim siluet; açılışta soluk hâlin üstünde renkli hâl belirir.
- `acilis.ts`: pulun açılışı (1 Aralık 2026). Yeni kazanılan pul Galeri → Pullar'da ilk görünüşünde bir kez açılır;
  gösterilenler bu cihazda (`dondurmaci-kizlar-pul-acilislari`). Kart oyunundakinin kopyası, yalnız kaydın adı farklı.
- `KoleksiyonSayfasi.tsx`: koleksiyon sayfası. Yazıları oyun verir (`yazilar`, `src/arayuz/PulEkrani.tsx`).
- `pullar.ts`: görsel kaydı (8 Aralık 2026: onaylı dört pul, 2027-10, 11, 12 ve 2027-Q4; `public/pullar/`) ve koleksiyonun ilk ayı (`PUL_BASLANGIC`, 2027-01).
  Onaylı pul gelince tek satır: `'2027-01': 'pullar/2027-01.webp'` (görsel `public/pullar/`).
- `kazanma.ts`: pul toplam kazanımla gelir (Kemal, 1 Aralık 2026), takvime bakmaz. Eşikler sırayla döner:
  toplam müşteri → MÜKEMMEL top → 5 yıldızlı yorum → tutulan günlük hedef; her geçilen eşik sıradaki pulu
  verir (2027-01, 2027-02…). Eşik sayıları `src/oyun/ayarlar.json` → `pul` (hepsi DENEME); n. turda n katı.
  Kazanılan aylar bu cihazda (`dondurmaci-kizlar-pul`). Toplam sayaçlar `src/oyun/toplamlar.ts`
  (`dondurmaci-kizlar-toplam`); ikisini de "Yeni oyun" silmez. Gün sonunda `src/oyun/durum.ts` işler.
- `duyuru.ts`: gösterilmemiş "Yeni pul!" duyurusunun sayısı (`dondurmaci-kizlar-pul-duyurusu`; belge 0.19a). Gün sonunda
  eklenir, kayan yazı iki turunu bitirince düşülür; oyun arada kapanırsa duyuru bir sonraki açılışta gelir. Pul vermez.
- Renkler `src/stil.css`'te, `.pul` ile başlayan kurallarda.

Ekranda: Galeri → **Pullar** sekmesi (açılış ekranından ve mola menüsünden); üstte "Sıradaki pul: X / Y …".
