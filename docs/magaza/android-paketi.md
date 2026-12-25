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
- simülatör yine de kapanırsa deneme **geçmiş sayılmaz**; iş, simülatörün nasıl bittiğini yazar ("Simülatör nasıl bitti").

Açılış ekranının arkasında deniz ve insanlar hareket ettiği için dört sürümün görüntü karşılaştırması duran Hakkında ekranıyla yapılır.

## Simülatör neden kapanıyordu (25 Aralık 2026)

**Neden: haber şeridinin kenarlarını solduran geçiş ve simülatörün yazılım çizicisindeki bir hata, ikisi birlikte.** Simülatörde ekran kartı
yok; ekranı SwiftShader adlı yazılım çiziyor. Şeridin maskesi dört duraklı tek bir geçişti; Android bunu küçük bir diziden okuyarak çizer.
SwiftShader bazen dizinin sırasını boş (rastgele) bir sayıyla okuyor, belleğin dışına çıkıyor ve simülatör süreci kapanıyor. Telefonlarda
çizimi ekran kartı yapar, SwiftShader değil; gerçek telefonda yine de denenmedi.

| Bakılan | Ölçülen |
|---|---|
| Süreç nasıl bitti | Yakalanan beş çökmenin beşinde de çizim iş parçacığı (RenderThread) aynı komutta, bellek hatasıyla (SIGSEGV) durdu |
| O anda ne çiziliyordu | Çöken üç simülatörün belleğinde, diziyi böyle okuyan tek renk geçişi vardı: dört duraklı, yuvarlak köşeli şeridin maskesi |
| Oyun ne yapıyordu | Kapatılıp açılmış, gün başlamıştı; şerit ekrandaydı |
| Bellek | Neden değil: simülatör 6 GB'taydı, makinede 9 GB boştu; başka denemelerde 11 GB'a çıkıp kapanmadı |
| Ekran boyu | Neden değil: 540 × 1200, gerçek ekranın (1080 × 2400) tam yarısı |

**Düzeltme oyunda** (`src/stil.css`, `.haber-seridi`): sol ve sağ kenar iki ayrı, basit geçişle solar; görünüm gözle aynı (bilgisayarda en büyük
renk farkı 255'te 3).

| Android 15 ve 16, tam deneme | Simülatör | Tur | Kapanan |
|---|---|---|---|
| Eski geçiş | 22 | 69 | 5 |
| Yeni geçiş | 32 | 121 | 0 |

Yeni geçişli turların 90'ında denemek için konan, sonra kaldırılan başka çizim değişiklikleri de vardı; son hâliyle 31 tur, kapanan yok.

**Seyrek görülen ikinci bir çökme:** bir kez, başka bir çizici ayarıyla (`swangle_indirect`, Android 14), simülatör kendi iç haberleşmesinde
(`qemud_client_send`) kapandı. Çizimle ilgisi yok, nedeni bulunmadı, `swiftshader_indirect` ile görülmedi. 25 Aralık'ta Android 15'te açılışta kapanan
işin (160122850904) kaydında sürecin nasıl bittiği yok; o sırada şerit ekranda değildi. **O kapanmanın nedeni bilinmiyor.**

**Açılıştaki uzun kare:** oyun ilk karede yirmi renk programını birden hazırlatıyor. Bilgisayarda (yazılım çizici) bu kare 2 saniye, olağan kare 0,25
saniye sürdü. Minigolf'teki gibi kareler arasına yaymak bilgisayarda en uzun kareyi 0,5 saniyeye indirdi, ama simülatörde belirgin kazanç ölçülmedi ve
Android 14'te sahnenin görünmediği turlar arttı; bu yüzden **konmadı**.

**Açık kalan: Android 13–14'te ilk açılışta sahne bazen görünmüyor.** Düğmeler ve logo yerinde, arkada 3B sahne yerine düz zemin var; sonraki
açılışta düzeliyor. Simülatörün içindeki eski tarayıcıda (Chrome 109 ve 113) görüldü, Android 15 ve 16'da hiç görülmedi. Eski pakette de vardı
(13 turda 1), yeni pakette 30 turda 5, bir tam koşuda 1. Yalnız tam denemenin içinde çıktı; ayrı yapılan 600'den çok açılışta üretilemedi, bu yüzden **nedeni
bulunamadı ve düzeltilmedi**. Önceden deneme bunu fark etmiyordu; artık "Görüntüler aynı mı" işi uyarı yazar (kırmızı yapmaz). Kemal'in telefonunda
ilk açılışa bakılsın.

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
