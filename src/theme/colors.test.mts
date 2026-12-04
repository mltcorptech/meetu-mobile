import assert from 'node:assert/strict'
import { test } from 'node:test'
import { palettes, themes } from './colors.ts'
import { getMessagePalette } from './message-palette.ts'

function relativeLuminance(hex: string) {
  const channels = hex.match(/[a-f\d]{2}/gi)?.map((channel) => Number.parseInt(channel, 16) / 255) ?? []
  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  )
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function contrastRatio(foreground: string, background: string) {
  const luminances = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a)
  return (luminances[0] + 0.05) / (luminances[1] + 0.05)
}

test('supplied palette values are preserved', () => {
  assert.equal(palettes.monochrome.light.primary, '#171717')
  assert.equal(palettes.monochrome.light.background, '#EAEAEA')
  assert.equal(palettes.monochrome.light.text, '#303030')
  assert.equal(palettes.monochrome.dark.primary, '#F5F5F5')
  assert.equal(palettes.monochrome.dark.background, '#111111')
  assert.equal(palettes.capeBlue.light.primary, '#2B5D8A')
  assert.equal(palettes.capeBlue.dark.primary, '#8DB9E0')
})

test('application themes expose consistent semantic and legacy tokens', () => {
  for (const theme of Object.values(themes)) {
    assert.equal(theme.coral, theme.primary)
    assert.equal(theme.navy, theme.text)
    assert.equal(theme.muted, theme.mutedText)
    assert.equal(theme.line, theme.border)
    assert.ok(contrastRatio(theme.text, theme.surface) >= 4.5)
  }
})

test('message palette uses the active theme with legible outgoing text', () => {
  const light = getMessagePalette('light', themes.light)
  const dark = getMessagePalette('dark', themes.dark)

  assert.equal(light.background, themes.light.background)
  assert.equal(light.primary, themes.light.primary)
  assert.equal(dark.background, themes.dark.background)
  assert.equal(dark.outgoing, themes.dark.primary)
  assert.ok(contrastRatio(light.onOutgoing, light.outgoing) >= 4.5)
  assert.ok(contrastRatio(dark.onOutgoing, dark.outgoing) >= 4.5)
})
