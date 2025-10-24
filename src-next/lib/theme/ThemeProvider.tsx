'use client';

/**
 * Client-side Theme Provider for DesignCTER
 *
 * Provides MUI theme with light/dark mode switching capability
 */

import { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';
import { createAppTheme } from './theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface AppThemeProviderProps {
  children: ReactNode;
}

/**
 * Theme Provider Component
 *
 * Wraps the app to provide theme context and MUI theme provider
 */
export function AppThemeProvider({ children }: AppThemeProviderProps): ReactNode {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  const toggleTheme = (): void => {
    setThemeMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const theme = useMemo(() => createAppTheme(themeMode), [themeMode]);

  const contextValue = useMemo(
    () => ({
      themeMode,
      toggleTheme,
      isDarkMode: themeMode === 'dark',
    }),
    [themeMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

/**
 * Hook to access theme context
 *
 * @returns Theme context with themeMode, toggleTheme, and isDarkMode
 * @throws Error if used outside AppThemeProvider
 */
export function useAppTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
}
