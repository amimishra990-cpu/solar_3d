import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Star } from './Star';
import { Planet } from './Planet';
import { OrbitPath } from './OrbitPath';
import { HabitableZone } from './HabitableZone';
import { planets } from '../lib/planetaryData';
import { useSolarSystem } from '../lib/stores/useSolarSystem';

function Scene() {
  const { showOrbits } = useSolarSystem();

  return (
    <>
      <color attach="background" args={['#000308']} />
      
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <ambientLight intensity={0.1} />
      
      <Star />
      
      <HabitableZone />
      
      {showOrbits && planets.map((planet) => (
        <OrbitPath key={`orbit-${planet.id}`} planet={planet} />
      ))}
      
      {planets.map((planet) => (
        <Planet key={planet.id} data={planet} />
      ))}
      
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
  return (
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
      <Scene />
    </Canvas>
  );
}
