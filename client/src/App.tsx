import "@fontsource/inter";
import { SolarSystem } from "./components/SolarSystem";
import { PlanetInfoPanel } from "./components/PlanetInfoPanel";
import { ControlPanel } from "./components/ControlPanel";
import { InfoOverlay } from "./components/InfoOverlay";
import { SpectralAnalysis } from "./components/SpectralAnalysis";
import { SystemBuilder, CustomSystem } from "./components/SystemBuilder";
import { useSolarSystem } from "./lib/stores/useSolarSystem";
import { saveCustomSystem } from "./lib/customSystems";

function App() {
  const { showSpectralAnalysis, showSystemBuilder, toggleSystemBuilder } = useSolarSystem();

  const handleSaveSystem = async (system: CustomSystem) => {
    saveCustomSystem(system);
    console.log('Custom system saved to localStorage:', system);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <SolarSystem />
      
      <div className="pointer-events-none absolute inset-0 flex">
        <div className="flex-1">
          <InfoOverlay />
        </div>
        <div className="flex-1 flex justify-end">
          {showSpectralAnalysis ? <SpectralAnalysis /> : <PlanetInfoPanel />}
        </div>
      </div>
      
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <ControlPanel />
      </div>

      {showSystemBuilder && (
        <SystemBuilder 
          onClose={toggleSystemBuilder}
          onSave={handleSaveSystem}
        />
      )}
    </div>
  );
}

export default App;
