import { create } from 'zustand';
import { Planet } from '../planetaryData';

interface SolarSystemState {
  selectedPlanet: Planet | null;
  showOrbits: boolean;
  simulationSpeed: number;
  isPaused: boolean;
  showSpectralAnalysis: boolean;
  showSystemBuilder: boolean;
  useBinaryStar: boolean;
  
  setSelectedPlanet: (planet: Planet | null) => void;
  toggleOrbits: () => void;
  setSimulationSpeed: (speed: number) => void;
  togglePause: () => void;
  toggleSpectralAnalysis: () => void;
  toggleSystemBuilder: () => void;
  toggleBinaryStar: () => void;
}

export const useSolarSystem = create<SolarSystemState>((set) => ({
  selectedPlanet: null,
  showOrbits: true,
  simulationSpeed: 1,
  isPaused: false,
  showSpectralAnalysis: false,
  showSystemBuilder: false,
  useBinaryStar: false,
  
  setSelectedPlanet: (planet) => set({ selectedPlanet: planet }),
  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  toggleSpectralAnalysis: () => set((state) => ({ showSpectralAnalysis: !state.showSpectralAnalysis })),
  toggleSystemBuilder: () => set((state) => ({ showSystemBuilder: !state.showSystemBuilder })),
  toggleBinaryStar: () => set((state) => ({ useBinaryStar: !state.useBinaryStar })),
}));
