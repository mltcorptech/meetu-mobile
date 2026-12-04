import type { ThemeColors } from './colors'

export type MessagePalette = {
  background: string
  surface: string
  primary: string
  outgoing: string
  onOutgoing: string
  text: string
  muted: string
  line: string
  subtle: string
}

export function getMessagePalette(colorScheme: 'light' | 'dark', theme: ThemeColors): MessagePalette {
  return {
    background: theme.background,
    surface: theme.surface,
    primary: theme.primary,
    outgoing: theme.primary,
    onOutgoing: colorScheme === 'dark' ? '#101A26' : '#FFFFFF',
    text: theme.text,
    muted: theme.mutedText,
    line: theme.border,
    subtle: theme.subtle,
  }
}
