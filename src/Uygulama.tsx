import { Sahne } from './sahne/Sahne';
import { useEffect } from 'react';
import { Arayuz } from './arayuz/Arayuz';
import { Akicilik } from './arayuz/Akicilik';
import { SesOlaylari } from './ses/SesOlaylari';
import { arkaPlanaGecti, kaydiYukle, musteriDongusu, zamanIlerlet } from './oyun/durum';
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
    const gorunurluk = () => arkaPlanaGecti(document.hidden);
    document.addEventListener('visibilitychange', gorunurluk);
    return () => {
      window.clearInterval(z);
      document.removeEventListener('visibilitychange', gorunurluk);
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
