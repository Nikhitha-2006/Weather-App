import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createAppTheme } from '../theme/theme';
import { getStoredThemeMode, setStoredThemeMode } from '../utils/localStorage';

const ThemeModeContext = createContext({
  mode: 'dark',
  toggleTheme: () => {},
  setMode: () => {},
});

export const ThemeModeProvider = ({ children }) => {
  const [mode, setModeState] = useState(() => getStoredThemeMode());

  const setMode = (newMode) => {
    setModeState(newMode);
    setStoredThemeMode(newMode);
  };

  const toggleTheme = () => {
    setModeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setStoredThemeMode(next);
      return next;
    });
  };

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  useEffect(() => {
    // Keep document body background consistent
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <ThemeModeContext.Provider value={{ mode, toggleTheme, setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
};
