import type { Vehicle } from "./types";

// SAMPLE fleet and SAMPLE fares for the prototype.
// Benchmarks used (Dec 2026): CabBazar Deoghar per-km rates (₹9 sedan, ₹12.5 Ertiga,
// ₹13.5 Innova) and MakeMyTrip Deoghar extra-km rates (₹15–20/km). Our sample rates sit
// above the budget aggregators because the positioning is premium and safety-first.
// Sources: https://cabbazar.com/city/deoghar , https://www.makemytrip.com/car-rental/deoghar-city-cabs.html
// Phase 2: replace with the owner's real fleet and fares.

export const fleet: Vehicle[] = [
  {
    id: "sedan",
    label: "Executive Sedan",
    examples: ["Dzire", "Aura"],
    seats: 4,
    bags: 2,
    features: ["AC", "Boot space for 2 suitcases", "Bottled water", "Phone charger"],
    bestFor: ["couples and solo travellers", "airport and station pickups", "short darshan trips"],
    available: true,
    transferFareFrom: 600,
    outstation: { perKm: 13, minKmPerDay: 250, driverAllowancePerDay: 300, nightCharge: 250 },
  },
  {
    id: "mpv",
    label: "Family MPV",
    examples: ["Ertiga"],
    seats: 6,
    bags: 3,
    features: ["AC with rear vents", "Three rows", "Easy step-in for elders", "Phone charger"],
    bestFor: ["families of 4–6", "the Basukinath twin-temple day", "outstation trips with luggage"],
    available: true,
    transferFareFrom: 800,
    outstation: { perKm: 16, minKmPerDay: 250, driverAllowancePerDay: 350, nightCharge: 300 },
  },
  {
    id: "suv-premium",
    label: "Premium SUV",
    examples: ["Innova Crysta"],
    seats: 6,
    bags: 4,
    features: ["Captain seats", "Smooth ride on long highways", "Large boot", "Reading lights"],
    bestFor: ["long circuits like Bodh Gaya–Rajgir", "senior travellers", "business visitors"],
    available: true,
    transferFareFrom: 1200,
    outstation: { perKm: 20, minKmPerDay: 250, driverAllowancePerDay: 400, nightCharge: 400 },
  },
  {
    id: "tempo-traveller",
    label: "Tempo Traveller (12 seats)",
    examples: ["Force Traveller"],
    seats: 12,
    bags: 8,
    features: ["Pushback seats", "Roof carrier", "AC", "Room to stand and stretch"],
    bestFor: ["groups and extended families", "pilgrim groups during Sawan", "wedding guests"],
    available: true,
    transferFareFrom: 2000,
    outstation: { perKm: 27, minKmPerDay: 300, driverAllowancePerDay: 500, nightCharge: 500 },
  },
];

export function getVehicle(id: string): Vehicle | undefined {
  return fleet.find((v) => v.id === id);
}

export function vehicleName(id: string): string {
  const v = getVehicle(id);
  return v ? `${v.label} (${v.examples.join(" / ")})` : id;
}
