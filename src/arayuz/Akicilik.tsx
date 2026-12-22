import { useEffect, useState } from 'react';
import { m } from '../metinler';
import { DENEME_GIRISI, useDenemeModu } from '../oyun/denemeAnahtari';

// Akıcılık göstergesi (22 Aralık 2026; belge 0.33): yalnız deneme modunda, ekranın altında küçük yazı.
// Son bir saniyede kaç kare çizildi ve en uzun kare kaç milisaniye sürdü (takılma en uzun karede görünür).
// Kapalıyken hiç çalışmaz. Oyunun kaydına yazmaz.
export function Akicilik() {
  return useDenemeModu() && DENEME_GIRISI ? <Gosterge /> : null;
}

function Gosterge() {
  const [olcum, setOlcum] = useState<{ kare: number; enUzun: number } | null>(null);
  useEffect(() => {
    let istek = 0;
    let onceki = 0;
    let bas = 0;
    let kare = 0;
    let enUzun = 0;
    const adim = (simdi: number) => {
      // Uygulama arkadayken kare gelmez; dönünce o boşluk takılma sayılmaz
      if (!onceki || document.hidden) bas = simdi;
      else {
        kare++;
        enUzun = Math.max(enUzun, simdi - onceki);
      }
      onceki = document.hidden ? 0 : simdi;
      if (simdi - bas >= 1000) {
        setOlcum({ kare: Math.round((kare * 1000) / (simdi - bas)), enUzun: Math.round(enUzun) });
        bas = simdi;
        kare = 0;
        enUzun = 0;
      }
      istek = requestAnimationFrame(adim);
    };
    const gorunurluk = () => {
      onceki = 0;
      kare = 0;
      enUzun = 0;
    };
    document.addEventListener('visibilitychange', gorunurluk);
    istek = requestAnimationFrame(adim);
    return () => {
      cancelAnimationFrame(istek);
      document.removeEventListener('visibilitychange', gorunurluk);
    };
  }, []);
  if (!olcum) return null;
  return (
    <div className="akicilik" data-deneme="akicilik" aria-hidden>
      {m('akicilik.deger', { kare: olcum.kare, enUzun: olcum.enUzun })}
    </div>
  );
}
