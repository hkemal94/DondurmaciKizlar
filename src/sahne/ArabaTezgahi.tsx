import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { arabaCesitleri, arabaElleMi, arabaYerinde, durumuOku, kuveteBas, useDurum, type Durum } from '../oyun/durum';
import { birimCoz, esyaOrtasi } from '../oyun/dekorasyon';
import { AYAR } from '../oyun/ayarlar';
import { ARABA_KUVET_ARALIGI, CESITLER, KUVET_Y, arabaKuvetKonumu } from '../oyun/kuvetler';
import { useEkranAyari } from '../arayuz/ekranAyari';
import { AcikKuvet, DondurmaYuzeyi, KUVET_DERINLIGI, KuvetEtiketi } from './Dukkan';
import { Hazirlama } from './Hazirlama';
import { renk } from './renkler';

// Seyyar arabada elle servis (belge 0.18b; Kemal, 5 Aralık 2026): oyuncu arabanın arkasında
// kendi eliyle satar. Arabanın üstüne açık küvetler gelir (arabadaki çeşitler); yakın plan,
// kepçe ve altlık dükkânın tezgahındakiyle aynı bakışla, arabanın yerinde ve yönünde kurulur.
// İçerideki her şey tezgahın kendi düzenine göre çizilir (müşteri −z'de, oyuncu +z'de);
// arabanın ön yüzü de −z'ye bakar. Bu grup tezgah düzenini arabanın üstüne oturtur.

// Tezgah düzeninden arabaya: küvet ağzı (tezgahta y = 1, z = −0,62) arabanın üst tablasındaki
// kasanın ağzına (y ≈ 1,2, z ≈ −0,05) gelir
const ARABA_KAYMASI = new THREE.Vector3(0, 0.2, 0.57);
const DIS_ESYA_Y = 0.06; // dışarıdaki eşyalar terasın tahtası kadar yüksekte durur (Dekorlar)
const YUKARI = new THREE.Vector3(0, 1, 0);

// Arabanın yakın plan düzeni (dünya ← tezgah düzeni). Araba yoksa false.
export function arabaMatrisi(d: Durum, hedef: THREE.Matrix4) {
  const y = arabaYerinde(d);
  if (!y) return false;
  const { c, r } = birimCoz(y.hucre);
  const o = esyaOrtasi(y.esya, c, r, y.yon);
  const aci = (y.yon * Math.PI) / 2;
  const kayma = ARABA_KAYMASI.clone().applyAxisAngle(YUKARI, aci);
  hedef.makeRotationY(aci).setPosition(o.x + kayma.x, DIS_ESYA_Y + kayma.y, o.z + kayma.z);
  return true;
}

// Arabanın önündeki sıra (belge 0.18b): ilki arabanın tam önünde, ötekiler denize doğru biraz yana
// açılarak dizilir. Dünya noktası ve müşterinin durunca baktığı yön.
export function arabaSiraYeri(d: Durum, sira: number, hedef: THREE.Vector3) {
  const y = arabaYerinde(d);
  if (!y) return null;
  const { c, r } = birimCoz(y.hucre);
  const o = esyaOrtasi(y.esya, c, r, y.yon);
  const aci = (y.yon * Math.PI) / 2;
  hedef.set(sira * 0.45, 0, -1.0 - sira * 0.75).applyAxisAngle(YUKARI, aci);
  hedef.x += o.x;
  hedef.z += o.z;
  return aci;
}

// Arabanın üstündeki küvet kasası: dört kenar ve dip (içi açık, dondurma görünsün)
function KuvetKasasi({ en }: { en: number }) {
  const der = 0.5;
  const d = KUVET_DERINLIGI + 0.02;
  const k = 0.04;
  return (
    <group position={[0, KUVET_Y, -0.62]}>
      <mesh position={[0, -d, 0]}>
        <boxGeometry args={[en, 0.02, der]} />
        <meshStandardMaterial color="#6f777e" roughness={0.5} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[(s * (en - k)) / 2, -d / 2, 0]} castShadow>
            <boxGeometry args={[k, d, der]} />
            <meshStandardMaterial color={renk.krem} roughness={0.8} />
          </mesh>
          <mesh position={[0, -d / 2, (s * (der - k)) / 2]} castShadow>
            <boxGeometry args={[en, d, k]} />
            <meshStandardMaterial color={s < 0 ? renk.mor : renk.krem} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ArabaKuvetleri() {
  const durum = useDurum();
  const { kuvetEtiketi } = useEkranAyari();
  const cesitler = arabaCesitleri(durum);
  const en = cesitler.length * ARABA_KUVET_ARALIGI + 0.12;
  return (
    <group>
      <KuvetKasasi en={en} />
      {cesitler.map((cesit) => {
        const k = arabaKuvetKonumu(cesit, cesitler);
        const stok = durum.stok[`dondurma.${cesit}`];
        const dolu = stok === undefined ? 1 : Math.max(0, Math.min(1, stok / AYAR.stok.kuvetKapasitesi));
        return (
          <group key={cesit} position={[k.x, KUVET_Y, k.z]}>
            <group scale={[k.olcekX, 1, k.olcekZ]}>
              <AcikKuvet />
              <DondurmaYuzeyi renkAdi={CESITLER[cesit].renk} tohum={cesit + 1} dolu={dolu} />
              {/* Dokunma alanı, görünmez: küvetten biraz büyük */}
              <mesh
                position={[0, 0.06, 0]}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  kuveteBas(cesit);
                }}
              >
                <boxGeometry args={[0.6, 0.25, 0.7]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
              </mesh>
            </group>
            <group scale={[k.olcekX, k.olcekX, 1]}>{kuvetEtiketi && <KuvetEtiketi cesit={cesit} arkada={false} />}</group>
          </group>
        );
      })}
    </group>
  );
}

// Yalnız elle servis günü görünür; küvetler genel görünümde de arabanın üstünde durur,
// kepçe ve altlık yalnız arabanın yakın planında
export function ArabaTezgahi() {
  const ref = useRef<THREE.Group>(null);
  const durum = useDurum();
  const matris = useRef(new THREE.Matrix4());
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const d = durumuOku();
    const var_ = arabaElleMi(d) && arabaMatrisi(d, matris.current);
    g.visible = !!var_;
    if (var_) matris.current.decompose(g.position, g.quaternion, g.scale);
  });
  if (!arabaElleMi(durum) || !arabaYerinde(durum)) return null;
  return (
    <group ref={ref}>
      <ArabaKuvetleri />
      <Hazirlama yer="araba" />
    </group>
  );
}
