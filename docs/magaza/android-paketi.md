# Dondurmacı Kızlar · Android paketi (Google Play)

**TASLAK · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 25 Aralık 2026 (`ajans/android-iskelet`).
Yöntem Cards Club ve Minigolf'teki gibi (Capacitor: oyun paketin içinde durur, internetsiz açılır). Play'e hiçbir şey yüklenmedi.

## Paketin özellikleri

| Alan | Değer | Nerede |
|---|---|---|
| Uygulama kimliği | `company.kems.dondurmacikizlar` **(geçici). Play'e ilk yüklemeden önce Kemal onaylar; yüklendikten sonra değişmez** | `capacitor.config.json`, `android/app/build.gradle`, `araclar/android/deneme-ayari.mjs` |
| Sürüm | 1.0.0 (versionCode 1). Oyunda Hakkında → Sürüm bu numarayı yazar ("1.0"); buradan okunur, elle yazılmaz | `android/app/build.gradle` |
| Telefondaki ad | **Dondurmacı Kızlar** (geçici; oyunun mağaza adı kesin değil) `[Kemal]` | `android/app/src/main/res/values/strings.xml` |
| Ekran | Yatay, telefon hangi yana yatırılırsa o yöne döner; tam ekran, çubuklar kenardan kaydırınca görünür | `AndroidManifest.xml`, `MainActivity.java` |
| Kamera deliği | Düğmeler iki yanda da deliğin payı kadar içeride durur. Eski Android tarayıcısında (140'tan önce) o yan krem şerit olur | `src/stil.css`, `styles.xml` |
| Simge | Onaylı uygulama ikonu (`public/ikon/`; Kemal, 30 Kasım) olduğu gibi, köşeleri krem. Tek renk katman yok | `res/mipmap-*` |
| Açılış | Krem zemin, ortada aynı ikon | `res/values/styles.xml` |
| En düşük / hedef Android | 8.0 (API 26) / API 37 | `android/variables.gradle` |
| İzin | İnternet (Android'in içindeki tarayıcı için; oyun istek göndermez) ve titreşim. İkisi de sorulmadan verilir | `AndroidManifest.xml` |
| Yedekleme | Açık: telefonda Google yedeklemesi açıksa kayıt oyuncunun kendi yedeğine girebilir | `AndroidManifest.xml` |
| Reklam, satın alma | **Yok.** Pakette kodu ya da izni çıkarsa denetim kırmızı olur | `araclar/android/deneme-ayari.mjs` |
| Google girişi, bulut kaydı | Kapalı (`src/bulutAyari.json` boş); düğmesi görünmez | `src/oyun/bulut.ts` |

**Simge yuvarlak kesilir:** çoğu telefon simgeyi daire yapar; tentenin uçları ve mor çerçevenin köşeleri kesilir, yazı ve külah tam kalır
(`docs/ekran-goruntuleri/android-iskelet/simge.jpg`).

**Web'den farkı:** "Tam ekran" düğmesi yok (uygulama zaten tam ekran); "Çıkmak istiyor musun?" → "Evet" uygulamayı kapatır; Hakkında'daki "web'de aç"
bağlantısı yayındaki sayfayı açar. Mağaza derlemesi olduğu için deneme dükkânı, deneme kodu ve 10.000 jeton yok; oyun 0 jetonla başlar.

## Paketi üretmek

1. GitHub → **Actions** → **"Android paketi"** → **Run workflow** → `main`. Bugüne kadar çalıştırılmadı.
2. Önce **açılış denemesi** çalışır; hepsi yeşilse aynı paket imzalanır. **Artifacts → dondurmaci-kizlar-play**: zip'in içinde `app-release.aab`.

**Açılış denemesinden geçmeyen paket imzalanmaz** (Kemal, 24 Aralık 2026). Paket bir kez üretilir (`npm run build:magaza`), içi denetlenir ve
Android 13, 14, 15, 16 simülatöründe denenir:

- ilk açılış, ikinci açılış, uçak modunda açılış; sayfada yakalanmamış hata olmayacak;
- yeni oyun, "Güne başla"; ilk müşterinin külahı parmakla hazırlanır (külah, küvete basılı tut, servis), para kasaya girer;
- geri tuşu: Hakkında → Ayarlar → açılış; tezgah → dükkân → mola → oyun;
- uygulama kapatılıp uçak modunda açılır: kayıt durur, gün sabahki hâline döner, görülen eğitim yeniden çıkmaz, yeni müşteri tezgaha gelir;
- telefon iki yana da çevrilir, oyun yatay kalır;
- geri tuşu → "Çıkmak istiyor musun?" → "Evet" uygulamayı kapatır;
- Hakkında ekranı dört sürümde aynı görünür; oradaki sürüm paketinkiyle aynıdır.

Biri kırmızıysa imza işi hiç çalışmaz; bunu atlatan ayar yoktur. Sonraki her sürümde `versionCode` bir artar.

## Yükleme anahtarı (bir kez; Kemal yapar)

Henüz yok. Anahtar ve parola depoya, belgeye, sohbete yazılmaz; ajansa ve Kol'a verilmez. Yol Cards Club'daki gibi: KKM → Oyunlar → Yayın →
**Anahtarı oluştur**, sonra bu deponun Settings → Secrets and variables → Actions sayfasına dört sır: `UPLOAD_KEYSTORE_BASE64`,
`UPLOAD_KEYSTORE_PASSWORD`, `UPLOAD_KEY_ALIAS`, `UPLOAD_KEY_PASSWORD`.

## Simülatörün sınırı

Ekran kartı yok, 3B'yi işlemci çizer (kare başına 0,2–0,8 saniye); **oyunun gerçek hızı buradan anlaşılmaz**. Bu yüzden:

- ekran aynı düzenle (914 × 411) daha az noktayla çizilir; bekleme süreleri uzundur;
- parmağın basması ile kalkması sayfaya yarım saniyeden uzun arayla varırsa tarayıcı bunu "uzun basma" sayar; yalnız o zaman yeniden dokunulur;
- tezgah ekranda uzun kalınca simülatörün kendi çizicisi çöküyordu (oyun değil; günlükte emülatörün RenderThread'i). Deneme ekranı işi bitince ana
  ekrana çıkar. Simülatör yine de kapanırsa deneme **geçmiş sayılmaz**, yeniden çalıştırılır.

Açılış ekranının arkasında deniz ve insanlar hareket ettiği için dört sürümün görüntü karşılaştırması duran Hakkında ekranıyla yapılır.

## Metinler (25 Aralık 2026'da uygulamaya da uyduruldu; TASLAK, hukuki kontrol bekliyor)

Gizlilik, Koşullar ve KVKK (TR + EN) web ile mağaza sürümünü ayırıyor; Google yedeklemesi cümlesi girdi (Minigolf'teki kalıp, "garanti edilmez").
Metinde reklam bölümü yok, bu yüzden "kapalı test sürümünde reklam yoktur" cümlesi de yok. **Herkese açılırken** Koşullar'daki "Deneme sürümü"
bölümü kalkar (`docs/cikis-hazirlik.json` → acik-yayin).

## En eski tarayıcı: Chrome 85

Android'in içindeki tarayıcı 85'ten eskiyse oyun yerine "Tarayıcını güncelle" sayfası çıkar (`public/tarayici-guncelle.html`; metin Cards Club'dan).
Gerçek eski Chromium'larla bilgisayarda ölçüldü: 84'te oyun açılamıyor (yazılar `replaceAll` istiyor); 85, 87 ve 88'de açılış, Hakkında, 3B dükkân ve
bir dondurma servisi çalışıyor. 88'den eskisinde yalnız Galeri'deki fotoğrafın oranı uygulanmaz (koddan; denenmedi).

## Denenmedi

Gerçek telefon (hız, titreşim, kamera deliği, simge), imza işi, tarayıcısı güncellenmemiş gerçek eski Android. Yeni tarayıcıda kamera deliği payı yalnız bilgisayardaki Chrome'da, 49 birimlik payla iki yanda da denendi.
