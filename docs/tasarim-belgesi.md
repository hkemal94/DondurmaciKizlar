# Dondurmacı Kızlar — Oyun Tasarım Belgesi (GDD)

**Proje:** Dondurmacı Kızlar (Kems Company)
**Aşama:** Oynanabilir sürüm var; görsel kalite ve yeni sistemler sürüyor
**Son güncelleme:** 30 Kasım 2026 — hata paketi (bölüm 0.22); CC0 paketlerden yeni süsler (bölüm 0.23); dönem 2020 sonrası 4 Kasım (bölüm 0.17); toparlama 15 Ekim (bölüm 0.12). Bölüm 0'daki
tarihli kararlar sırayla eklendi; sonradan değişenlerin yanında yeni kararın
bölümü yazar. **Güncel sıra ve açık işler:** `docs/yol-haritasi.md`.
**Açık sorular:** bölüm 7. Taslak görseller `docs/gorseller/` altında
(kanon değil; neyin alınmayacağı oradaki README'de).

| | |
|---|---|
| **Tür** | Cozy casual / tycoon ve elle dükkân işletme hibriti |
| **Platform** | **Önce telefon** (iOS ve Android, tarayıcıdan); PC sonra |
| **Kamera** | İzometrik (yönetim) + sabit birinci şahıs tezgah görünümü (hazırlama) |
| **Görsel stil** | Sevimli, huzurlu low-poly 3D; yumuşak ışık, pastel tonlar |
| **Oyuncu sayısı** | Tek oyunculu |

---

## 0. Kararlar (12 Ekim 2026)

Taslakla çelişen yerde bu bölüm geçerli.

| Konu | Karar |
|---|---|
| Kamera | İki sabit kamera: dükkânın izometrik genel görünümü + sipariş gelince tezgahın arkasından yakın plan; aralarında yumuşak geçiş. **Oyuncu yürümez** |
| 3B | Gerçek 3B modeller, **sabit açılar** (serbest kamera yok) |
| Stil | Low-poly, pastel, yumuşak ışık |
| Platform | Telefon önce; tarayıcıdan bağlantıyla denenir, mağaza ve PC sonra |
| Teknoloji | Web 3B — Three.js |
| 3B modeller | Hazır, ücretsiz, ticari kullanıma açık paketlerle başla (Kenney, Quaternius); beğenilince özel modeller |
| İlk oynanabilir sürüm | Kepçe mini oyunu + müşteri sırası |
| Gün | Oyun içinde saat akar, dükkân kapanınca gün biter |
| Karakterler | Küçük hikâye kırıntıları: müşteri konuşmalarından adadaki olaylar sızar |
| Oyuncu | ~~İsimsiz — oyuncu kendini koyar~~ → 13 Ekim: kişiselleştirilebilir çalışan (aşağıda) |
| Kanon | Liman Mahallesi, iskelenin yakını. Oyun dükkânın **kuruluş hikâyesi** |
| Dönem | ~~2000'lerin başı~~ → 4 Kasım 2026: ~~2020 sonrası~~ → 2 Aralık 2026: **2020** (bölüm 0.17) |
| Mevsim | Kışın tatlıcı / kafe: menü ve görünüm mevsimle değişir. İlk sürümde değil. **5 Aralık 2026:** kış oyunun kendi takvimiyle gelir; 1. parça (takvim, haber, kış havaları, sahil, az müşteri, kısa saat, araba depoda) 0.25'te; menü sonraki parçada |
| Para modeli | **Makyaj paketleri satılabilir** (Kemal, 14 Ekim): mevsim paketleri gibi, oyunun görünüşünü değiştiren ürünler ayrıca satılabilir. Ayrıntılar (fiyat, mağaza) sonra |
| Öncelik | Dondurmacı Kızlar önce; The Imperial (resepsiyon oyunu) bekliyor |
| Ekran yönü | **Yatay** (Kemal, 12 Ekim: "yatay olabilir"). Telefon dik tutulsa da oyun yatay görünür (ekran döndürme kilidi açık olabilir); "yan çevir" uyarısı yok |
| Görsel kalite | Taslak görseller temsilî, ama **en az o kalite** hedef (Kemal, 12 Ekim). Ölçü: taslak 2 |
| Tarz | Karışım (Kemal, 12 Ekim): **3B dünya taslak 2 gibi** (temiz low-poly, yumuşak ışık); **arayüz taslak 1 ve 3 gibi** (sıcak, ahşap paneller ve düğmeler) |
| Renkler | Pastel fazla; **Dondurmacı Kızlar renkleri** (logo: mor ve sarı) öne çıksın (Kemal, 12 Ekim). Düğmeler, pencere çerçevesi, vitrin şeridi mor-sarı. Tonlar taslak |
| Kepçe göstergesi | İbre 1,5 sn'de yavaştı; 1 sn'ye indi (Kemal, 12 Ekim) |
| Topların dizilişi | Külahta üst üste, kapta yan yana (üçüncü üste). Başka dizilişler de denenebilir (Kemal, 12 Ekim) |
| Çeşit sayısı | Sonradan artabilir: küvet listesine bir satır eklenince vitrin genişler. Bu açıdan rahat sığan 6; fazlası için ikinci sıra ya da kaydırma gerekir |
| Geri al | "Hata yaptığım zaman geri alamıyorum" (Kemal, 12 Ekim). **Geri al** düğmesi sırayla: kepçedeki topu küvete geri koyar → son konan topu çıkarır. 13 Ekim'den beri altlık ve süsleme için kullanılmaz (doğrudan değiştirilir). Ceza yok |
| Saatin akışı | Saat beşer dakika ilerler. İlk ayar saniyede 5 dakikaydı (Kemal, 13 Ekim: "beş dakikalar saniye gibi aksın"); iPhone denemesinde "günler çok uzun" dendi, Kemal 2 dakika istedi (13 Ekim): her adım **0,77 saniye**. Hafta içi bir gün ≈ 2 dk, hafta sonu ≈ 2,5 dk sürer |
| Çalışma saatleri (yaz dönemi) | **Hafta içi 11:00–00:00, hafta sonu 10:00–02:00** (Kemal, 13 Ekim). Kış saatleri daha kısa (Kemal, 5 Aralık 2026; sayılar DENEME, 0.25) |
| Genel görünüm açısı | Dükkânın **önünden** (deniz / müşteri tarafından) çekilir; önceki açı 180° ters idi (Kemal, 13 Ekim) |
| Genel görünümde yakınlaştırma | Açı sabit, ama oyuncu **yakınlaştırıp uzaklaştırabilir** (iki parmak, fare tekerleği, + / − düğmeleri); başlangıçta uzaktan (Kemal, 13 Ekim: "insanlar dükkânlarını görebilsinler"). Tezgah görünümü sabit kalır |
| Eksik / fazla süsleme | Altlık ve toplar doğruysa ama süsleme tutmuyorsa dondurma çöpe gitmez: oyun hangi süslemenin eksik ya da fazla olduğunu hatırlatır (Kemal, 13 Ekim) |
| Haftanın günü | 1. gün pazartesi (Kemal, 13 Ekim) |
| Oyunun adı | ~~Dondurmacı Kızlar (13 Ekim)~~ → **henüz karar yok** (Kemal, 15 Ekim, 0.12); şimdilik açılışta dükkânın logosu |
| İlk dört çeşit | **Çilek, Çikolata, Fıstık, Kaymak** (Kemal, 13 Ekim) |
| Para | Adsız jeton (Kemal, 13 Ekim) |
| Oyuncu ve dükkândakiler | **Karar değişti** (13 Ekim): tezgahın arkasında oyuncunun **kişiselleştirebileceği bir çalışan** olur: ten rengi, saç, kıyafet ve önlük, **ad** (oyuncu yazar); parayla yeni kıyafet açılır; vakti gelince şapka, küpe, gözlük gibi aksesuarlar. Dükkânın sahibi (Eylül Alimyeri; 14 Kasım 2026, Kemal) **ara sıra gelip dükkânda dolaşır**, şimdilik başka bir şey yapmaz. Eski "oyuncuya ad, yüz verme" kuralının yerine geçer |
| Müşteri sabrı | **Karar değişti** (13 Ekim): yalnız **öndeki** (sırası gelen) müşteri sabırsızlanır. Hiç işlem yapılmadan **oyun saatiyle 80 dakika** (gerçekte ~12 sn; önce yarım saat, sonra bir saatti. Saat 13 Ekim'de hızlanınca Kemal sabrın kısalmamasını istedi: "onu durağanlığın önüne geçmek için koyduk") geçerse sıkılıp gider ve memnuniyete **sıfır yıldız** verir. Herhangi bir işlem (yanlış bile olsa) sabrı sıfırlar. Para kaybı yok. Balonun altında sabır çubuğu (yeşil → sarı → kırmızı). Kapanıştan sonra saat durduğu için sıradakilerin sabrı azalmaz. |
| Hafta sonu | Hafta sonu daha kalabalık (Kemal, 13 Ekim): müşteri aralığı ×0,65 (geçici). |
| Siparişlerin büyümesi | Bazen **iki dondurma**, bazen **birden çok süsleme**; bir şey **açılınca** başlar (Kemal, 13 Ekim). Açılan şey: **Tepsi** (aşağıda) |
| Waffle ve limonata | Şimdilik yok. Gelince **kendi mini oyunları** olur; makineleri **parayla alınıp dükkâna konur**; geliri ve memnuniyeti etkileyen bir yapı düşünülebilir (Kemal, 13 Ekim) |
| Ses | Kodla üretilir, dışarıdan dosya yok (Kemal, 13 Ekim): **deniz ve rüzgâr** (arkada sürekli, gece daha sessiz); **tezgah** (kepçe dalışı, top yerleşmesi, MÜKEMMEL çınlaması, süsleme serpme); **para ve müşteri** (jeton, müşteri tezgaha gelince zil, sıkılıp gidince alçak ses); **düğme tıkları**. **Müzik:** şimdilik kodla basit, sakin bir ezgi; Kemal'in müziği (Suno vb.) gelince yerini alır. Sesler **ilk dokunuşta** açılır (telefonlar dokunmadan ses çaldırmaz). Mola menüsünde müzik ve ses ayarı |
| Gerçek 3B modeller | Hazır paketlere geçildi (0.7, 0.9); kodla çizilmiş parçalar sırayla değişiyor (0.12: mahalle, deniz, kumsal) |
| Eller | **Olmayacak** (Kemal, 14 Ekim: "eller olmasın, bu hali güzel"). Tezgahta yalnız altlık ve kepçe görünür |
| Gün sonu ve gün başı | Gün sonu ekranı kalır, altında yalnız **Tamam**. Tamam'dan sonra dükkânın genel görünümüne dönülür; **Yeni güne başla** ve **dekorasyon / geliştirme** orada. Gün oyuncu başlatınca başlar: günün başında oyuncu dükkânına bakıp vakit geçirebilir, menülere sıkışmaz (Kemal, 13 Ekim). |
| Altlık değiştirme | Külah / kap / kup arasında her an doğrudan geçilir, Geri al gerekmez; konmuş toplar ve süslemeler yeni altlığa geçer (Kemal, 13 Ekim). |
| Süsleme kaldırma | Aynı süslemeye yeniden basınca o süsleme kalkar; süsleme için Geri al gerekmez (Geri al yalnız kepçedeki ve konmuş toplar için kalır). Bir dondurmaya birden çok süsleme gelebilir (Kemal, 13 Ekim). |
| Dekorasyon türleri | İki tür (Kemal, 13 Ekim): **genel** (ör. ışıklandırma; tek tip, daha pahalı üst seviyeleri olabilir) ve **taşınabilir** (ör. masa takımı: alınır, yerini oyuncu elle seçer; kareli yerleştirme düzeni önerildi). Taşınabilir eşyalar **dükkânın içine de önüne (terasa) de** konabilir (Kemal, 13 Ekim). Dekorasyon uzun soluklu bir alan. Yapıldı (bölüm 0.1–0.4, 0.11) |
| Kapı ve müşteri yolu | Dükkânın önünde (teras / iskele tarafında) bir **kapı** olur. Müşteriler havadan belirmez: kameranın dışından **iskele boyunca yürüyerek** gelir, kapıdan girer, sıraya geçer; giderken kapıdan çıkıp yürür. Hep aynı taraftan gelmezler, iki yönden de gelirler (Kemal, 13 Ekim) |
| Dekorasyon | **Genel:** ışıklandırma üç seviye — 1 fenerler, 2 terasa asma ampuller, 3 dükkân önünde ışıklı mor-sarı şerit; her seviye öncekinden pahalı. **Taşınabilir:** masa takımı, şemsiyeli masa, çiçek saksısı; alınınca depoya gider, gün başında "Yerleştir" ile kareli zeminde bir kareye konur (terasa ve içeri); depodan konan eşya önce soluk önizleme olarak görünür, "Koy" ile konur; konmuş eşyaya dokununca üstünde Çevir ve Depoya kaldır çıkar, dokunulan eşya yeni yere dokunup "Koy" ile ya da parmakla sürüklenerek taşınır (0.20). Müşteri yolu ve kapı önü boş kalır. Yerleştirilen her eşya ve her ışık seviyesi müşterileri biraz daha sık getirir. Fiyatlar geçici |
| Genel görünümde kamera | **Değişti (Kemal, 14 Ekim):** "360 döndürme ve aşağı yukarı bakma, her yerde". Genel görünümde her an, alışılmış harita düzeniyle (Kemal, 14 Ekim): **tek parmak** kaydırır (açı değişmez, dükkândan uzaklaşamaz); **iki parmak açıp kapama** yakınlaştırır (sınırlı); **iki parmağı çevirmek** dükkânın çevresinde döndürür; **iki parmakla birlikte yukarı aşağı sürüklemek** eğer (alçak bakıştan neredeyse tepeden bakışa). İki parmakta önce belirginleşen hareket, parmaklar kalkana dek tek başına çalışır; birbirine karışmaz. Farede sol tuş kaydırır, sağ tuş döndürür ve eğer, tekerlek yakınlaştırır. Sol alttaki **ortala** düğmesi baştaki görünüme döndürür. Tezgah yakın planı sabit kalır. (13 Ekim'deki "tek parmak kaydırır, açı değişmez" kuralının yerine geçer) |
| Tezgah düzeni | Dar telefon ekranında külah çikolata küvetini kapatıyordu (Kemal, 13 Ekim). Kamera biraz aşağı eğildi, küvetler ekranda yukarı çıktı; külah küvetlerin üstüne, sola alındı |
| Duraklatma menüsü | Sol üstte duraklat düğmesi (Kemal, 13 Ekim). Saat, müşteriler ve sabır durur. Menüde: **Devam et**, **Dükkânı gez**, **ses ayarı** (müzik ve sesler; ses henüz yok, ayar saklanır) |
| Dükkânı gezme | Duraklatınca dükkânın çevresinde **parmakla döndürülür**, yakınlaştırılır; bakılan yöne dönük duvarlar kalkar. 14 Ekim'den beri genel görünümde de döndürülebiliyor; gezmenin farkı duvar ve ışık seçenekleri ile fotoğraf |
| Gezerken duvarlar | Tek düğme sırayla değiştirir (Kemal, 13 Ekim): **Kesit** (bakılan yöne dönük duvarlar kalkar) → **Duvarsız** (hepsi kalkar) → **Kapalı** (bütün duvarlar ve tavan yerinde; dükkâna tümden dışarıdan bakılır) |
| Gezerken gece / gündüz | Dükkânı gezerken bir düğme ışığı sırayla değiştirir: şimdiki saat → gündüz → akşam → gece (Kemal, 13 Ekim). Yalnız görünüş; oyunun saati değişmez |
| Deneme parası | ~~`#deneme` ile +5000 düğmesi~~ → **kaldırıldı** (15 Ekim, 0.12): yerini 10.000 jeton ve Deneme dükkânı aldı. `#hizli` (30 sn gün) da kaldırıldı |
| Fotoğraf | Gezerken **Fotoğraf çek**: o anki görüntü gösterilir ve galeriye girer (0.12, 5. adım); telefonda resme basılı tutarak kaydedilir (Claude önizlemesinde İndir düğmesi çalışmaz, yayın bağlantısında çalışır) |
| Sipariş balonu | Müşterinin başının sağında, aşağı doğru açılır (üstteki ipucuyla çakışmasın; 13 Ekim) |
| İpucu yazısı | Üst sıranın altında, ortada; dili sıcak (Kemal, 13 Ekim: "üst üste gelmiş, çok soğuk") |
| Tepsi | Dükkânı geliştir → Yeni çeşitler'den **Tepsi** (geçici 400) alınınca siparişlerin bazıları **iki dondurma** ya da **iki süsleme** ister. İki dondurmalı siparişte ilk dondurma hazırlanınca **Tepsiye koy**'a basılır, sonra ikincisi hazırlanır, Servis et ikisini birden verir. Balonda iki dondurma yan yana görünür. Sıra kural değil |
| Çalışan | Tezgahın arkasında, genel görünümde görünür (tezgah görünümünde kameranın yerinde olduğu için görünmez). Gün başında **Çalışan** düğmesiyle sağda panel açılır, kamera çalışana yaklaşır: ad, ten (5), saç (kadında kısa, dalgalı; erkekte kısa, kabarık, dik, yana taralı; 6 renk — 15 Ekim akşam: pakette olan saçlar), önlük (yok, mor, sarı, krem; parayla çizgili 150, puantiyeli 200), aksesuar (parayla küpe 100, bandana 120, gözlük 160, kasket 180; başa tek şey). Adı genel görünümde başının üstünde yazar. Kepçe dalarken öne eğilir. Fiyatlar geçici; çalışana hikâye yazılmaz |
| Sahibi | Günde bir kez, rastgele bir saatte iskeleden gelir, kapıdan girer, dükkânda ve terasta biraz dolaşıp gider; başka bir şey yapmaz. Görünüşü **geçici** (mor elbise, topuz saç); kanonda görünüşü yok, Kemal belirleyecek |
| Alanlar | (Kemal, 14 Ekim) Dükkânın **iki yanındaki boş alanlar** ve **yol kenarındaki teras** satın alınır; yalnız **dükkânın hizasındaki** teras başta açıktır. Alınan alana eşya konur; yan alan alınınca ahşap zemin döşenir. Dört alan: iki yan, iki yol kenarı. Yerleştirirken kilitli kareler gri görünür |
| Dış süsler | (Kemal, 14 Ekim: "dükkân dışı için tabela benzeri ürünler; dekorasyonda market çok zayıf") Dokuz yeni eşya: bank, çöp kutusu, çiçekli kasa, ayaklı kara tahta, flama direği, sokak lambası, sepetli bisiklet, ışıklı tabela, dev külah. Hepsi **yalnız dışarıya** konur (şemsiyeli masa da). Tabela ve kara tahtada **yazı yok**, yalnız dondurma çizimleri. Bankta iki müşteri oturabilir. Mağazada iki başlık: "Oturma ve çiçek", "Dükkânın dışı için" |
| Çeşitler (14 Ekim) | **29 çeşit**, zamanla açılır (Kemal: "24'ten fazla"; liste Claude'un önerisi, Kemal onayladı). Baştan açık: kaymak, çikolata, çilek, fıstık. Parayla: mango, yaban mersini, limon, vişne, kavun, karpuz, muz, kahve, fındık, karamel, portakal, kayısı, şeftali, hindistan cevizi, nane, böğürtlen. Memnuniyetle **satın alınabilir** olanlar: ortalama **4** yıldızda ahududu, bitter çikolata, tarçın, ballı yoğurt; **4,5**'te karadut, sakızlı, incir; **4,75**'te gül, kestane. Eşik en az 10 müşteriden sonraki en iyi ortalamaya bakar; bir kez açılan kapanmaz |
| Vitrin (14 Ekim) | **4 küvetle başlar**, Dükkânı geliştir'den 6, 8, 10, 12'ye büyür; 6'dan fazlası iki sıra. Gün başında **Vitrin** ekranı: çeşide dokunarak elle seçilir ya da **Otomatik** (her sabah dünün en çok satanları + bir yeni çeşit). Müşteriler **yalnız vitrindekileri** ister. Her küvetin önünde çeşidin adı yazan kart var (arka sırada çubukta); sipariş balonunda da adlar yazar |
| Işıklı tabela | Üstünde dükkânın adı: "Dondurmacı Kızlar" (Kemal, 14 Ekim) |
| Çeşit fiyatları (sonraki parça) | Genel fiyat (ucuz / normal / pahalı) kalır; Fiyat ekranı ayrıntılanır: **her çeşidin kendi fiyat çubuğu** ve hepsini birden ayarlayan çubuk. Pahalı çeşit daha seyrek istenir (Kemal, 14 Ekim). Fiyat ekranında: genel seviye, "Hepsi" çubuğu, "Makul fiyatlara dön", her açık çeşidin çubuğu (5–25), müşterinin ödediği fiyat ve "çok istenir / olağan / az istenir". Makul fiyat: klasik 10, 4 yıldızlılar 12, 4,5'lar 14, 4,75'ler 16. Makulün %20'sinden pahalısı memnuniyeti biraz düşürür (sayılar geçici) |
| Eğitim (14 Ekim) | **Yazısız el işareti**. İlk siparişte üç adım (altlık → küvete basılı tut → servis et); sonra **ilk kez görülenlerde** birer kısa işaret (ilk süslemeli sipariş, ilk tepsi, ilk vitrin seçimi). İlk sipariş boyunca **saat durur, tek müşteri** gelir, sabır azalmaz. Köşede **Geç** düğmesi; Ayarlar'da (şimdilik mola menüsünde) "Eğitimi yeniden göster" |
| Menüler (14 Ekim) | Tam ekran pencere kalır ama **resimli**: kartlarda eşyanın oyundaki modelinden **küçük 3B resmi**, az yazı. Ekran boş grafiklerle harcanmasın (Kemal: "özellikle dekorasyon bölümünde") |
| Satın alınca (14 Ekim) | Eşya alınınca küçük bir ekran çıkar: **Yerleştir** ya da **Alışverişe devam et**. Devam edilirse eşya depoya gider, sonra istenince yerleştirilir |
| Tezgah küvetleri (14 Ekim) | Çok küvette dokunma alanları küçük kalıyordu. Vitrin **yanlara genişler**, tezgah kamerası **biraz dikleşir**; iki sıra kalır, küvetler büyür, düğmeler kenarlara çekilir |
| Oyun hissi (14 Ekim) | Parçacık efektleri **orta, sakin**: mükemmel topta kısa kıvılcım, doğru serviste kasaya uçan birkaç jeton, süslemede serpinti, sıkılan müşteride küçük bulut. Ekran sarsma yok. **Titreşim yok** |
| Yatay sipariş balonu (Kemal, 14 Ekim) | Balon uzayıp küvet etiketlerinin üstüne biniyordu: yatay olur (solda dondurma resmi, sağda adlar ve sabır çubuğu). 5. paketle birlikte |
| Bahşiş (14 Ekim) | Arka arkaya mükemmel servislerde müşteri küçük **bahşiş** bırakır; seri bozulunca ceza yok, sessizce sıfırlanır |
| Yardımcı çalışan (14 Ekim) | Parayla bir **yardımcı çalışan** alınabilecek (ör. masaları toplar, waffle makinesine bakar). **Assetlerden sonra**, makinelerle birlikte tasarlanır |
| Açılış ekranı ve Ayarlar (14 Ekim) | Açılışta arkada dükkânın sakin görünümü, önde **logo**, **Oyna** ve **Ayarlar**. Logo dosyasını **Kemal gönderecek**. Ayarlar: müzik ve ses, eğitimi yeniden göster, baştan başla (onaylı), dil (Türkçe / English, 6. adım), **ekran ayarları**: küvet etiketlerini ve sipariş balonundaki çeşit adlarını gösterme / gizleme (Kemal, 14 Ekim) |
| Makineler (14 Ekim) | Waffle ve limonata makineleri + yardımcı çalışan **assetlerden sonra** |
| Assetler (14 Ekim) | Önce **ücretsiz paketler** (Kenney, Quaternius; CC0). Claude indirir, yerleştirir, `docs/lisanslar.md`'ye yazar; Kemal'in bir şey yüklemesi gerekmez. **İlk karakterler** değişir (müşteriler, çalışan, sahip; yürüme ve oturma hareketleriyle) |
| Kroki | *Yerini 0.10 (Liman haritası) aldı.* Kemal paylaştı (14 Ekim, `docs/gorseller/kroki-liman.webp`): dükkân sahil yolunun deniz tarafında, **T biçimli iskelenin karşısındaki küçük kare** (yaklaşık 15–18 m). Krokide dükkânla deniz arasında kum var; oyunda **şimdiki ahşap teras kalır** (Kemal: "şimdiki kalsın"). Bugünkü düzen zaten yakın |
| Logo | Kemal gönderdi (14 Ekim): `public/gorseller/logo-kulahli.webp` (külahlı) ve `logo-yazi.webp` (yalnız yazı). Yazı kırmızı-krem, logonun asıl zemini **mor ve sarı**: oyunun renkleri **mor-sarı kalır**. Kullanılacak yerler: **açılış ekranı, ışıklı tabela, dükkânın ön cephesi (tentenin üstü), menü başlıkları**; yerine göre külahlı ya da yalnız yazı |
| Büyüme (14 Ekim) | Soru turuyla planlandı: aşağıda **bölüm 0.1**. Bugünkü "Alanlar" satın alması bu planla değişecek. **Assetlerden sonra** yapılır |
| Arayüz sıkışık (Kemal, 14 Ekim, telefon görüntüleriyle) | "Düğmeler inanılmaz büyük, çok fazla yer kaplıyor. Menü sistemi yok, her şey ortada." Düğmeler küçülecek; gün başı düğmeleri (Dükkânı geliştir, Vitrin, Yerleştir, Çalışan) tek bir menü düzeninde toplanacak; tezgahta altlık, süsleme, Geri al, Servis et daha az yer kaplayacak. 4. maddeyle (resimli menüler) birlikte ele alınır |
| Etiket boyu (Kemal, 14 Ekim) | Küvetlerdeki ad kartları ve sipariş balonundaki çeşit adları "inanılmaz büyük": küçülecek. Ayarlar'daki ekran ayarlarından ikisi de kapatılabilecek |
| Kış paketi (Kemal, 14 Ekim) | Aciliyeti yok: oyun hazır olduğunda, dönemi gelince yapılır |
| İş sırası (14 Ekim) | *Bitti; güncel sıra `docs/yol-haritasi.md`.* 1. Eğitim → 2. Tezgah küvetleri (vitrin yanlara, kamera dik) → 3. Çeşit başına fiyat ekranı → 3b. Etiketleri küçült → 4. Menü sistemi + küçük düğmeler + resimli menüler + "Yerleştir / devam et" ekranı → 5. Efektler + bahşiş + yatay balon → 6. Açılış ekranı + Ayarlar (logo gelince) → 7. Assetler (önce karakterler) → 8. Makineler + yardımcı çalışan → 9. Büyüme yapısı |
| Masalarda oturan müşteriler | (Kemal, 14 Ekim: "misafirler arada varsa masalara otursun") Dondurmasını alıp mutlu giden müşterilerin bir kısmı boş bir masa varsa oturup yer, sonra iskeleden gider. Tezgahın arkasındaki köşelere konan masalara oturulmaz |
| Sonraki iş sırası (14 Ekim) | *Bitti / yerini büyüme planı aldı; güncel sıra `docs/yol-haritasi.md`.* 1. Alanlar + masalarda oturan müşteriler → 2. Dükkân dışı için tabela benzeri yeni dekorasyon ürünleri (market zayıf kaldı) → 3. Çok çeşit dondurma (Türkiye'de 20 çeşit olağan): çeşitler zamanla açılır, vitrine sınırlı küvet sığar, **her sabah vitrine hangi çeşitlerin gireceği seçilir** (önerildi, onay bekliyor) → 4. **Kış paketi:** dükkân tatlıcı / kafe olur, kışın yalnız **sıcak çikolata** istenir; makyaj paketi olarak satılabilir |
| Topların sırası | Kural değil: yalnız altlık, çeşitler ve top sayısı tutmalı (13 Ekim) |
| Deneme telefonu | Elde hangisi varsa; orta seviye bir telefonda akıcı çalışmak hedef |

---

## 0.1 Büyüme planı (Kemal, 14 Ekim soru turu)

*Yapıldı (0.2–0.5).* Sayılar geçici; 7. adımdan beri `src/oyun/ayarlar.json`'da (0.12).

**Arazi**
- Dükkânın sağı, solu ve arkası **eşit dilimlere** (~4 m) bölünür; her dilim ayrı alınır.
- **Üst sınır yok:** krokideki dükkân sınır değil; sağa sola boş arazi oldukça büyüme sürer.
- Oyun **bugünkü boyutla** başlar. Dekorasyon yalnız dükkânın önündeki hizaya konur; yeni yerler satın alınır.
- **Yürüyüş yolu deniz tarafına alınır**, böylece her dilimin önü büyür. Bir dilim alınınca önü de oyuncunun olur. Yalnız alınmış dilimlerin önü kullanılır.
- Fiyat **her alımda artar** ve **yere göre** değişir: ön ve iskele tarafı pahalı, arka ucuz.

**Aşamalar (her biri ayrı ödeme)**
1. **Dilimi al.** Önce açık alan olur, masa ve dekorasyon konur.
2. **Duvar ör.** Dilim kapalı alana katılır. Şimdilik **anında** olur. Oyun çıkınca bir süre konur ve hızlandırma için ödeme yapılabilir (Kemal).
   - Pencere ve kapı kendiliğinden gelir (önde cam vitrin), sonradan değiştirilebilir.
   - Kapalı alan **ücret ödenerek** tekrar açık alana çevrilebilir.
3. **Mutfak (arka dilimler).** Duvarla kapatılan arka dilim, bir ödeme daha ile mutfağa katılır.
   - Mutfak önce **yalnız alan** verir, sonra alınanlar eklenir: makineler, yardımcı çalışanın yeri, depo (vitrinden ayrı, daha çok çeşit stokta).

**Kapalı alan ne işe yarar**
- İç masalar. Kışın, paket gelince yalnız içerideki masalar kullanılır.
- Makine yeri: waffle ve limonata makineleri.
- Daha uzun sıra, yani daha çok müşteri.
- İç dekorasyon: duvar süsleri, raflar, lambalar.

**Tezgah**
- Tezgah da dekorasyon gibi **modüler parçalarla** kurulur: düz, köşe, vitrinli, süsleme, makine.
- Parçalar alınıp kapalı alanda kareye konur. Kemal'in hayali: arka duvardan gelen, **önü açık U biçimi** bir dükkân.
- Tezgah uzayınca gelenler:
  - daha büyük vitrin (12'den fazla küvet olabilir),
  - **ikinci servis noktası,**
  - ayrı süsleme ya da makine tezgahı.

**İstasyonlar**
- Tezgah yakın planı **istasyonlara** bölünür: vitrin, süsleme, makine…
- **Sabah oyuncu bir istasyon seçer**, o gün onu oynar.
- Yardımcı çalışan yokken öteki istasyonlar **kapalı** kalır. Yardımcılar alındıkça açılır ve **yeteneklerine göre** o istasyonlarda çalışır.

**Ekran**
- Gün başında **İnşaat modu**: dükkâna üstten bakılır, dilimler renkli görünür.
- Dilime dokununca seçenekler ve fiyat çıkar: Al / Duvar ör / Mutfağa kat / Tezgah parçası koy.

### 0.2 Büyüme soru turu 2 (Kemal, 14 Ekim akşam)

0.1'i şu cevaplar netleştirir; çelişirse **bunlar geçerli**.

| Konu | Karar |
|---|---|
| Ön teras | Yol deniz tarafına kayar. **Ön teras da satın alınır**: başta yalnız dükkânın içi ve kapının önü açık |
| Arazi biçimi | **Kare kare** (~4×4 m). Her kare ayrı alınır |
| Alma sırası | Yalnız sahip olunan yere **komşu** kare alınır; arada boşluk kalmaz |
| Kamera | Dükkân büyüdükçe genel görünüm **kendiliğinden geri çekilir**; yakınlaştırma yine oyuncuda |
| İnşaat modu | **Yalnız gün başında** (müşteri yokken) |
| Renkler | Trafik ışığı: alınmış **yeşil**, alınabilir **sarı**, alınamaz **gri** |
| Duvar örülünce | İçeriye uymayan dış eşyalar **depoya döner**; içe uyanlar yerinde kalır |
| Kapı | Bugünkü kapı yerinde kalır. Ön duvar yeterince uzayınca (ör. 3 kare) **ikinci kapı** alınabilir; müşteri yakın olandan girer |
| Fiyat ölçüsü | **Bugünkü gibi**: ilk kare ~150–250, her alımda biraz artar; ön / iskele tarafı pahalı, arka ucuz |
| Duvarı yıkmak | **Ücretli**, duvara ödenen para geri gelmez |
| Eski "Alanlar" | Eski alınan yerin üstüne düşen kareler oyuncunun olur, eşyalar yerinde kalır |
| Boş mutfak | Fayans zemin, boş; makine ve depo geldikçe dolar |
| Uzun sıra | **Duvarla birlikte**: her kapalı kare sıraya yer ekler |
| İç masalar | Müşteriler dış masalar gibi iç masalara da oturur |
| İş sırası | 1) Kareler + yol denize + İnşaat modu + Al → 2) Duvar ör / yık + uzun sıra + ikinci kapı → 3) Mutfağa kat → sonra 3b (tezgah parçaları, istasyonlar, makineler, yardımcı). Her adım ayrı PR |

### 0.3 Ölçü ve tezgah bölümü (Kemal, 14 Ekim gece soru turu)

0.1 ve 0.2'yi şu kararlar netleştirir; çelişirse **bunlar geçerli**.

| Konu | Karar |
|---|---|
| Ölçü birimi | **Her şey 1×1 m'lik birimle.** Küsurat yok (Kemal: "küsurat istemiyorum") |
| Arazi karesi | **4×4 m**, içi **16 adet 1×1 m** eşya yeri (Kemal kararı Claude'a bıraktı: 4×4 bugünkü dükkâna ve alınmış karelere tam oturuyor) |
| Dükkân | **8×4 m** (2 kare). Önde 1 m müşteri sırası, arkada 8×3 m tezgah bölümü. Arka duvar 4,45'ten 4 m'ye gelir |
| Ön teras | 4 m (1 kare sırası) |
| Zemin | Dışarısı (teras ve alınan açık kareler) **1 m genişlikte, aynı hizada ahşap tahta**; yan yana kareler tek zemin gibi. İçerisi başka (koyu ahşap) |
| Eşya boyu | **Boyuna göre:** küçükler 1×1 (saksı, çöp kutusu, flama, sokak lambası, kara tahta, ışıklı tabela, külah figürü); bank, bisiklet, çiçekli kasa 2×1; sandalyeli masa ve şemsiyeli masa 2×2. Yerleştirirken **çevir** düğmesi |
| Tezgah bölümü | Bugün kullanılan çalışma alanı (vitrinli tezgah, arka tezgah, çalışanın yeri; 8×3 m) **tek parça**. Önünde hep 1 m müşteri sırası kalır, önü hep denize dönük |
| Taşıma | **İnşaat modunda, ücretsiz**; kapalı alanda her yere, 1 m adımlarla (ileri, geri, sağa, sola). Tezgah yakın planı ve müşteri sırası onunla birlikte gider. Altında kalan eşyalar depoya döner |
| Boy | İnşaat'ta **1 m adımlarla uzatılır / kısaltılır, 4–16 m**. Her yeni metre ücretli (80, geçici), kısaltmak bedava; bir kez alınan metre tekrar uzatınca yeniden ödenmez |
| 3b ile ilişki | Tek parça kalabilir; ileride gelecek modüler tezgah parçaları (köşe, süsleme, makine…) yanına eklenebilecek biçimde |
| Ne zaman | **Bu adımda.** Bugünkü 8×4 dükkânda yer yok; kısaltınca yana kayabilir, duvar adımıyla kapalı alan büyüyünce her yöne taşınır |

### 0.4 Duvar, pencere, kapı (Kemal, 14 Ekim gece soru turu)

| Konu | Karar |
|---|---|
| Duvar parçaları | Her duvar **1 m'lik parçalardan** oluşur. İnşaat'ta parçaya dokununca: düz duvar / pencere / kapı (kapı yalnız ön, yani denize bakan duvarda). Yan yana pencereler geniş bir cam gibi birleşir |
| Başlangıç | Yan duvarların (sağ, sol) ortasında **2 m pencere** hazır gelir; eski kayıtlarda da (Kemal: "sağ sol duvarlar çok kapalı yapıyor dükkânı"). Ön duvar eskisi gibi cam vitrin, arka duvar düz |
| Pencere ücreti | 1 m pencere **40** (geçici); düz duvara geri çevirmek bedava |
| Duvar ör / yık | Kare başına **150 / 50** (geçici; Kemal "daha ucuz" seçti). Yıkımda para geri gelmez. Duvar örülünce içeriye uymayan dış eşyalar depoya döner; içerinin zemini koyu ahşap |
| İkinci kapı | **Her zaman** alınabilir, **250** (geçici); ilk kapı bedava. Kapı düz duvara geri çevrilebilir, ama en az bir kapı kalır. Müşteri tezgaha yakın olan kapıdan girer |
| Sıra | Her kapalı kare sıraya yer ekler (0.2) |
| Ön teras | **Duvar örülmez** (Kemal, 14 Ekim: "yürüyüş yolunun yanındaki teras kısmı kapanmamalı, teras duvarsız kalmalı, yaz kış"). Ön teras sırası alınır, masa ve eşya konur ama hep açık kalır. Daha önce kapatılmışsa açılır, kapı dükkânın ön duvarına geri gelir |

### 0.5 Mutfak, tezgah parçaları, istasyonlar, makineler, yardımcı (Kemal, 14 Ekim gece soru turu)

Kalan büyüme işleri **tek pakette** (Kemal: "paketleri birleştirebilirsin, bol ekran görüntüsüyle").

| Konu | Karar |
|---|---|
| Mutfak | **Açık mutfak**: arka kapalı kare "Mutfağa kat" ile mutfak olur (kare başına **100**, geri çevirmek 50; geçici). Fayans zemin, dükkânla arası duvarsız, sınır çizgisi; müşteri girmez, masa konmaz, tezgah bölümü üstüne gelmez |
| Depo | **Şimdilik yalnız görüntü** (raflar, buzdolabı, kutular); oyuna etkisi sonra (Kemal: "sonranın işi olsun") |
| Tezgah parçaları | İnşaat'ta tezgah bölümünün sağ ya da sol ucuna eklenir / çıkarılır: **waffle makinesi** (600), **limonata makinesi** (400), **ikinci vitrin** (12'den fazla küvet), **ikinci servis noktası**, **köşe** (süs; U biçimi görünüşü için, işlevi yok). Bir kez alınan parça çıkarılıp yeniden eklenince tekrar ödenmez. Fiyatlar geçici |
| İkinci servis noktası | **Dondurma için değil, waffle ve limonata için** (Kemal). Önünde ikinci bir müşteri sırası oluşur; makine ürünleri buradan satılır |
| Waffle | Hamur dök (basılı tut, çizgide bırak) → kapak kapanır, renk çubuğu dolar, **altın sarıda aç** (erken soluk, geç yanık) → süsle → servis. Satış 6 (geçici) |
| Limonata | **Yalnız bardak doldur**: musluktan doldur, çizgide bırak, istenirse buz ekle → servis. Satış 3 (geçici) |
| İstasyonlar | Belgedeki gibi: güne başlarken oyuncu bir istasyon seçer (dondurma / waffle / limonata). Yalnız açık istasyonların ürünlerini isteyen müşteri gelir: oyuncunun istasyonu + yardımcıların istasyonları. Yardımcı kendi istasyonunun siparişlerini kendisi yapar |
| Yardımcı | İşe almak **300** + gün sonunda **yevmiye 40** (para 0'ın altına inmez; ceza yok). Her yardımcının iyi olduğu bir istasyon ve hızı (1–3 yıldız) var; işe alırken 3 aday. Görünüşü müşterilerle aynı Kenney parçalarından, önlüklü; **adını oyuncu yazar** |

### 0.6 İçecek standı, waffle süslemesi, ikinci vitrin (Kemal, 14 Ekim gece)

0.5'i şu kararlar değiştirir.

| Konu | Karar |
|---|---|
| İçecek standı | Limonata sebili "tek başına çok çıplak kaldı": yerine **içecek standı**. Şimdilik **yalnız kutu / şişe içecekler** (gazoz, kola, soda, vişne suyu, şeftali suyu; geçici): müşterinin istediği içecekleri dolaptan alıp servis et. Fiyatı Fiyat ekranından |
| İleride ayrı istasyonlar | Limonata, ayran, buzlu çay (doldurma); milkshake / frappe; kahve (barista; kışın kafeye geçişin başlangıcı); taze sıkma meyve suyu. "Acil değil", sonra karar verilecek |
| Waffle süslemesi | Üç grup: **çikolata** (sütlü, bitter, beyaz), **meyve** (çilek, muz, kivi, böğürtlen), **süsleme** (fındık, renkli şeker, hindistan cevizi, pudra şekeri). Müşteri **serbestçe birden çok** isteyebilir (aynı gruptan iki tane de) |
| Müşteri alanı | Tezgahla önündeki duvar arası **en az 1 m** (bugünkü kural; 1,5 m için tezgah 4 m'lik dükkâna sığmıyordu) |
| İkinci vitrin | **Kaldırıldı** (Kemal: "sevmedim"); vitrin en çok 12 küvet. Satın alınmışsa parası geri verilir |
| Assetler | Müşterilerin boyu tezgaha yetmiyor; karakterler, duvarlar, ürünler için yeni paketler. Claude aday listesini resimleriyle hazırlar, **Kemal seçer**; seçilmeden eklenmez |

### 0.7 Tasarım dili ve hazır paketler (Kemal, 14 Ekim)

Kemal'in seçtiği paketler: K2 Ultimate Modular Women + Men (Quaternius),
M1 Furniture Kit (Kenney), M2 Bakery Interior (Tiny Treats), M4 Restaurant
Bits (KayKit), G1 Food Kit (Kenney), D1 Watercraft Kit (Kenney), D4 City Kit
Commercial (Kenney), D7 Stylized Nature MegaKit (Quaternius). Paketler
olduğu gibi kullanılır; Blender yalnız bozuk ya da biçimi uymayan model için.
Hepsini tek oyun gibi göstermek için tasarım dili (onay: 14 Ekim):

| Konu | Karar |
|---|---|
| Palet | Oyundaki renkler (`src/sahne/renkler.ts`) + dört yeni ton: fayans, tekne mavisi, kiremit, pembe sıva. Dondurma, meyve, içecek renkleri olduğu gibi kalır; ekranın en canlı şeyi ürünler |
| Mor ve sarı | **Yalnız bizim dükkânın** (logo, tente, menü, önlük). Liman'daki öteki binalar, tekneler, sokak eşyaları almaz |
| Renk kuralları | Her renk paletten; saf siyah ve beyaz yok; bir eşyada en çok bir canlı renk |
| Işık ve yüzey | Tek sıcak güneş + gökyüzü dolgusu; her şey mat (cam ve metal hafif parlar); köşeli görünüm; doku yalnız zemin tahtası ve fayansta; gölgeyi yalnız büyük eşyalar ve insanlar verir; siyah kontur yok |
| Ölçü | 1 m ızgara. Yetişkin 1,70 m (1,55–1,85 karışık), çocuk 1,10–1,30, tezgah 0,95, masa 0,75, oturak 0,45, kapı 2,15, tavan 3,25 |
| Nasıl | Oyun her modeli yüklerken boyunu ölçüye getirir, renklerini palete çevirir (renk tonu paletten, açıklık modelin kendisiyle paletinkinin karışımı), yüzeyini mat yapar. Yanlış tona giden renkler için parça başına küçük bir **boya tablosu** ("şu renge yakın her şey şu renge"); Kenney paketlerinin hepsi aynı renk tablosunu paylaştığı için tek tablo yeter (`src/sahne/tasarimDili.ts`) |
| Yazı tipi | **Poppins** (Kemal, 22 Ekim: iki oyunun ortak tasarım dili; marka kiti her yerde Poppins). Bütün arayüz yazıları; dosyalar oyunun içinde (`public/yazitipi/`, internet gerekmez), kalınlıklar 400, 500, 600, 700. Satır aralığı eski görünüme yakın tutuldu (1,2) |
| Sıra | 1) tasarım dili sayfası (onaylandı), 2) her paketten 2–3 parça önce / sonra denemesi, 3) oyuna yayma (karakterler K2 ile değişir, boy sorunu böyle çözülür) |

### 0.8 Yol haritası, test kolaylıkları, ekran (Kemal, 14 Ekim gece soru turu)

Kemal: "acelemiz yok; bir şirketmiş gibi yerimizi, noktamızı ve yolumuzu bilmek
isterim." Sıralama Claude'da; Kemal "şimdi" demedikçe işler bu sırayla gider.

| Paket | İçerik |
|---|---|
| A | Test kolaylıkları ve ekran: 10.000 jeton, açılış ekranı (Yeni oyun / Devam et / Deneme dükkânı), döndürme ve duvar düğmeleri, haber şeridi |
| KKM | KKM'deki oyun sayfasına "Yol haritası ve durum" bölümü (ayrı depo, ayrı PR) |
| B | Liman haritası: KKM'deki Düzada haritasına göre dış dünya; T biçimli iskele, soldan girişli uzun liman, dükkânın arkasında zemin, binalar, ağaçlar |
| C | Kişiselleştirme (Sims gibi): dış boya, çatı, büyük ışıklı tabelalar, iç zemin, halı, tablo. Önce soru turu |
| D | Karakterler (K2). Google Drive "kota doldu" diyor; Universal Base Characters (itch.io) iç çamaşırlı gövde olduğu için uymadı |
| E | Hesap ve bulut kayıt (yayına yakın) |

| Konu | Karar |
|---|---|
| Jeton | Oyun yayınlanana kadar **her açılışta para 10.000'e tamamlanır** (harcanan geri gelir). Yayında kalkar. **22 Aralık 2026:** mağaza derlemesinde (`npm run build:magaza`) yok, oyun **0 jetonla** başlar; web denemesinde durur |
| Açılış ekranı | **Yeni oyun**, **Devam et** (kayıt varsa), **Deneme dükkânı**, Ayarlar. Yeni oyun kayıtlı dükkânı silmeden önce sorar |
| Deneme dükkânı | Ayrı kayıtta, ileri seviyede kurulmuş dükkân (geniş arazi, mutfak, tezgah parçaları, yardımcılar, dekor). Her açılışta baştan kurulur; yeni eklenen her şey buraya da konur. Oyuncunun kendi kaydına dokunmaz. Mağaza derlemesinde düğmesi ve kaydı yok (22 Aralık 2026) |
| Kamera düğmeleri | Yakınlaştır / uzaklaştır / ortala'nın yanına **basılı tuttukça dönen** döndürme düğmesi ve **tek duvar düğmesi**: açık (duvarsız) → yarım (kameraya bakan duvarlar kaybolur) → kapalı (hepsi ve tavan yerinde) |
| Haber şeridi | "Günaydın" yazısı ortadan kalkar; üstte saat ile jeton arasında bir şerit. Yeni haber ya da ipucu gelince **makul bir hızda 3 kez geçer, sonra kaybolur** (Kemal, 14 Ekim gece: "sürekli aynı yazının dönmesini sevmedim"). Genel görünümdeki ipuçları ve oyun haberleri oradan geçer. Tezgah ipuçları yerinde kalır |
| Gizli deneme anahtarı | 5 Aralık 2026'da eklendi (0.24), girişi 22 Aralık'ta değişti (0.33): Ayarlar → Hakkında → Sürüm → Deneme kodu, kodla seviye kilitleri açık. Yayında kalkar |
| Kayıt nerede | Şimdilik oyunun açıldığı tarayıcıda; telefon ve bilgisayar ayrı dükkân. Aynı dükkân için hesap + bulut kayıt gerekir (paket E) |

### 0.9 Karakterler (Kemal, 14 Ekim gece soru turu)

Paket: Quaternius Ultimate Modular Women + Men (K2). Google Drive kotası
yüzünden Kemal kendi Drive'ına kopyalayıp paylaştı. Karakterler D paketinden
öne alındı ("şimdi, ilk iş").

| Konu | Karar |
|---|---|
| Hangi karakterler | 10 gündelik kıyafet: kadın Casual, Formal, Worker, Suit; erkek Casual_2, Casual_Hoodie, Beach, Farmer, Worker, Suit ("şimdilik böyle, sonra değiştiririz") |
| Kimler | Müşteriler, çalışan, yardımcılar ve sahip hepsi bu paketten |
| Çeşitlilik | Ten (beş ton), saç ve kıyafet renkleri karışık; kıyafetler paletten, mor ve sarı yok. Aynı cinsiyetten başlar (saçıyla) gövdeler arasında karışır. Boylar kadın 1,55–1,75, erkek 1,65–1,85 |
| Çalışan | Oyuncu bedeni seçer: kadın ya da erkek (başta kadın). Kıyafet şimdilik gündelik (Casual), önlük kaldırıldı (0.11); ileride değiştirilebilir. Saç biçimi şapkasız başlardan |
| Sahip | Kadın Formal (elbiseli), dükkânın moru |
| Çocuklar | Şimdilik yok (pakette çocuk yok) |
| Hareketler | Şimdilik yürüme, bekleme, uzanma (çalışırken), oturma (bacaklar bükülerek) |
| Eski karakterler | Kenney Mini Characters silindi; yalnız gözlük modelleri kaldı |
| Sona kalanlar | Ağız: basit bir gülümseme çizilecek. Önlük daha iyi biçimli olacak (şimdi düz bir levha). Saçları başlardan ayırıp ayrı seçmek (Blender). Tezgaha varınca el sallama, servisi uzanıp alma, mutlu / mutsuz ayrılış. Kıyafet değiştirme |

### 0.10 Liman haritası (Kemal, 14 Ekim gece; B paketi)

Kaynak: Kemal'in KKM "2D · kur" haritası (ekran görüntüsü; KKM'nin hazır
ürettiği eski harita değil). Dondurmacı Kızlar iskelenin dibindeki kare.
Haritadan ölçülenler oyunun yönüne çevrildi (dükkânın önü denize bakar;
oyunda sağ = kuzeydoğu, kıyı boyunca).

| Konu | Karar |
|---|---|
| T iskele | Dükkânın tam önünden, kıyıya dik denize uzanır: ~100 m, ucunda ~45 m T başı. Kökü kumsalın ucunda |
| Kumsal | Dükkânla su arasında ~25 m kumsal (bugünkü rıhtım yerine); terastan iskeleye ahşap yol |
| Mendirek | ~400 m'lik yay: sağda kıyıdan başlar, ~250 m açıkta döner, solda açık biter; liman girişi solda. Ucunda bir şey yok |
| Yollar | Önde yürüyüş yolu (bugünkü taş yol), arkada araba yolu (~20 m geride) |
| Yapılar | Sağda kumsalda Liman İdare Binası (~160 m) ve Liman Deposu (~210 m) |
| Mahalle | Araba yolunun arkasında haritadaki gibi sokaklar ve alçak evler |
| Tekneler | Limanın içinde, iskeleye bağlı; biri ara sıra liman girişinden girip çıkar. Uzaktakiler sade çizilebilir ("belli bir yerden sonra iki boyutlu") |
| Ölçü | Gerçek ölçü |

### 0.11 Kişiselleştirme / görünüş (Kemal, 14 Ekim gece; C paketi)

Sims gibi: dükkânın dışı ve içi oyuncunun zevkine göre. Geliştir'de yeni
**Görünüş** sekmesi.

| Konu | Karar |
|---|---|
| Dış boya | Paletten 6–8 hazır renk |
| İç duvar | Ayrı seçilir; paletten 6–8 renk |
| Çerçeve ve tente | Pencere / kapı çerçevesi ve tente rengi ayrı ayrı seçilir |
| Çatı | Kiremit eğimli çatı, düz teras çatı + korkuluk, ahşap çatı / pergola, tente renkleri. Yapıldı (C2): Görünüş → Çatı'da dört seçenek; bugünkü düz dam baştan açık. Kiremitte sırt dükkân boyunca uzanır, her arazi karesinin kendi damı olur; pergola ön cephenin üstünden terasa 2,4 m uzanır |
| Tabelalar | Çatı tabelası, kaldırımda direk tabela, pencerede neon, iskele girişinde kemer. Yazı: dükkânın adı. Işıklılar akşam kendiliğinden yanar, sabah söner. Yapıldı (C3): Görünüş → Tabela; birden çok takılır, alınana dokununca takılır / çıkar. Çatı tabelası en öndeki sıranın ortasında, direk tabela iskelenin sağında kaldırımda, neon ön cephenin ortasına yakın bir camda ("DONDURMA" + külah), kemer iskelenin girişinde. Yeni ışık kaynağı yok (telefon); yalnız parlayan yüzeyler, saat ~19'da yanar, sabah 7'ye doğru söner |
| İç zemin | Ahşap tonları, damalı fayans, mozaik / karo, terrazzo / beton cila |
| Halı ve tablo | Eşya gibi yerleşir (halı yere, tablo bir duvar parçasına); taşınır, döndürülür, depoya kalkar. Yapıldı (C4): Dekorasyon → "Dükkânın içi için": paspas, yuvarlak halı, kilim, üç tablo ve boş çerçeve. Yalnız içeri konur. Halı yere serilir, üstüne masa konabilir. Tablo düz duvarın dibindeki kareye konur ve o duvara asılır (yeşil işaret duvarda); tezgahın arkasındaki duvara da asılır, mutfağa konmaz; köşede "Çevir" öbür duvara geçirir |
| Tablolarda | Soyut renk desenleri, dondurma çizimleri, deniz / tekne siluetleri (Düzada'ya özel bir yer çizilmez), boş çerçeve (Kemal sonra doldurur). İleride reklam alınabilir. 16 Kasım 2026: dondurma ve deniz tabloları Kemal'in onayladığı iki hazır resmi gösterir (Kems Ajans, Canva; `docs/lisanslar.md`); boş çerçeve boş kalır (Kemal 16 Kasım: Boş çerçeve eşyası boş kalır; iki tablo dondurma ve deniz resimlerini gösterir (#73)) |
| Fiyat | Her seçenek bir kez alınır, alınanlar arasında geçiş bedava. Başlangıçtaki görünüş baştan açık. Fiyatlar geçici |
| Satın almadan önce | Dokununca dükkân hemen öyle görünür (deneme); beğenilirse "Al", mağaza kapanınca alınmayan geri döner. Panel sağa çekilir, dükkân solda döndürülebilir |
| Kilitler | 8a'dan beri dükkân seviyesi kilitleri (0.12 exp tablosu). Eskiden: şimdilik yok. İleride her şey için bir deneyim (exp) sistemi: kimi para, kimi memnuniyet, servis edilen ürün / müşteri sayısı gibi ölçülerle açılır (ayrı çalışma) |
| Sıra | 1) boya, çerçeve, tente, zemin → 2) çatı → 3) tabelalar → 4) halı ve tablo |
| Önlük | Kemal: "berbat görünüyor, şimdilik kaldır." Daha iyisi yapılınca geri gelir |

