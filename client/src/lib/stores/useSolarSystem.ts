import { create } from 'zustand';
import { Planet } from '../planetaryData';

interface SolarSystemState {
  selectedPlanet: Planet | null;
  showOrbits: boolean;
  simulationSpeed: number;
  isPaused: boolean;
  
  setSelectedPlanet: (planet: Planet | null) => void;
  toggleOrbits: () => void;
  setSimulationSpeed: (speed: number) => void;
  togglePause: () => void;
}

export const useSolarSystem = create<SolarSystemState>((set) => ({
  selectedPlanet: null,
  showOrbits: true,
  simulationSpeed: 1,
  isPaused: false,
  
  setSelectedPlanet: (planet) => set({ selectedPlanet: planet }),
  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
}));
