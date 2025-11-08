import { CustomSystem } from '../components/SystemBuilder';
import { getLocalStorage, setLocalStorage } from './utils';

const CUSTOM_SYSTEMS_KEY = 'solar_system_custom_systems';

export const saveCustomSystem = (system: CustomSystem): void => {
  const systems = getCustomSystems();
  const existingIndex = systems.findIndex(s => s.name === system.name);
  
  if (existingIndex >= 0) {
    systems[existingIndex] = system;
  } else {
    systems.push(system);
  }
  
  setLocalStorage(CUSTOM_SYSTEMS_KEY, systems);
};

export const getCustomSystems = (): CustomSystem[] => {
  return getLocalStorage(CUSTOM_SYSTEMS_KEY) || [];
};

export const deleteCustomSystem = (systemName: string): void => {
  const systems = getCustomSystems();
  const filtered = systems.filter(s => s.name !== systemName);
  setLocalStorage(CUSTOM_SYSTEMS_KEY, filtered);
};
