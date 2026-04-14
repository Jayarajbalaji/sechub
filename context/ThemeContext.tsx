import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeColors, ThemeMode } from '../types';

const lightColors: ThemeColors = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  primary: '#1E3A5F',
  accent: '#FF6B35',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
};

const darkColors: ThemeColors = {
  background: '#0D1B2A',
  surface: '#1B2838',
  primary: '#1E3A5F',
  accent: '#FF8C5A',
  textPrimary: '#E8E8E8',
  textSecondary: '#9CA3AF',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',
};

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const colors = mode === 'light' ? lightColors : darkColors;

  const toggleTheme = () => setMode(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}