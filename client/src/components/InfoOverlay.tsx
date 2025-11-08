import { Card } from './ui/card';
import { Button } from './ui/button';
import { starData } from '../lib/planetaryData';
import { useSolarSystem } from '../lib/stores/useSolarSystem';
import { Star, Info, Sparkles } from 'lucide-react';

export function InfoOverlay() {
  const { toggleSystemBuilder } = useSolarSystem();

  return (
    <div className="absolute top-4 left-4 pointer-events-auto">
      <Card className="bg-gray-900/95 backdrop-blur-sm border-gray-700 text-white p-4 max-w-sm">
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-5 h-5 text-yellow-400" />
          <h3 className="font-bold text-lg">Solar System Explorer</h3>
        </div>
        
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-gray-400">Central Star:</span>
            <span className="text-white ml-2 font-semibold">{starData.name}</span>
          </div>
          <div>
            <span className="text-gray-400">Type:</span>
            <span className="text-white ml-2">{starData.type}</span>
          </div>
          <div>
            <span className="text-gray-400">Temperature:</span>
            <span className="text-white ml-2">{starData.temperature} K</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-gray-300 space-y-1">
              <p><strong>Click</strong> any planet to view details</p>
              <p><strong>Drag</strong> to rotate the view</p>
              <p><strong>Scroll</strong> to zoom in/out</p>
              <p className="flex items-center gap-1">
                <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                <span className="text-cyan-300">Cyan glow = Exoplanet</span>
              </p>
              <p className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-green-300">Green zone = Habitable</span>
              </p>
              <p className="text-gray-400 italic mt-2">Note: Orbital spacing uses logarithmic scale for visualization while maintaining accurate distances in data.</p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <Button
            onClick={toggleSystemBuilder}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Create Custom System
          </Button>
        </div>
      </Card>
    </div>
  );
}
