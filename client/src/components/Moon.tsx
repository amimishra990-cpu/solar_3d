import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Moon as MoonType } from '../lib/moonData';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

interface MoonProps {
  data: MoonType;
  planetPosition: THREE.Vector3;
}

export function Moon({ data, planetPosition }: MoonProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  
  const { simulationSpeed, isPaused } = useSolarSystem();
  
  const displayRadius = Math.max(0.08, data.radius * 0.15);
  const moonOrbitRadius = data.distanceFromPlanet * 50;

  useFrame((state, delta) => {
    if (!isPaused && groupRef.current) {
      angleRef.current += (data.orbitSpeed * simulationSpeed * delta);
      
      const x = planetPosition.x + Math.cos(angleRef.current) * moonOrbitRadius;
      const z = planetPosition.z + Math.sin(angleRef.current) * moonOrbitRadius;
      groupRef.current.position.set(x, 0, z);
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[displayRadius, 16, 16]} />
        <meshStandardMaterial
          color={data.color}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
