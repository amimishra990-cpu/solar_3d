import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

export function AsteroidBelt() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { simulationSpeed, isPaused } = useSolarSystem();
  
  const asteroidCount = 2000;
  const innerRadius = Math.log10(2.2 + 1) * 8 + 2;
  const outerRadius = Math.log10(3.2 + 1) * 8 + 2;
  
  const asteroidData = useMemo(() => {
    const data = [];
    for (let i = 0; i < asteroidCount; i++) {
      const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
      const angle = Math.random() * Math.PI * 2;
      const yOffset = (Math.random() - 0.5) * 0.5;
      const size = 0.02 + Math.random() * 0.06;
      const rotationSpeed = (Math.random() - 0.5) * 0.02;
      const orbitSpeed = (0.005 + Math.random() * 0.003) * (1 / radius);
      
      data.push({
        radius,
        angle,
        yOffset,
        size,
        rotationSpeed,
        orbitSpeed
      });
    }
    return data;
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current || isPaused) return;
    
    const tempObject = new THREE.Object3D();
    
    for (let i = 0; i < asteroidCount; i++) {
      const asteroid = asteroidData[i];
      asteroid.angle += asteroid.orbitSpeed * simulationSpeed * delta;
      
      const x = Math.cos(asteroid.angle) * asteroid.radius;
      const z = Math.sin(asteroid.angle) * asteroid.radius;
      
      tempObject.position.set(x, asteroid.yOffset, z);
      tempObject.rotation.x += asteroid.rotationSpeed * delta;
      tempObject.rotation.y += asteroid.rotationSpeed * delta;
      tempObject.scale.setScalar(asteroid.size);
      tempObject.updateMatrix();
      
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, asteroidCount]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#8B7355"
        roughness={0.9}
        metalness={0.2}
      />
    </instancedMesh>
  );
}
