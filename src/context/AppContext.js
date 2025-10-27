import { createContext, useContext, useState } from 'react';

export const AppContext = createContext(null);

export function AppProvider({ children }) {

  const [counter, setCounter] = useState(0);

  const add = () => setCounter((c) => c + 1);

  const value = { counter, add };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}
