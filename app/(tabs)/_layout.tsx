import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { StyleSheet, View } from 'react-native'
import { useTheme } from '../../src/theme/theme-provider'
import type { ThemeColors } from '../../src/theme/colors'

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: 'home-outline',
  discover: 'compass-outline',
  create: 'add',
  messages: 'chatbubble-ellipses-outline',
  settings: 'settings-outline',
}

export default function TabLayout() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.coral,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
      tabBarStyle: styles.bar,
      tabBarItemStyle: { minHeight: 58, paddingTop: 8, paddingBottom: 5 },
      tabBarIcon: ({ focused, color }) => route.name === 'create' ? (
        <View style={styles.createButton}><Ionicons name="add" size={28} color={colors.surface} /></View>
      ) : <Ionicons name={focused ? (route.name === 'index' ? 'home' : icons[route.name].replace('-outline', '') as keyof typeof Ionicons.glyphMap) : icons[route.name]} size={21} color={color as string} />,
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="discover" options={{ title: 'Discover' }} />
      <Tabs.Screen name="create" options={{ title: 'Create' }} />
      <Tabs.Screen name="messages" options={{ title: 'Messages' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  bar: { height: 76, backgroundColor: colors.surface, borderTopColor: colors.line, borderTopWidth: StyleSheet.hairlineWidth, elevation: 0 },
  createButton: { width: 38, height: 38, borderRadius: 20, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center', marginTop: -1 },
})
