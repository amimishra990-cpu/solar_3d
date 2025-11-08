import { useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { Planet as PlanetType } from '../lib/planetaryData';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

interface PlanetProps {
  data: PlanetType;
  onPositionUpdate?: (position: THREE.Vector3) => void;
}

export function Planet({ data, onPositionUpdate }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  
  const { setSelectedPlanet, selectedPlanet, simulationSpeed, isPaused } = useSolarSystem();
  
  const isSelected = selectedPlanet?.id === data.id;
  
  const displayRadius = Math.max(0.2, data.radius * 0.3);
  const orbitRadius = Math.log10(data.distanceFromStar + 1) * 8 + 2;

  useFrame((state, delta) => {
    if (!isPaused && groupRef.current) {
      angleRef.current += (data.orbitSpeed * simulationSpeed * delta);
      
      const x = Math.cos(angleRef.current) * orbitRadius;
      const z = Math.sin(angleRef.current) * orbitRadius;
      groupRef.current.position.set(x, 0, z);
      
      if (onPositionUpdate) {
        onPositionUpdate(new THREE.Vector3(x, 0, z));
      }
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setSelectedPlanet(data);
  };

  const hasAtmosphere = ['terrestrial', 'gas-giant', 'ice-giant', 'super-earth', 'hot-jupiter'].includes(data.type);
  const atmosphereColor = data.type === 'gas-giant' ? '#FFA500' : 
                          data.type === 'ice-giant' ? '#87CEEB' :
                          data.type === 'hot-jupiter' ? '#FF4500' : '#4A90E2';
  const atmosphereSize = data.type === 'gas-giant' || data.type === 'ice-giant' ? 1.15 : 1.08;

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <sphereGeometry args={[displayRadius, 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.isExoplanet ? '#00ffaa' : '#000000'}
          emissiveIntensity={data.isExoplanet ? 0.2 : 0}
          roughness={0.7}
          metalness={0.3}
        />
      </mesh>
      
      {hasAtmosphere && (
        <mesh>
          <sphereGeometry args={[displayRadius * atmosphereSize, 32, 32]} />
          <meshBasicMaterial
            color={atmosphereColor}
            transparent
            opacity={data.type === 'gas-giant' || data.type === 'ice-giant' ? 0.3 : 0.15}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      )}
      
      {(hovered || isSelected) && (
        <>
          <mesh>
            <ringGeometry args={[displayRadius * 1.3, displayRadius * 1.4, 32]} />
            <meshBasicMaterial
              color={data.isExoplanet ? '#00ffaa' : '#ffffff'}
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
          
          <mesh position={[0, displayRadius * 1.8, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color={data.isExoplanet ? '#00ffaa' : '#ffffff'} />
          </mesh>
        </>
      )}
    </group>
  );
}
