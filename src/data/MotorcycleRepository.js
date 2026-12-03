// Repository = singurul fișier care vorbește cu baza de date locală (SQLite).
// Restul aplicației nu scrie SQL; cere doar: getAll / insert / update / remove.
//
// Toate funcțiile sunt "async": interogările rulează pe un fir separat
// (nativ), iar interfața nu se blochează cât așteaptă baza de date.

import * as SQLite from 'expo-sqlite';

const DB_NAME = 'enduro-fleet.db';
const SCHEMA_VERSION = 1;

const sampleData = [
  { model: 'KTM 300 EXC', vinNumber: 'VBKEXC300N0000001', engineHours: 145.5, oilHours: 4, pistonHours: 32, issues: '' },
  { model: 'KTM 250 EXC', vinNumber: 'VBKEXC250N0000002', engineHours: 210, oilHours: 11.5, pistonHours: 85, issues: 'Clutch slipping on steep climbs.' },
  { model: 'KTM 350 EXC-F', vinNumber: 'VBKEXC350N0000003', engineHours: 62, oilHours: 9, pistonHours: 62, issues: '' },
  { model: 'Husqvarna TE 300', vinNumber: 'VBKTE300N00000004', engineHours: 98, oilHours: 2, pistonHours: 18, issues: 'Front brake lever is loose.' },
  { model: 'Husqvarna TE 250', vinNumber: 'VBKTE250N00000005', engineHours: 30, oilHours: 6, pistonHours: 30, issues: '' },
];

let dbPromise = null;

// Deschide baza de date o singură dată și o refolosește.
function getDatabase() {
  if (!dbPromise) {
    dbPromise = openAndMigrate();
    // dacă deschiderea eșuează, următoarea încercare (Retry) o ia de la capăt
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

// La prima pornire: creează tabelul și pune cele 5 motociclete de test.
// user_version ține minte că am făcut deja asta (nu se repetă la repornire).
async function openAndMigrate() {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  const row = await db.getFirstAsync('PRAGMA user_version');
  const version = row?.user_version ?? 0;

  if (version < SCHEMA_VERSION) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS motorcycles (
          id           INTEGER PRIMARY KEY AUTOINCREMENT,
          model        TEXT    NOT NULL,
          vin_number   TEXT    NOT NULL,
          engine_hours REAL    NOT NULL,
          oil_hours    REAL    NOT NULL,
          piston_hours REAL    NOT NULL,
          issues       TEXT    NOT NULL DEFAULT ''
        );
      `);
      for (const m of sampleData) {
        await insertRow(db, m);
      }
      await db.execAsync(`PRAGMA user_version = ${SCHEMA_VERSION}`);
    });
  }
  return db;
}

// Rând din tabel (coloane cu "_") -> obiect JavaScript.
function fromRow(row) {
  return {
    id: row.id,
    model: row.model,
    vinNumber: row.vin_number,
    engineHours: row.engine_hours,
    oilHours: row.oil_hours,
    pistonHours: row.piston_hours,
    issues: row.issues,
  };
}

function insertRow(db, m) {
  return db.runAsync(
    `INSERT INTO motorcycles (model, vin_number, engine_hours, oil_hours, piston_hours, issues)
     VALUES (?, ?, ?, ?, ?, ?)`,
    m.model, m.vinNumber, m.engineHours, m.oilHours, m.pistonHours, m.issues,
  );
}

// READ: toate motocicletele.
export async function getAll() {
  const db = await getDatabase();
  const rows = await db.getAllAsync('SELECT * FROM motorcycles ORDER BY id');
  return rows.map(fromRow);
}

// CREATE: inserează DOAR motocicleta nouă. Id-ul îl dă baza de date
// (AUTOINCREMENT); id-ul primit e ignorat. Întoarce motocicleta cu id-ul real.
export async function insert(motorcycle) {
  const db = await getDatabase();
  const result = await insertRow(db, motorcycle);
  return { ...motorcycle, id: result.lastInsertRowId };
}

// UPDATE: modifică rândul EXISTENT (același id), nu șterge + adaugă.
export async function update(motorcycle) {
  const db = await getDatabase();
  const result = await db.runAsync(
    `UPDATE motorcycles
        SET model = ?, vin_number = ?, engine_hours = ?, oil_hours = ?, piston_hours = ?, issues = ?
      WHERE id = ?`,
    motorcycle.model, motorcycle.vinNumber, motorcycle.engineHours,
    motorcycle.oilHours, motorcycle.pistonHours, motorcycle.issues, motorcycle.id,
  );
  if (result.changes === 0) {
    throw new Error(`Motorcycle ${motorcycle.id} no longer exists.`);
  }
  return motorcycle;
}

// DELETE: folosește DOAR id-ul.
export async function remove(id) {
  const db = await getDatabase();
  const result = await db.runAsync('DELETE FROM motorcycles WHERE id = ?', id);
  if (result.changes === 0) {
    throw new Error(`Motorcycle ${id} no longer exists.`);
  }
}
