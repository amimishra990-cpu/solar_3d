export interface Planet {
  id: string;
  name: string;
  type: 'terrestrial' | 'gas-giant' | 'ice-giant' | 'super-earth' | 'hot-jupiter';
  isExoplanet: boolean;
  
  mass: number;
  radius: number;
  orbitalPeriod: number;
  distanceFromStar: number;
  equilibriumTemp: number;
  habitabilityScore: number;
  
  transitDepth: number;
  atmosphere: string;
  spectralClass: string;
  
  color: string;
  orbitSpeed: number;
}

export const starData = {
  name: "Solara Prime",
  type: "G-type main-sequence star",
  mass: 1.0,
  radius: 1.0,
  luminosity: 1.0,
  temperature: 5778,
  color: "#FDB813"
};

export const habitableZone = {
  innerRadius: 0.95,
  outerRadius: 1.37
};

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercurios",
    type: "terrestrial",
    isExoplanet: false,
    mass: 0.055,
    radius: 0.383,
    orbitalPeriod: 88,
    distanceFromStar: 0.4,
    equilibriumTemp: 440,
    habitabilityScore: 0.1,
    transitDepth: 0.0012,
    atmosphere: "None (trace elements)",
    spectralClass: "Rocky, no atmosphere",
    color: "#8C7853",
    orbitSpeed: 0.02
  },
  {
    id: "venus",
    name: "Aphrodite",
    type: "terrestrial",
    isExoplanet: false,
    mass: 0.815,
    radius: 0.949,
    orbitalPeriod: 225,
    distanceFromStar: 0.72,
    equilibriumTemp: 737,
    habitabilityScore: 0.2,
    transitDepth: 0.0089,
    atmosphere: "CO₂ 96.5%, N₂ 3.5% (thick)",
    spectralClass: "Rocky, thick atmosphere",
    color: "#FFC649",
    orbitSpeed: 0.015
  },
  {
    id: "earth",
    name: "Terra Nova",
    type: "terrestrial",
    isExoplanet: false,
    mass: 1.0,
    radius: 1.0,
    orbitalPeriod: 365,
    distanceFromStar: 1.0,
    equilibriumTemp: 288,
    habitabilityScore: 1.0,
    transitDepth: 0.0084,
    atmosphere: "N₂ 78%, O₂ 21%, Ar 0.9%",
    spectralClass: "Rocky, habitable atmosphere",
    color: "#4A90E2",
    orbitSpeed: 0.01
  },
  {
    id: "mars",
    name: "Ares Prime",
    type: "terrestrial",
    isExoplanet: false,
    mass: 0.107,
    radius: 0.532,
    orbitalPeriod: 687,
    distanceFromStar: 1.52,
    equilibriumTemp: 210,
    habitabilityScore: 0.4,
    transitDepth: 0.0031,
    atmosphere: "CO₂ 95%, N₂ 2.8% (thin)",
    spectralClass: "Rocky, thin atmosphere",
    color: "#CD5C5C",
    orbitSpeed: 0.008
  },
  {
    id: "kepler-442b",
    name: "Kepler-442b",
    type: "super-earth",
    isExoplanet: true,
    mass: 2.34,
    radius: 1.34,
    orbitalPeriod: 112,
    distanceFromStar: 0.409,
    equilibriumTemp: 233,
    habitabilityScore: 0.85,
    transitDepth: 0.0115,
    atmosphere: "Potentially H₂O, N₂, CO₂",
    spectralClass: "Super-Earth, potentially habitable",
    color: "#5DA283",
    orbitSpeed: 0.023
  },
  {
    id: "jupiter",
    name: "Zeus Major",
    type: "gas-giant",
    isExoplanet: false,
    mass: 317.8,
    radius: 11.21,
    orbitalPeriod: 4333,
    distanceFromStar: 5.2,
    equilibriumTemp: 165,
    habitabilityScore: 0.0,
    transitDepth: 0.0956,
    atmosphere: "H₂ 90%, He 10%",
    spectralClass: "Gas giant, hydrogen-helium",
    color: "#C88B3A",
    orbitSpeed: 0.008
  },
  {
    id: "hd-189733b",
    name: "HD 189733b",
    type: "hot-jupiter",
    isExoplanet: true,
    mass: 414.0,
    radius: 11.4,
    orbitalPeriod: 2.2,
    distanceFromStar: 0.031,
    equilibriumTemp: 1200,
    habitabilityScore: 0.0,
    transitDepth: 0.0987,
    atmosphere: "Silicate clouds, extreme winds",
    spectralClass: "Hot Jupiter, tidally locked",
    color: "#4169E1",
    orbitSpeed: 0.09
  },
  {
    id: "neptune",
    name: "Poseidon Deep",
    type: "ice-giant",
    isExoplanet: false,
    mass: 17.15,
    radius: 3.88,
    orbitalPeriod: 60182,
    distanceFromStar: 30.1,
    equilibriumTemp: 72,
    habitabilityScore: 0.0,
    transitDepth: 0.0234,
    atmosphere: "H₂, He, CH₄ (methane ice)",
    spectralClass: "Ice giant, methane atmosphere",
    color: "#4F97D9",
    orbitSpeed: 0.003
  },
  {
    id: "trappist-1e",
    name: "TRAPPIST-1e",
    type: "terrestrial",
    isExoplanet: true,
    mass: 0.62,
    radius: 0.92,
    orbitalPeriod: 6.1,
    distanceFromStar: 0.029,
    equilibriumTemp: 251,
    habitabilityScore: 0.95,
    transitDepth: 0.0073,
    atmosphere: "Potentially Earth-like",
    spectralClass: "Rocky, habitable zone candidate",
    color: "#7FC8A9",
    orbitSpeed: 0.03
  },
  {
    id: "proxima-b",
    name: "Proxima Centauri b",
    type: "terrestrial",
    isExoplanet: true,
    mass: 1.27,
    radius: 1.1,
    orbitalPeriod: 11.2,
    distanceFromStar: 0.048,
    equilibriumTemp: 234,
    habitabilityScore: 0.78,
    transitDepth: 0.0089,
    atmosphere: "Unknown, potentially habitable",
    spectralClass: "Rocky, red dwarf orbit",
    color: "#E89A7F",
    orbitSpeed: 0.027
  }
];
