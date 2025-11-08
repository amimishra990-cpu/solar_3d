import "@fontsource/inter";
import { SolarSystem } from "./components/SolarSystem";
import { PlanetInfoPanel } from "./components/PlanetInfoPanel";
import { ControlPanel } from "./components/ControlPanel";
import { InfoOverlay } from "./components/InfoOverlay";

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <SolarSystem />
      
      <div className="pointer-events-none absolute inset-0">
        <InfoOverlay />
        <PlanetInfoPanel />
        <ControlPanel />
      </div>
    </div>
  );
}

export default App;
