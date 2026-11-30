import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HazirModel } from './HazirModel';
import { tabelaIsigi } from './gokRenkleri';
import { renk } from './renkler';
import type { Boya } from './tasarimDili';

// Dükkânın önü, kumsal tarafı (30 Kasım 2026; Kems Ajans, CC0 paket denemesi):
// korkuluğun hemen önünde, oyuncunun alabileceği karelerin dışında kalan kumda
// denize bakan iki bank, iskele girişinin iki yanında iki sokak feneri, bankların
// yanında çalı ve çiçek öbekleri. Tiny Treats Pretty Park (CC0). Hepsi yalnız
// görüntü: oynanışa, müşterilerin yoluna ve satın alınan karelere dokunmaz.
// Renkler tasarım diliyle Liman paletine çevrilir (mor ve sarı yok).

const KUM_Y = -0.13; // korkuluğun önünde kumun yüksekliği (Liman.tsx, Kumsal)
const FENER_BOYU = 3.2;
// Fenerin camının yüksekliği (modelin boyuna göre; geceleri yanar)
const CAM_Y = 2.86;

function ParkFeneri({ x, z }: { x: number; z: number }) {
  const cam = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffd98a', emissiveIntensity: 0 }),
    [],
  );
  useFrame(() => {
    cam.emissiveIntensity = 0.1 + 1.6 * tabelaIsigi.deger;
  });
  return (
    <group position={[x, KUM_Y, z]}>
      <HazirModel yol="park/street_lantern" ayar={{ grup: 'liman', yukseklik: FENER_BOYU }} />
      <mesh position={[0, CAM_Y, 0]} material={cam}>
        <boxGeometry args={[0.2, 0.26, 0.2]} />
      </mesh>
    </group>
  );
}

// Çiçeklerin taç yaprakları paketten beyaz ve açık mavi geliyor; Liman paletinde
// taşa benziyordu. Pembe sıva ve kiremit tonuna boyanır (mor ve sarı dükkânın)
const PEMBE_CICEK: Boya[] = [['#dee5ea', renk.pembeSiva, 20]];
const KIREMIT_CICEK: Boya[] = [['#8bc6e8', renk.kiremit, 20]];

// Çalı ve iki çiçekten küçük bir öbek
function Obek({ x, z, don = 0 }: { x: number; z: number; don?: number }) {
  return (
    <group position={[x, KUM_Y, z]} rotation={[0, don, 0]}>
      <HazirModel yol="park/bush" ayar={{ grup: 'liman', yukseklik: 0.7 }} />
      <HazirModel yol="park/flower_A" ayar={{ grup: 'liman', yukseklik: 0.45, boya: PEMBE_CICEK }} konum={[0.75, 0, 0.1]} donus={0.6} />
      <HazirModel yol="park/flower_B" ayar={{ grup: 'liman', yukseklik: 0.4, boya: KIREMIT_CICEK }} konum={[-0.7, 0, 0.2]} donus={2.1} />
    </group>
  );
}

export function DukkanOnu() {
  return (
    <group>
      {/* İskele girişinin iki yanında fener (korkuluktaki fenerler burada boşluk bırakıyor) */}
      <ParkFeneri x={-2.7} z={-8.95} />
      <ParkFeneri x={2.7} z={-8.95} />
      {/* Denize bakan banklar (önü -z) */}
      <HazirModel yol="park/bench" ayar={{ grup: 'liman', en: 1.8 }} konum={[-8, KUM_Y, -9.5]} donus={Math.PI} />
      <HazirModel yol="park/bench" ayar={{ grup: 'liman', en: 1.8 }} konum={[8.5, KUM_Y, -9.5]} donus={Math.PI} />
      {/* Bankların yanında çalı ve çiçek */}
      <Obek x={-10.3} z={-9.3} />
      <Obek x={6.2} z={-9.3} don={Math.PI} />
      <Obek x={10.8} z={-9.3} don={1.2} />
    </group>
  );
}