### 0.12 Toparlama turları (Kemal, 15 Ekim)

İki soru turu (biri genel, biri konsept görseller ve oyun ekran görüntüleri
üstüne "sert" tur). Konsept görseller fikirdir; içlerindeki adlar, yerler ve
yazılar kanon değildir.

**Oyunun temeli**

| Konu | Karar |
|---|---|
| Müşteri tipi | Yok; hepsi aynı davranır, görünüşleri farklı |
| Para | Adsız jeton kalır |
| Gün süresi | Şimdiki gibi (~2 dk) |
| Oyunun adı | Henüz karar yok |
| Mevsim (kış) | ~~Henüz karar yok~~ → Kemal 5 Aralık 2026: 0.25 |
| Renkler | **Mor ve sarı ana renk kalır**; diğer renklere de yer açılır (pembe önemli değil). Marka kiti görseli fikir |

**Görsel kalite (sıra: önce hatalar, sonra güzellik)**

| Konu | Karar |
|---|---|
| Mutfak | Normal oyunda İnşaat'tan mutfak kurulunca dolaplar ve raflar gelir, **doğru yöne** bakar. Yapıldı (1. adım): depo arka duvarın içinde, önü dükkâna dönük; İnşaat'ta arka karelerde "duvar ör → Mutfağa kat" ipucu | **15 Ekim akşam:** buzdolabı hâlâ arkadan taşıyordu (derin model); depo duvardan 0,65 m içeri alındı, raf arka duvara dayalı
| Ön cephe camları | **Büyük vitrin camı**: dikmeler ince, yalnız uçlarda ve birkaç metrede bir. Yapıldı (1. adım): camın iki ucunda ve üç metrede bir |
| Kapı | Müşteri gelince açılır, geçince kapanır; açılınca **zil sesi**. Yapıldı (1. adım): müşteri ya da sahip 1,7 m'ye yaklaşınca açılır |
| Gün bitmiyor (15 Ekim akşam) | Oyuncu içecek / waffle istasyonundayken kapanıştan sonra yardımcının elindeki sipariş bitmiyordu (yardımcılar oyun saatiyle çalışıyordu, saat kapanınca duruyor). Yardımcılar artık kapanıştan sonra da işleyen ayrı bir sayaçla çalışır; kimsenin bakmadığı istasyonun sırasında kalan müşteri kapanıştan sonra cezasız gider |
| Tezgahı ve mutfağı taşıma (15 Ekim akşam) | Kural aynı: tezgah ve önündeki 1 m sıra kapalı alanda, mutfağın dışında; mutfak arka sıralarda. İnşaat'ta artık nedeni yazar: arkada mutfak varsa "önce mutfak karesini Dükkâna çevir", arkası kapalı değilse "duvar ör"; mutfak karesinde "taşımak için Dükkâna çevir, başka arka kareyi Mutfağa kat" |
| Deneme dükkânı (15 Ekim akşam) | Kemal: "şeklini beğenmiyorum". Yeni yerleşim: iki sıra derin, beş kare geniş; önde geniş vitrin camlı oturma salonu (iki masa, kilim, yuvarlak halı, tablolar, saksılar), arka sırada tezgah ve parçaları, en arkada iki karelik mutfak |
| Araya giren ev | Kamerayla dükkân arasına giren ev **yarı saydam** olur. Yapıldı (1. adım): şimdilik ön sıradaki büyük binalarda; yeni mahallede bütün evlere uygulanacak |
| Menü | Dört grup: **Dükkân** (inşaat + yerleştir + görünüş), **Ekip** (çalışan + yardımcılar), **Ürünler** (vitrin + çeşitler + fiyat), **Mağaza** (satın almalar). Yapıldı (1. adım): gruba dokununca üstünde alt işler açılır; Mağaza doğrudan eşyaları açar |
| Mahalle | "Savaş alanı gibi" kutular yerine iki-üç katlı müstakil Ege evleri. İzinli dört paketin (Kenney, Quaternius, Tiny Treats, KayKit) hepsi kullanılabilir; **önce adaylar gösterilir, Kemal seçer**. **Seçildi (15 Ekim):** Quaternius Simple Buildings (küçük evler ve düz damlı apartmanlar) + Kenney Modular Buildings (dar, düz damlı, balkonlu kasaba evleri). Renk: çoğu beyaz badana, aralarda krem, sıva pembesi, açık sarı; pencere ve kapılar mavi ya da yeşil; **pencere camları açık renk** (koyu cam beğenilmedi). Adaylar: `docs/gorseller/ev-adaylari/` |
| Zemin | Taş döşeli sokaklar ve kaldırımlar, çimen ve bahçeler, zeytin, çam, begonvil. **Kum yalnız sahilde**. Yapıldı (2. adım): mahalle dört sıra ada, iki yana 200 m (ötesi sis); ağaçlar telefon için kodla çizilen sade şekiller (paket ağaçları 5–9 bin üçgen, çok ağır); dükkânın çevresindeki kaldırım da taş döşeme |
| Deniz ve kumsal | Açılış konsept görseli gibi: yumuşak low-poly, hafif dalga, kıyıda köpük, kayalar, sıcak ışık. Yapıldı (2. adım): dalgalar ekran kartında, kıyıya yakın açık turkuaz → açıkta koyu mavi, kıyıda gelip giden köpük; kumda ton farkları ve ıslak şerit |
| Boşluklar | Kumsal daralır ve dolar; yürüyüş yolunda bank, saksı, ağaç, lamba. Yapıldı (2. adım): sekiz şemsiyeli şezlong grubu, ters çevrilmiş iki sandal, kayalar, iskele başında fıçı ve sandık, korkuluğun önünde saksıda zeytinler. Lambalar ve yürüyüş yolunun uzaması 3. adımda |
| Liman canlılığı | Yürüyüş yolu sise kadar uzanır, iki yanı ışıklı; sokak lambaları; arka yoldan geçen arabalar; yayalar; martılar ve kediler; tekne çeşidi ve renkleri; deniz ve ortam sesi. Mahalle sokakları haritadaki gibi eğik, uzağı sisle kapanır. Liman binalarına tabela şimdilik yok. Yapıldı (3. adım): yürüyüş yolu iki yana 320 m'ye uzar, korkuluklu, iki yanı akşam yanan fenerli; arka yolda iki yönde arabalar (KayKit); yürüyüş yolunda gezenler; limanın üstünde martılar; yürüyüş yolunda üç kedi; yelkenli, sürat teknesi, römorkör; ara sıra martı sesi (deniz sesi zaten vardı). Dik sokaklar ~29° eğik (krokideki gibi); damlar kiremit |
| Akıcılık | Ayarlara **grafik kalitesi** (düşük / orta / yüksek). Yapıldı (3. adım): Ayarlar → Ekran → Grafik. Düşük: gölge yok, çözünürlük 1, mahalle yalnız yakın iki sıra, gezen yok, 3 araba. Orta (varsayılan): çözünürlük en çok 1,5. Yüksek: 2, daha çok araba ve gezen |

