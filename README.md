# Enduro Fleet: CRUD cu bază de date locală (React Native / Expo + SQLite)

Lab 4: **CRUD Project, With local DB**. Este aplicația de la lab 3 (UI only, React Native / Expo), convertită să-și țină datele într-o bază de date **SQLite locală** pe telefon (`expo-sqlite`). Nu folosește niciun serviciu în cloud. Datele rămân salvate și după ce închizi și redeschizi aplicația.

Entitatea aplicației este **Motorcycle**, cu următoarele câmpuri: model, VIN, engine hours, hours since oil change, hours since piston change și issues. La prima pornire, baza de date primește 5 motociclete de test.

## Cum rulez aplicația

```bash
npm install
npx expo start
```

- **Pe telefon (Samsung):** instalează **Expo Go** din Play Store și scanează codul QR. Laptopul și telefonul trebuie să fie pe același Wi-Fi.
- **În emulatorul Android:** pornește emulatorul, apoi apasă `a` în terminal.
- **Pe iPhone:** ai nevoie de un cont Expo, logat și cu `npx expo login`, și în aplicația Expo Go.

## Cum e legată baza de date

```
ecrane (src/app)  ──►  MotorcycleStore (view model)  ──►  MotorcycleRepository  ──►  SQLite
     ▲                         │
     └── observă starea ◄──────┘
```

| Fișier | Rol |
|---|---|
| `src/data/MotorcycleRepository.js` | **singurul** loc cu SQL: creează tabelul, `getAll`, `insert`, `update`, `remove`. Toate sunt `async`, adică rulează pe firul nativ al SQLite, nu blochează interfața. |
| `src/data/MotorcycleStore.js` | citește lista **o singură dată** la pornire și o păstrează cât e deschisă aplicația. Scrie în DB, apoi modifică în memorie doar elementul afectat. Ecranele observă starea și se redesenează singure. Erorile sunt logate (`console.error`) și trimise ecranului. |
| `src/app/index.js` | **Read**: lista, indicator de încărcare, eroare de citire + buton Retry. **Delete** (doar id-ul) cu confirmare; eroarea apare în listă. |
| `src/app/add.js` | **Create**: id-ul îl dă baza de date (`AUTOINCREMENT`), iar utilizatorul nu-l vede. Erorile de validare și de salvare apar în acest ecran. |
| `src/app/edit/[id].js` | **Update**: `UPDATE ... WHERE id = ?` pe același rând, deci id-ul rămâne același. Erorile apar în acest ecran. |
| `src/components/ErrorBanner.js` | căsuța roșie cu mesajul de eroare |
| `src/model/*` | entitatea, validarea și conversia formular ↔ motocicletă |

### Tabelul

```sql
CREATE TABLE motorcycles (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  model        TEXT NOT NULL,
  vin_number   TEXT NOT NULL,
  engine_hours REAL NOT NULL,
  oil_hours    REAL NOT NULL,
  piston_hours REAL NOT NULL,
  issues       TEXT NOT NULL DEFAULT ''
);
```

Pe GitHub sunt doar sursele. `node_modules/`, `.expo/` și folderele native generate sunt excluse prin `.gitignore`.
