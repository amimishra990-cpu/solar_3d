import { useSolarSystem } from '../lib/stores/useSolarSystem';
import { X, Globe, Orbit, Thermometer, Activity, Wind, Eye, BarChart3 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function PlanetInfoPanel() {
  const { selectedPlanet, setSelectedPlanet, toggleSpectralAnalysis } = useSolarSystem();

  if (!selectedPlanet) return null;

  const getHabitabilityColor = (score: number) => {
    if (score >= 0.8) return 'text-green-400';
    if (score >= 0.5) return 'text-yellow-400';
    if (score >= 0.3) return 'text-orange-400';
    return 'text-red-400';
  };

  const getHabitabilityLabel = (score: number) => {
    if (score >= 0.8) return 'Highly Habitable';
    if (score >= 0.5) return 'Potentially Habitable';
    if (score >= 0.3) return 'Marginal';
    return 'Uninhabitable';
  };

  return (
    <div className="absolute top-4 right-4 w-96 pointer-events-auto">
      <Card className="bg-gray-900/95 backdrop-blur-sm border-gray-700 text-white p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{selectedPlanet.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-400 capitalize">{selectedPlanet.type.replace('-', ' ')}</span>
              {selectedPlanet.isExoplanet && (
                <span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/40 rounded text-xs text-cyan-300">
                  Exoplanet
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => setSelectedPlanet(null)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Globe className="w-4 h-4" />
                <span>Mass</span>
              </div>
              <p className="text-white font-semibold">{selectedPlanet.mass.toFixed(3)} M⊕</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Globe className="w-4 h-4" />
                <span>Radius</span>
              </div>
              <p className="text-white font-semibold">{selectedPlanet.radius.toFixed(3)} R⊕</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Orbit className="w-4 h-4" />
                <span>Orbital Period</span>
              </div>
              <p className="text-white font-semibold">{selectedPlanet.orbitalPeriod.toFixed(1)} days</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Orbit className="w-4 h-4" />
                <span>Distance</span>
              </div>
              <p className="text-white font-semibold">{selectedPlanet.distanceFromStar.toFixed(2)} AU</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Thermometer className="w-4 h-4" />
                <span>Temperature</span>
              </div>
              <p className="text-white font-semibold">{selectedPlanet.equilibriumTemp} K</p>
              <p className="text-gray-400 text-xs">{(selectedPlanet.equilibriumTemp - 273.15).toFixed(0)}°C</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Eye className="w-4 h-4" />
                <span>Transit Depth</span>
              </div>
              <p className="text-white font-semibold">{(selectedPlanet.transitDepth * 100).toFixed(3)}%</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Activity className="w-4 h-4" />
                <span>Habitability Score</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      selectedPlanet.habitabilityScore >= 0.8 ? 'bg-green-500' :
                      selectedPlanet.habitabilityScore >= 0.5 ? 'bg-yellow-500' :
                      selectedPlanet.habitabilityScore >= 0.3 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${selectedPlanet.habitabilityScore * 100}%` }}
                  />
                </div>
                <span className={`font-semibold ${getHabitabilityColor(selectedPlanet.habitabilityScore)}`}>
                  {(selectedPlanet.habitabilityScore * 100).toFixed(0)}%
                </span>
              </div>
              <p className={`text-sm ${getHabitabilityColor(selectedPlanet.habitabilityScore)}`}>
                {getHabitabilityLabel(selectedPlanet.habitabilityScore)}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700 space-y-3">
            <div>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                <Wind className="w-4 h-4" />
                <span>Atmosphere</span>
              </div>
              <p className="text-white text-sm">{selectedPlanet.atmosphere}</p>
            </div>
            
            <div>
              <div className="text-gray-400 text-sm mb-1">Spectral Classification</div>
              <p className="text-white text-sm">{selectedPlanet.spectralClass}</p>
            </div>

            <Button
              onClick={toggleSpectralAnalysis}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Spectral Analysis
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
