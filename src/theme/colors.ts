export type ThemeColors = {
  coral: string
  coralSoft: string
  navy: string
  muted: string
  background: string
  surface: string
  line: string
  subtle: string
}

export const themes: Record<'light' | 'dark', ThemeColors> = {
  light: {
    coral: '#FF5B70',
    coralSoft: '#FFE8EC',
    navy: '#202B40',
    muted: '#667085',
    background: '#FAF9FC',
    surface: '#FFFFFF',
    line: '#E7E8EE',
    subtle: '#F2F2F6',
  },
  dark: {
    coral: '#FF7184',
    coralSoft: '#39232A',
    navy: '#F3F4F8',
    muted: '#A4ABBA',
    background: '#10131B',
    surface: '#191D27',
    line: '#2A3040',
    subtle: '#222735',
  },
}