**Karakterler**

| Konu | Karar |
|---|---|
| Ağız | Basit gülümseme, hep aynı. Yapıldı (4. adım): bütün karakterlerde başa bağlı küçük bir gülümseme |
| Önlük | Bedene oturan önlük geri gelir; **dükkân üniforması** (mor önlük, renkli tişört, şapka) seçeneği, yardımcılar da giyebilir. Yapıldı (4. adım): önlük gövdenin bel ve göğüs ölçüsüne göre kavisli (etek, göğüslük, bel bağı); eğilince bedenle oynar. Çalışan ekranında "Dükkân üniforması": sarı tişört, mor kasket, mor önlük; açıkken yardımcılar da giyer |
| Hareketler | Tezgaha varınca el sallama; mutlu / mutsuz ayrılış; çalışan ve sahip ara sıra el sallar. Yapıldı (4. adım): müşteri tezgaha ilk varınca el sallar; memnun giden biraz hızlı ve hoplayarak, memnun olmayan yavaş ve öne eğik yürür; çalışan genel görünümde 25–45 saniyede bir, sahip her durağında el sallar |
| Çalışan | Kıyafet seçimi gelir; saçlar başlardan ayrılmaya çalışılır (sonuç garanti değil). Yapıldı (4. adım): çalışan ekranında Kıyafet (kadın: gündelik, şık, iş, takım; erkek: gündelik, kapüşonlu, plaj, tulum, iş, takım). Saçlar başlardan ayrıldı: yüz hep aynı, saç seçilen başın saçı (yalnız aynı bedenin paketteki saçları; yeni saç modeli yok) |

**Oynanış**

| Konu | Karar |
|---|---|
| İçecek istasyonları | Sırayla: limonata / ayran / buzlu çay → milkshake / frappe → kahve (barista) → taze sıkma |
| Stok | Hafif stok: küvetler gün içinde azalır, gün sonunda düz bir sipariş ekranından alınır; biten çeşit o gün istenmez, ceza yok. Çiftlik / üretici sahnesi şimdilik yok |
| Sıra | Hep dolu olmasın: bazen uzun, bazen boş |
| Otomatik kamera | Tezgaha kendiliğinden geçiş Ayarlar'dan kapatılabilir |
| Süslemeler | Bugünkü üçü kalır; yenileri sonra satın alınır |
| Eşyalar | Renk seçeneği; **konfor** (oturanın memnuniyeti) ve **çekicilik** (müşteri sıklığı) puanları; yumuşak **yıpranma** (solar, istenirse boyanır; ceza yok) |
| Yorum defteri | Şimdilik yok; **üstteki kayan yazı müşteri yorumlarına ayrılır** (kayan yazıda yıldız ve kısa neden; yorum cümleleri gün sonu kartında, Kemal onayladı 1 Aralık 2026) |
| Festival | Sonra; bayramlar gibi özel günler. Ad, tarih, özel çeşitler Kemal'in |
| Sonraki fikirler (listede) | Gedikli müşteriler (aynı yüz tekrar gelir), hava durumu, iç duvarda külah / meyve deseni, **seyyar dondurma arabası** (yardımcılar alınınca; yol kenarında ya da plajda) |

**Deneyim (exp) sistemi**

| Konu | Karar |
|---|---|
| Yapı | Bir ana seviye; altında ayrı seviyeler: **eşya almak için dükkânın seviyesi, yetenekler için çalışanın seviyesi**. **Tek exp havuzu** (15 Ekim, exp turu): her exp ana seviyeye ve türüne göre dükkân ya da çalışan seviyesine gider; ödüller ana seviyeden |
| Kazanç | Servis edilen müşteri, memnuniyet / MÜKEMMEL toplar, kazanılan para, günlük hedefler. **El işi çalışana** (servis, MÜKEMMEL top, altın sarı waffle), **işletme dükkâna** (para, yıldız, günlük hedef) |
| Seviye atlayınca | Yeni şeyler satın alınabilir olur, küçük para ödülü, hediye eşya, yeni müşteri yüzleri / daha çok müşteri. Gün içinde üstte kısa parlama; ödüller ve açılanlar **gün sonu kartında "YENİ!"** |
| Dükkân seviyesi kilitleri | Eşyalar ve ışıklar, görünüş ve tabelalar, çeşitler, büyüme (vitrin, arazi kareleri, tezgah parçaları, yardımcılar). Seviye gelene kadar "Dükkân seviyesi N" görünür; gelince yine parayla alınır. Denemek (görünüş) kilitliyken de olur |
| Eski kayıtlar | 1. seviyeden başlar; alınmış hiçbir şey kilitlenmez |
| Yetenekler (8b) | Usta kepçe, Hızlı eller, Sohbet, Güler yüz. Çalışan her seviyede yetenek puanı kazanır, oyuncu ağaçta harcar; her yeteneğin 3 basamağı. Yapıldı (8b): Ekip → **Yetenekler** ekranı (dört satır, üçer basamak; alınan sarı, alınabilen parlar). Usta kepçe MÜKEMMEL aralığını %10 / 20 / 30 genişletir (kepçe ve hamur göstergesi de genişler); Hızlı eller dolumu ve pişmeyi %10 / 20 / 30 kısaltır; Sohbet sabrı %15 / 30 / 45 uzatır; Güler yüz bahşişi %20 / 40 / 60 artırır, 2. basamakta bahşiş bir servis erken başlar. Basamaklar 1 / 2 / 3 puan; çalışanın her seviyesi 1 puan (ayar dosyası `yetenek` bölümü). Harcanmamış puan varsa Ekip ve Yetenekler'de sarı nokta; seviye panelinde ve gün sonunda yetenek puanı yazar |
| Günlük hedefler (8c) | Her sabah 3 hedef; tutunca exp ve biraz jeton, tutmazsa ceza yok. Yapıldı (8c): güne başlayınca altı türden üçü seçilir (müşteri, MÜKEMMEL top, kazanç, 5 yıldız; makine / stand varsa waffle, içecek); ana seviyeyle %5 büyür. Gün içinde genel görünümde sol üstte liste; tutulan hedef +30 jeton, +15 dükkân exp. Gün sonu kartında da görünür |
| Yıldızlar | Exp ile birleşir; yıldız dükkânın yorumları gibi görünür (Kemal'in konsept çizimleri). **Hem gün sonu kartında hem kayan yazıda** (8c): müşterinin yıldızı ve oyunun verisinden nedeni; cümleler Kemal'in. Yapıldı (8c): nedenler MÜKEMMEL toplar, güzeldi, top küçük / büyük, biraz pahalı, çok bekledi, altın sarı waffle, waffle tam pişmemiş. Her servisten sonra kayan yazıda "Yorum ★★★★☆ · neden"; gün sonunda "Bugünün yorumları": en iyi iki ve en düşük iki, yanında müşterinin küçük rengi ve yorum cümlesi. **Yorum cümleleri** (Kemal onayladı, 1 Aralık 2026: "Hepsi girsin"): her neden için beş cümle, Türkçe ve İngilizce (`src/metinler/` → `yorum.cumle.*`). "Güzeldi" ekranda 3 yıldız ya da altındaysa olumlu cümle yıldızla çelişmesin diye ayrı dört cümleden ("Fena değildi, idare eder." gibi). Cümle her yorumda o nedenin listesinden seçilir; seçim kararlı (yorumun günün listesindeki sırası ve müşterinin görünümünden): ekran yeniden çizilince ya da dil değişince aynı cümle kalır. Kayan yazıda cümle yok, orası kısa kalır. **5 yıldızda olumsuz neden yok** (Kemal, 1 Aralık 2026): ekranda 5 yıldız görünen yorumda "top küçük", "top büyük" ve "biraz pahalı" seçilmez; yerine bütün toplar MÜKEMMEL ise "MÜKEMMEL toplar", değilse "güzeldi" gelir. Öbür nedenler aynı |
| Sıra (8c) | Saate göre dalga (öğleden sonra ve akşamüstü kalabalık) **ve** ara sıra birden gelen grup. Yapıldı (8c): açılıştan sonraki ilk saat ve 22.00 sonrası ×0,6; 14–17 ×1,3; 18–20 ×1,2; ±%15 dalgalanma. Günde 1–3 grup, 3–4 kişi, 1,2 sn arayla (sıra sınırı aynı); haber şeridinde "Bir grup müşteri geliyor". Sayılar ayar dosyasında (`sira`) |
| Otomatik kamera (8c) | Başta açık; Ayarlar'dan kapatılır. Yapıldı (8c): Ayarlar → Ekran → "Sipariş gelince tezgaha kendiliğinden geç". Kapalıyken kamera kendiliğinden tezgaha geçmez, servisten sonra da dükkâna dönmez; "Tezgaha geç" düğmesi parlar |
| Hız | İlk günler hızlı (ilk gün 2–3 seviye), sonra yavaşlar; 30. günde ana seviye ~15 |
| Sayılar | Claude'un önerisi, Kemal "Başla" dedi (15 Ekim). Hepsi ayar dosyasında (`exp` ve `kilit` bölümleri), KKM → Ayarlar'dan değişir. Çalışan: servis +2, MÜKEMMEL top +1, altın waffle +1. Dükkân: her 10 jeton +1, 5 yıldız +2, 4 yıldız +1, günlük hedef +15. Ana eşik 30, her seviye +35; dükkân ve çalışan 20, +20. Ödül: seviye × 50 jeton, 5 seviyede bir hediye eşya (≤ 260 jeton), her seviye müşteri %2 sık (en çok %30). Kilit seviyesi fiyattan: ≤100 → 1, ≤200 → 2, ≤300 → 4, ≤500 → 6, ≤800 → 9, üstü 12; arazi her yeni kare için +2 seviye; ilk yardımcı 3, sonrakiler +3 |
| Yapıldı (8a) | Exp, üç seviye, kilitler, üstte seviye rozeti (dokununca üç seviyenin çubuğu), "Seviye N!" parlaması, gün sonunda "YENİ!" (seviyeler, ödül jetonu, hediye, açılanlar). Deneme dükkânı ileri seviyede, kilitsiz |

**Açılış ekranı ve galeri**

| Konu | Karar |
|---|---|
| Açılış | Arkada oyuncunun kendi dükkânı, gün batımında, yavaş dönen kamera. Yapıldı (5. adım): açılışta ışık gün batımı saatinde, kamera biraz geriden dükkânın çevresinde yavaşça döner; mor perde yalnız kenarlarda. Oyun başlayınca kamera oyuncunun bakışına döner |
| Galeri | "Dükkânı gez"de çekilen fotoğraflar birikir. Yapıldı (5. adım): çekilen her fotoğraf galeriye girer; Galeri açılış ekranında (kayıt varsa) ve mola menüsünde. İki sekme: Fotoğraflarım / Albüm. Fotoğrafa dokununca büyür: Sil (bir kez daha sorar), İndir, Geri. Fotoğraflar kayıttan ayrı durur (baştan başlayınca silinmez); deneme dükkânının fotoğrafları ayrı |
| Albüm | Dükkânın fotoğrafı **ayda bir** kendiliğinden çekilip albüme girer. Yapıldı (5. adım): oyunda **bir ay 30 gün** (Kemal onayladı, 15 Ekim); her ayın ilk günü 18.30'dan sonra genel görünümdeyken sabit bir açıdan çekilir (ekranda bir şey değişmez, haber şeridinde "albüme girdi" geçer). O akşam hep tezgahta kalınırsa ayın sonraki ilk fırsatında. Deneme dükkânında çekilmez |

**Araçlar, dil, yayın**

| Konu | Karar |
|---|---|
| Ayar paneli | Bütün fiyat, süre ve oranlar oyunda tek bir ayar dosyasına taşınır; **KKM'deki oyun sayfasında "Ayarlar" sekmesi** onları gösterir ve düzenler. Değişikliğin oyuna nasıl gideceği (KKM'ye GitHub anahtarı ya da kopyala-yapıştır) o adımda seçilir. Yapıldı (7. adım, oyun tarafı): 197 ayar 15 bölümde `src/oyun/ayarlar.json`'da; her ayarın Türkçe adı, birimi, gerekirse notu yanında. Oyun yalnız `deger`leri okur (`src/oyun/ayarlar.ts`); değerler eskisiyle birebir aynı. Yazma yolu: **GitHub anahtarı** (Kemal, 15 Ekim; KKM → Oyun → Ayarlar → "Oyuna gönder" PR açar). Puanlama (MÜKEMMEL = 5 yıldız gibi) ve ölçüler (kare 4 m) oyunun kuralı sayılıp kodda kaldı |
| İngilizce | **Şimdi** eklenir (ileride başka diller için temel). Yapıldı (6. adım): bütün yazılar `src/metinler/en.json`'da; Ayarlar → Oyun → Dil: Türkçe / English. Seçim bu cihazda saklanır; hiç seçilmemişse telefonun dili Türkçeyse Türkçe, değilse İngilizce açılır. Ondalık sayılar dile göre (4,5 / 4.5). Dükkânın adı (logo) ve vitrindeki **DONDURMA** neonu oyun dünyasının parçası; İngilizcede de **Türkçe kalır** (Kemal, 15 Ekim: "evet") |
| Bulut kayıt | Yayına yakın, Google ile giriş |
| Deneme yayını | Web |
| Eski deneme araçları | `#deneme` (+5000) ve `#hizli` kaldırıldı; Deneme dükkânı yeter |
| Çalışma düzeni | Uyanıkken adım adım; "uyuyorum" deyince onay beklemeden sürer, işler tek PR'da (CLAUDE.md) |
| KKM | AI Studio önizlemesi GitHub'dan elle eşitleniyor; yeni sekmeler görünmüyorsa önce eşitlenir |

