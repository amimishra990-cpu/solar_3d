import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { starData } from '../lib/planetaryData';

export function Star() {
  const starRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (starRef.current) {
      starRef.current.rotation.y += 0.001;
    }
    if (glowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 + 1;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh ref={starRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color={starData.color} />
      </mesh>
      
      <mesh ref={glowRef}>
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshBasicMaterial
          color={starData.color}
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>
      
      <pointLight position={[0, 0, 0]} intensity={2} distance={200} decay={1.5} color={starData.color} />
      <pointLight position={[0, 0, 0]} intensity={1} distance={100} decay={2} color="#ffffff" />
    </group>
  );
}
