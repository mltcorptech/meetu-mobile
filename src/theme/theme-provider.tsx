import AsyncStorage from '@react-native-async-storage/async-storage'
import { useColorScheme } from 'nativewind'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { themes } from './colors'
import type { ThemeColors } from './colors'

export type ThemeMode = 'system' | 'light' | 'dark'

type ThemeContextValue = {
  mode: ThemeMode
  colorScheme: 'light' | 'dark'
  colors: ThemeColors
  setMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const THEME_STORAGE_KEY = 'meetu-theme-mode'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { colorScheme, setColorScheme } = useColorScheme()
  const [mode, setModeState] = useState<ThemeMode>('system')

  useEffect(() => {
    let active = true
    AsyncStorage.getItem(THEME_STORAGE_KEY).then((savedMode) => {
      if (active && (savedMode === 'light' || savedMode === 'dark' || savedMode === 'system')) {
        setModeState(savedMode)
        setColorScheme(savedMode)
      }
    }).catch(() => undefined)
    return () => { active = false }
  }, [setColorScheme])

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode)
    setColorScheme(nextMode)
    AsyncStorage.setItem(THEME_STORAGE_KEY, nextMode).catch(() => undefined)
  }, [setColorScheme])

  const activeScheme = mode === 'system' ? (colorScheme === 'dark' ? 'dark' : 'light') : mode
  const value = useMemo<ThemeContextValue>(() => ({
    mode,
    colorScheme: activeScheme,
    colors: themes[activeScheme],
    setMode,
  }), [mode, activeScheme, setMode])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const theme = useContext(ThemeContext)
  if (!theme) throw new Error('useTheme must be used within ThemeProvider')
  return theme
}
