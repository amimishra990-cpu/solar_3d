import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useState, useCallback, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Star } from './Star';
import { BinaryStar } from './BinaryStar';
import { Planet } from './Planet';
import { Moon } from './Moon';
import { AsteroidBelt } from './AsteroidBelt';
import { OrbitPath } from './OrbitPath';
import { HabitableZone } from './HabitableZone';
import { TransitDetector } from './TransitDetector';
import { CameraTracker } from './CameraTracker';
import { planets } from '../lib/planetaryData';
import { moons, Moon as MoonType } from '../lib/moonData';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

const planetPositionsRef = { current: {} as Record<string, THREE.Vector3> };

function MoonWrapper({ moon, planetId }: { moon: MoonType; planetId: string }) {
  const [planetPos, setPlanetPos] = useState<THREE.Vector3 | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const pos = planetPositionsRef.current[planetId];
      if (pos) {
        setPlanetPos(new THREE.Vector3().copy(pos));
      }
    }, 100);
    return () => clearInterval(interval);
  }, [planetId]);

  if (!planetPos) return null;
  return <Moon data={moon} planetPosition={planetPos} />;
}

function Scene({ 
  onPlanetPosition, 
  onCameraUpdate,
  onBinaryStarPosition
}: { 
  onPlanetPosition: (planetId: string, position: THREE.Vector3) => void;
  onCameraUpdate: (position: THREE.Vector3) => void;
  onBinaryStarPosition: (primary: THREE.Vector3, secondary: THREE.Vector3) => void;
}) {
  const { showOrbits, useBinaryStar } = useSolarSystem();

  return (
    <>
      <CameraTracker onCameraUpdate={onCameraUpdate} />
      <color attach="background" args={['#000308']} />
      
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <ambientLight intensity={0.1} />
      
      {useBinaryStar ? (
        <BinaryStar 
          primary={{ name: 'Alpha', color: '#FDB813', size: 1.5 }}
          secondary={{ name: 'Beta', color: '#FF6B35', size: 1.2 }}
          separation={8}
          onPositionUpdate={onBinaryStarPosition}
        />
      ) : (
        <Star />
      )}
      
      <HabitableZone />
      
      <AsteroidBelt />
      
      {showOrbits && planets.map((planet) => (
        <OrbitPath key={`orbit-${planet.id}`} planet={planet} />
      ))}
      
      {planets.map((planet) => (
        <Planet 
          key={planet.id} 
          data={planet}
          onPositionUpdate={(pos) => onPlanetPosition(planet.id, pos)}
        />
      ))}
      
      {moons.map((moon) => {
        const planetPosKey = moon.parentPlanetId;
        return <MoonWrapper key={moon.id} moon={moon} planetId={planetPosKey} />;
      })}
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={100}
        zoomSpeed={1.2}
        panSpeed={0.8}
        rotateSpeed={0.5}
      />
    </>
  );
}

export function SolarSystem() {
  const [planetPositions, setPlanetPositions] = useState<Record<string, THREE.Vector3>>({});
  const [cameraPosition, setCameraPosition] = useState<THREE.Vector3 | null>(null);
  const [starPositions, setStarPositions] = useState<{
    primary: THREE.Vector3;
    secondary?: THREE.Vector3;
  }>({ primary: new THREE.Vector3(0, 0, 0) });
  const { useBinaryStar } = useSolarSystem();
  
  const handlePlanetPosition = useCallback((planetId: string, position: THREE.Vector3) => {
    planetPositionsRef.current[planetId] = position;
    setPlanetPositions(prev => ({ ...prev, [planetId]: position }));
  }, []);
  
  const handleCameraUpdate = useCallback((position: THREE.Vector3) => {
    setCameraPosition(position);
  }, []);
  
  const handleBinaryStarPosition = useCallback((primary: THREE.Vector3, secondary: THREE.Vector3) => {
    setStarPositions({ primary, secondary });
  }, []);
  
  useEffect(() => {
    if (!useBinaryStar) {
      setStarPositions({ primary: new THREE.Vector3(0, 0, 0) });
    }
  }, [useBinaryStar]);

  return (
    <>
      <Canvas
        camera={{
          position: [0, 25, 35],
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance'
        }}
      >
        <Scene 
          onPlanetPosition={handlePlanetPosition} 
          onCameraUpdate={handleCameraUpdate}
          onBinaryStarPosition={handleBinaryStarPosition}
        />
      </Canvas>
      <TransitDetector 
        planetPositions={planetPositions} 
        cameraPosition={cameraPosition}
        starPositions={starPositions}
      />
    </>
  );
}
