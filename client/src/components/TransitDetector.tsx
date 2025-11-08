import { useMemo } from 'react';
import * as THREE from 'three';
import { planets } from '../lib/planetaryData';
import { Card } from './ui/card';
import { Eye } from 'lucide-react';

interface TransitEvent {
  planetName: string;
  transitDepth: number;
  distance: number;
}

interface TransitDetectorProps {
  planetPositions: Record<string, THREE.Vector3>;
  cameraPosition: THREE.Vector3 | null;
  starPositions: {
    primary: THREE.Vector3;
    secondary?: THREE.Vector3;
  };
}

export function TransitDetector({ planetPositions, cameraPosition, starPositions }: TransitDetectorProps) {
  const activeTransits = useMemo(() => {
    if (!cameraPosition) return [];
    
    const transits: TransitEvent[] = [];
    const stars = [starPositions.primary];
    if (starPositions.secondary) {
      stars.push(starPositions.secondary);
    }
    
    planets.forEach(planet => {
      const planetPos = planetPositions[planet.id];
      if (!planetPos) return;
      
      stars.forEach(starPos => {
        const cameraToStar = new THREE.Vector3().subVectors(starPos, cameraPosition);
        const cameraToPlanet = new THREE.Vector3().subVectors(planetPos, cameraPosition);
        
        const angle = cameraToStar.angleTo(cameraToPlanet);
        const planetDistance = cameraToPlanet.length();
        const starDistance = cameraToStar.length();
        
        if (planetDistance < starDistance && angle < 0.15) {
          const existingTransit = transits.find(t => t.planetName === planet.name);
          if (!existingTransit) {
            transits.push({
              planetName: planet.name,
              transitDepth: planet.transitDepth,
              distance: planetDistance
            });
          }
        }
      });
    });
    
    return transits;
  }, [cameraPosition, planetPositions, starPositions]);

  if (activeTransits.length === 0) return null;

  return (
    <div className="absolute top-1/2 left-4 transform -translate-y-1/2 pointer-events-auto">
      <Card className="bg-gray-900/95 backdrop-blur-sm border-yellow-500/50 text-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-5 h-5 text-yellow-400" />
          <h3 className="font-bold text-yellow-400">Transit Event Detected!</h3>
        </div>
        
        <div className="space-y-3">
          {activeTransits.map((transit, index) => (
            <div key={index} className="space-y-1">
              <p className="text-sm text-white font-semibold">{transit.planetName}</p>
              <p className="text-xs text-gray-300">
                Transit Depth: <span className="text-yellow-300">{(transit.transitDepth * 100).toFixed(3)}%</span>
              </p>
              <div className="mt-2 relative h-12 bg-gray-800 rounded overflow-hidden border border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-yellow-400 rounded-full shadow-lg" />
                </div>
                <div 
                  className="absolute top-0 h-full bg-gray-900 rounded-full border-2 border-white"
                  style={{
                    width: `${Math.sqrt(transit.transitDepth) * 100}px`,
                    left: '50%',
                    transform: 'translateX(-50%)'
                  }}
                />
              </div>
              <p className="text-xs text-gray-400 italic mt-1">
                Planet is crossing in front of star from your viewpoint
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
