import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { StyleSheet } from 'react-native'
import { useTheme } from '../../src/theme/theme-provider'
import { getMessagePalette } from '../../src/theme/message-palette'
import type { ThemeColors } from '../../src/theme/colors'

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: 'home-outline',
  discover: 'compass-outline',
  messages: 'chatbubble-ellipses-outline',
  settings: 'settings-outline',
}

const activeIcons: Partial<Record<string, keyof typeof Ionicons.glyphMap>> = {
  index: 'home',
  discover: 'compass',
  messages: 'chatbubble-ellipses',
  settings: 'settings',
}

export default function TabLayout() {
  const { colors, colorScheme } = useTheme()
  const styles = createStyles(colors)
  const messagesPalette = getMessagePalette(colorScheme, colors)
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: route.name === 'messages' ? messagesPalette.primary : colors.coral,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
      tabBarStyle: styles.bar,
      tabBarItemStyle: { minHeight: 58, paddingTop: 8, paddingBottom: 5 },
      tabBarIcon: ({ focused, color }) => {
        const icon = icons[route.name]
        if (!icon) return null
        return <Ionicons name={focused ? activeIcons[route.name] ?? icon : icon} size={21} color={color as string} />
      },
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="discover" options={{ title: 'Discover' }} />
      <Tabs.Screen name="messages" options={{ title: 'Messages' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  bar: { height: 76, backgroundColor: colors.surface, borderTopColor: colors.line, borderTopWidth: StyleSheet.hairlineWidth, elevation: 0 },
})
