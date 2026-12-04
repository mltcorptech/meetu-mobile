export type ThemeColors = {
  primary: string
  secondary: string
  background: string
  surface: string
  text: string
  mutedText: string
  border: string
  icon: string
  subtle: string
  primarySoft: string
  coral: string
  coralSoft: string
  navy: string
  muted: string
  line: string
}

type PaletteTokens = Omit<ThemeColors, 'coral' | 'coralSoft' | 'navy' | 'muted' | 'line'>

function withLegacyAliases(tokens: PaletteTokens): ThemeColors {
  return {
    ...tokens,
    coral: tokens.primary,
    coralSoft: tokens.primarySoft,
    navy: tokens.text,
    muted: tokens.mutedText,
    line: tokens.border,
  }
}

export const palettes = {
  monochrome: {
    light: {
      primary: '#171717',
      secondary: '#777777',
      background: '#EAEAEA',
      surface: '#FFFFFF',
      text: '#303030',
      mutedText: '#777777',
      border: '#E0E0E0',
      icon: '#171717',
      subtle: '#EDF2F6',
      primarySoft: '#DCE8F1',
    },
    dark: {
      primary: '#F5F5F5',
      secondary: '#A3A3A3',
      background: '#111111',
      surface: '#1C1C1C',
      text: '#F2F2F2',
      mutedText: '#A3A3A3',
      border: '#333333',
      icon: '#F5F5F5',
      subtle: '#262626',
      primarySoft: '#263747',
    },
  },
  capeBlue: {
    light: {
      primary: '#2B5D8A',
      secondary: '#8EABC4',
      background: '#EDF2F6',
      surface: '#FFFFFF',
      text: '#263645',
      mutedText: '#718397',
      border: '#D9E2EA',
      icon: '#2B5D8A',
      subtle: '#E5EDF3',
      primarySoft: '#DCE8F1',
    },
    dark: {
      primary: '#8DB9E0',
      secondary: '#91AFC9',
      background: '#101A26',
      surface: '#1A2938',
      text: '#EAF1F7',
      mutedText: '#A5B5C5',
      border: '#304254',
      icon: '#8DB9E0',
      subtle: '#223342',
      primarySoft: '#263F54',
    },
  },
} as const

export const themes: Record<'light' | 'dark', ThemeColors> = {
  light: withLegacyAliases({
    ...palettes.monochrome.light,
    primary: palettes.capeBlue.light.primary,
    icon: palettes.capeBlue.light.icon,
  }),
  dark: withLegacyAliases({
    ...palettes.capeBlue.dark,
    secondary: palettes.monochrome.dark.secondary,
    mutedText: palettes.monochrome.dark.mutedText,
    icon: palettes.capeBlue.dark.icon,
  }),
}
