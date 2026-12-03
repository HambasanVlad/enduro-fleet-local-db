// "View model"-ul aplicației.
//
// - Citește motocicletele din baza de date O SINGURĂ DATĂ, la pornire,
//   și le ține în memorie cât timp aplicația e deschisă.
// - Ecranele "observă" această stare (useMotorcycles): când lista se
//   schimbă, React redesenează automat ecranele care o folosesc.
// - add / update / remove scriu ÎNTÂI în baza de date (prin repository);
//   abia dacă scrierea reușește, schimbă lista din memorie, și doar
//   elementul afectat. Dacă scrierea eșuează, eroarea e logată și
//   aruncată mai departe, ca ecranul să o arate utilizatorului.

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import * as repository from './MotorcycleRepository';

const initialState = {
  motorcycles: [],
  status: 'loading', // 'loading' | 'ready' | 'error'
  loadError: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, status: 'loading', loadError: null };
    case 'loaded':
      return { motorcycles: action.motorcycles, status: 'ready', loadError: null };
    case 'loadFailed':
      return { ...state, status: 'error', loadError: action.message };
    case 'added':
      return { ...state, motorcycles: [...state.motorcycles, action.motorcycle] };
    case 'updated':
      return {
        ...state,
        motorcycles: state.motorcycles.map((m) => (m.id === action.motorcycle.id ? action.motorcycle : m)),
      };
    case 'removed':
      return { ...state, motorcycles: state.motorcycles.filter((m) => m.id !== action.id) };
    default:
      return state;
  }
}

// Scrie eroarea în log (terminal / Logcat) și întoarce un mesaj pentru utilizator.
function logError(operation, error) {
  console.error(`[MotorcycleStore] ${operation} failed:`, error);
  return error?.message ?? String(error);
}

const MotorcycleContext = createContext(null);

export function MotorcycleProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const load = useCallback(async () => {
    dispatch({ type: 'loading' });
    try {
      const motorcycles = await repository.getAll();
      dispatch({ type: 'loaded', motorcycles });
    } catch (error) {
      dispatch({ type: 'loadFailed', message: logError('load', error) });
    }
  }, []);

  // O singură citire, la pornirea aplicației.
  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(async (motorcycle) => {
    try {
      const created = await repository.insert(motorcycle);
      dispatch({ type: 'added', motorcycle: created });
    } catch (error) {
      throw new Error(`Could not save the motorcycle: ${logError('insert', error)}`);
    }
  }, []);

  const update = useCallback(async (motorcycle) => {
    try {
      await repository.update(motorcycle);
      dispatch({ type: 'updated', motorcycle });
    } catch (error) {
      throw new Error(`Could not update the motorcycle: ${logError('update', error)}`);
    }
  }, []);

  const remove = useCallback(async (id) => {
    try {
      await repository.remove(id);
      dispatch({ type: 'removed', id });
    } catch (error) {
      throw new Error(`Could not delete the motorcycle: ${logError('delete', error)}`);
    }
  }, []);

  const value = useMemo(
    () => ({
      motorcycles: state.motorcycles,
      status: state.status,
      loadError: state.loadError,
      reload: load,
      add,
      update,
      remove,
      find: (id) => state.motorcycles.find((m) => m.id === id),
    }),
    [state, load, add, update, remove],
  );

  return <MotorcycleContext.Provider value={value}>{children}</MotorcycleContext.Provider>;
}

export function useMotorcycles() {
  const store = useContext(MotorcycleContext);
  if (!store) throw new Error('useMotorcycles must be used inside MotorcycleProvider');
  return store;
}
