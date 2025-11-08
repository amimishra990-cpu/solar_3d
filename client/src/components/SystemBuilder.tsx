import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { X, Plus, Trash2, Save, Loader2 } from 'lucide-react';
import { Planet } from '../lib/planetaryData';

interface SystemBuilderProps {
  onClose: () => void;
  onSave: (system: CustomSystem) => void;
}

export interface CustomSystem {
  name: string;
  starName: string;
  starType: string;
  starTemperature: number;
  starColor: string;
  planets: Partial<Planet>[];
}

export function SystemBuilder({ onClose, onSave }: SystemBuilderProps) {
  const [saving, setSaving] = useState(false);
  const [system, setSystem] = useState<CustomSystem>({
    name: 'My Custom System',
    starName: 'Custom Star',
    starType: 'G-type main-sequence star',
    starTemperature: 5778,
    starColor: '#FDB813',
    planets: []
  });

  const starTypes = [
    { type: 'O-type main-sequence star', temp: 30000, color: '#9BB0FF' },
    { type: 'B-type main-sequence star', temp: 15000, color: '#AABFFF' },
    { type: 'A-type main-sequence star', temp: 8500, color: '#CAD7FF' },
    { type: 'F-type main-sequence star', temp: 6500, color: '#F8F7FF' },
    { type: 'G-type main-sequence star', temp: 5778, color: '#FDB813' },
    { type: 'K-type main-sequence star', temp: 4500, color: '#FFB25C' },
    { type: 'M-type main-sequence star', temp: 3000, color: '#FF6B6B' },
  ];

  const addPlanet = () => {
    setSystem({
      ...system,
      planets: [
        ...system.planets,
        {
          id: `custom-planet-${Date.now()}`,
          name: `Planet ${system.planets.length + 1}`,
          type: 'terrestrial',
          isExoplanet: true,
          mass: 1.0,
          radius: 1.0,
          orbitalPeriod: 365,
          distanceFromStar: 1.0,
          equilibriumTemp: 288,
          habitabilityScore: 0.5,
          transitDepth: 0.0084,
          atmosphere: 'Unknown',
          spectralClass: 'Custom planet',
          color: '#4A90E2',
          orbitSpeed: 0.01
        }
      ]
    });
  };

  const removePlanet = (index: number) => {
    setSystem({
      ...system,
      planets: system.planets.filter((_, i) => i !== index)
    });
  };

  const updatePlanet = (index: number, field: keyof Planet, value: any) => {
    const newPlanets = [...system.planets];
    newPlanets[index] = { ...newPlanets[index], [field]: value };
    setSystem({ ...system, planets: newPlanets });
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave(system);
    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-auto p-4">
      <Card className="bg-gray-900 border-gray-700 text-white w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 z-10">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Custom Star System Builder</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-cyan-400">System Configuration</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="systemName">System Name</Label>
                <Input
                  id="systemName"
                  value={system.name}
                  onChange={(e) => setSystem({ ...system, name: e.target.value })}
                  className="bg-gray-800 border-gray-600"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="starName">Star Name</Label>
                <Input
                  id="starName"
                  value={system.starName}
                  onChange={(e) => setSystem({ ...system, starName: e.target.value })}
                  className="bg-gray-800 border-gray-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Star Type</Label>
              <Select 
                value={system.starType} 
                onValueChange={(value) => {
                  const type = starTypes.find(t => t.type === value);
                  if (type) {
                    setSystem({ 
                      ...system, 
                      starType: value,
                      starTemperature: type.temp,
                      starColor: type.color
                    });
                  }
                }}
              >
                <SelectTrigger className="bg-gray-800 border-gray-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  {starTypes.map(type => (
                    <SelectItem key={type.type} value={type.type}>
                      {type.type} ({type.temp} K)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <Label>Temperature (K)</Label>
                <Input
                  type="number"
                  value={system.starTemperature}
                  onChange={(e) => setSystem({ ...system, starTemperature: parseInt(e.target.value) })}
                  className="bg-gray-800 border-gray-600"
                />
              </div>
              <div className="w-20 h-20 rounded border-2 border-gray-600 flex items-center justify-center" style={{ backgroundColor: system.starColor }}>
                <span className="text-xs text-gray-900 font-semibold">Star</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-cyan-400">Planets ({system.planets.length})</h3>
              <Button onClick={addPlanet} size="sm" className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Planet
              </Button>
            </div>

            <div className="space-y-4">
              {system.planets.map((planet, index) => (
                <Card key={index} className="bg-gray-800 border-gray-600 p-4">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-semibold">Planet {index + 1}</h4>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => removePlanet(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Name</Label>
                      <Input
                        value={planet.name || ''}
                        onChange={(e) => updatePlanet(index, 'name', e.target.value)}
                        className="bg-gray-700 border-gray-600 h-8 text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Type</Label>
                      <Select 
                        value={planet.type || 'terrestrial'} 
                        onValueChange={(value) => updatePlanet(index, 'type', value)}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600 h-8 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="terrestrial">Terrestrial</SelectItem>
                          <SelectItem value="gas-giant">Gas Giant</SelectItem>
                          <SelectItem value="ice-giant">Ice Giant</SelectItem>
                          <SelectItem value="super-earth">Super-Earth</SelectItem>
                          <SelectItem value="hot-jupiter">Hot Jupiter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Mass (M⊕)</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={planet.mass || 1}
                        onChange={(e) => updatePlanet(index, 'mass', parseFloat(e.target.value))}
                        className="bg-gray-700 border-gray-600 h-8 text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Radius (R⊕)</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={planet.radius || 1}
                        onChange={(e) => updatePlanet(index, 'radius', parseFloat(e.target.value))}
                        className="bg-gray-700 border-gray-600 h-8 text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Distance (AU)</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={planet.distanceFromStar || 1}
                        onChange={(e) => updatePlanet(index, 'distanceFromStar', parseFloat(e.target.value))}
                        className="bg-gray-700 border-gray-600 h-8 text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Temp (K)</Label>
                      <Input
                        type="number"
                        value={planet.equilibriumTemp || 288}
                        onChange={(e) => updatePlanet(index, 'equilibriumTemp', parseInt(e.target.value))}
                        className="bg-gray-700 border-gray-600 h-8 text-sm"
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-900 border-t border-gray-700 p-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} className="border-gray-600">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving} className="bg-cyan-600 hover:bg-cyan-700">
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save System
              </>
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}
