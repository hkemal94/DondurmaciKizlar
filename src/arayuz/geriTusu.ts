import { useEffect, useRef } from 'react';
import { TELEFON } from './telefon';

// Telefonun geri tuşu / geri hareketi (Kemal, 8 Aralık 2026: "oyunu hiçbir zaman kapatmasın, bir önceki ekrana
// dönsün"; belge 0.30). Oyun tek sayfa olduğu için eskiden tarayıcının geçmişinde kayıt yoktu: Android'in geri
// tuşu oyundan çıkıp bir önceki siteye dönüyordu. Şimdi oyunun üstünde geçmişte ara kayıtlar durur; geri tuşu
// birini alınca oyunun içindeki "geri" işi çalışır.
//
// Ara kayıtlar yalnız ekrana dokunulunca konur (dokunuş bitişi, tuş): Chrome, dokunuş olmadan konan geçmiş
// kaydını geri tuşunda atlar (sayfaların geri tuşunu kilitlemesine karşı kuralı). Bu yüzden geri tuşu anında
// kayıt konmaz; her dokunuşta ARA_SAYISI'na tamamlanır. Dokunmadan art arda ARA_SAYISI'ndan çok geri basılırsa
// tarayıcının kendi geri davranışı çalışır.
//
// Geri işleri bir yığında: en son açılan pencere önce kapanır (useGeriTusu). Yığın boşsa taban iş çalışır
// (Arayuz.tsx: tezgahtan genel görünüme, oyundan mola menüsüne, açılış ekranında "Çıkmak istiyor musun?").
// "Evet" deyince oyunCikisi(): ara kayıtlar geri alınır, tarayıcı bir önceki sayfaya gider; önceki sayfa yoksa
// bir sonraki geri tuşu telefonun bildiği gibi davranır. Ekrana yeniden dokunulursa koruma geri gelir.
//
// Telefon uygulamasında (25 Aralık 2026) geçmiş kullanılmaz: geri tuşu doğrudan Android'den gelir (MainActivity.java →
// "telefonGeri"), "Evet" uygulamayı kapatır. Yöntem Cards Club ve Minigolf'teki gibi.

const ARA_SAYISI = 10;
const kat = (): number => {
  const k = (window.history.state as { dondurmaciGeri?: number } | null)?.dondurmaciGeri;
  return typeof k === 'number' ? k : 0;
};

const yigin: { no: number; is: () => void }[] = [];
let sira = 0;
let taban: (() => void) | null = null;
let serbest = false; // "Evet, çık" dendi: geri tuşu artık tarayıcının
let cikisBekliyor = false; // ara kayıtları geri aldık; o "popstate" gelince bir adım daha geri
let kuruldu = false;

function araKayitlariTamamla() {
  if (serbest || cikisBekliyor) return;
  try {
    for (let k = kat(); k < ARA_SAYISI; k++) window.history.pushState({ dondurmaciGeri: k + 1 }, '');
  } catch {
    // tarayıcı izin vermezse geri tuşu eskisi gibi davranır
  }
}

function geriBasildi() {
  if (cikisBekliyor) {
    cikisBekliyor = false;
    window.history.back(); // oyundan çık: bir önceki sayfa (yoksa hiçbir şey olmaz)
    return;
  }
  if (serbest) return;
  const ust = yigin[yigin.length - 1];
  if (ust) ust.is();
  else taban?.();
}

function kur() {
  if (kuruldu || typeof window === 'undefined') return;
  kuruldu = true;
  if (TELEFON) {
    window.addEventListener('telefonGeri', geriBasildi);
    return;
  }
  window.addEventListener('popstate', geriBasildi);
  // Dokunuş (telefonda dokunuşun bitişi, farede basış) ve tuş: tarayıcının "kullanıcı dokundu" saydığı anlar.
  // Çıkış sorusuna "Evet" dedikten sonra ekrana yeniden dokunulursa koruma geri gelir.
  const dokunus = (e: Event) => {
    if (cikisBekliyor) return;
    // "Evet" düğmesinin kendi dokunuşu korumayı geri getirmesin
    if ((e.target as HTMLElement | null)?.closest?.('[data-cikis-evet]')) return;
    serbest = false;
    araKayitlariTamamla();
  };
  for (const olay of ['pointerdown', 'pointerup', 'keydown']) window.addEventListener(olay, dokunus, true);
}

// Hiçbir pencere açık değilken çalışan iş (Arayuz.tsx)
export function useGeriTabani(is: () => void) {
  const son = useRef(is);
  son.current = is;
  useEffect(() => {
    kur();
    taban = () => son.current();
    return () => {
      taban = null;
    };
  }, []);
}

// Açık pencere ya da alt sayfa: geri tuşu en son açılanın işini çalıştırır. aktif false iken yığında durmaz.
export function useGeriTusu(is: () => void, aktif = true) {
  const son = useRef(is);
  son.current = is;
  useEffect(() => {
    if (!aktif) return;
    kur();
    const no = ++sira;
    yigin.push({ no, is: () => son.current() });
    return () => {
      const i = yigin.findIndex((x) => x.no === no);
      if (i >= 0) yigin.splice(i, 1);
    };
  }, [aktif]);
}

// Açılış ekranındaki "Çıkmak istiyor musun?" sorusuna Evet: geri davranışı tarayıcıya bırakılır.
export function oyunCikisi() {
  if (TELEFON) {
    void import('@capacitor/app').then(({ App }) => App.exitApp());
    return;
  }
  serbest = true;
  const k = kat();
  if (k > 0) {
    cikisBekliyor = true;
    window.history.go(-k); // ara kayıtlar geri alınır; gelen "popstate"te bir adım daha geri
  } else window.history.back();
}
