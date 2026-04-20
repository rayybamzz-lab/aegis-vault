'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
import {
    ReactNode,
  } from 'react';

export const THEME_STORAGE_KEY = 'theme';
export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
} as const;

type Theme = typeof THEMES[keyof typeof THEMES];

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

/**
 * ThemeProvider Component
 * 
 * Provides theme state (light/dark) to the entire application.
 * Persists theme preference in localStorage and updates document classes.
 * 
 * @param {ThemeProviderProps} props - The provider props.
 * @returns {JSX.Element} The provider component.
 */
export function ThemeProvider({
  children,
  defaultTheme = THEMES.DARK,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    if (stored) {
      setThemeState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove(THEMES.LIGHT, THEMES.DARK);
    document.documentElement.classList.add(theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK));
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom hook to access theme state and toggle functionality.
 * 
 * Must be used within a ThemeProvider.
 * 
 * @returns {ThemeContextValue} The current theme context value.
 * @throws {Error} If used outside of ThemeProvider.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
