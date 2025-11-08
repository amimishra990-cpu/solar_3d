import { useSolarSystem } from '../lib/stores/useSolarSystem';
import { Card } from './ui/card';
import { X, BarChart3 } from 'lucide-react';

export function SpectralAnalysis() {
  const { selectedPlanet, toggleSpectralAnalysis } = useSolarSystem();

  if (!selectedPlanet) return null;

  const parseAtmosphere = (atmosphere: string) => {
    const components: { name: string; percentage: number; color: string }[] = [];
    
    const matches = Array.from(atmosphere.matchAll(/([A-Za-z₂₃₄₅]+)\s+(\d+(?:\.\d+)?)\s*%/g));
    for (const match of matches) {
      const name = match[1];
      const percentage = parseFloat(match[2]);
      
      const color = 
        name.includes('N') || name.includes('Nitrogen') ? '#4A90E2' :
        name.includes('O') || name.includes('Oxygen') ? '#90EE90' :
        name.includes('CO') || name.includes('Carbon') ? '#FFB6C1' :
        name.includes('H') || name.includes('Hydrogen') ? '#DDA0DD' :
        name.includes('He') || name.includes('Helium') ? '#F0E68C' :
        name.includes('Ar') || name.includes('Argon') ? '#D3D3D3' :
        name.includes('CH') || name.includes('Methane') ? '#FFA500' : '#888888';
      
      components.push({ name, percentage, color });
    }
    
    return components;
  };

  const atmosphereComponents = parseAtmosphere(selectedPlanet.atmosphere);
  const hasDetailedData = atmosphereComponents.length > 0;

  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-96 pointer-events-auto">
      <Card className="bg-gray-900/95 backdrop-blur-sm border-gray-700 text-white p-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-lg">Spectral Analysis</h3>
          </div>
          <button
            onClick={toggleSpectralAnalysis}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-sm text-gray-400 mb-3">
          Atmospheric Composition: {selectedPlanet.name}
        </div>

        {hasDetailedData ? (
          <div className="space-y-3">
            {atmosphereComponents.map((component, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">{component.name}</span>
                  <span className="text-white font-semibold">{component.percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full transition-all rounded-full"
                    style={{
                      width: `${component.percentage}%`,
                      backgroundColor: component.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-gray-400 text-sm italic">
              {selectedPlanet.atmosphere}
            </p>
            <div className="mt-4 p-3 bg-gray-800/50 rounded border border-gray-700">
              <p className="text-xs text-gray-400">
                Detailed spectral data not available. Atmospheric composition is {
                  selectedPlanet.atmosphere.toLowerCase().includes('none') ? 'minimal or absent' :
                  selectedPlanet.atmosphere.toLowerCase().includes('unknown') ? 'currently unknown' :
                  'qualitatively described above'
                }.
              </p>
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="text-xs text-gray-400 space-y-1">
            <p><strong>Spectroscopy Method:</strong> Transit absorption spectroscopy</p>
            <p><strong>Temperature:</strong> {selectedPlanet.equilibriumTemp} K</p>
            <p><strong>Escape Velocity:</strong> {(Math.sqrt(2 * 6.674e-11 * selectedPlanet.mass * 5.972e24 / (selectedPlanet.radius * 6.371e6 * 1000))).toFixed(2)} km/s</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
