// Entitatea aplicației: o motocicletă din flotă.
//
// O motocicletă e un obiect simplu JavaScript:
// {
//   id: 1,                       // identificator unic (nu îl vede utilizatorul)
//   model: 'KTM 300 EXC',
//   vinNumber: 'VBKEXC300N0000001',
//   engineHours: 145.5,          // ore de motor în total
//   oilHours: 4,                 // ore de la ultimul schimb de ulei
//   pistonHours: 32,             // ore de la ultimul schimb de piston
//   issues: '',                  // probleme cunoscute (opțional)
// }

export const OIL_INTERVAL = 10; // ulei la fiecare 10 ore
export const PISTON_INTERVAL = 80; // piston la fiecare 80 de ore

export function needsOilChange(motorcycle) {
  return motorcycle.oilHours >= OIL_INTERVAL;
}

export function needsPistonChange(motorcycle) {
  return motorcycle.pistonHours >= PISTON_INTERVAL;
}

export function hasIssues(motorcycle) {
  return motorcycle.issues.trim() !== '';
}
