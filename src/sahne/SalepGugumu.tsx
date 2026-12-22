import { useMemo } from 'react';
import * as THREE from 'three';

// Salep güğümü (belge 0.27, 22 Aralık 2026): bakır gövde, pirinç kuşak ve kapak, kuğu boynu ağız, ahşap tutacaklı kulp.
// Koddan çizili (cezve ve çaydanlık gibi), hazır paketten değil; yazı, arma yok. İçecek standının üstünde, yalnız kışın
// ve salep açıksa görünür. Boyu 0,29 m; en az yer kaplasın diye ağız ve kulp çapraz durur.
const BAKIR = { color: '#c8743a', metalness: 0.55, roughness: 0.35 } as const;
const PIRINC = { color: '#d8a93a', metalness: 0.5, roughness: 0.35 } as const;

const dondur = (p: [number, number][]) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 16);
const boru = (p: [number, number][], kalinlik: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0))), 12, kalinlik, 7);

export function SalepGugumu() {
  const g = useMemo(
    () => ({
      // Dar taban, geniş karın, ince boyun, dışa açılan ağız
      govde: dondur([[0, 0.012], [0.052, 0.012], [0.078, 0.045], [0.083, 0.08], [0.074, 0.115], [0.05, 0.15], [0.034, 0.175], [0.032, 0.2], [0.043, 0.222]]),
      taban: dondur([[0, 0], [0.062, 0], [0.062, 0.008], [0.05, 0.016]]),
      kusak: dondur([[0.079, 0.088], [0.0855, 0.09], [0.0855, 0.1], [0.077, 0.104]]),
      kapak: dondur([[0.047, 0.22], [0.047, 0.227], [0.036, 0.24], [0.018, 0.252], [0.006, 0.258], [0.006, 0.266], [0, 0.266]]),
      // Uçları gövdenin içinde başlar, dışarıda boşluk kalmaz
      agiz: boru([[-0.06, 0.06], [-0.098, 0.075], [-0.108, 0.12], [-0.116, 0.165], [-0.14, 0.182]], 0.0095),
      kulp: boru([[0.03, 0.205], [0.07, 0.212], [0.108, 0.185], [0.112, 0.135], [0.07, 0.092]], 0.0065),
      tutacak: boru([[0.101, 0.194], [0.113, 0.165], [0.111, 0.13]], 0.0105),
    }),
    [],
  );
  return (
    <group rotation={[0, 0.7, 0]}>
      <mesh geometry={g.taban}>
        <meshStandardMaterial {...PIRINC} />
      </mesh>
      <mesh geometry={g.govde} castShadow>
        <meshStandardMaterial {...BAKIR} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.kusak}>
        <meshStandardMaterial {...PIRINC} />
      </mesh>
      <mesh geometry={g.kapak} castShadow>
        <meshStandardMaterial {...PIRINC} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.276, 0]}>
        <sphereGeometry args={[0.0125, 10, 8]} />
        <meshStandardMaterial {...PIRINC} />
      </mesh>
      <mesh geometry={g.agiz} castShadow>
        <meshStandardMaterial {...BAKIR} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.kulp}>
        <meshStandardMaterial {...PIRINC} />
      </mesh>
      <mesh geometry={g.tutacak}>
        <meshStandardMaterial color="#5a3a26" roughness={0.7} />
      </mesh>
    </group>
  );
}
