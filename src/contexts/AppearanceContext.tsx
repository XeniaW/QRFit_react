import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import './NeutralAppearance.css';

export type AppearanceMode = 'neutral' | 'mascot';

type AppearanceValue = {
  mode: AppearanceMode;
  mascotEnabled: boolean;
  setMode: (mode: AppearanceMode) => void;
};

const STORAGE_KEY = 'pawerlifting-appearance-mode';
const AppearanceContext = createContext<AppearanceValue | undefined>(undefined);

const readInitialMode = (): AppearanceMode => {
  try { return localStorage.getItem(STORAGE_KEY) === 'mascot' ? 'mascot' : 'neutral'; }
  catch { return 'neutral'; }
};

export const AppearanceProvider: React.FC = ({ children }) => {
  const [mode, setModeState] = useState<AppearanceMode>(readInitialMode);

  const setMode = (next: AppearanceMode) => {
    setModeState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* local preference only */ }
  };

  useEffect(() => {
    document.documentElement.dataset.appearance = mode;
  }, [mode]);

  const value = useMemo(() => ({ mode, mascotEnabled: mode === 'mascot', setMode }), [mode]);
  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
};

export const useAppearance = () => {
  const value = useContext(AppearanceContext);
  if (!value) throw new Error('useAppearance must be used inside AppearanceProvider');
  return value;
};
