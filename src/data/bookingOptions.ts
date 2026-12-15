// Presets used by the booking widget. Customers can always type their own place with "Other".

export const pickupPresets = [
  "Deoghar Airport (DGH)",
  "Jasidih Junction (JSME)",
  "Baidyanathdham station (BDME)",
  "Deoghar Junction (DGHR)",
  "Deoghar bus stand",
  "Hotel / Home in Deoghar",
  "Ranchi Airport (IXR)",
  "Ranchi Junction (RNC)",
  "Sultanganj (Ajgaibinath)",
  "Other",
] as const;

export const dropPresets = [
  "Hotel near Baba Baidyanath Dham",
  "Baba Baidyanath Dham (nearest drop point)",
  "Jasidih Junction (JSME)",
  "Deoghar Airport (DGH)",
  "Basukinath Dham",
  "Ranchi",
  "Ranchi Airport (IXR)",
  "Gaya / Bodh Gaya",
  "Rajgir / Nalanda",
  "Patna",
  "Dhanbad",
  "Asansol",
  "Kolkata",
  "Other",
] as const;

// Pickups where a flight or train number helps dispatch track delays.
export const hubPickups = new Set<string>([
  "Deoghar Airport (DGH)",
  "Jasidih Junction (JSME)",
  "Baidyanathdham station (BDME)",
  "Deoghar Junction (DGHR)",
  "Ranchi Airport (IXR)",
  "Ranchi Junction (RNC)",
]);

// Pickups that need a landmark to find the customer.
export const landmarkPickups = new Set<string>(["Hotel / Home in Deoghar", "Other"]);

export const tripTypeLabels = {
  transfer: "Airport / Station pickup",
  local: "Local darshan",
  outstation: "Outstation / Circuit",
} as const;
