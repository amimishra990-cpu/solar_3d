import * as THREE from 'three';
import { Planet } from '../lib/planetaryData';
import { useMemo } from 'react';

interface OrbitPathProps {
  planet: Planet;
}

export function OrbitPath({ planet }: OrbitPathProps) {
  const orbitRadius = Math.log10(planet.distanceFromStar + 1) * 8 + 2;
  
  const points = useMemo(() => {
    const pts = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * orbitRadius,
          0,
          Math.sin(angle) * orbitRadius
        )
      );
    }
    return pts;
  }, [orbitRadius]);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return geometry;
  }, [points]);

  return (
    <primitive object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({
      color: planet.isExoplanet ? '#00ffaa' : '#ffffff',
      transparent: true,
      opacity: planet.isExoplanet ? 0.4 : 0.2
    }))} />
  );
}
