import { Sahne } from './sahne/Sahne';
import { useEffect } from 'react';
import { Arayuz } from './arayuz/Arayuz';
import { Akicilik } from './arayuz/Akicilik';
import { SesOlaylari } from './ses/SesOlaylari';
import { arkaPlanaGecti, durumuOku, ilkSiparisEgitimi, kaydiYukle, kayitsizOynaniyor, musteriDongusu, zamanIlerlet } from './oyun/durum';
import { egitimHedefi } from './arayuz/EgitimEli';
import { bulutuBaslat } from './oyun/bulut';

// Önceki oyunun kaydı varsa oradan devam edilir.
kaydiYukle();
// Google'a bağlanılmışsa oturum gelir, bulut ile karşılaştırılır (paket E)
bulutuBaslat();

// Oyun her zaman yatay görünür. Telefon dik tutuluyorsa (ekran döndürme
// kilidi açık olabilir) bütün oyun ekranda 90° çevrilir; oyuncu telefonu
// yana yatırınca oyun düz durur. Çevirme yalnız stil.css'te.
export function Uygulama() {
  // Oyun döngüsü: saat ilerler, sıra kontrol edilir, gerekirse müşteri gelir.
  useEffect(() => {
    let onceki = performance.now();
    const z = window.setInterval(() => {
      const simdi = performance.now();
      // Oyun arkadayken (telefon çaldı, başka uygulama açıldı) saat ve sabır durur: sahne çizilmediği için
      // oyuncu servis edemez, önceden dönünce gün ilerlemiş, müşteri sıkılıp sıfır yıldız vermiş oluyordu
      if (document.hidden) {
        onceki = simdi;
        return;
      }
      zamanIlerlet(simdi - onceki);
      onceki = simdi;
      musteriDongusu(simdi);
    }, 250);
    const gorunurluk = () => arkaPlanaGecti(document.hidden, ilkSiparisEgitimi() || egitimHedefi(durumuOku(), false) !== null);
    // Tarayıcı kaydetmiyorsa sekme kapanırken tarayıcının kendi "çıkılsın mı" sorusu çıkar
    const kapanirken = (e: BeforeUnloadEvent) => {
      if (kayitsizOynaniyor()) e.preventDefault();
    };
    window.addEventListener('beforeunload', kapanirken);
    document.addEventListener('visibilitychange', gorunurluk);
    return () => {
      window.clearInterval(z);
      document.removeEventListener('visibilitychange', gorunurluk);
      window.removeEventListener('beforeunload', kapanirken);
    };
  }, []);

  return (
    <div className="oyun">
      <Sahne />
      <Arayuz />
      <Akicilik />
      <SesOlaylari />
    </div>
  );
}
