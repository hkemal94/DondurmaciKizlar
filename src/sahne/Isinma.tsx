import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// SAHNE ISINMASI (25 Aralık 2026; Minigolf'teki yöntemin bu oyuna uyarlanmışı). Ekran kartı, bir görünüş türünü (düz renk, dokulu, gölgeli,
// insan…) ilk kez çizeceğinde onun programını derler. Eskiden yirmi kadarı ilk karede birden derleniyordu: o kare olağan karenin on katı
// sürüyor, ekran donuyordu. Şimdi her tür önce tuvalin küçük bir köşesinde, kareler arasına yayılarak hazırlanır; hazır olmayan türden
// nesneler o ana kadar gizli kalır. İlk açılışta sahne hepsi hazır olunca birden gelir. Hızlı telefonda bir saniyeden kısa sürer.
const KARE_PAYI = 12; // bir karede hazırlığa ayrılan süre (ms); yavaş telefonda karenin yarısı kadar
const KOSE = 32;

type Cizilen = THREE.Mesh;
const cizilir = (o: THREE.Object3D): o is Cizilen => 'material' in o && 'geometry' in o;

function malzemeImzasi(m: THREE.Material) {
  if (m instanceof THREE.ShaderMaterial) return m.uuid;
  const x = m as THREE.MeshStandardMaterial;
  return [m.type, m.customProgramCacheKey(), m.side, m.transparent, m.blending, m.alphaTest > 0, m.vertexColors, x.flatShading, x.fog, m.toneMapped,
    !!x.map, x.map?.channel, x.map?.colorSpace, !!x.alphaMap, !!x.normalMap, !!x.emissiveMap, !!x.roughnessMap, !!x.metalnessMap, !!x.aoMap, !!x.lightMap].join();
}
// Aynı imzadaki nesneler aynı programla çizilir
function imza(o: Cizilen) {
  const i = o as unknown as THREE.InstancedMesh;
  const g = o.geometry;
  const m = Array.isArray(o.material) ? o.material.map(malzemeImzasi).join('+') : malzemeImzasi(o.material);
  return [m, o.type, i.isInstancedMesh === true, !!i.instanceColor, o.castShadow, o.receiveShadow, g.attributes.color?.itemSize, !!g.attributes.tangent, !!g.morphAttributes?.position].join('|');
}

export function Isinma() {
  const hal = useMemo(
    () => ({ hazir: new Set<string>(), imzalar: new WeakMap<Cizilen, { m: unknown; g: unknown; k: string }>(), ilk: true, son: 0, alan: new THREE.Vector4(), piksel: new Uint8Array(4) }),
    [],
  );
  // Öncelik 1: kareyi R3F değil burası çizer; sahnenin öbür kare işleri (öncelik 0) önce çalışır.
  useFrame(({ gl, scene, camera }) => {
    const bas = performance.now();
    const gecen = Math.min(1000, bas - hal.son);
    hal.son = bas;
    const hepsi: Cizilen[] = [];
    const soguk = new Map<string, Cizilen[]>();
    scene.traverseVisible((o) => {
      if (!cizilir(o)) return;
      hepsi.push(o);
      let i = hal.imzalar.get(o);
      if (!i || i.m !== o.material || i.g !== o.geometry) hal.imzalar.set(o, (i = { m: o.material, g: o.geometry, k: imza(o) }));
      if (hal.hazir.has(i.k)) return;
      const l = soguk.get(i.k);
      if (l) l.push(o);
      else soguk.set(i.k, [o]);
    });
    if (!soguk.size) {
      if (hepsi.length) hal.ilk = false;
      gl.render(scene, camera);
      return;
    }
    const katman = hepsi.map((o) => o.layers.mask);
    const sira = new Map(hepsi.map((o, i) => [o, i]));
    for (const o of hepsi) o.layers.mask = 0;
    gl.getViewport(hal.alan);
    gl.setViewport(0, 0, KOSE, KOSE);
    const ctx = gl.getContext();
    const pay = Math.max(KARE_PAYI, gecen / 2);
    for (const [k, l] of soguk) {
      const o = l[0];
      const kirp = o.frustumCulled;
      o.layers.mask = katman[sira.get(o)!];
      o.frustumCulled = false;
      gl.render(scene, camera);
      // Bir piksel okumak ekran kartının işi gerçekten bitirmesini bekler; süre böyle doğru ölçülür
      ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, hal.piksel);
      o.frustumCulled = kirp;
      o.layers.mask = 0;
      hal.hazir.add(k);
      soguk.delete(k);
      if (performance.now() - bas > pay) break;
    }
    gl.setViewport(hal.alan);
    if (!soguk.size) hal.ilk = false;
    // Hazır olmayanlar bu karede gizli; ilk açılışta hepsi hazır olana kadar yalnız gök rengi
    const gizli = new Set([...soguk.values()].flat());
    if (!hal.ilk) hepsi.forEach((o, i) => !gizli.has(o) && (o.layers.mask = katman[i]));
    gl.render(scene, camera);
    hepsi.forEach((o, i) => (o.layers.mask = katman[i]));
  }, 1);
  return null;
}
