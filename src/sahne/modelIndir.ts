import type { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Model dosyasını indirir; inmezse kısa bir aradan sonra bir kez kendiliğinden yeniden dener (25 Aralık 2026:
// web'de bağlantı bir an kopunca müşteriler ya da eşyalar sayfa yenilenene kadar görünmüyordu).
const YENIDEN_DENEME_MS = 2000;

export function modelIndir(yukleyici: GLTFLoader, yol: string) {
  const adres = `${import.meta.env.BASE_URL}modeller/${yol}.glb`;
  return yukleyici.loadAsync(adres).catch(async () => {
    await new Promise((r) => setTimeout(r, YENIDEN_DENEME_MS));
    return yukleyici.loadAsync(adres);
  });
}