## 0.13 İnce tasarım, içecekler, stok (Kemal, 15 Ekim akşam soru turu)

Kemal: "grafik dizayn kısmı çok kalın ve etli duruyor, daha narin ve ince
şeyler olsun"; "yol tarafına yol çizgileri ve sokak lambaları"; küvetler için
"dondurma küvetlerinin gerçekle alakası olmadığını farkında mısın? Bar
konusunda komple assetlere ihtiyacımız olabilir."

| Konu | Karar |
|---|---|
| İnceltme | Paneller ve kartlar, düğmeler, üst bilgi ve menü; krem zeminlerdeki yazılar iri. **İnce çizgi, yumuşak gölge**: 1–2 px kenar, hafif bulanık gölge, daha küçük köşe yuvarlaklığı; renkler aynı (mor-sarı), yazı orta kalınlıkta. Yapıldı (9a): kenarlar 1,5 px, alttaki keskin gölgeler yumuşak gölgeye döndü, yazılar ~%10 küçük ve bir kademe ince; simgeler (duraklat, para, saat…) eski kalınlıkta |
| Menülerin yeri | Menüler benzer yerde, **sağda** başlasın. Yapıldı (9a): mağaza, vitrin, çalışan, yetenekler, yardımcılar aynı genişlikte sağdan açılır; gün sonu, mola, ayarlar ortada kalır |
| Yol | Kesik beyaz orta çizgi, ince kenar çizgileri, ara ara yaya geçidi, kaldırımla yol arasında açık gri bordür. Yapıldı (9a) |
| Sokak lambaları | **Eski tip, iki yanda**: koyu yeşil demir direk, fener başlık; karşılıklı değil sıralı; akşam yanar. Yapıldı (9a): 24 m arayla, iki yan 12 m kaydırılmış |
| İçecek istasyonu | **Tek içecek istasyonu**: bugünkü stand büyür, yeni içecekler dolaba ve tezgaha eklenerek açılır |
| İçecek hazırlama | **Karışık**: basit olanlar seçip ver, kahve ve milkshake mini oyunlu |
| İçeceklerin açılması | Dükkân seviyesi + para (8a kilitleri gibi) |
| Kahve | **İkisi de**: Türk kahvesi, buzlu kahve; espresso bazlılar |
| Vitrin ve bar modelleri | Bugünkü küvetler gerçek dondurma vitrinine benzemiyor (gerçekte paslanmaz tepsilerde kabarık dondurma, önde kavisli cam). Önce izinli paketlerden aday sayfası, Kemal seçer (9b). Aday sayfası hazır: `docs/gorseller/vitrin-bar-adaylari/` (V vitrin/dolap, M makine, B bardak/şişe, D dondurma/meyve, T tezgah). İzinli paketlerde gerçek bir dondurma vitrini yok; V0 koddan çizildi (paslanmaz küvetler, kabarık dondurma, kavisli cam, küvetlerde farklı doluluk) |
| Kemal'in model seçimi (15 Ekim akşam) | V0, V1, V2, V6, V7 · M1, M2, M3, M5, M7 · B1, B2, B4, B8, B9, B10, B13, B14 · D1, D2, D4–D12 · T1–T10 (aday sayfası: `docs/gorseller/vitrin-bar-adaylari/`). Dondurma vitrini **V0** (9c'de oyunda); V6–V7 dolap, M kahve / espresso / blender / kettle / kasa, B bardak ve şişeler 9d içeceklerde; D külah, top, sundae, çubuk, krem şanti ve meyveler, T tezgah parçaları sonraki görsel işlerde; V1–V2 pasta camekânları için yer sonra konuşulacak |
| Vitrin (9c, yapıldı) | Gövdeye gömülü, üstü açık paslanmaz küvetler; içinde kabarık, spatula izli dondurma; doluyken kenarın üstüne taşar, stok azaldıkça küvetin dibine iner, bitince boş kalır. Müşteri tarafında kavisli cam, üstte cam raf ve sıcak ışık şeridi; bazı küvetlerde spatula |
| Stok: azalma | Görünür doluluk: top alındıkça küvetteki dondurma alçalır; biten çeşit o gün istenmez. Yapıldı (9c): boş küvete dokununca top alınmaz, "küvet boş" haberi çıkar; geri alınan top küvete döner; yardımcının kullandığı da düşer |
| Stok: sipariş | Gün sonunda tek tuş "Hepsini doldur" (toplam fiyat), istenirse kalem kalem artı / eksi; düz liste. Yapıldı (9c): gün sonu kartında "Stok" (azalanlar, Hepsini doldur, Kalem kalem); gün başında Ürünler → **Stok**; azalan kalem varsa menüde nokta. Kapasite ve alış fiyatları ayar dosyasında (`stok` bölümü, geçici: küvet 40 top, top 3 jeton…) |
| Stok: kapsam | Dondurma, külah / kap / kup, süslemeler, içecek malzemeleri |
| Stok: biterse | Biten istenmez; hepsi biterse dükkân o gün cezasız erken kapanır. Yapıldı (9c): sıradakilere ayrılan stok da sayılır; istenecek hiçbir şey kalmayınca "Stok bitti" haberiyle kapanır, sıradakilere servis sürer. Waffle stoğu yok (kapsamda yoktu) |
| Sıra | 9a ince tasarım + yol → 9b vitrin ve bar aday sayfası → 9c gerçekçi vitrin + hafif stok → 9d içecekler |
| İçecekler (9d, yapıldı) | Tek stand büyüdü. 15 içecek: başta gazoz, kola, soda, vişne, şeftali; sonra ayran, buzlu çay, limonata, çay (seç ver) ve milkshake, frappe, Türk kahvesi, espresso, buzlu kahve, taze portakal suyu (**basılı tut, aralıkta bırak**; sonuç memnuniyeti ve MÜKEMMEL eki verir). Açma: Geliştir → Çeşitler → İçecekler, dükkân seviyesi (2–7) + para; seviye ve fiyatlar ayar dosyasında (`icecekAcma`, kilit `icecek.*`, geçici). Hazırlanan içeceğin fiyatı içecek fiyatı × çarpan (kahve 2–2,5, milkshake 3). Dolapta yalnız açık şişe / kutular; dolabın üstünde açık içeceklerin aletleri (çaydanlık, cezve, espresso, blender, sürahi, sıkacak); verilen içecek kabıyla (çay bardağı, fincan, uzun bardak) tezgaha konur. Deneme dükkânında hepsi açık |

### 0.13.1 Hata listesi (Kemal, 15 Ekim akşam, oynarken)

