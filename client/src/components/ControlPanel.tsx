import { useSolarSystem } from '../lib/stores/useSolarSystem';
import { Play, Pause, Eye, EyeOff, Gauge, Stars } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function ControlPanel() {
  const { showOrbits, toggleOrbits, simulationSpeed, setSimulationSpeed, isPaused, togglePause, useBinaryStar, toggleBinaryStar } = useSolarSystem();

  const speedOptions = [
    { label: '0.5x', value: 0.5 },
    { label: '1x', value: 1 },
    { label: '2x', value: 2 },
    { label: '5x', value: 5 },
    { label: '10x', value: 10 },
    { label: '50x', value: 50 },
    { label: '100x', value: 100 },
  ];

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
      <Card className="bg-gray-900/95 backdrop-blur-sm border-gray-700 text-white p-4">
        <div className="flex items-center gap-4">
          <Button
            onClick={togglePause}
            variant="outline"
            size="sm"
            className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4 mr-2" />
                Play
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            )}
          </Button>

          <div className="h-8 w-px bg-gray-700" />

          <Button
            onClick={toggleOrbits}
            variant="outline"
            size="sm"
            className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            {showOrbits ? (
              <>
                <EyeOff className="w-4 h-4 mr-2" />
                Hide Orbits
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 mr-2" />
                Show Orbits
              </>
            )}
          </Button>

          <div className="h-8 w-px bg-gray-700" />

          <Button
            onClick={toggleBinaryStar}
            variant="outline"
            size="sm"
            className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            <Stars className="w-4 h-4 mr-2" />
            {useBinaryStar ? 'Single Star' : 'Binary Star'}
          </Button>

          <div className="h-8 w-px bg-gray-700" />

          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">Speed:</span>
            <div className="flex gap-1 flex-wrap max-w-md">
              {speedOptions.slice(0, 4).map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSimulationSpeed(option.value)}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    simulationSpeed === option.value
                      ? 'bg-cyan-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-8 w-px bg-gray-700" />

          <div className="flex items-center gap-2">
            <span className="text-sm text-yellow-400">Time-Lapse:</span>
            <div className="flex gap-1">
              {speedOptions.slice(4).map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSimulationSpeed(option.value)}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    simulationSpeed === option.value
                      ? 'bg-yellow-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
