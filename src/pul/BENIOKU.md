# src/pul: pul koleksiyonu

Kems'in bütün oyunlarında ortak olan pul koleksiyonunun (Kemal, 15 Kasım 2026) Dondurmacı Kızlar'daki
uygulaması. Ortak standart: Kems Ajans deposunda `docs/pul-koleksiyonu.md`. Kart oyunundaki
`src/pul/` klasöründen kopyalandı (1 Aralık 2026); belge 0.19.

- `seri.ts`: 3+1 hesabı. Girdi: kazanılan aylar (`"YYYY-AA"` listesi) ve bugün. Saf; ekrana dokunmaz.
- `Pul.tsx`: pul çerçevesi (tırtıklı kenar, krem zemin, lacivert ince çizgi) ve büyük pul (çift çerçeve).
- `KoleksiyonSayfasi.tsx`: koleksiyon sayfası. Yazıları oyun verir (`yazilar`, `src/arayuz/PulEkrani.tsx`).
- `pullar.ts`: görsel kaydı (boş; onaylı pul yok) ve koleksiyonun ilk ayı (`PUL_BASLANGIC`, 2027-01).
  Onaylı pul gelince tek satır: `'2027-01': 'pullar/2027-01.webp'` (görsel `public/pullar/`).
- `kazanma.ts`: kazanılan aylar, bu cihazda (`dondurmaci-kizlar-pul`). Kural şimdilik DENEME: oyun o ay
  açılınca o ayın pulu gelir (`src/Uygulama.tsx`). Ayın görevi gelince yalnız çağrılan yer değişir.
- Renkler `src/stil.css`'te, `.pul` ile başlayan kurallarda.

Ekranda: Galeri → **Pullar** sekmesi (açılış ekranından ve mola menüsünden).
