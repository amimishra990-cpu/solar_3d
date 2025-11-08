export interface Moon {
  id: string;
  name: string;
  parentPlanetId: string;
  radius: number;
  distanceFromPlanet: number;
  orbitalPeriod: number;
  color: string;
  orbitSpeed: number;
}

export const moons: Moon[] = [
  {
    id: "moon",
    name: "Luna",
    parentPlanetId: "earth",
    radius: 0.273,
    distanceFromPlanet: 0.00257,
    orbitalPeriod: 27.3,
    color: "#C0C0C0",
    orbitSpeed: 0.05
  },
  {
    id: "io",
    name: "Io",
    parentPlanetId: "jupiter",
    radius: 0.286,
    distanceFromPlanet: 0.00282,
    orbitalPeriod: 1.77,
    color: "#FFD700",
    orbitSpeed: 0.08
  },
  {
    id: "europa",
    name: "Europa",
    parentPlanetId: "jupiter",
    radius: 0.245,
    distanceFromPlanet: 0.00449,
    orbitalPeriod: 3.55,
    color: "#F0E68C",
    orbitSpeed: 0.06
  },
  {
    id: "ganymede",
    name: "Ganymede",
    parentPlanetId: "jupiter",
    radius: 0.413,
    distanceFromPlanet: 0.00716,
    orbitalPeriod: 7.15,
    color: "#D2B48C",
    orbitSpeed: 0.045
  },
  {
    id: "callisto",
    name: "Callisto",
    parentPlanetId: "jupiter",
    radius: 0.378,
    distanceFromPlanet: 0.01259,
    orbitalPeriod: 16.69,
    color: "#8B7355",
    orbitSpeed: 0.03
  },
  {
    id: "triton",
    name: "Triton",
    parentPlanetId: "neptune",
    radius: 0.212,
    distanceFromPlanet: 0.00237,
    orbitalPeriod: 5.88,
    color: "#E6E6FA",
    orbitSpeed: 0.055
  }
];
