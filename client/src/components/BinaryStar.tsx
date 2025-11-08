import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

interface BinaryStarProps {
  primary: {
    name: string;
    color: string;
    size: number;
  };
  secondary: {
    name: string;
    color: string;
    size: number;
  };
  separation: number;
  onPositionUpdate?: (primary: THREE.Vector3, secondary: THREE.Vector3) => void;
}

export function BinaryStar({ primary, secondary, separation, onPositionUpdate }: BinaryStarProps) {
  const primaryRef = useRef<THREE.Mesh>(null);
  const secondaryRef = useRef<THREE.Mesh>(null);
  const primaryGlowRef = useRef<THREE.Mesh>(null);
  const secondaryGlowRef = useRef<THREE.Mesh>(null);
  const primaryLightRef = useRef<THREE.PointLight>(null);
  const secondaryLightRef = useRef<THREE.PointLight>(null);
  const angleRef = useRef(0);
  
  const { simulationSpeed, isPaused } = useSolarSystem();
  
  const massRatio = secondary.size / primary.size;
  const barycenterDist = separation / (1 + massRatio);

  useFrame((state, delta) => {
    if (!isPaused) {
      angleRef.current += 0.002 * simulationSpeed * delta;
    }
    
    const primaryX = -Math.cos(angleRef.current) * barycenterDist;
    const primaryZ = -Math.sin(angleRef.current) * barycenterDist;
    const secondaryX = Math.cos(angleRef.current) * (separation - barycenterDist);
    const secondaryZ = Math.sin(angleRef.current) * (separation - barycenterDist);
    
    if (primaryRef.current) {
      primaryRef.current.position.set(primaryX, 0, primaryZ);
      primaryRef.current.rotation.y += 0.001;
    }
    if (secondaryRef.current) {
      secondaryRef.current.position.set(secondaryX, 0, secondaryZ);
      secondaryRef.current.rotation.y += 0.001;
    }
    if (primaryGlowRef.current) {
      primaryGlowRef.current.position.set(primaryX, 0, primaryZ);
    }
    if (secondaryGlowRef.current) {
      secondaryGlowRef.current.position.set(secondaryX, 0, secondaryZ);
    }
    
    if (primaryLightRef.current) {
      primaryLightRef.current.position.set(primaryX, 0, primaryZ);
    }
    if (secondaryLightRef.current) {
      secondaryLightRef.current.position.set(secondaryX, 0, secondaryZ);
    }
    
    if (onPositionUpdate) {
      onPositionUpdate(
        new THREE.Vector3(primaryX, 0, primaryZ),
        new THREE.Vector3(secondaryX, 0, secondaryZ)
      );
    }
    
    if (primaryGlowRef.current && secondaryGlowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 + 1;
      primaryGlowRef.current.scale.setScalar(pulse);
      secondaryGlowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh ref={primaryRef}>
        <sphereGeometry args={[primary.size, 32, 32]} />
        <meshBasicMaterial color={primary.color} />
      </mesh>
      
      <mesh ref={primaryGlowRef}>
        <sphereGeometry args={[primary.size * 1.15, 32, 32]} />
        <meshBasicMaterial
          color={primary.color}
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>
      
      <pointLight ref={primaryLightRef} intensity={2} distance={200} decay={1.5} color={primary.color} />
      
      <mesh ref={secondaryRef}>
        <sphereGeometry args={[secondary.size, 32, 32]} />
        <meshBasicMaterial color={secondary.color} />
      </mesh>
      
      <mesh ref={secondaryGlowRef}>
        <sphereGeometry args={[secondary.size * 1.15, 32, 32]} />
        <meshBasicMaterial
          color={secondary.color}
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>
      
      <pointLight ref={secondaryLightRef} intensity={1.5} distance={150} decay={1.5} color={secondary.color} />
    </group>
  );
}
