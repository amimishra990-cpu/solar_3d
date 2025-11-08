import * as THREE from 'three';
import { habitableZone } from '../lib/planetaryData';

export function HabitableZone() {
  const innerRadius = Math.log10(habitableZone.innerRadius + 1) * 8 + 2;
  const outerRadius = Math.log10(habitableZone.outerRadius + 1) * 8 + 2;
  const middleRadius = (innerRadius + outerRadius) / 2;
  const thickness = outerRadius - innerRadius;

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[innerRadius, outerRadius, 64]} />
        <meshBasicMaterial
          color="#22ff88"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      <mesh>
        <ringGeometry args={[innerRadius - 0.05, innerRadius + 0.05, 64]} />
        <meshBasicMaterial
          color="#22ff88"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      <mesh>
        <ringGeometry args={[outerRadius - 0.05, outerRadius + 0.05, 64]} />
        <meshBasicMaterial
          color="#22ff88"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
