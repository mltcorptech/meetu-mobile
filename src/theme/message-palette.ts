import type { ThemeColors } from './colors'

export type MessagePalette = {
  background: string
  surface: string
  primary: string
  text: string
  muted: string
  line: string
  subtle: string
}

export function getMessagePalette(colorScheme: 'light' | 'dark', theme: ThemeColors): MessagePalette {
  if (colorScheme === 'light') {
    return {
      background: '#EAEAEA',
      surface: '#FFFFFF',
      primary: '#171717',
      text: '#303030',
      muted: '#777777',
      line: 'rgba(119, 119, 119, 0.22)',
      subtle: 'rgba(119, 119, 119, 0.10)',
    }
  }

  return {
    background: theme.background,
    surface: theme.surface,
    primary: theme.navy,
    text: theme.navy,
    muted: theme.muted,
    line: theme.line,
    subtle: theme.subtle,
  }
}