| Konu | Karar / yapılan |
|---|---|
| Mola menüsü | "Anasayfaya dönüş, çıkış yok"; "çıkış derken giriş ekranına dönmekten bahsettim, ana sayfa gibi düşün": tek düğme **Çıkış**, dükkânı kaydeder ve giriş (açılış) ekranına döner |
| Tam ekran | "Web'den oynadığımız için tam ekran düğmesi": mola menüsünde ve açılışta **Tam ekran**; açılınca ekran yatay kilitlenmeye çalışır. iPhone Safari izin vermiyor, orada düğme görünmez |
| Arkadaki evler | Dükkânın tam arkasındaki ilk sıra yalnız alçak evlerden (görüntüyü kesmesin) |
| Yardımcı adayları | "Hepsine sen bir isim yaz, ben değiştirebileyim": adaylar hazır adla gelir (görünüşüne uyan, dükkânda olmayan; 2000'lerin sık adları), kutudan değişir. Kanon değil |
| Buzdolabı | Kapaklarıyla derin; arkası arka duvarın içinde kalacak kadar öne alındı |
| Tente | "Tabelaları kesiyor, tenteler aşağı doğru olur": duvardan dışa doğru aşağı iner, pencerenin hemen üstünden başlar |
| İnşaat | "Taşımayı, çerçeveyi, kapıyı bulamıyorum": hiçbir şey seçili değilken **Ne yapmak istersin?** (Tezgahı taşı / uzat, Pencere ve kapı). Pencere ve kapıda duvarlar arasında ◀ ▶ ile gezilir (ön cepheden başlar), seçili parça beyaz yanar. Panel sağda dar sütun |
| Saçlar | "Kısa saç yok, bazılarının adı var kendi yok"; "çözemezsen adları olanlarla değiştir": pakette kadın için 2 (kısa, dalgalı), erkek için 4 (kısa, kabarık, dik, yana taralı) ayrı saç var; seçenekler bunlar. Kadının kısa saçı tanınmıyordu, düzeldi. Daha çok saç yeni model ister (sonra) |
| Önlük | "Önlüğü çıkarma düğmesi": önlükte **Yok** seçeneği (üniformada yine mor önlük) |

### 0.13.2 Hata listesi (Kemal, 15 Ekim gece, 9c'den sonra)

| Konu | Yapılan |
|---|---|
| Günlük hedefler | Tezgahtayken de görünür: sol üstte, küçük |
| Gün sonu | Sol sütun kendi içinde kayar, Tamam hep altta görünür; sağ üstte hafif saydam yedek çarpı |
| İki sıra küvet | Dokunma alanı yalnız küvetin ağzı kadar: öndeki küvet arkadakine taşmaz |
| Gözlük, küpe | Saçsız yüze ve gözlere göre yerleşir (saç başın ölçüsünü kaydırıyordu) |
| Ön tabela | 2 m, ön cephenin ortasında; alt kenarı tentenin üstünde, levha çatıdan taşar |
| Yazılar | Eğitimde "İpucunu geç"; "yevmiye" yerine "günlük ücret" |
| Süsleme düğmeleri | Hepsi aynı genişlikte |
| İki dondurmalı sipariş | Balonda adlar ve süslemeler dondurma dondurma ayrı (1:, 2:) |
| Mesai sonrası | Saat durmaz, kırmızı yanarak ilerler; kaça kadar çalışıldığı görünür |
| Fazla mesai ücreti | Kemal: "Evet". Kapanıştan sonra başlayan her saat için her yardımcıya ek ücret (geçici 10 jeton, ayar dosyasında `yardimci.mesaiSaatlik`); gün sonu kartında "Fazla mesai (N saat)" satırı; para 0'ın altına inmez |
| Tablolar | Yerleştirmede elde başka eşya seçiliyken de duvardaki tabloya dokununca kalkar |
| İş kısmına ışık | Kemal: "İkisi de, tezgah ışığı daha zayıf olsun". Tezgahın üstünde tavandan sarkan mor abajurlu küçük lambalar, hep yanık, tek ve zayıf ışık; mağazada **Duvar lambası** (aplik, 120 jeton): tablo gibi duvara asılır, mutfak duvarı dahil, yakına vuran sıcak ışık. Duvara asılanlar artık mutfağa da asılabiliyor |
| Sonraya kalanlar (soru) | Mutfak dekorasyonu ve zemini, tezgah içi ürünleri seçme, giriş ekranı ve künye, iki cihazdan oynama (kayıt kodu / bulut), oyuncu kaydı ve kişisel bilgiler, kendi modellerin için rehber |

## 0.14 Soru turu (Kemal, 15 Ekim gece: "tüm soruların için soru turu yapalım")

| Konu | Karar |
|---|---|
| Mutfak dekorasyonu | Mutfağa yalnız mutfak eşyası konur (raf, dolap, kasa, tezgah); zemini dükkândan belirgin farklı (fayans). Dükkân eşyası (masa vb.) mutfağa konmaz |
| Tezgah içi ürünler | Arka tezgahtaki ürünler Kemal'in seçtiği modellerden (B kavanoz / şişe, M kahve / blender / kasa, D meyve / krem şanti); mağazadan alınır, arka tezgahta yer seçilir |
| Giriş ekranı | Dördü de: köşede **künye** (metni Kemal'in; şimdilik [YER TUTUCU]), arkada **canlı liman** (yürüyenler, tekneler, martılar), **Yenilikler** düğmesi (son eklenenler), **oyuncu kartı** (oyuncu adı / ID, dükkân seviyesi) |
| İki cihaz | Önce **kayıt kodu**: bir cihazda kod üretilir, öbüründe girilir. Hesap ve bulut kayıt sonra |
| Oyuncu bilgisi | Yalnız oyuncu adı (takma ad) + otomatik ID. Ad soyad, doğum günü alınmaz (KVKK yükü) |
| Bulut yeri | Oyuna ayrı bir Firebase projesi (KKM'ninkine karışmaz); kurulumu Kemal kendi Google hesabıyla yapar, adımlar anlatılır |
| Bulut kayıt (E, kod hazır; 16 Ekim) | Giriş ekranında oyuncu kartında **☁ Google ile bağlan**. Buluta yalnız kayıt gider (takma ad + oyuncu ID'si içinde); Google'daki ad, e-posta yazılmaz. Oyun kaydettikçe en çok 30 saniyede bir, sekme kapanırken hemen yazar. Bağlanınca bulut ile bu cihaz farklıysa "Hangi dükkân kalsın?" (gün ve jetonla); bu cihazda kayıt yoksa buluttaki kendiliğinden gelir. Deneme dükkânı buluta gitmez. Kurulum adımları `docs/bulut-kurulum.md`, kurallar `firestore.rules`; ayar dosyası (`src/bulutAyari.json`) boşken düğme görünmez. **Uygulamada henüz kapalı: Kemal Firebase projesini kurup dört değeri gönderince açılır** |
| Kendi modeller | Tek sayfalık **model hazırlama rehberi** (`docs/model-rehberi.md`) |
| Sıra | Bu turun işleri (mutfak, tezgah içi, giriş ekranı, kayıt kodu, rehber) tek PR'da → 9d içecekler |

**Yapılanlar (0.14):**
- Mutfak: buzdolabı, mutfak rafı, kasalar, mutfak tezgahı mağazada "Mutfak için" başlığında; yalnız mutfak karelerine konur, öbür eşyalar mutfağa konmaz. Kendiliğinden çizilen depo kalktı: yeni mutfağa ve eski kayıtlardaki mutfağa raf ve buzdolabı taşınabilir eşya olarak konur. Zemin mavi-gri / beyaz fayans.
- Arka tezgah: Dükkân → **Arka tezgah**. Arka tezgah 0,6 m'lik yuvalara bölünür; yuvaya dokunup ürün seçilir. 24 ürün: eski dördü (kavanozlar, kap yığını, eski kahve makinesi, eski kasa) bedava; Kemal'in seçtiği M1, M2, M3, M5, M7, B1, B2, B4, B8, B9, B10, B13, B14, D1, D6, D8–D12 parayla (bir kez alınır, her yuvaya konur). Modeller `public/modeller/tezgah/`.
- Giriş ekranı: sol altta künye (ilk iki satır kanondan: Düzada · Liman Mahallesi · iskele yanı; ilk yıllar · 2000'lerin başı; üçüncü satır [YER TUTUCU], metni Kemal'in), sağ altta oyuncu kartı (takma ad dokununca değişir, ID `DK-XXXXXX`, dükkân seviyesi, gün), **Yenilikler** listesi (`src/oyun/yenilikler.ts`), arkada daha çok yürüyen ve alçaktan uçan martılar.
- Kayıt kodu: giriş ekranında **Kayıt kodu**. Kod oluştur → kopyala / paylaş; öbür cihazda yapıştır → Yükle → o cihazdaki dükkânın yerine geçer. Kod kaydın sıkıştırılmış hâli (sunucu yok); albüm fotoğrafları taşınmaz.
- Model rehberi: `docs/model-rehberi.md`.
- Yerel eşyalar (Kemal, 16 Ekim: "oyun assetlerinin lokalize olması gerekmez mi"): izinli paketlerde yok; koddan çizildi ve arka tezgaha eklendi: ince belli çay bardakları (tabakta, demli çay), Türk kahvesi fincanları (yaldızlı, köpüklü), bakır cezve, iki katlı çaydanlık, 2000'lerin plastik su ısıtıcısı. 9d içeceklerde de bunlar kullanılacak. Kemal'in düzeltmeleri (16 Ekim): çay bardağının ağzı daraldı, cezvenin sapı gövdeye bakır boyunla bağlandı, çaydanlığın iki katına siyah kulp geldi.
- Künyenin üçüncü satırı (Kemal: "o yer tutucuya bir yazı ekleyebilirsin"): "Düzada evreninden bir oyun".

## 0.15 Hava durumu (Kemal, 16 Ekim soru turu)

| Konu | Karar |
|---|---|
| Havalar | Dördü de: **güneşli**, **çok sıcak**, **bulutlu / rüzgârlı**, **yağmurlu** (yazın nadir sağanak) |
| Etkisi | **Hafif**: çok sıcakta biraz daha çok müşteri ve içecek siparişi daha sık; bulutluda biraz, yağmurda biraz daha az müşteri. Ceza, kayıp yok |
| Tahmin | Gün sonu ekranında **yarının tahmini**; stok ona göre doldurulur |
| Gün içinde | **Bazen değişir**: açılıştan 3–7 saat sonra (güneş bulutlanır, bulut yağmura döner, yağmur açar…). Değişecekse tahminde "öğleden sonra … olabilir" yazar; değişince kayan yazıda haber |

**Yapılanlar (0.15):** üst bilgide saatin yanında hava simgesi; gün sonunda "Yarın" satırı. Sıcakta güneş daha sarı ve parlak, ufuk solgun; bulutluda ışık ve gök griye döner, gökte low-poly bulutlar sürüklenir, flamalar ve deniz dalgaları hızlanır; yağmurda damlalar (dükkânın içine düşmez), uzak sisli, yağmur sesi, martılar susar. Hava değişince görüntü birkaç saniyede döner. İlk gün hep güneşli. Olasılıklar ve etkiler ayar dosyasında (`hava` bölümü; geçici: güneşli %50, sıcak %25, bulutlu %17, yağmurlu %8, değişim %20; müşteri sıklığı sıcak %115, bulutlu %95, yağmurlu %75; sıcakta içecek payı %150). Açılış ekranı hep açık gün batımı.

### 0.15b Eşyaların konforu ve çekiciliği (exp soru turundaki "Eşyalar" maddesi)

Her eşyanın 0–3 **konfor** ve 0–3 **çekicilik** puanı var; mağaza kartında yazar. Yerleşen eşyaların toplamı Geliştir → Dekorasyon → Genel'de görünür. **Konfor** her servis edilen müşterinin memnuniyetine küçük ek yapar (puan başına 0,03 yıldız, en çok 0,4; geçici); **çekicilik** müşterileri daha sık getirir (eskiden her eşya eşit sayılıyordu). Puanlar `src/oyun/dekorasyon.ts`'te, etkiler ayar dosyasında (`cekicilik` bölümü). Renk seçeneği ve yıpranma bu maddenin kalanı, sonra.

### 0.15c Gedikli müşteriler (Kemal, 16 Ekim gece: "her işi bir öncekinin üzerine yaz")

Çok memnun kalan (4,5 yıldız ve üstü) dondurma müşterisi bazen (%15) **gedikli** olur; kayan yazıda haber çıkar. Sonra gelen dondurma müşterilerinin bir kısmı (%20) gediklilerden biridir: aynı görünüşte gelir, balonunda "♥ Gedikli" yazar, ilk topu hep sevdiği çeşittir (vitrinde ve stokta ise). En çok 8 gedikli. Adları yok (adlar Kemal'in). Oranlar ayar dosyasında (`gedikli` bölümü).

### 0.15d İç duvar deseni ("Sonraki fikirler": iç duvarda külah / meyve deseni)

Görünüş → İç duvar'da üç desenli seçenek: **külahlı** (mor ve sarı toplu külahlar), **meyveli** (limon ve kiraz), **şeritli** (lila-krem dikey şerit). Desen 50 cm'de bir tekrar eder; koddan çizilir. Fiyatlar geçici (450, 450, 350).

### 0.15e Eşya renkleri (exp soru turundaki "Eşyalar: renk seçeneği")

Masa örtüsü, şemsiyeli masanın şemsiyesi ve örtüsü, bank minderi beş renkten seçilir (mor, sarı, Ege mavisi, kiremit, yeşil); bedava. Yerleştirirken "Bitti"nin yanındaki renk düğmeleriyle; konmuş eşyaya dokununca kalkar, renk değiştirilip yine konur. Yıpranma sonra.

### 0.15f Yumuşak yıpranma (exp soru turu: "solar, istenirse boyanır; ceza yok")

Dışarıdaki eşyalar konduktan ya da boyandıktan 5 gün sonra güneşte yavaşça solar (günde %3, en çok %30; yalnız görünüş, etkisi yok). Dekorasyon → Genel'de "Dışarıdaki eşyalar · N eşya güneşte soldu" ve **Boya** düğmesi (eşya başına 15 jeton; geçici). Kaldırılıp yeniden konan eşya solukluğunu korur. İçerideki eşyalar solmaz. Eski kayıtlarda eşyalar yüklendiği gün boyanmış sayılır.

### 0.16 Açık işler soru turu (21 Ekim; `docs/soru-cevap/acik-isler-1.md`)

- **Açılış ekranı etiketi:** sol altta "Dondurmacı Kızlar / Düzada, TR / yıl"; yalnız açılış ekranında, yıl cihazın saatinden. Eski künye yazısının yerine geçti (bitti).
- **Ekran:** Geliştir kartları ve inşaat kutusu telefona sığmıyordu. Bitti: eşya kartları küçük (sırada 5 kart; konfor 🛋, çekicilik ✨ simgeyle), alçak ekranda panel başlığı tek ince satır; inşaat'ta seçim yokken kutu dar, düğmeler alt alta.
- **Görsel dil ve marka:** ikon, arayüz, logo kiti ve tanıtım görselleri; üretim KKM'de. İkonlar dolu, yuvarlak hatlı. Şu anki logo kalır, çeşitleri (kare simge, tek renk, küçük) çıkar. Nerede duracağı (Figma / Canva / KKM) başlarken kararlaşır. 3B model kaynağı (süslemeler dahil): sonra.
- **DK Lite:** ayrı küçük oyun; dik ekran, 2B çizim, numaralı bölümler. Oynanış: raftan müşteriye gönder (örnek: Tasty Travels; ad ve görseller kanon değil). Dondurma erir; kuralı Claude'un öneri oyunu üzerinden konuşulacak. Can sistemi: 5 can, yarım saatte bir; denemede yok. Para modeli (bekleme / reklam) yayın döneminde. Deposu açık (Kemal KKM'ye soracak). Ekran düzeltmelerinden sonra başlar.
- **Seyyar dondurma araba:** bekleyen oyun işlerinin ilki. Dekorasyon gibi yerleştirilir; seviyeyle açılır, satın alınır. Sabah "bugün arabada çalış" seçilir; o gün dükkânı yardımcılar işletir, arabada saat hızlı akar (rölanti). Az çeşitle.
- Oyunun adı ve para modeli: yayına yakın. Mevsim: ilk sürümden sonra (değişmedi).

### 0.17 Dönem (Kemal, 4 Kasım 2026)

- **Dönem 2020 sonrası** (künyeyle uyum; önce 2000'lerin başı yazıyordu). KKM'deki Düzada künyesi "Dondurmacı Kızlar: 2020–" diyor; Kemal: "2020 sonrası (oyun düzelsin)". Oyun yine dükkânın kuruluş yıllarında geçer. Önceki bölümlerde "2000'ler" diye geçen notlar o günün kaydıdır; oyunda dönemle çelişebilecek yerler için Kemal'in kararları (4 Kasım):
  - Mango ve yaban mersini için "dönem için az yaygın" notu kalktı; çeşitler kalır.
  - Su ısıtıcısı kalır.
  - Yardımcı ad önerileri 2020'lere göre yenilendi (4 Kasım): Kemal'in seçtiği liste, kadın 15, erkek 15 (`src/oyun/adOnerileri.ts`).
  - Liman'daki kafe (2010 sonrası) artık Dondurmacı Kızlar'dan önce açılmış oluyor; Kemal: sorun yok. İkisi farklı yerler.

### 0.18 Seyyar dondurma arabası, ilk parça (Kemal, 4 Kasım 2026 akşam; yol haritası 11c)

0.16'daki kararın ve 7. turun (`docs/soru-cevap/acik-isler-1.md`) ilk oynanabilir hâli. Belgede yazmayan her sayı **[Kemal] deneme değeri**: ayar dosyasında (`araba` bölümü, `esya.seyyarAraba`, `kilit.esya.seyyarAraba`) notuyla durur, KKM → Ayarlar'dan değişir; Kemal onaylayınca kesinleşir.

- **Alma ve yerleştirme:** Dekorasyon → "Dükkânın dışı için" bölümünde "Seyyar dondurma arabası". Dükkân seviyesiyle açılır, parayla alınır, depoya gider; öbür dış eşyalar gibi yalnız dışarıdaki karelere konur, kaldırılıp taşınır, çevrilir. 2 × 1 m. Bir tane alınır (ikincisinde kartta "Araban var"). Fiyat ~~500~~ → **1000** (Kemal 6 Aralık 2026, 0.26), kilit **dükkân seviyesi 6** (Kemal 6 Aralık 2026: aynı kalır; fiyattan kilit kuralının dışında). Konfor ve çekicilik şimdilik 0 [Kemal].
- **Model:** Depodaki hazır paketlerde seyyar araba yok; kodla kuruldu (mor gövde, sarı şerit, iki teker, itme kolu, mor-sarı şemsiye, kapakların üstünde üç top). Mağaza resmi `#onizleme=seyyarAraba` ile çekildi.
- **Sabah seçimi:** Araba yere konmuşsa güne başlarken istasyon ekranında dördüncü kart "Seyyar araba" çıkar. Yardımcı yoksa kart kapalıdır ("Önce bir yardımcı al"; 0.16: "yardımcılar alınınca"). Seçilince yardımcılar bütün kurulu istasyonlara dağılır, dondurma vitrini boş kalmaz (önce dondurmada iyi olan, yoksa ilk yardımcı); yerleri yine dokunarak değişir.
- **Arabada gün (rölanti):** Dükkân açıkken saat **3 kat** [Kemal] hızlı akar; kapanınca araba da kapanır, saat normal hızına döner (fazla mesai şişmesin). Kapanışta yardımcıların elindeki sipariş biter, sıradakiler cezasız gider; o günün tek hedefi kazançtır (0.22, 30 Kasım 2026). Oyuncu tezgaha geçmez; çalışan arabanın yanında, itme kolunun dibinde durur. Dükkânda yalnız yardımcıların istasyonlarına müşteri gelir, siparişleri yardımcılar yapar. Gün gerçekte kısaldığı için dükkâna gelen müşteri azalır (müşterilerin geliş aralığı gerçek saniyeyle). Sağ altta "Bugün seyyar arabadasın · saat 3 kat hızlı · N satış · jeton".
- **Arabada satış (ilk parça: kendiliğinden):** Dükkân açıkken her **15 oyun dakikasında** [Kemal] bir tek toplu külah satılır. Çeşitler vitrinin ilk **3** çeşidi [Kemal]; fiyat o çeşidin dükkândaki top fiyatı. Stok dükkânla ortak (çeşit ve külah düşer); biten çeşit satılmaz, ceza yok. Para dükkâna exp verir (yıldız yok); günün kazanç hedefine sayılır.
- **Gün sonu:** Araba günü "Günün kazancı"nın altında iki satır: "Dükkân (yardımcılar)" ve "Seyyar araba (N satış)".
- Arabadaki seçim kaydedilmez: her sabah yeniden seçilir.
- **Sonraki parça:** 0.18b (Kemal, 5 Aralık 2026: "hepsi tek pakette").

### 0.18b Seyyar araba, ikinci parça (Kemal, 5 Aralık 2026; öneri `ajans/seyyar-araba-2`)

Oyun Tasarımcısı'nın soru seti (Kems Ajans, 5 Aralık 2026) ve Kemal'in cevapları. 0.18'deki deneme sayıları **aynen kalır** (fiyat 500, kilit seviye 6, saat 3 kat, 15 oyun dakikasında bir satış, 3 çeşit, tek araba; Kemal: "şimdilik kalsın", oynayıp KKM → Ayarlar'dan düzeltir).

| Konu | Karar |
|---|---|
| Sıra | Çeşit seçimi, hava, elle servis ve yakın kamera **hepsi tek pakette** |
| Yer | **Oyuncunun dış karelerinde** (bugünkü gibi); plaj / yol kenarı yok |
| Çeşit seçimi | **Sabah seçim ekranı, "Otomatik" düğmesiyle** (vitrin ekranı gibi) |
| Hava | **Hafif etki:** sıcakta daha çok, yağmurda daha az satış; ceza yok. Oranlar DENEME, Kemal onaylar |
| Elle servis | Oyuncu arabada kendi eliyle satar, arabaya yakın kamera; **"araba kendi satsın" seçeneği de kalır** |
| Elle serviste saat | **Saat hızlı kalsın, müşterinin sabrı gerçek saniyeyle sayılsın** |
| Elle servis gününün hedefleri | **Normal hedefler:** müşteri, MÜKEMMEL top, 5 yıldız, kazanç; **sayıları o gün saatin hızına bölünür** (3 kat hızlıysa üçte biri; Kemal, 5 Aralık 2026, 2. tur) |
| Elle servisin kazancı (2. tur) | **Elle satışa ek kazanç**, oran DENEME, ayar dosyasında; kendi satmaya yakın bir denge |
| Kapanış (2. tur) | **Arabaya henüz varmamış müşteriler cezasız gider**; sıradakilere servis sürer |
| Arabanın siparişleri (2. tur) | **Sadeleşir:** yalnız külah, 1–2 top |

**Nasıl çalışır (bu pakette yapılan):**

- **Sabah:** istasyon ekranında "Seyyar araba" seçilince altında iki düğme çıkar: **Elle servis** · **Araba kendi satsın** (seçim kayıtta saklanır; ilk açılışta Elle servis). Altında tek satır: bugünün durumu ve havanın arabaya etkisi ("Güneşli: arabada satış %100"). Sonra **Arabadaki çeşitler 3/3**: önce **Otomatik**, yanında bugünkü vitrinin çeşitleri (tek sıra, yana kaydırılır). Seçilen çeşitler sarı; üç seçiliyken öbürleri soluk. Bir çeşide dokununca Otomatik kapanır. Çeşitler bugünkü vitrinden seçilir, çünkü stok dükkânla ortak ve stokta yalnız vitrindekiler var. Seçim ve Otomatik kayıtta saklanır, her sabah görünür.
- **Otomatik:** vitrindeki çeşitlerden dün en çok satan üçü; dün satış yoksa vitrinin ilk üçü (ilk parçadaki kural).
- **Elle servis günü:** dükkânı yine yardımcılar işletir (0.18), saat 3 kat hızlı akar. Arabanın önüne ayrı bir sıra gelir (en çok 3 kişi, DENEME); müşteriler yürüyüş yolundan arabanın önüne yürür, dükkânın arkasındaysa yanından dolaşır, arabaya bakarak sıra olur. Sipariş sadedir (Kemal, 5 Aralık 2026, 2. tur): **yalnız külah, 1 ya da 2 top, süsleme yok**, yalnız arabanın çeşitlerinden; iki toplu olma payı %35 (DENEME, `araba.ikiTopPayi`). Süsleme yok, çünkü arabada sos ve süsleme kabı yok, rölantideki satış da tek külah; sade sipariş kısa güne uyar. Müşteri gelince kamera arabanın yakın planına geçer (Ayarlar'da otomatik kamera kapalıysa sağ alttaki **Arabaya geç** düğmesi parlar). Yakın plan tezgahınkiyle aynı bakış: arabanın arkasından, şemsiyenin altından; arabanın üstünde üç açık küvet (krem kasa, önü mor), kepçe, altlık, solda yalnız **Külah** düğmesi, Geri al ve Servis et dükkândakiyle aynı; süsleme düğmeleri arabada çıkmaz. Yakın planda şemsiyenin direği bakışı kesmesin diye görünmez. Genel görünümde arabanın kapakları açık, küvetler görünür; çalışan arabanın yanında durur.
- **Sabır gerçek saniyeyle:** saat 3 kat hızlıyken de arabadaki müşterinin sabrı, saat normal hızdaymış gibi akar (dükkândaki 80 oyun dakikası ≈ 12 saniye; yeni sayı yok). Duraklatınca sabır da durur.
- **Elle satışın kazancı (2. tur, DENEME):** dondurmanın tutarı **%300** olur (`araba.elleKazanc`; bahşiş aynı). Neden 300: gün gerçekte saatin hızı kadar (3 kat) kısa, elle satış sayısı az kalıyordu. Bot denemesinde (Deneme dükkânı, güneşli gün, bot yavaş servis etti) elle servis günü arabadan **7 satışta 327 jeton** geldi; çarpansız ilk denemede 7 satışta 141 jetondu. Araba kendi sattığında güneşli günde **51 satışta 510 jeton**. Elle servis biraz geride kalır ama yıldız, exp ve pul sayaçlarına da katkı verir; hızlı oynayan oyuncu farkı kapatır.
- **Para, yıldız, sayaçlar:** elle satış dükkândaki servis gibi sayılır: para, bahşiş, yıldız ve yorum, MÜKEMMEL top, çalışan ve dükkân exp'i; günün müşteri / MÜKEMMEL / 5 yıldız sayılarına ve pul toplamlarına (0.19) girer. Gün sonunda "Seyyar araba (N satış)" satırı elle satışları da gösterir.
- **Hedefler:** elle servis günü hedefler müşteri, MÜKEMMEL top, 5 yıldız ve kazanç arasından seçilir (waffle ve içecek hedefi çıkmaz; oyuncu o gün o istasyonlarda değil). Sayılar dükkândaki gibi seviyeyle büyür, sonra **saatin hızına bölünür** (bugün 3 → üçte biri; denemede 123 jeton, 8 müşteri, 4 kez 5 yıldız, üçü de tutuldu). Araba kendi sattığı gün yalnız kazanç (0.22).
- **Kapanış (2. tur):** dükkân kapanınca arabaya **henüz varmamış**, yolda yürüyen müşteriler cezasız gider; sırada yerine varmış olanlara dükkândaki gibi servis sürer, sabırları azalmaz (denemede fazla mesai 2 saatten 1 saate indi); dükkânın sırası 0.22'deki gibi cezasız dağılır. Kapanıştan sonra saat normal hızda akar.
- **Araba kendi satsın (rölanti):** ilk parçadaki gibi (15 oyun dakikasında bir tek toplu külah), çeşitler artık sabah seçilenler.
- **Hava (DENEME, Oyun Geliştiricisi önerisi, 5 Aralık 2026):** ayar dosyasında `araba` bölümü: çok sıcakta **%130**, bulutluda **%90**, yağmurda **%60** (güneşli %100). Araba kendi satarken satış sayısını çarpar (kesirler birikir, gün içinde dengelenir); elle serviste arabaya gelen müşteri sıklığını çarpar. Havanın dükkâna etkisi (0.15) ayrıca sürer.
- **Yeni ayarlar** (KKM → Ayarlar'da görünür, hepsi DENEME): `araba.siraEnCok` 3 (ikinci servis noktasının sırasıyla aynı), `araba.sicakSatis` 130, `araba.bulutluSatis` 90, `araba.yagmurluSatis` 60, `araba.elleKazanc` 300, `araba.ikiTopPayi` 35. Arabaya müşteri gelme aralığı dükkândakiyle aynı ayar (`gun.gelisEnAz` / `gelisEnCok`, gerçek saniyeyle).
- **Denenmeyen:** gerçek telefonda denenmedi. Bot tarayıcıda telefon boyunda (844 × 390, yatay) Deneme dükkânında denendi: seçim ekranı (Türkçe ve İngilizce), arabaya müşteri gelişi, yakın plan, kepçe, servis, sabırla giden müşteri, kapanış ve gün sonu (iki modda). Ekran görüntüleri `docs/ekran/seyyar-araba-2/`.

**Makyaj paketleri (Kemal, 5 Aralık 2026; yalnız karar, bu pakette kod yok):**

- Paket eşyaları **yalnız görünüştür**: konfor ve çekicilik puanları bedava muadilleriyle aynı (parayla kolaylık yok).
- **Mağaza kurulana kadar paket içleri oyuna hiç girmez** (jetonla alınan eşya olarak da, Deneme dükkânında da).
- Şenlik, mevsim ve bayram süsleri: **almaya hak kazanıldıysa oyuncu istediği zaman koyar** (takvime bağlanmaz).
- Bayrak ve bayram süsleri **satılır** (öbür paketler gibi).
- Paket adları, fiyatları ve içerikleri Kemal'in; aday listesi Kems Ajans'ta (`mesai/oyun-tasarimcisi/dondurmaci-makyaj-ve-araba-05-12.md`).

### 0.19 Ödül: pul koleksiyonu (Kemal, 15 Kasım 2026; kazanma 1 Aralık 2026)

- Posta pulları bütün oyunlarımızın **ortak ödül sistemi**; Dondurmacı Kızlar da buna katılır.
- Pullar sırayla kazanılır; bir çeyreğin üç pulu toplanınca daha büyük ve süslü **4. pul** gelir ("3+1" seri). Kazanılan pul kaybolmaz.
- Gerçek posta pulu gibi (tırtıklı kenar, ince çerçeve); **her pul ayrı tasarlanır**, tek şablon yok. **Pulun üstünde yazı yok**; çeyrek ve yıl pulun altında, sayfada yazar. Tasarlanana kadar sade yer tutucu durur; görseller Kemal onaylayınca girer.
- Oyunlar arasında ortak bir **koleksiyon sayfası** dili: her yıl bir bölüm, her çeyrekte üç aylık pul ve yanında büyük pul; kazanılan tam renkli, kazanılmayan soluk. 3B oyun olduğu için sayfa 2B arayüz olarak gelir.
- **Pul toplam kazanımla gelir, takvime bakmaz** (Kemal, 1 Aralık 2026; KKM). Her geçilen eşik **sıradaki** pulu verir: ilk eşik Ocak 2027 pulunu, sonraki Şubat 2027 pulunu… Pul anahtarları (`YYYY-AA`, `YYYY-Q1…Q4`) ve koleksiyon sayfası aynı kalır; "gelecek ay kilitli" takvim kilidi yerine sıradaki pul "sıradaki", ondan sonrakiler kilitli görünür. Çeyreğin üç pulu tamamlanınca büyük pul gelir.
- **Eşik türleri sırayla döner** (Kemal, 1 Aralık 2026): toplam müşteri → toplam MÜKEMMEL top → toplam 5 yıldızlı yorum → toplam tutulan günlük hedef → başa. Her tür kendi toplamına bakar. Eşik sayılarını Oyun Tasarımcısı belirler (Kemal, 1 Aralık 2026); ayar dosyasında (`src/oyun/ayarlar.json` → `pul`): **1200 müşteri, 1200 MÜKEMMEL top, 900 beş yıldızlı yorum, 250 tutulan günlük hedef** (Oyun Tasarımcısı önerisi, 1 Aralık 2026; gerekçe 0.19a). Her turda eşik büyür: 2. turda iki katı, 3. turda üç katı (DENEME; büyüme kuralı aynen kaldı).
- **Toplam sayaçlar** (Kemal, 1 Aralık 2026): bu cihazda, dükkân kaydından ayrı (`src/oyun/toplamlar.ts`); "Yeni oyun" silmez. Sayım kodun geldiği günden başlar. Her gün sonunda o günün sayıları eklenir (müşteri, MÜKEMMEL top, 5 yıldızlı yorum günün özetindeki gibi sayılır: waffle ve içecekte mükemmel servis de 1 MÜKEMMEL sayılır; tutulan günlük hedef o günün tamamlanan hedefleri). Deneme dükkânının günleri sayılmaz.
- **Ayın görevi kalktı** (Kemal, 1 Aralık 2026): aylık büyük görev, sayıları ve "geçen ayın görevi" yok; eski DENEME kuralı ("oyun o ay açılınca o ayın pulu") koddan kaldırıldı. Oyun yayınlanmadığı için geçiş kodu yok.
- **Mevcut ödüller pulla birlikte durur, pula dönüşmez** (Kemal, 15 Kasım 2026): seviye ödülleri ve hediye eşya olduğu gibi kalır.
- Ayrıntı: Kems-Ajans deposunda `docs/pul-koleksiyonu.md`. Kod yapısı kart oyunundaki `src/pul/` klasörü örnek alınarak kuruldu.
- **Soluk pul ve açılış** (Kemal, 1 Aralık 2026, Cards Club'daki pul için: "pul deseni gidiyor pullarda"; üç oyunda aynı): kazanılmamış pulda kenar (tırtık, kâğıt) her durumda tam ve net, soluk olan yalnız resim (neredeyse tek renk, çok düşük kontrastlı siluet; sürpriz). Resmi olmayan kazanılmamış pul: aynı net kâğıt, içi düz siluet renginde. Yeni kazanılan pul Galeri → Pullar'da ilk görünüşünde (gün sonundaki "Yeni pul!" satırından ya da sonra) bir kez ~1 sn açılır: soluktan renkliye, hafif büyüyüp yerine oturur; ses yok; "hareketi azalt" açıksa yalnız yumuşak geçiş. Tekrar açılışta oynamaz (`src/pul/acilis.ts`).
- **Yeni pul duyurusu** (Kemal, 1 Aralık 2026): o gün pul kazanıldıysa gün sonu ekranında en üstte "Yeni pul!" satırı (birden çoksa sayısıyla, "Yeni pul! (2)"); dokununca Galeri → Pullar açılır. Pul gün sonunda işlendiği ve gün sonu ekranı kayan yazıyı örttüğü için ertesi sabah (sabah menüsünde) üstteki kayan yazıda "Yeni pul! Galeri → Pullar" iki kez geçip kaybolur; bu sırada gelen öbür haberler onu kesmez, sonra sırayla gelir. **Duyuru kaybolmaz** (Kemal, 1 Aralık 2026; ayrıntı 0.19a sonu).
- **Pul koleksiyonu ekranı oyunda** (1 Aralık 2026; #84, toplam kazanım `ajans/toplam-kazanim-pul`): Galeri'de üçüncü sekme **Pullar** (Galeri açılış ekranından ve mola menüsünden açılır). Koleksiyon **Ocak 2027** pulundan başlar (Kems Ajans `kkm/pullar.json`). Üstte kaç aylık ve büyük pul kazanıldığı, altında tek satır ilerleme: "Sıradaki pul: 64 / 100 müşteri". Her yıl bir kutu (yeniden eskiye), çeyrekler ikişer ikişer: üç pul ve yanında büyük pul, altında çeyreğin ayları ve yılı. Kazanılan pul dolu yer tutucu çerçeve (onaylı pul görseli yok; `src/pul/pullar.ts` boş, görsel gelince tek satır), sıradaki soluk, sonrakiler kilitli. Kod kart oyunundaki `src/pul/` yapısıyla aynı; kazanma `src/pul/kazanma.ts`.

- **Pul yılı ve onaylı pullar** (Kemal, 7 ve 8 Aralık 2026): pullar Ocak 2027 ile başlar; önceden 2026 diye çizilen pullar bir yıl ötelendi, yalnız yılı değişti ("çizilenler bir sene sonraya ötelenir, yalnız yıl değişsin"; 2026-10..12 → 2027-10..12, 2026-Q4 → 2027-Q4). Oyunun kendi kaydı zaten 2027'den başladığı için oyuncunun kazandığı pullarda taşınacak bir şey yoktu. Kemal'in 8 Aralık'ta Pul Onay Panosu'nda onayladığı dört pul (2027 Ekim, Kasım, Aralık ve 4. çeyreğin büyük pulu) oyuna resmiyle girdi (`src/pul/pullar.ts`, `public/pullar/`; kaynak ve lisans `docs/lisanslar.md`). Öbür pullar onaylanana kadar yer tutucu çerçeveyle kalır.

### 0.19a Pul eşiklerinin gerekçesi (Oyun Tasarımcısı önerisi, 1 Aralık 2026)

Kemal (1 Aralık 2026): eşik sayılarını Oyun Tasarımcısı belirlesin, eskileri gerektiği kadar artsın. Hedef: düzenli
oynayana pul yaklaşık 1–2 haftada bir gelsin.

**Bu oyunun hızı (ayar dosyasından ve koddan; oyunda ölçülmedi).** Bir oyun günü hafta içi 156 adım × 0,77 sn ≈ 2 dk,
hafta sonu ≈ 2,5 dk; sabah menüsü ve gün sonuyla ≈ 3 dk. Müşteri 5–9 sn arayla gelir (sıra boşsa hemen), günde 1–3
grup, sırada en çok 4 kişi, sabır ≈ 12 sn. Siparişlerin yarısı 1, %35'i 2, %15'i 3 top. Kısa bir benzetimle (yalnız
oyuncu, yardımcısız, başlangıç dükkânı; servis süresi ve isabet **varsayım**: müşteri başına ≈ 3,5 sn + top başına 1,6 sn,
topların yarısı MÜKEMMEL): günde ≈ **20 müşteri, 16 MÜKEMMEL top, 10 beş yıldızlı yorum**; günlük hedeflerden ≈ **2,5**'i
tutulur (günde 3 hedef; seviye arttıkça hedefler büyüdüğü için 3'ün altında alındı). Günlük hedeflerin kendisi de bu hızla
uyumlu (10 müşteri, 8 MÜKEMMEL, 5 beş yıldız). Yardımcı, tepsi ve dekorasyon geldikçe sayılar artar; pul ileride biraz
hızlanır, n. turdaki n katı büyüme bunu dengeler.

**Düzenli oyuncu** (varsayım): günde ≈ 10–12 dakika, haftada ≈ 20–25 oyun günü.

**Diğer oyunlar.** DK Lite rozetleri onar kat büyür (100 → 1000 müşteri; 10 → 50 bölüm 3 yıldız; 5 → 10 üst üste):
bölüm 10–15 müşterilik, 1000 müşteri ≈ 70–100 bölüm, birkaç saatlik oyun. Kart oyununda pul ayda bir gelir (ayın bütün
günlük elleri yıldızlanınca). Minigolf'te rozetler delik başına küçük işaret, sayı eşiği yok; pul henüz ayın göreviyle.
Buradaki eşik bu ikisinin arasında: ilk pul ≈ 60 oyun günü (≈ 3 saat oyun, DK Lite'ın büyük rozeti kadar), sonrakiler
kart oyununun aylık pulundan sık.

**Sıralama neden böyle.** Sayaçlar aynı anda büyüdüğü için dört eşik aynı gün dolarsa dört pul birden gelir. Bu yüzden
her tür bir öncekinden biraz geç dolacak biçimde kuruldu (≈ 60, 75, 90, 100 oyun günü); 1. turda pullar aralıklı gelir,
sonraki turlarda en yavaş tür (hedef) tempoyu belirler, arada iki pul aynı gün gelebilir.

| Tür | Eski (DENEME) | Yeni | Günde (tahmin) | Bu türün eşiği kaç oyun gününde bir |
|---|---|---|---|---|
| Toplam müşteri | 100 | 1200 | ≈ 20 | ≈ 60 |
| Toplam MÜKEMMEL top | 1000 | 1200 | ≈ 16 | ≈ 75 |
| Toplam 5 yıldızlı yorum | 50 | 900 | ≈ 10 | ≈ 90 |
| Toplam tutulan günlük hedef | 30 | 250 | ≈ 2,5 | ≈ 100 |

**Beklenen tempo** (yukarıdaki tahminle): pullar ≈ 60, 75, 90, 100, 120, 150, 180, 200, 200, 225, 270, 300. oyun
gününde gelir; düzenli oyuncu için ilk pul ≈ 2,5–3 haftada, sonrakiler ortalama ≈ 1–1,5 haftada bir (birkaç günle iki
hafta arası); koleksiyonun ilk yılı (12 aylık pul + 4 büyük pul) ≈ 3 ayda dolar. Eski DENEME sayılarıyla ilk pul 5.
günde, ilk 4 pul ≈ 2 haftada geliyordu. Gerçek oyunda ölçülünce (web denemesi) sayılar ayar dosyasından düzeltilebilir.

**Duyuru kaybolmaz** (Kemal, 1 Aralık 2026; öneri `ajans/yeni-pul-kalici`). Oyun gün sonu ekranındayken kapanırsa açılış
yeni günün sabahıyla başlar (0.22), gün sonu ekranı yeniden gösterilmez; bu yüzden duyuru sabah kayan yazıda gelir.
Gösterilmemiş pul sayısı bu cihazda ayrıca saklanır (`src/pul/duyuru.ts`; yalnız duyuru bekletme kaydı, pul vermez).
Kayan yazıdaki "Yeni pul!" iki turunu bitirince bu sayı düşülür; tur bitmeden oyun yine kapanırsa bir sonraki açılışta
duyuru yeniden gelir. Birden çok gün birikirse tek duyuru toplam sayıyla çıkar ("Yeni pul! (2)"); gün sonu satırı da
birikmiş toplamı yazar. Aynı duyuru şeritte iki kez durmaz. Deneme dükkânında duyuru geçmez, bekleyen sayı asıl dükkânda
gelir. "Yeni oyun" bekleyen duyuruyu silmez (pul koleksiyonu gibi).

### 0.20 Eşya taşıma telefonda (16 Kasım 2026; Kemal onayladı, Kems Ajans)

Telefonda deneyenler eşyaların yerini değiştirmekte zorlandı. Telefon öykünmesinde
denendi; bulunanlar ve yapılanlar (oynanış değişmedi, dokunarak koyma ve kaldırma aynen duruyor):

- **Sürükleyerek taşıma.** Yerleştir'de konmuş eşyaya basılı tutup parmak kaydırılınca eşya
  parmakla gider; o sırada görüntü kaymaz (önceden bütün dükkân kayıyordu, eşya yerinde kalıyordu).
  Eşya parmağın biraz üstünde durur, parmak onu kapatmaz; 1 m'lik karelere oturur.
  Altındaki kareler sığıyorsa yeşil, sığmıyorsa kırmızı yanar; sığmayan yerde bırakılırsa eşya
  eski yerine döner ve "Buraya sığmıyor" yazar. Tablolar duvara asıldığı için dokunarak taşınır.
- **Sığmayan yere dokununca** dokunulan kare kısa süre kırmızı yanar, "Buraya sığmıyor" yazar
  (önceden hiçbir şey olmuyordu).
- **Yerine koy.** Konmuş eşyaya dokununca eşya eline geçer (önceki gibi); yanlışlıkla
  dokunulduysa eşya şeridindeki "Yerine koy" onu eski yerine geri koyar (elde birkaç eşya
  birikse de her biri kendi yerine döner).
- Konmuş eşyayı tutmak için dokunma alanı biraz büyüdü (karenin tamamı).
- Açık sorular bölüm 7'deydi; Kemal 16 Kasım'da altısına da önerilen seçeneği verdi (aşağıda, 2. tur).

**2. tur (Kemal, 16 Kasım 2026; altı soruya önerilen seçenek):**

- **El boş başlar.** Yerleştir açılınca şeritten eşya kendiliğinden seçilmez. Şeritten eşya
  seçilir; seçili eşyaya yeniden dokununca el boşalır.
- **Konmuş eşyaya dokununca** (el boşken) eşya yerinden kalkmaz, altı sarı yanar ve üstünde
  küçük **Çevir** (kare olmayan eşyada) ve **Depoya kaldır** düğmeleri çıkar. Çevir eşyayı
  yerinde döndürür; döndüğü hâliyle oraya ya da 1 m yakınına sığmıyorsa "Buraya sığmıyor".
  Renkli eşyada renk düğmeleri rengi yerinde değiştirir. Aynı eşyaya yeniden dokununca seçim kalkar.
- **Önizleme.** Elde eşya varken (şeritten seçilen ya da dokunulan) dokunulan yerde eşyanın
  soluk hâli ve altında yeşil kareler çıkar; üstünde **Koy** · Çevir · **Vazgeç**. Koy'a
  basılınca konur (dokunulan eşya oraya taşınır). Depoda o eşyadan kaldıysa elde kalır.
- **Bitti.** Elde eşya varken Bitti'ye basılırsa eşya eski yerinde kalır (yerinden hiç
  kalkmamıştır); onaylanmamış önizleme konmaz, eşya depoda kalır. Önceki turdaki "Yerine koy"
  düğmesi bu yüzden kalktı.
- **Eşya şeridi** tek sıra, parmakla yana kaydırılır; renkler ve Bitti yanında durur.
- **Sığmayan yer.** Dokunulan yerde eşya sığmıyorsa boş yer en fazla 1 m (bir kare) öteye
  aranır; yoksa dokunulan kare kırmızı yanar, "Buraya sığmıyor" yazar (önceden 2 m'ye kadar
  uzağa, bazen duvarın arkasına konuyordu).
- **Elde eşya varken** başka bir konmuş eşyaya dokununca yalnız elindekinin önizlemesi o yere
  (ya da 1 m yakınına) gelir; öbür eşya yerinde kalır. Başka eşya parmakla sürüklenerek ya da
  el boşken dokunarak seçilir.

### 0.21 Uygulama ikonu (Kemal, 30 Kasım 2026)

- Bütün oyunlar için ortak dilde, Google Play'e hazır ikonlar (Kems Ajans hazırladı; Kemal onayladı: "ikisine de koysun"). Dondurmacı Kızlar'ınki: krem zemin, ince çift mor çerçeve, üstte mor-sarı dalgalı tente, ortada Kemal'in külahlı logosu hiç değişmeden.
- Görsele dokunulmadı, yalnız boyutlandırıldı (`araclar/ikon-boyutlari.py`): `public/ikon/` altında 1024 (asıl), 512 (Google Play), 192 (Android ana ekran), 32 ve 16 (sekme), `favicon.ico`, `apple-touch-icon.png` (180). Tek istisna iPhone ikonu: iPhone saydam köşeleri siyaha boyadığı için yalnız o boyda köşeler kenar rengiyle doldu.
- `manifest.webmanifest`: telefonda "ana ekrana ekle" denince ikon ve "Dondurmacı Kızlar" adıyla tam ekran açılır. Yön yazılmadı: oyun dik tutulsa da kendini yatay gösterir (sabitler), bu davranış aynı kalır. Ad çalışma adı; yayın adı açık soru.
- Gerçek telefonda ana ekrana eklenip denenmedi.

### 0.22 Hata paketi (Kemal, 30 Kasım 2026: "Önce hata paketi")

Oyun Tasarımcısı'nın 30 Kasım bakışında bulunan hatalar; pul işinden önce, tek öneri PR'ında.

- **Gün sonu ekranındayken oyun kapanırsa** (Kemal: "Gün bitmiş sayılsın"): gün bitmiş sayılır; ertesi açılış yeni günün sabahıyla başlar ("Tamam"a basılmış gibi). Kazanç, yevmiye, exp kayıtta kalır. Önceden aynı gün baştan oynanıyordu.
- **Arabada geçen günün hedefleri** (Kemal: "Arabaya uygun hedefler"): oyuncu tezgaha geçmediği ve gün gerçekte kısa sürdüğü için yalnız **kazanç** hedefi çıkar (arabanın satışı da sayılır). MÜKEMMEL top, beş yıldız, müşteri, waffle ve içecek hedefi o gün çıkmaz.
- **Arabada kapanış** (0.18 "fazla mesai şişmesin"): kapanışta yardımcıların elindeki sipariş biter; sırada bekleyenler, kimsenin bakmadığı istasyondaki gibi cezasız gider. Önceden sıra yardımcıların yavaş elinde saatlerce sürüyor, gün 02.55'e uzuyor, 3 saat fazla mesai yazılıyordu.
- **Ekran:** ikinci sabah eğitim eli "Ürünler"i gösterir (ortalanmış menü şeridinin kayması hesaba katıldı); tezgahta "İpucunu geç" günlük hedeflerin altında durur; gün sonunda "Tamam" satırların altında ayrı durur, satırlar kendi içinde kayar.

### 0.23 CC0 paketlerden yeni süsler (30 Kasım 2026; Kemal: "keyfine bak sen seç", Kems Ajans seçti)

0.16'daki "3B model kaynağı (süslemeler dahil)" sorusunun ilk denemesi; öneri PR'ı, Kemal birleştirmeden oyuna girmez. Seçilen dört paketin üçü ücretsiz sürümüyle indirildi (lisans sayfadan ve paketten CC0 diye doğrulandı, `docs/lisanslar.md`); her paketten yalnız kullanılan modeller alındı, hepsi tasarım diliyle (0.7) palete ve ölçüye oturur.

| Ne | Nerede | Paket |
|---|---|---|
| Dükkânın önü | Korkuluğun önünde, kumda (oyuncunun alabileceği karelerin dışı; müşteri yoluna ve eşya yerlerine dokunmaz): denize bakan iki bank, iskele girişinin iki yanında iki fener (geceleri yanar; korkuluktaki fenerler orada boşluk bırakıyordu), bankların yanında üç çalı-çiçek öbeği. Liman paletinde, mor ve sarı yok; çiçekler pembe sıva ve kiremit tonunda (paketteki beyaz ve mavi taşa benziyordu) | Tiny Treats Pretty Park |
| Saksı (Dekorasyon) | Aynı eşya, yeni model: Kenney saksısı yerine yapraklı bitki. Mağaza resmi yenilendi | Tiny Treats House Plants |
| Kafe köşesi (Dekorasyon, yeni eşya) | Dükkânın içine konur, 2 × 2 m: koltuk, alçak sehpa, lambader, küçük saksı. Müşteri oturmaz, yalnız süs. Fiyat ~~260~~ → **500** (Kemal 6 Aralık 2026, 0.26), kilit dükkân seviyesi 4 (Kemal 6 Aralık 2026: aynı kalır; fiyattan kilit kuralının dışında); konfor ve çekicilik şimdilik 0 [Kemal]. Deneme dükkânının salonunda bir tane var | KayKit Furniture Bits + House Plants |

- **Neden eşya:** dükkânın içi oyuncunun yerleştirdiği eşyalarla dolar (başta tezgahla dolu); içeriye sabit süs koymak oyuncunun yerini alırdı. Bu yüzden kafe köşesi Dekorasyon'da yeni eşya oldu, saksı da mevcut eşyanın modeli değişerek yenilendi.
- **Ağaçlar değişmedi:** Kenney Nature Kit'in sayfası bu oturumdan açılamadı (erişim engeli); indirilemedi, ölçülemedi. Kodla çizilen zeytin, çam ve begonvil yerinde.
- **Telefon:** yeni modeller 166–1.156 üçgen (model rehberindeki sınırların içinde); oyun paketine ~0,39 MB eklendi. Gerçek telefonda kare hızı ölçülmedi.
- Önce / sonra: adresin sonuna `#tasarim=PARK` ve `#tasarim=KAFE` (ham hâli `-ham`). Ekran görüntüleri `docs/ekran/3b-paketler/`.

### 0.24 Gizli deneme anahtarı (Kemal, 5 Aralık 2026; öneri, `ajans/deneme-anahtari`)

Kemal (telefon haftası): "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla"; seçimi **gizli deneme anahtarı**, dört
oyunda aynı (DK Lite, Dondurmacı Kızlar, Düzada Minigolf Club, Düzada Cards Club).

| Konu | Karar |
|---|---|
| Nasıl açılır | **Değişti, 0.33.** Eskisi: Ayarlar'ın en altında yeni **Sürüm** satırı ("Deneme sürümü"). Satıra 7 kez art arda dokununca (dokunuşlar arası en çok 1,5 sn) küçük **Deneme kodu** penceresi açılır (Vazgeç · Aç; yanlışta "Kod yanlış."). Doğru 4 haneli kodla o telefon "deneme" olur, telefonda hatırlanır (oyun kaydından ayrı; "Baştan başla" silmez); Ayarlar'da "Deneme modu açık · Kapat" satırı görünür |
| Ne açılır | Dükkân seviyesi kilitlerinin hepsi: çeşit, içecek, eşya, görünüş, tabela, vitrin büyütme, ışık, tezgah parçası, arazi, yardımcı. Alırken para yine gider |
| Ne değişmez | Exp, seviye, yıldız, pul, gün sonu normal işler; kilit açmak ilerlemeyi doldurmaz. Seviye atlayınca "YENİ!" kartı yine gelir |
| Mevcut deneme kolaylıklarıyla bağ | Para tarafı **geliştirme jetonu** (0.8; her açılışta 10.000) olduğu gibi kalır; kod `src/oyun/denemeAnahtari.ts`'te (0.33; eskiden ayar dosyasındaydı). **Deneme dükkânı** (ayrı kayıt yuvası) ayrı bir şeydir; ikisi çakışmaz, birlikte de çalışır |
| Yayın | Mağaza sürümünden önce kalkar (yol haritası, "Yayından önce") |

### 0.25 Kış, birinci parça (Kemal, 5 Aralık 2026; öneri `ajans/kis-1`)

Kemal'in 5 Aralık 2026 cevapları (hepsi kesin karar). Belgede yazmayan her sayı **DENEME**: ayar dosyasında
`mevsim` bölümünde notuyla durur, KKM → Ayarlar'dan değişir; Kemal onaylayınca kesinleşir.

| Konu | Karar |
|---|---|
| Takvim | Kış **oyunun kendi takvimiyle** gelir: belli sayıda oyun ayından sonra kış, sonra yaz döner (gerçek takvime bakmaz) |
| Haber | Kış gelmeden önce kayan yazıda haber çıkar |
| Menü | Dondurma kalır; kahve, içecek, waffle öne çıkar; küçük kış paketi. **2. parçada** (0.27); bu parçada menü değişmez |
| Hava | Kar yok. Kışın yağmurlu ve bulutlu / rüzgârlı günler çoğalır; poyrazda dalga ve flamalar sertleşir; sahildeki şezlong ve şemsiyeler toplanır; gezen azalır; poyrazlı günlerde kayan yazıda feribot haberi çıkabilir |
| Müşteri ve saat | Kışın daha az müşteri, içeride oturan çok; kış saatleri daha kısa |
| Seyyar araba | Kışın depoda: sabahki araba kartı kapalı görünür, yaz gelince açılır |
| İlerleme | Seviye, exp, pul aynı. Kış hedef türleri menüyle birlikte 2. parçada |
| Para | Kış herkese bedava |

**Nasıl çalışır (bu parçada yapılan):**

- **Takvim:** bir oyun ayı **30 gün** (albüm ayıyla aynı), **3 ay yaz**, **1 ay kış**, sonra başa (DENEME; `mevsim.ayGunu`, `yazAy`, `kisAy`). Yeni oyunda takvim 1. günden sayılır. Bu sürümden önceki kayıtlarda takvim kaydın yüklendiği günden başlar (`mevsimBasi`): eski oyuncu habersiz kışa düşmez, önce yazın kalanını oynar.
- **Haber:** kıştan **3 gün** önce (DENEME, `mevsim.haberGun`) her sabah kayan yazıda "kış N gün sonra" haberi; kışın ve yazın ilk sabahı birer haber. Haberler yeni pul duyurusu gibi öncelikli geçer (iki kez, sonradan gelen haber kesmez). Yazılar Kemal 6 Aralık 2026 (0.26): "Kışa N gün kaldı", "Kış geldi; sahil toplandı", "Yaz geri döndü; araba depodan çıktı".
- **Kış havaları:** kışın olasılıklar ayrı (DENEME): güneşli %35, çok sıcak %0, bulutlu / rüzgârlı %35, yağmurlu %30. Gün içinde değişim yazdaki gibi, ama o mevsimde olmayan havaya dönmez. Kışın bulutlu / rüzgârlı gün **poyrazlıdır**: dalgalar ve flamalar yazdaki rüzgârdan sert, bulutlar daha hızlı; yağmurda da rüzgâr güçlenir (yalnız görünüş). Havanın müşteriye etkisi (0.15) kışın da sürer. Kar yok.
- **Feribot:** poyrazlı sabah ya da gün içinde poyraz çıkınca **%50** (DENEME, `mevsim.feribotOlasilik`) kayan yazıda feribot haberi (yazıları Kemal 7 Aralık 2026, üç yazı: 0.28). Yalnız haber; oyunda başka etkisi yok.
- **Sahil:** kışın kumsaldaki plaj şemsiyeleri kapanır (direğine sarılı), şezlonglar yanlarında ikişer üst üste durur. Dükkânın kendi şemsiyeli masaları oyuncunun eşyası, yerinde kalır. Yürüyüş yolunda gezen **%40**'a iner (DENEME, `mevsim.kisGezen`); giriş (açılış) ekranı her mevsim aynı: açık gün batımı, açık şemsiyeler, araba yerinde (0.15).
- **Müşteri:** kışın müşteri sıklığı **%70** (DENEME, `mevsim.kisGelis`; havanın etkisiyle çarpılır). Servisten sonra oturan pay **%80** (yazın %60), oturanların **%90**'ı içeride boş yer varsa içeriyi seçer (DENEME, `kisOturma`, `kisIcPayi`).
- **Saatler:** kışın hafta içi **12:00–21:00**, hafta sonu **11:00–23:00** (DENEME; yazın 11–24 ve 10–02).
- **Seyyar araba:** kışın sabahki istasyon ekranında "Seyyar araba" kartı soluk ve kapalıdır, altında not "Kışın depoda" (Kemal 6 Aralık 2026). Araba kış boyunca dışarıda görünmez (depoda); yeri dolu kalır, Yerleştir'de görünür ve taşınabilir. Yaz gelince kart açılır, araba yerinde.
- **Deneme:** gizli deneme anahtarı açıkken (0.24) Ayarlar'da Sürüm'ün altında **"Kışı göster (deneme)"** kutusu çıkar. İşaretlenince takvim ne derse desin oyun kışta (telefonda hatırlanır, oyun kaydından ayrı); gün başlamadıysa bugünün havası kışa göre yeniden seçilir. Deneme modu kapanınca etkisi kalmaz.
- **Değişmeyenler:** menü, fiyatlar, seviye, exp, pul, günlük hedefler, kış herkese bedava.
- **Denenmeyen:** gerçek telefonda denenmedi. Bot tarayıcıda telefon boyunda (844 × 390, yatay) Deneme dükkânının kaydı 88. ve 90. güne getirilerek denendi: "kış 2 gün sonra" haberi, kışın ilk sabahı ve feribot haberi, kapalı şemsiyeler, kapalı araba kartı, kış saatleri (pazar 11:00, salı 12:00), yağmurlu ve poyrazlı kış günü, "Kışı göster" kutusu. Kışta müşterinin daha az gelişi ve içeride oturma ölçülmedi. Ekran görüntüleri `docs/ekran/kis-1/`.

### 0.26 Kış yazıları, iki fiyat ve telefon haftası notu (Kemal, 6 Aralık 2026; öneri `ajans/kis-metin-fiyat`)

| Konu | Karar |
|---|---|
| Kış haberi (kayan yazı) | "Kışa N gün kaldı" (`haber.kisYaklasiyor`) |
| Kışın ilk sabahı | "Kış geldi; sahil toplandı" (`haber.kisBasladi`) |
| Yazın ilk sabahı | "Yaz geri döndü; araba depodan çıktı" (`haber.yazBasladi`) |
| Araba kartındaki not (kışın) | "Kışın depoda" (`istasyon.arabaKis`) |
| Feribot haberi | ~~Kemal'in; yer tutucu olduğu gibi kalır (`haber.feribot`)~~ → üç yazı, Kemal 7 Aralık 2026 (0.28) |
| Kafe köşesi fiyatı | **500** jeton (önce 260 deneme). Açılış seviyesi aynı: dükkân seviyesi 4 |
| Seyyar araba fiyatı | **1000** jeton (önce 500 deneme). Açılış seviyesi aynı: dükkân seviyesi 6 |
| Telefon haftası notu | Araba temposu tamam. Pul ilerlemesi henüz denenmedi |

İngilizceleri sade çeviri ("{gun} days until winter", "Winter is here; the beach is packed up", "Summer is back; the cart is
out of storage", "In storage for winter"). Fiyatlar `src/oyun/ayarlar.json` → `esya` (KKM → Ayarlar'dan da değişir); iki eşyanın
açılış seviyesi fiyattan kilit kuralına göre değil, Kemal'in kararıyla aynı kalır (`kilit` → `esya.kafeKosesi`, `esya.seyyarAraba`).
Kış yazıları bot tarayıcıda telefon boyunda (844 × 390, yatay) "Kışı göster" ile denendi; gerçek telefonda denenmedi.
Ekran görüntüleri `docs/ekran/kis-metin-fiyat/`.

### 0.27 Kış, ikinci parça: küçük kış paketi (Kemal, 6 Aralık 2026; öneri `ajans/kis-2-menu`)

Kemal'in 6 Aralık 2026 cevapları (Oyun Tasarımcısının aday listesinden, önerilen dörtlü). Ürün **adları onaylı**
(Kemal, 7 Aralık 2026, soru turu): Salep, Adaçayı, Kış waffle'ı, Kış süsleri (Çam balı, Ceviz, Tarçın), Dondurmalı helva;
ekrandaki adlar bunlardır, değişmedi. Bütün sayılar **DENEME** kalır: ayar dosyasında tek yerde (`kisMenusu` bölümü),
KKM → Ayarlar'dan değişir; Kemal oynarken oradan kendisi düzeltir (7 Aralık 2026).

| Konu | Karar |
|---|---|
| Ürünler | Salep, adaçayı, kış waffle'ı, dondurmalı irmik helvası. Hiçbiri yeni hazırlama oyunu istemez |
| Açılış | Öbür içecekler gibi dükkân seviyesi + para |
| Mevsim | Yalnız kışın menüde: yazın ne görünür ne istenir; açılmış olanlar kayıtta kalır, sonraki kışa hazır |
| Günlük hedefler | Kışın waffle ve içecek hedefinin yerine "sıcak içecek" ve "kış waffle'ı" |
| Dondurma | Kışın da kalır, daha az istenir (0.25) |
| Tahin-pekmez | Künyede yok; konmadı |

**Nasıl çalışır (bu parçada yapılan):**

- **Salep:** içecek standında, Türk kahvesi gibi **basılı tut, aralıkta bırak**; mor kupada, üstü tarçınlı. Sıcak içecek.
  Standın üstünde **güğümü** durur (22 Aralık 2026; bakır, pirinç kapaklı; koddan çizili, `src/sahne/SalepGugumu.tsx`). Açma 500 jeton, dükkân seviyesi 5, fiyat içecek fiyatı × 2,5 (Türk
  kahvesiyle aynı; DENEME).
- **Adaçayı:** içecek standında, çay gibi **seç ver**; çay bardağında, çaydanlıktan. Sıcak içecek. Açma 150 jeton, seviye 2,
  fiyat × 1 (çayla aynı; DENEME).
- **Kış waffle'ı:** waffle makinesinde dördüncü süsleme grubu **"Kış süsleri"**: çam balı, ceviz, tarçın. Oyun aynı; açılınca
  kışın waffle siparişlerinin **%60**'ı en az bir kış süsü ister. Açma 300 jeton, seviye 9 (waffle makinesiyle aynı; DENEME).
  Süs fiyatı öbür süslemelerle aynı.
- **Dondurmalı helva:** camekân yok; **en sade yol** seçildi: helva, külah / kap / kup gibi bir **altlık** olarak dondurma
  tezgahında seçilir (beyaz tabakta helva kalıbı), üstüne kepçeyle **bir top**, süslemesiz. Açılınca kışın dondurma
  siparişlerinin **%25**'i helvalı. Topun fiyatına **6** jeton ek (kupta 5), stokta altlık gibi tabağı **2** jeton. Açma 300
  jeton, seviye 3 (DENEME). V1–V2 pasta camekânının yeri yine açık (0.13).
- **Açma ekranı:** Geliştir → Yeni çeşitler'in sonunda, **yalnız kışın** "Kış menüsü" başlığı ve dört kart (seviye kilidi,
  "Al" ya da "Dükkânda"). İçecekler standı, kış waffle'ı makineyi ister; kurulmamışsa kartta "İçecek standı gerekli" /
  "Waffle makinesi gerekli". Yazın bu başlık görünmez, kış içecekleri içecek listesinde de yok.
- **Kışın menü:** dondurma isteği **%60**'a iner (yazdaki payın; DENEME). İçecek siparişinde sıcak içecekler (salep, adaçayı,
  çay, Türk kahvesi, espresso) öbürlerinden **3 kat** sık istenir (DENEME). Yazın kış ürünleri stand panelinde, süsleme
  panelinde, altlık düğmelerinde, stok listesinde görünmez ve istenmez.
- **Kış hedefleri:** kışın hedef adayları müşteri, MÜKEMMEL top, kazanç, 5 yıldız, **kış waffle'ı** (kış süslü waffle) ve
  **sıcak içecek** (tane tane). Sayıları waffle ve içecek hedefleriyle aynı (3; DENEME), seviyeyle aynı kuralla büyür. Kış
  süsleri açılmadıysa kış waffle'ı hedefi, hiç sıcak içecek açık değilse sıcak içecek hedefi çıkmaz (yazın stand
  kurulmadığındaki gibi).
- **Görseller:** yeni ürünlerin resimleri ve modelleri **koddan çizilmiş yer tutucu** (öbür içecekler gibi): kupa, adaçayı
  bardağı, bal / ceviz / tarçın süsleri, helva tabağı. İndirilmiş görsel yok. Asıl ikonlar Kems Ajans'tan (Canva) gelince
  değişir.
  **7 Aralık 2026 (öneri `ajans/kis-ikonlari`):** ekrandaki resimler Canva ikonlarıyla değişti (`public/kis/`, saydam
  PNG): Geliştir'deki kış menüsü kartları, içecek standı düğmeleri ve sipariş balonunda salep ve adaçayı, waffle süsleme
  düğmeleri ve balonda çam balı / ceviz / tarçın, helva siparişinin balonunda kâsede helva (istenen top üstünde). Tezgahtaki
  3B kaplar ve helva tabağı koddan çizili kaldı; salep güğümü 22 Aralık'ta geldi.
- **Deneme dükkânı:** dört ürün açık; yalnız kışın ("Kışı göster") görünür.
- **Denenmeyen:** gerçek telefonda denenmedi. Bot tarayıcıda telefon boyunda (844 × 390, yatay) Deneme dükkânında "Kışı
  göster" ile denendi: Geliştir'deki kış menüsü, kış hedefleri, salepli içecek siparişi, kış süslü waffle, dondurmalı helva;
  yazın içecek panelinde kış içeceklerinin görünmediği. Oranlar (dondurma %60, sıcak 3 kat, helva %25, kış süsü %60)
  ölçülmedi. Ekran görüntüleri `docs/ekran/kis-2/`.

### 0.28 Feribot haberinin yazıları (Kemal, 7 Aralık 2026; öneri `ajans/feribot-haberi`)

Kışın poyrazlı günde kayan yazıdaki feribot haberi (0.25) için üç aday vardı; Kemal: "Hepsi farklı zamanlarda
kullanılabilir." Yer tutucu kalktı, üç yazı girdi:

| Anahtar | Türkçe | İngilizce |
|---|---|---|
| `haber.feribot1` | Poyraz sert; bugün feribot kalkmadı. | Strong poyraz; no ferry today. |
| `haber.feribot2` | Poyrazdan seferler iptal; ada bugün kendi kendine. | Ferries cancelled for the poyraz; the island is on its own today. |
| `haber.feribot3` | Feribot limanda bekliyor; poyraz dinmedi. | The ferry waits in port; the poyraz hasn't eased. |

- **Hangisi çıkar:** feribot haberi çıkan ilk gün 1. yazı, sonraki feribot gününde 2., sonra 3., sonra başa. Aynı gün
  içinde haber ikinci kez çıkarsa (sabah ve gün içinde poyraz) aynı yazı gelir. Böylece art arda iki feribot gününde
  aynı yazı çıkmaz. Son çıkan gün ve yazının sırası kayıtta durur (`feribotSon`); eski kayıtta yoksa 1. yazıdan başlar.
- **Olasılık aynı:** poyrazlı günde %50 (DENEME, 0.25). Uzun yazı (2.) şeride sığmazsa öbür haberler gibi kayarak okunur.
- Yazılarda artık yer tutucu yok; derlemedeki yer tutucu denetimi hiçbir şey bulmuyor.
- **Denenmeyen:** gerçek telefonda denenmedi. Bot tarayıcıda telefon boyunda (844 × 390, yatay) Deneme dükkânında
  "Kışı göster" ile denendi: üç yazı kayan yazıda; sıra 10. gün iki kez → 1., 11. → 2., 12. → 3., 13. → 1., 17. → 2.
  Ekran görüntüleri `docs/ekran/feribot-haberi/`.

### 0.29 Çıkışa hazırlık: Ayarlar, Hakkında, hukuki taslaklar, titreşim (Kemal, 8 Aralık 2026; öneri `ajans/cikis-hazirligi`)

Ajansın çıkışa hazırlık denetiminin (`docs/cikis-hazirlik.json`) eksikleri; DK Lite ve Düzada Cards Club'daki düzenin
bu oyuna (yatay ekran, 3B) uyarlanmışı. Oynanış, müşteri akışı, ekonomi, gün sonu ve pul akışı değişmedi.

| Konu | Karar |
|---|---|
| Ayarlar | Gruplu, ferah ve kompakt; yatay ekranda üç sütun, her grup beyaz bir kart: **Ses** (Müzik, Sesler çubukları aynen; sıfırda kapanır) · **Titreşim** (Açık / Kapalı, küçük yazıyla iPhone notu) · **Görünüm** (Yazı boyu, Animasyonları azalt, Grafik) · **Oyun** (küvet etiketi, balon adları, otomatik kamera, Eğitimi yeniden göster, Baştan başla) · **Dil** · **Hakkında ›**. Tamam üst satıra çıktı, alttaki şerit kalktı |
| Hakkında | Tek alt sayfa (Geri ile Ayarlar'a döner). Solda oyunun görünen adı ve logosu, Kems Company, **Sürüm** (gizli deneme girişi bu satırın içinde, 0.33), Destek; sağda aynı sayfada açılıp kapanan Gizlilik politikası, Kullanım koşulları, KVKK aydınlatma metni, Lisanslar ve emeği geçenler |
| Hukuki metinler | **TASLAK · hukuki kontrol bekliyor.** Tek kaynak `src/hukuki/hukuki.json` (TR + EN); oyun içi metin ve herkese açık `public/gizlilik.html`, `kosullar.html`, `kvkk.html` oradan üretilir (`araclar/hukuki-sayfalari.mjs`; derleme sayfalar eskiyse durur). İçerik yalnız bugünkü gerçeğe göre: kayıt, fotoğraflar ve ayarlar yalnız cihazda; kayıt kodu oyuncunun elinde; analitik, reklam, gerçek ödeme, dış istek yok; GitHub Pages sunucu günlüğü notu. **Şu an bulut kaydı kullanılmıyor**: Firebase kodu var ama ayarı boş, çalışmaz (paket E); açılırsa metin önceden güncellenir. Veri sorumlusu **H. Kemal Gündoğdu (Kems Company) · contact@kems.company** (14 Aralık 2026, Kemal); emeği geçenler: yalnız Kems Company (Kemal, 23 Aralık 2026, DK Lite; oyunlarda aynı); destek e-postası contact@kems.company, Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal; 0.31; Hakkında'da dokununca e-posta açılır) |
| Titreşim | Kepçeyle top konunca 12 ms, MÜKEMMEL topta [18, 40, 18], ödemede (jeton) 25 ms (DENEME; `src/ses/titresim.ts`). Kapalıyken hiç titremez; telefon desteklemiyorsa (web'de iPhone) hiçbir şey olmaz |
| Yazı boyu | Normal / Büyük: menü, pencere ve bilgi yazıları büyür; 3B sahne, sipariş balonu ve tezgah aynı kalır. Tarayıcı yakınlaştırması kapalı kaldı (yakınlaştırma Kemal'in kararı) |
| Animasyonları azalt | Sistem (telefonun "hareketi azalt" ayarı) / Açık / Kapalı. Eski altı "hareketi azalt" kuralı bu ayara bağlandı (Sistem'de davranış aynı); pencerelerin belirmesi kısalır. 3B sahnedeki hareketler etkilenmez |

- **Denenmeyen:** gerçek telefonda denenmedi (titreşim dahil). Bot tarayıcıda yatay telefon boyunda (844 × 390) denendi:
  Ayarlar TR / EN / Büyük yazı, Hakkında ve açılan metinler, 7 dokunuşla deneme kodu penceresi, ayarların saklanması,
  herkese açık gizlilik sayfasının dış adrese istek yapmadığı. Ekran görüntüleri `docs/ekran/cikis-hazirligi/`.

### 0.30 Geri tuşu oyunu kapatmaz (Kemal, 8 Aralık 2026; öneri `ajans/cikis-hazirligi`, ayrı commit)

Kemal: telefonun geri tuşu / geri hareketi oyunu hiçbir zaman kapatmasın, bir önceki ekrana dönsün.

| Nerede | Geri tuşu ne yapar |
|---|---|
| Açık pencere (Geliştir, Çalışan, Vitrin, Yardımcılar, Yetenekler, Stok, Arka tezgah, Galeri, Kayıt kodu, Yenilikler, deneme kodu) | Pencere kapanır. Galeride büyütülmüş fotoğraf önce küçülür |
| Alt menü (Dükkân, Ekip, Ürünler, Mağaza grubu açıkken) | Alt menü kapanır |
| Ayarlar | Açık metin kapanır → Hakkında'dan Ayarlar'a → Ayarlar kapanır |
| İstasyon seçimi | "Geri" düğmesi gibi kapanır |
| İnşaat / Yerleştir | Seçili kare bırakılır, sonra inşaattan çıkılır; yerleştirmede "Bitti" gibi |
| Tezgah yakın planı | Dükkânın genel görünümüne döner (sonra müşteri tezgaha gelirse otomatik kamera yine geçer, 8c) |
| Oyun ekranı | **Mola menüsü** açılır: saat, müşteriler ve sabır durur, hiçbir şey kaybolmaz. Molada geri: oyun sürer. Ana ekrana mola menüsündeki **Çıkış** ile dönülür (kaydeder; 15 Ekim akşam kararı). Dükkânı gezerken geri: mola menüsüne |
| Gün sonu ekranı, kepçe elde | Yerinde kalır (gün sonu bir seçim bekler; kapatmak günü değiştirirdi) |
| Ana ekran | Küçük **"Çıkmak istiyor musun?"** (Evet / Hayır). Hayır ya da yeniden geri: soru kapanır. Evet: geri davranışı tarayıcıya bırakılır (bir önceki sayfa; yoksa bir sonraki geri tuşu telefonun bildiği gibi) |

- **Nasıl:** oyunun üstünde tarayıcı geçmişinde ara kayıtlar durur (`src/arayuz/geriTusu.ts`, 10 tane); her
  dokunuşta tamamlanır. Chrome, dokunuş olmadan konan kaydı geri tuşunda atladığı için kayıtlar yalnız dokunuşta
  konur: ekrana hiç dokunmadan art arda 10'dan çok geri basılırsa tarayıcının kendi geri davranışı çalışır.
- **Denenmeyen:** gerçek telefonda (Android geri tuşu, iPhone kaydırma) denenmedi. Bot tarayıcıda (844 × 390) denendi:
  açılışta soru, Hayır, art arda 6 ve 10 hızlı geri (aynı anda, 30 ms ve 80 ms arayla; oyunda kaldı), Ayarlar →
  Hakkında → metin → geri zinciri, alt menü ve Çalışan penceresi, istasyon seçimi, oyunda mola ve devam (molada saat
  durdu), tezgahtan genel görünüm, oyunda 5 hızlı geri, Çıkış → açılış → Evet (önceki sayfaya döndü). Gün sonu ve
  gezme ekranında geri denenmedi. Ekran görüntüsü `docs/ekran/cikis-hazirligi/geri-cikis-sorusu-844x390.png`.

### 0.31 Destek e-postası kurumsal adres (Kemal, 10 Aralık 2026; öneri `ajans/destek-eposta-kurumsal`)

Kems Company'nin kurumsal postası açıldı. Oyunun destek e-postası ve mağaza iletişim adresi **contact@kems.company**
(8 Aralık'taki "şimdilik şahsi mailimi kullan" kararının yerine). Ayarlar → Hakkında → Destek satırı, oyundaki ve herkese
açık sayfalardaki (`public/gizlilik.html`, `kosullar.html`, `kvkk.html`) gizlilik, kullanım koşulları ve KVKK metinleri
bu adresi gösterir; sayfalar `src/hukuki/hukuki.json`'dan yeniden üretildi. Kişisel adres oyunda ve belgelerde kalmadı.
Veri sorumlusu ve emeği geçenler yine `[Kemal: …]`. Oynanış değişmedi.

### 0.32 Tek tip "Düzada" yazımı ve marka imzası (Kemal, 10 Aralık 2026; öneri `ajans/duzada-yazim`)

Her yerde aynı yazım **Düzada** (ü, D büyük), İngilizce alanlarda da (tescil yerine önceki kullanım kanıtı). İmza satırı
Kemal'in metni, harfiyen: TR "Düzada, bir Kems Company markasıdır." / EN "Düzada is a Kems Company brand." **İmza yalnız
Düzada adının geçtiği ekrana ya da metne konur** (Kemal'in aynı günkü düzeltmesi); geçmiyorsa eklenmez. 10 Aralık taraması:
depoda farklı yazım yok. Ayarlar → Hakkında ve hukuki metinler (gizlilik, koşullar, KVKK, lisanslar) Düzada'yı anmıyor;
imza konmadı. Mağaza açıklaması henüz yok; yazılınca Düzada geçerse imza sonuna eklenir. Açılış ekranındaki
"Düzada, TR / yıl" etiketi bu işin kapsamında değil, dokunulmadı. Oynanış değişmedi.

### 0.33 Deneme girişi ve akıcılık göstergesi (Kemal, 13 ve 22 Aralık 2026; öneri `ajans/ufak-adimlar`)

Mağaza derlemesinde ikisi de yok (`npm run build:magaza`; 22 Aralık 2026, öneri `ajans/hukuki-ic-notlar`; `docs/deneme-girisi.md`). Web'de var.

- **Deneme kodunun girişi** (Kemal, 13 Aralık: "7 kere falan basmak istemiyorum"; öbür üç oyundaki gibi): Ayarlar → Hakkında → **Sürüm**
  satırı aynı yerde açılır, içinde **Deneme kodu** düğmesi; basınca kod alanı ve **Aç**. Kod `komuta` (öbür üç oyunla aynı, büyük-küçük
  harf önemsiz; DENEME). Yanlış kodda alan sessizce kapanır. 4 haneli kod, ayrı pencere ve 7 dokunuş kalktı. Deneme modu açık olan
  telefonda açık kalır. Gerçek bir kilit değildir: kod web sürümünün dosyalarında okunabilir.
- **Akıcılık göstergesi:** yalnız deneme modunda, sol altta küçük yazı: son bir saniyede kaç kare çizildi, en uzun kare kaç milisaniye
  sürdü. Dokunuşu engellemez, kayda yazmaz; deneme modu kapanınca hiç çalışmaz. Godot denemesiyle karşılaştırmak için de kullanılır.

### 0.34 Hata avı (23 Aralık 2026; öneri `ajans/hata-avi-23-12`)

Yeni özellik yok; fiyat, süre ve denge aynı. Oyunun davranışında netleşenler:

- **Kapanış:** sırada kimse kalmayınca elde altlık ya da yarım dondurma olsa da gün biter; konmuş toplar "Geri al"daki gibi küvete döner. Öndekinin istediği malzeme bittiyse müşteri kapanıştan sonra cezasız gider.
- **Mola ve arka plan:** waffle'ın pişmesi de durur. Oyun arkadayken (telefon çaldı, başka uygulama açıldı) saat, sıra ve sabır ilerlemez.
- **Eğitim:** ilk sipariş eğitimi yalnız oyuncu kepçenin başındayken (dondurma vitrini, arabada elle servis) işler.
- **Dik telefon ve dar ekran:** arayüz ölçüleri ekranın değil oyunun enine ve boyuna göre (`--ekran-en`, `--ekran-boy`; stil dosyasında `vw` / `vh` yerine bunlar). Haber şeridi üstteki iki kutu grubunun arasına oturur.
- **Denetim:** `araclar/tarayici-denetimi.cjs` (nasıl çalıştığı dosyanın başında).

### 0.35 Dört davranış (Kemal, 23 Aralık 2026; öneri `ajans/dort-davranis`)

- **Malzemesi biten sipariş:** dükkân açıkken de müşteri yıldız vermeden gider; kayan yazı nedenini söyler. Önceden yaklaşık 12 saniye bekleyip sıfır yıldız veriyordu.
- **Yarım kalan gün:** Çıkış, sayfanın kapanması ve yenileme aynı kurala uyar: dükkân o sabah "Güne başla"ya basıldığı hâline döner, gün baştan başlar. Para, stok, seviye, hediye eşya, yıldız ve gedikliler birlikte döner. Alışveriş yalnız sabah ve gün sonunda yapılabildiği için sabah alınanlar kalır. Görülen eğitim, albüm fotoğrafı ve takma ad gün içinde de saklanır. Gün sonu ekranına gelinmişse gün biter (0.22).
- **Çıkış:** gün sürerken önce sorar ve ne kaybolacağını söyler (0.12'deki tek Çıkış düğmesi aynı). Sabah ve Deneme dükkânında sormaz.
- **Arka plandan dönüş:** gün akarken mola menüsü açık gelir. Açılışta, sabah, eğitim eli ekrandayken ve gün sonunda gelmez.
- **Kaydetmeyen tarayıcı:** Çıkış önce dükkânın kaybolacağını söyler; sekme kapanırken tarayıcının kendi sorusu çıkar (telefon tarayıcıları bunu göstermeyebilir).

### 0.36 Test öncesi düzeltmeler (25 Aralık 2026; öneri `ajans/test-oncesi-duzeltme`)

- **Giden müşterinin tepsisi (Kemal'in cevabını bekler):** iki dondurmalı siparişin müşterisi ilk dondurma tepsideyken giderse (sıkılınca ya da malzeme bitince) tepsi boşalır, topları küvete döner. Seçenek: ziyan olur. Değişecek tek yer `src/oyun/durum.ts` → `GIDENIN_TEPSISI_STOGA_DONER`. Eldeki dondurma eskisi gibi elde kalır.
- **İnmeyen model (web):** iki saniye sonra bir kez kendiliğinden yeniden denenir. Yine inmezse oyun o model olmadan sürer; ekranda yazı çıkmaz (uygun yazı yok).
- **Doldurulmamış satır:** hukuk ve lisans metinlerinde `[Kemal: …]` satırı dolana kadar ekranda görünmez; mağaza derlemesi en sonda uyarır.

### 0.37 Android uygulaması (25 Aralık 2026; öneri `ajans/android-iskelet`)

Paketin iskeleti ve simülatör denemesi; ayrıntı `docs/magaza/android-paketi.md`. Oyunun kendisi aynı. Uygulamada: ekran yatay, telefon hangi yana yatırılırsa o yöne döner; geri tuşu 0.30'daki gibi, "Evet" uygulamayı kapatır; "Tam ekran" düğmesi yok. Reklam, satın alma, Google girişi yok. Uygulama kimliği ve telefondaki ad geçici, Kemal ilk yüklemeden önce onaylar.

### 0.38 Paket öncesi eksikler (25 Aralık 2026; öneri `ajans/paket-oncesi-eksikler`)

- **Metinler:** gizlilik, koşullar ve KVKK web ile mağaza sürümünü ayırıyor; Google yedeklemesi yazıldı. Taslak, hukuki kontrol bekliyor.
- **Sürüm:** mağaza paketinde Hakkında → Sürüm paketin numarası; web'de "Deneme sürümü" ve gizli deneme girişi aynı.
- **Titreşim notu:** iPhone cümlesi telefon uygulamasında görünmez.
- **Eski tarayıcı:** Chrome 85'ten eskisinde boş ekran yerine "Tarayıcını güncelle" sayfası.

### 0.39 Haber şeridinin kenarı (25 Aralık 2026; öneri `ajans/simulator-kapanmasi`)

Şeridin sol ve sağ kenarı iki ayrı geçişle solar; görünüm aynı. Eskisi Android simülatörünü bazen kapatıyordu (`docs/magaza/android-paketi.md`). Tek geçişte dört ve daha çok renk durağı yazılmaz.

## 1. Oyunun özeti ve vizyonu

### 1.1 Tek cümlelik özet

Düzada'da, Liman'da iskelenin yakınındaki "Dondurmacı Kızlar" dükkânını
kuruluş yıllarında yönettiğiniz; dükkânı büyütüp yeni yetenekler açarken
müşterilerin siparişlerini tezgahın arkasından kendi ellerinizle
hazırladığınız, sakinleştirici ve lofi atmosferli bir dükkân işletme oyunu.

### 1.2 Temel tasarım sütunları

- **Huzurlu atmosfer:** Oyunda kaybetmek ya da sert ceza yok. Lofi müzik,
  deniz esintisi sesleri ve sevimli Düzada sakinleri oyuncuya güvenli ve
  dinlendirici bir alan sunar.
- **Çift bakış açısı:** Oyuncu yalnızca menüleri tıklayan bir yönetici
  değil; tezgaha geçip dondurmayı fiziksel olarak yapmanın (kepçe daldırma,
  sos dökme) tatminini yaşar.
- **Sürekli ilerleme:** Küçük bir dondurma tezgahından onlarca çeşit
  dondurma, waffle, limonata satan ve her köşesi dekore edilmiş, bilinen bir
  dükkâna dönüşme hissi.

---

## 2. Ekranlar ve oynanış senaryoları

### 2.1 Dükkân geneli ve ana arayüz (izometrik yönetim)

![Taslak 1](gorseller/taslak-1-izometrik-dukkan.jpg)

Oyuncu güne başlar. Ekranın üst kısmında günlük kazanç, itibar göstergesi
ve günün saati yer alır. Tezgahta mevcut dondurma çeşitleri sergilenir.

### 2.2 Müşteri ağırlama ve servis

Düzada sakinleri tezgah önünde sıraya girer. Müşterilerin üzerinde
istedikleri dondurmayı gösteren konuşma balonları belirir.

### 2.3 Dondurma hazırlama (birinci şahıs tezgah görünümü)

![Taslak 2](gorseller/taslak-2-tezgah-yakin-plan.jpg)

Müşteri tezgaha geldiğinde kamera yumuşakça tezgahın arkasındaki sabit
birinci şahıs açıya geçer. Oyuncu altlığı seçer, zamanlama çubuğunu
kullanarak kepçeyle küvetten dondurmayı alır, külaha yerleştirir ve servis
eder. (Oyuncu yürümez; kamera sabittir.)

### 2.4 İlerleme, yetenek ve menü yönetimi

![Taslak 3](gorseller/taslak-3-yetenek-menu.jpg)

Biriktirilen parayla yeni tariflerin kilidi açılır, ürün fiyatları
ayarlanır, dükkân için yeni masa, bitki ve dekorasyon alınır.

---

## 3. Dondurma hazırlama mekaniği

1. **Altlık seçimi:** Külah, kap ya da kup — siparişe uygun olan seçilir.
2. **Dondurma alımı (kepçe):** Basılı tutarak küvete daldırılır;
   "MÜKEMMEL!" hizasında bırakılınca kusursuz top elde edilir.
3. **Yerleştirme:** Parmak kalkınca top kendiliğinden külaha / kaba iner; ikinci dokunuş yok (iPhone denemesi, Kemal 13 Ekim).
4. **Süsleme ve sos:** İsteğe bağlı sos ya da şekerleme eklenir.
5. **Servis:** Dondurma müşteriye sunulur; para ve itibar kazanılır.

İlk oynanabilir sürümde 1, 2, 3 ve 5 var; süsleme ve sos sonra.

---

## 4. Ekonomi ve ilerleme

- **Yeni çeşitler ve tarif ağacı:** Mango, yaban mersini dondurmalarından
  waffle, kup ve limonataya uzanan genişleme.
- **Dükkân özelleştirme:** Masa, sandalye, şemsiye, bitki ve ışıklarla
  dükkânın çekiciliğini artırma.
- **Mevsim (sonra):** Kışın dükkân tatlıcı / kafe olur; menü ve görünüm
  değişir.

---

## 5. Dünya ve kurgu

- **Yer:** Düzada, Liman Mahallesi, iskelenin yakını.
- **Dönem:** 2020 — dükkânın açılış yılı ve sonrası (2 Aralık 2026, Kemal; bölüm 0.17).
- **Hikâye:** Dükkânın kuruluş hikâyesi: küçük başlar, adanın bilinen
  dükkânına dönüşür.
- **Oyuncu:** Tezgahın arkasında oyuncunun kişiselleştirdiği bir çalışan (bölüm 0, 13 Ekim); hikâyesi yazılmaz.
- **Karakterler:** Müşterilerin konuşmalarından adadaki olaylara dair küçük
  kırıntılar sızar. Metinleri Kemal yazar.
- **Kanondan:** Sahibi Eylül Alimyeri (ailesi adalı değil, eski yazlıkçı;
  2000 sonrası, Eylül 5 yaşındayken adaya yerleşti; Sade Meyhane'nin de sahibi;
  14 Kasım 2026, Kemal). Logo renkleri mor ve sarı (taslak).

---

## 6. Görsel ve işitsel yönelim

- **Sanat yönetimi:** Low-poly, yumuşak ışık; mor ve sarı öne çıkar (pastel
  fazla, 12 Ekim). Hazır paketler tasarım diliyle palete çevrilir (0.7).
  Telefonda akıcı çalışacak kadar sade; grafik kalitesi ayarı gelecek (0.12).
- **Ses ve müzik:** Sakin lofi hip-hop, akustik müzik; deniz ve rüzgâr
  sesleri.

---

## 7. Açık sorular (15 Ekim'de yeniden yazıldı)

Karar Kemal'in; karar verilince bölüm 0'a taşınır. Eski 7.1–7.4 tabloları
toparlamada kalktı (cevaplananlar bölüm 0'da; geçmişi GitHub'da).

| Konu | Durum |
|---|---|
| Oyunun adı | Yayına yaklaşınca (21 Ekim, 0.16). Hakkında'da şimdilik görünen ad "Dondurmacı Kızlar" (0.29) |
| Çıkışa hazırlık (0.29) | Kemal'in: ~~veri sorumlusu (şirket kurulmadı)~~ cevaplandı (Kemal, 14 Aralık 2026: H. Kemal Gündoğdu (Kems Company) · contact@kems.company), ~~emeği geçenler adları~~ (yalnız Kems Company, 23 Aralık 2026), hukuki kontrol; titreşim desenleri (DENEME); bulut kayıt açılınca hukuki metinlerin güncellenmesi. Renk körlüğü biçimi, tarayıcı yakınlaştırması ve 3B sahnede "hareketi azalt" açık |
| ~~Mevsim / kış dönemi ne zaman~~ | Cevaplandı (Kemal, 5 Aralık 2026): kış oyunun kendi takvimiyle gelir; belli sayıda oyun ayından sonra kış, sonra yaz döner; kış gelmeden kayan yazıda haber çıkar; kış herkese bedava. 1. parça yapıldı (0.25); menü 2. parçada (0.27) |
| Kış sayıları (0.25) | DENEME, Kemal onaylar: bir ay 30 gün, yaz 3 ay, kış 1 ay, haber 3 gün önce; kış saatleri hafta içi 12–21, hafta sonu 11–23; müşteri sıklığı %70; oturan %80, içeriyi seçen %90; kış havası güneşli %35, çok sıcak %0, bulutlu / poyraz %35, yağmurlu %30; poyrazlı günde feribot haberi %50; gezen %40 |
| Kış menüsü (0.27) | ~~Ürün adları aday~~ → Kemal 7 Aralık 2026: adlar onaylı (Salep, Adaçayı, Kış waffle'ı / Kış süsleri, Çam balı, Ceviz, Tarçın, Dondurmalı helva). DENEME sayılar (Kemal oynarken KKM → Ayarlar'dan kendisi düzeltir): açma fiyatı ve seviyesi (salep 500 / 5, adaçayı 150 / 2, kış waffle'ı 300 / 9, helva 300 / 3), çarpanlar (salep 2,5, adaçayı 1), helva eki 6 ve stok fiyatı 2, kışın dondurma isteği %60, sıcak içecek 3 kat, helva payı %25, kış süsü payı %60, kış hedefleri 3. Asıl ikonlar geldi (7 Aralık 2026, `ajans/kis-ikonlari`; Kemal'in onayı birleşmeyle); salep güğümü modeli bekliyor |
| Kış yazıları (0.25) | Kış, yaz haberleri ve araba kartındaki not: ~~yer tutucu~~ → Kemal 6 Aralık 2026 (0.26). **Feribot haberi** yer tutucu; metni Kemal'in |
| Para modelinin ayrıntıları | Makyaj paketleri satılabilir (14 Ekim); 5 Aralık 2026: paket eşyaları yalnız görünüş, mağaza kurulana kadar oyuna girmez, süsler hak kazanılınca istenen zaman konur, bayrak ve bayram süsleri satılır (0.18b). Fiyat, mağaza ve paket içerikleri açık |
| Çalışanın, yardımcıların, mekânların adları | Kemal'in |
| Müşteri yorum cümleleri, hikâye kırıntıları | Yorum cümleleri: ~~Açık~~ → Kemal 1 Aralık 2026: listedeki 8 neden × 5 cümle ve düşük yıldızlı "Güzeldi" için 4 cümle oyuna girdi (0.12). Hikâye kırıntıları Kemal'in, açık |
| ~~Yorum nedeni (0.12): 5 yıldızlı yorumda "top küçük", "top büyük", "biraz pahalı" görünsün mü?~~ | Cevaplandı (Kemal, 1 Aralık 2026): görünmesin; yerine "MÜKEMMEL toplar" ya da "güzeldi" gelir (0.12) |
| Boş çerçeve resimleri | ~~Açık~~ → Kemal 16 Kasım: Boş çerçeve eşyası boş kalır; iki tablo dondurma ve deniz resimlerini gösterir (#73). Kemal 30 Kasım: eşyanın adı sade "Boş çerçeve" (yer tutucu işareti kalktı) |
| Festival / bayram günleri, adları ve özel çeşitleri | Sonra; Kemal'in |
| Ayar panelinin oyuna yazma yolu | ~~Açık~~ → **GitHub anahtarı** (Kemal, 15 Ekim): KKM → Oyun → Ayarlar'da "Oyuna gönder" oyunun deposunda PR açar; anahtar yalnız o tarayıcıda durur |
| Exp sisteminin sayıları | ~~Açık~~ → tablo sunuldu, Kemal "Başla" dedi (15 Ekim); bölüm 0.12 exp tablosu. KKM → Ayarlar'dan değişir |
| ~~DK Lite deposu, erime kuralı~~ | ~~Açık (0.16)~~ → geçersiz (4 Kasım): DK Lite ayrı depoda (`hkemal94/DK-Lite`); erime kuralı o deponun konusu |
| 3B model kaynağı (süslemeler dahil) | Sonra (0.16) |
| Mahalle evleri | Paket adayları gösterilip Kemal seçecek |
| Seyyar araba sayıları (0.18) | Fiyat: Kemal 6 Aralık 2026, **1000** (0.26); kilit seviye 6 aynı kalır. Deneme değerleri: saat 3 kat, 15 oyun dakikasında bir satış, 3 çeşit, tek araba, konfor / çekicilik 0. Kemal 5 Aralık 2026: şimdilik kalsın, oynayıp KKM → Ayarlar'dan düzeltir. 0.18b'nin yeni DENEME sayıları (arabada sıra 3, hava %130 / %90 / %60, elle kazanç %300, iki top payı %35) da onay bekliyor |
| ~~Seyyar arabada oynanış (0.18)~~ | Cevaplandı (Kemal, 5 Aralık 2026): elle servis + yakın kamera, "araba kendi satsın" da kalır; yer oyuncunun dış kareleri; sabah çeşit seçimi; hafif hava etkisi; sabır gerçek saniyeyle; elle servis günü normal hedefler (0.18b) |
| ~~Pul koleksiyonu (0.19): bu oyunda bir ayın pulu nasıl kazanılır?~~ | Cevaplandı (Kemal, 1 Aralık 2026; 15 Kasım'daki "ayın görevi" cevabının yerine): pul toplam kazanımla gelir, her eşik sıradaki pulu verir, takvime bakmaz (0.19) |
| ~~Pul koleksiyonu (0.19): eşikler hangi sayaçlardan gelsin?~~ | Cevaplandı (Kemal, 1 Aralık 2026): sırayla toplam müşteri → MÜKEMMEL top → 5 yıldızlı yorum → tutulan günlük hedef, sonra başa. Ayın görevi kalktı (0.19) |
| ~~Pul koleksiyonu (0.19): mevcut seviye ödülleri ve hediye eşya pulla birlikte mi durur, pula mı dönüşür?~~ | Cevaplandı (Kemal, 15 Kasım): pulla birlikte durur, pula dönüşmez |
| ~~Pul koleksiyonu (0.19): ayın görevi kodlanana kadar pul nasıl gelsin?~~ | Cevaplandı (Kemal, 1 Aralık 2026): ayın görevi ve "oyun o ay açılınca pul" DENEME kuralı kalktı; pul toplam kazanımla gelir (0.19) |
| ~~Pul koleksiyonu (0.19, 1 Aralık 2026): eşik sayıları ve turdan tura büyüme~~ | Cevaplandı (Kemal 1 Aralık: Oyun Tasarımcısı belirler). 1200 müşteri, 1200 MÜKEMMEL top, 900 beş yıldızlı yorum, 250 tutulan günlük hedef (gerekçe 0.19a); turdan tura büyüme aynen (2. tur ×2, 3. tur ×3) |
| ~~Eşya taşıma (0.20): eline aldığın eşyayla "Bitti"ye basınca~~ | ~~Açık~~ → Kemal 16 Kasım: eski yerine dönsün (0.20, 2. tur) |
| ~~Eşya taşıma (0.20): konmuş eşyayı yerinde çevirmek~~ | ~~Açık~~ → Kemal 16 Kasım: eşyaya dokununca üstünde küçük düğmeler: Çevir, Depoya kaldır (0.20, 2. tur) |
| ~~Eşya taşıma (0.20): depodan yeni eşya koyarken~~ | ~~Açık~~ → Kemal 16 Kasım: dokununca soluk önizleme, onaylayınca konsun (0.20, 2. tur) |
| ~~Eşya taşıma (0.20): eşya şeridi kalabalıkta iki sıraya çıkıp dükkânın altını kapatıyor~~ | ~~Açık~~ → Kemal 16 Kasım: tek sıra, yana kaydırılan şerit (0.20, 2. tur) |
| ~~Eşya taşıma (0.20): sığmayan yere dokununca eşya 2 m'ye kadar uzaktaki boş yere konuyor~~ | ~~Açık~~ → Kemal 16 Kasım: arama en fazla 1 m, yoksa "Buraya sığmıyor" (0.20, 2. tur) |
| ~~Eşya taşıma (0.20): elde eşya varken başka bir konmuş eşyaya dokununca o da kalkıyor~~ | ~~Açık~~ → Kemal 16 Kasım: elde eşya varken dokunuş yalnız elindekini koyar; başka eşya sürükleyerek ya da el boşken (0.20, 2. tur) |

### 7.1 Geçici sayılar

Bütün fiyatlar, süreler ve oranlar geçici. 7. adımda `src/oyun/ayarlar.json`'a
taşındı (0.12); KKM'deki panelden birlikte bakılıp onaylanacak. Değerler
bölüm 0'daki satırlarda yazanlarla aynı.

---

## 8. Yapım durumu

Uygulamada **olan**:

| İş sırası | Durum |
|---|---|
| 1. İskelet | Bitti |
| 2. Tezgah + kepçe mini oyunu | Bitti (geri al dahil) |
| 3. Müşteri sırası | Bitti |
| 4. Gün ve saat | Bitti |
| 5. İzometrik görünüm + kamera geçişi | Bitti |
| 6. Süsleme ve sos | Bitti (3 süsleme) |
| 6. Yeni çeşitler ve tarif ağacı | Kısmen: mango, yaban mersini, kup açılır. Waffle ve limonata yok (yeni hazırlama biçimi ister; Kemal'le konuşulacak) |
| 6. Fiyatlar | Bitti (3 seviye) |
| 6. Dekorasyon | Bitti (4 parça) |
| 6. Mevsim (kış: tatlıcı / kafe) | 1. parça önerildi (0.25, `ajans/kis-1`): takvim, haber, kış havaları, sahil, az müşteri, kısa saat, araba depoda. Menü ve kış hedefleri 2. parçada |
| 6. Hikâye kırıntıları | Yok (metinler Kemal'in) |
| Tepsi, iki dondurmalı sipariş | Bitti (13 Ekim) |
| Kişiselleştirilebilir çalışan | Bitti (13 Ekim) |
| Dolaşan sahip | Bitti; görünüşü geçici (13 Ekim) |
| Ses ve geçici müzik | Bitti; müzik Kemal'inkiyle değişecek (13 Ekim) |
| Alanlar + masalarda oturan müşteriler | Bitti (14 Ekim) |
| Dış süsler (9 eşya) | Bitti (14 Ekim) |
| 29 çeşit, vitrin (4–12) ve günlük seçim, tabelada ad | Bitti (14 Ekim); çeşit başına fiyat sonraki parça |
| Yazısız eğitim (ilk sipariş + süsleme, tepsi, vitrin) | Bitti (14 Ekim). "Eğitimi yeniden göster" Ayarlar gelene kadar mola menüsünde |
| Çeşit başına fiyat ekranı | Bitti (14 Ekim) |
| Müşteriler Kenney karakterleri (varyasyonlu) | *Eskidi: yerini Karakterler (0.9) aldı.* Bitti (14 Ekim). Kemal: "tek tip 12 karakteri beğenmedim… kıyafetleri, saç, aksesuar değişsin; her gün aynı karakterlere neden hizmet versin". Her müşteride baş (11) ve gövde (12) ayrı seçilir; ten, saç, üst, alt, ayakkabı renkleri; aksesuar (hasır şapka, gözlük, güneş gözlüğü). Yürüme / bekleme / oturma modelin kendi hareketleri. Çalışan ve sahip henüz eski hâlinde (Kemal'in kararı bekleniyor) |
| Bütün karakterler aynı parçalardan (**taslak**) | *Eskidi: yerini Karakterler (0.9) aldı.* Bitti (14 Ekim). Kemal: "Tüm karakterler aynı assetlerden üretilsin bir fark olmasın. Bunu şimdilik taslak olarak kabul edeceğim, daha sonra revize ederiz, pek beğenmedim". Çalışan ve sahip de müşterilerle aynı Kenney parçalarından. Çalışan ekranındaki seçimler sürer: saç biçimi → baş modeli, ten ve saç rengi, önlük gövdenin üstünde, aksesuarlar (gözlük, güneş gözlüğü, hasır şapka, kasket, bandana, küpe). Sahip geçici: mor kıyafet, topuz, küpe. **Hepsi taslak; Kemal sonra yeniden ele alacak** |
| Büyüme 1. adım: kareler + İnşaat modu | Bitti (14 Ekim). Arazi 4×4 m karelere bölündü (yana 10'ar sütun, arkaya 2 sıra; sınır şimdilik bu). Başta dükkânın içi ve kapının önü. Gün başı menüsünde **İnşaat**: kamera önden ve üstten bakar, kareler yeşil / sarı / gri; kareye dokununca yeri ve fiyatı, sarıysa "Al". Fiyat ön teras 250, dükkân sırası 200, arka 150; iskele tarafı %15 pahalı; her alımda %20 artar (geçici sayılar). Alınan yan / arka kareye ahşap zemin döşenir, Yerleştir'de kareleri açılır. Yürüyüş yolu deniz tarafına alındı (taş yol); kapının önü müşteri yolu olarak boş kalır. Arazi büyüdükçe genel görünüm geri çekilir. Eski "Alanlar" Geliştir'den kalktı; eski kayıtlarda alınan alanlar ve eşyaların durduğu yerler karelere taşınır |
| Ölçü düzeni + tezgah bölümü (0.3) | Bitti (14 Ekim gece). Her şey 1 m'lik birimle: 4×4 m kare, içi 16 eşya yeri. Dükkân 8×4 m (arka duvar 0,45 m öne geldi; tezgah bölümü ve içindekiler 0,4 m öne alındı). Terasın ve alınan karelerin tahtaları 1 m, tam metrelerde, aynı hizada. Eşyalar boyuna göre 1×1 / 2×1 / 2×2, Yerleştir'de "Çevir". Tezgah bölümü İnşaat'ta seçilir (mor): ok tuşlarıyla 1 m taşınır, 4–16 m uzar / kısalır (her yeni metre 80, geçici); yakın plan, çalışan, hazırlama ve müşteri sırası onunla gider; altında kalan eşya depoya döner. Bugünkü 8×4 dükkânda yalnız kısaltıp yana kaydırmak mümkün; asıl taşıma duvar adımıyla açılır |
| Büyüme 2. adım: duvar, pencere, kapı (0.4) | Bitti (14 Ekim gece). İnşaat'ta alınmış açık kareye "Duvar ör" (150), kapalı kareye "Duvarı yık" (50); kapalı alan tek parça kalır, tezgah bölümü ve en az bir kapı korunur. Duvarlar 1 m'lik parçalar; duvarların üstündeki şeride dokununca düz duvar / pencere (40) / kapı (ikincisinden 250, yalnız ön duvarda). Ön duvar kendiliğinden cam vitrin (tente ve ampullerle), yanlarda başta 2 m pencere. Öne kare katılınca kapı aynı sütunda öne kayar. Müşteri tezgaha en yakın kapıdan girer; her yeni kapalı kare sıraya bir kişi ekler; kapının önünden yola giden şerit boş kalır. Duvar örülünce dışarıya özel eşyalar depoya döner |
| Büyüme 3. paket: mutfak, tezgah parçaları, istasyonlar, makineler, yardımcı (0.5) | Bitti (14 Ekim gece). İnşaat'ta arka kapalı kareye "Mutfağa kat" (100; açık mutfak, fayans, alçak sınır, raflar ve buzdolabı yalnız görüntü). Tezgah seçilince parçalar ◀ ▶ ile uçlara eklenir / çıkarılır: waffle makinesi 600, limonata sebili 400, ikinci vitrin 500 (vitrin 14–20 küvet), ikinci servis noktası 300 (waffle ve limonata sırası), köşe 100 (süs). Güne başlarken istasyon seçilir; yardımcılar boş istasyonlara dağılır, dokununca yeri değişir. Waffle: basılı tut hamur dök → altın sarıda kapağı aç → süsle (çikolata sosu, çilek, pudra şekeri) → servis. Limonata: basılı tut bardağı doldur → buz → servis. Fiyatları Fiyat ekranında. Yardımcı: menüde "Yardımcı", 3 aday, adı oyuncu yazar, 300 + gün sonunda yevmiye 40; kendi istasyonunun siparişlerini kendisi yapar. Ayrıca düzeltme: 18. PR'dan beri müşteri tezgaha varınca kamera kendiliğinden geçmiyor, sabır başlamıyordu |
| İçecek standı, waffle süslemesi, ikinci vitrin kalktı (0.6) | Bitti (14 Ekim gece). Limonata sebili yerine içecek standı: camı çalışana dönük dolapta kutu ve şişeler (gazoz, kola, soda, vişne suyu, şeftali suyu); istenenleri dokunarak al, servis et (en çok 3; tanesi 2, Fiyat ekranından). Waffle süslemesi üç grup (çikolata 3, meyve 4, süsleme 4), müşteri birden çok isteyebilir; hepsi waffle'ın üstünde görünür. İkinci vitrin kalktı; eski kayıtta ikinci vitrinin ve 12'den büyük vitrinin parası geri verilir, limonata sebili içecek standına döner |
| Açılış ekranı + Ayarlar | Bitti (14 Ekim). Ses, ekran (etiketler), eğitimi yeniden göster, dil (Türkçe / English), baştan başla Ayarlar'da; mola menüsünde yalnız Devam et, Dükkânı gez, Ayarlar |
| Efektler (kıvılcım, serpinti, sıkılan müşteride bulut, kasaya uçan jeton) + bahşiş + yatay balon | Bitti (14 Ekim). Bahşiş: arka arkaya 3. mükemmel servisten başlar (+2, +4… en çok +10), gün sonunda ayrı satır. Uçan jetonlar test ortamında görüntülenemedi; telefonda bakılacak |
| Küçük düğmeler, gün başı menü şeridi, küçük etiketler + ekran ayarı (mola menüsünde), resimli eşya kartları, "Şimdi yerleştir / Alışverişe devam et" | Bitti (14 Ekim). Eşya resimleri `public/gorseller/esyalar/`; yeni eşya eklenince adresin sonuna `#onizleme=<eşya>` yazılıp çekilir |
| Tezgah küvetleri büyüdü (iki sırada vitrin yanlara, kamera dik) + logo (tabela, arka duvar, ön cephe, pencere başlıkları) | Bitti (14 Ekim) |
| Tasarım dili denemesi (0.7, 2. adım) | Deneme (14 Ekim). Yedi paketten üçer parça palete çevrildi; adresin sonuna `#tasarim=M1` (ham hâli `#tasarim=M1-ham`) yazınca görünür. Oyunun kendisinde henüz değişiklik yok. K2 (karakterler) indirilemedi: Google Drive "kota doldu" diyor |
| Tasarım dili oyunda: tekneler ve depo (0.7, 3. adımın ilk parçası) | Bitti (14 Ekim). Denizdeki elle çizilmiş dört tekne yerine Kenney balıkçı tekneleri ve sandallar, iskelenin yanına iki şamandıra. Mutfak deposunda buzdolabı (KayKit, nane yeşili) ve kasalar. Sırada: dükkânın arkasına Liman binaları ve ağaçlar (önce arkaya zemin gerekiyor), dekorasyon eşyaları, karakterler (K2 indirilemedi) |
| Tasarım dili oyunda: dekorasyon eşyaları (0.7, 3. adım) | Bitti (14 Ekim). Masa ve şemsiyeli masa: Tiny Treats yuvarlak masa (örtüsü mor-krem kareli) + iki ahşap sandalye (müşterinin oturduğu yerler aynı). Bank: Kenney minderli bank, minder mor. Saksı ve çöp kutusu: Kenney. Mağaza resimleri yenilendi. Tabela, külah figürü, flama, bisiklet, sokak lambası, çiçek kasası dükkâna özel olduğu için kodla çizilmiş hâliyle kaldı |
| A paketi: test kolaylıkları ve ekran (0.8) | Bitti (14 Ekim gece). Her açılışta para en az 10.000; açılış ekranında Devam et / Yeni oyun (sorar) / Deneme dükkânı (ayrı kayıt, her açılışta baştan kurulur, `src/oyun/denemeDukkani.ts`); sol altta basılı tuttukça dönen düğme ve tek duvar düğmesi (yarım → açık → kapalı; inşaatta ve yerleştirirken kapalı yarım sayılır); üstte haber şeridi, yeni haber gelince 3 kez geçip kaybolur (ipucu + gün başladı, sıkılan müşteri, bahşiş haberleri) |
| Karakterler (0.9) | Bitti (14 Ekim gece). Müşteri, çalışan, yardımcı, sahip Quaternius K2'ye geçti (10 karakter, 4 MB). Müşteriler 1,55–1,85 m, tezgahın üstünden görünüyor. Çalışan ekranında beden seçimi (kadın / erkek). Renk çevirmede açıklık hatası düzeltildi (palete çevrilen modeller koyu çıkıyordu). Sona kalanlar 0.9'da |
| Liman haritası (0.10, B paketi) | Bitti (14 Ekim gece). Kemal'in KKM 2D haritasına göre: dükkânın önünde kumsal ve ~100 m T iskele, ~250 m açıkta mendirek (giriş solda), sağda kumsalda Liman İdare Binası ve Liman Deposu, arkada araba yolu ve sokaklı mahalle (sade evler, ön sırada ayrıntılı binalar), limanın içinde tekneler ve girişten girip çıkan bir tekne. Tepeler mahallenin ardına alındı (`src/sahne/Liman.tsx`). Kuşbakışı: `#tasarim=liman` |

| Kişiselleştirme / görünüş (0.11, C paketi) | Bitti (14–15 Ekim). Geliştir → Görünüş: dış boya, iç duvar, çerçeve, tente, zemin, çatı (düz dam, teras, kiremit, ahşap + pergola), tabelalar (çatı, direk, neon, iskele kemeri; akşam yanar); almadan önce deneme. Dekorasyon'da halı ve tablo (tablo duvara asılır). Önlük şimdilik kaldırıldı |
| Toparlama (0.12) | Bitti (15 Ekim). Belge ve CLAUDE.md güncel kararlarla düzenlendi, açık sorular yeniden yazıldı, `#deneme` ve `#hizli` kaldırıldı |
| Exp, seviyeler, yetenekler, günlük hedefler (0.12, yol haritası 8) | Bitti (#42, #43, #44) |
| Hafif stok (0.13, yol haritası 9c) | Bitti (#49) |
| İçecekler: tek istasyon, 15 içecek (0.13, yol haritası 9d) | Bitti (#57) |
| Seyyar araba, ikinci parça (0.18b) | Öneri (5 Aralık 2026, `ajans/seyyar-araba-2`). Sabah elle servis / araba kendi satsın ve arabanın çeşitleri (Otomatik); arabada elle servis, arabanın yakın planı, sabır gerçek saniyeyle, normal hedefler; hava arabanın satışını hafifçe değiştirir (DENEME) |
| Seyyar araba, ilk parça (0.18) | Bitti (#69, 5 Kasım 2026). Dekorasyon gibi alınır ve dışarı konur; sabah "Seyyar araba" seçilince dükkânı yardımcılar işletir, saat hızlı akar, araba az çeşitle kendi satar; gün sonunda dükkân / araba ayrımı. Sayılar [Kemal] deneme değeri |
| Pul koleksiyonu ekranı (0.19) | Bitti (#84, 1 Aralık 2026). Galeri → Pullar; görsel yok, dolu yer tutucu çerçeve |
| Pul: toplam kazanım (0.19) | Bitti (#85, 1 Aralık 2026). Toplam sayaçlar gün sonunda işlenir, her eşik sıradaki pulu verir; Pullar'da "Sıradaki pul: X / Y …" |
| Pul eşikleri ve "Yeni pul!" (0.19, 0.19a) | Birleşti [#86](https://github.com/hkemal94/DondurmaciKizlar/pull/86), 1 Aralık 2026 (`ajans/pul-esikleri`). Eşikler 1200 / 1200 / 900 / 250 (Oyun Tasarımcısı). Gün sonunda o gün pul geldiyse en üstte sarı "Yeni pul!" satırı (birden çoksa "Yeni pul! (2)"), dokununca Galeri → Pullar açılır, kapatınca gün sonuna dönülür. Ertesi sabah üstteki kayan yazıda "Yeni pul! Galeri → Pullar" iki kez geçip kaybolur (gün sonu ekranı şeridi örttüğü için duyuru şeridin ilk göründüğü yerde, sabah menüsünde gelir; Güne başla ya da yeni haber onu kesmez). Duyuru kaybolmaz: gün sonunda kapanan oyunda ertesi açılışta kayan yazıda gelir, birikirse toplam sayıyla (öneri `ajans/yeni-pul-kalici`) |
| CC0 paketlerden yeni süsler (0.23) | Öneri PR'ı (30 Kasım 2026, `ajans/3b-paketler-cc0`). Dükkânın önünde kumda bank, fener, çalı ve çiçek; saksı yeni model; Dekorasyon'da kafe köşesi (fiyatı [Kemal] deneme değeri). Ağaçlar değişmedi (Nature Kit indirilemedi) |

Uygulamada **olmayan** ama belgede geçenler: 0.12'den kalan işler (sıra
`docs/yol-haritasi.md`'de), Kemal'in müziği (şimdilik kodla geçici ezgi),
makyaj paketleri (0.18b'deki kararlar; mağazayla gelir).
