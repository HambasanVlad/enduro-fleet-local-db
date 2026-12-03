// Formularul de Add/Edit: tot ce scrie utilizatorul e TEXT.
// Abia la salvare verificăm textul (validare) și îl transformăm în numere.

export const emptyForm = {
  model: '',
  vin: '',
  engineHours: '',
  oilHours: '',
  pistonHours: '',
  issues: '',
};

// Motocicletă -> formular completat (pentru ecranul Edit).
export function formFromMotorcycle(motorcycle) {
  return {
    model: motorcycle.model,
    vin: motorcycle.vinNumber,
    engineHours: String(motorcycle.engineHours),
    oilHours: String(motorcycle.oilHours),
    pistonHours: String(motorcycle.pistonHours),
    issues: motorcycle.issues,
  };
}

// "12,5" -> 12.5 ; "abc" sau "" -> null
export function parseHours(text) {
  const cleaned = text.trim().replace(',', '.');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

// Întoarce un obiect cu câte un mesaj de eroare pentru fiecare câmp greșit.
// Obiect gol {} = formularul e valid.
export function validateForm(form) {
  const errors = {};
  const engine = parseHours(form.engineHours);
  const oil = parseHours(form.oilHours);
  const piston = parseHours(form.pistonHours);
  const vin = form.vin.trim();

  if (form.model.trim() === '') {
    errors.model = 'Model is required.';
  }
  if (!/^[A-Za-z0-9]{17}$/.test(vin)) {
    errors.vin = 'VIN must have exactly 17 letters/digits.';
  }
  if (engine === null || engine < 0) {
    errors.engineHours = 'Enter a number, 0 or more.';
  }

  const oilError = hoursError(oil, engine);
  if (oilError) errors.oilHours = oilError;

  const pistonError = hoursError(piston, engine);
  if (pistonError) errors.pistonHours = pistonError;

  return errors;
}

function hoursError(hours, engine) {
  if (hours === null || hours < 0) return 'Enter a number, 0 or more.';
  if (engine !== null && engine >= 0 && hours > engine) {
    return 'Cannot be more than the engine hours.';
  }
  return null;
}

export function isValid(errors) {
  return Object.keys(errors).length === 0;
}

// Formular valid -> motocicletă (cu id-ul primit).
export function formToMotorcycle(form, id) {
  return {
    id,
    model: form.model.trim(),
    vinNumber: form.vin.trim().toUpperCase(),
    engineHours: parseHours(form.engineHours) ?? 0,
    oilHours: parseHours(form.oilHours) ?? 0,
    pistonHours: parseHours(form.pistonHours) ?? 0,
    issues: form.issues.trim(),
  };
}
