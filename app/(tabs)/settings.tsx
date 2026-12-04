import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import { me } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import type { ThemeColors } from '../../src/theme/colors'
import { UserAvatar } from '../../src/components/user-avatar'

const rows = [
  { icon: 'person-outline' as const, label: 'Account' },
  { icon: 'notifications-outline' as const, label: 'Notifications' },
  { icon: 'lock-closed-outline' as const, label: 'Privacy & Security' },
  { icon: 'help-circle-outline' as const, label: 'Help & Support' },
  { icon: 'information-circle-outline' as const, label: 'About MeetU' },
]

export default function SettingsScreen() {
  const router = useRouter()
  const { colors, colorScheme, setMode } = useTheme()
  const styles = createStyles(colors)

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>
      <Pressable accessibilityRole="button" onPress={() => router.push('/profile')} style={styles.profile}>
        <UserAvatar uri={me.avatar} size={56} />
        <View style={styles.profileInfo}>
          <Text style={styles.name}>{me.name}</Text>
          <Text style={styles.handle}>{me.handle}</Text>
          <Text style={styles.edit}>Edit profile</Text>
        </View>
        <Ionicons name="chevron-forward" size={19} color={colors.muted} />
      </Pressable>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.rows}>
          {rows.slice(0, 3).map((row) => (
            <Pressable accessibilityRole="button" key={row.label} onPress={() => Alert.alert(row.label, 'This setting will be available in a future build.')} style={styles.row}>
              <Ionicons name={row.icon} size={20} color={colors.navy} />
              <Text style={styles.rowText}>{row.label}</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App preferences</Text>
        <View style={styles.rows}>
          <View style={styles.appearanceRow}>
            <View style={styles.appearanceIcon}><Ionicons name={colorScheme === 'dark' ? 'moon-outline' : 'sunny-outline'} size={20} color={colors.coral} /></View>
            <View style={styles.appearanceCopy}>
              <Text style={styles.rowText}>Dark mode</Text>
              <Text style={styles.appearanceHint}>{colorScheme === 'dark' ? 'On' : 'Off'}</Text>
            </View>
            <Switch
              accessibilityLabel="Dark mode"
              accessibilityRole="switch"
              value={colorScheme === 'dark'}
              onValueChange={(enabled) => setMode(enabled ? 'dark' : 'light')}
              trackColor={{ false: colors.line, true: colors.coral }}
              thumbColor={colors.surface}
            />
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.rows}>
          {rows.slice(3).map((row) => (
            <Pressable accessibilityRole="button" key={row.label} onPress={() => Alert.alert(row.label, 'This setting will be available in a future build.')} style={styles.row}>
              <Ionicons name={row.icon} size={20} color={colors.navy} />
              <Text style={styles.rowText}>{row.label}</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </View>
      <Pressable accessibilityRole="button" style={styles.logout} onPress={() => Alert.alert('Log out', 'Authentication is not connected in this prototype.', [{ text: 'Got it', style: 'cancel' }])}>
        <Ionicons name="log-out-outline" size={18} color={colors.coral} />
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
      <Text style={styles.version}>MeetU · early preview</Text>
    </ScrollView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 32 },
  title: { color: colors.navy, fontSize: 30, fontWeight: '800', letterSpacing: -0.7, marginBottom: 20 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.line, padding: 15 },
  profileInfo: { flex: 1, gap: 4 },
  name: { color: colors.navy, fontSize: 15, fontWeight: '700' },
  handle: { color: colors.muted, fontSize: 12 },
  edit: { color: colors.coral, fontSize: 12, fontWeight: '600' },
  section: { marginTop: 20 },
  sectionTitle: { color: colors.muted, fontSize: 13, fontWeight: '700', marginBottom: 9, marginLeft: 3 },
  rows: { backgroundColor: colors.surface, borderRadius: 17, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 15 },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
  appearanceRow: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 13 },
  appearanceIcon: { width: 24, alignItems: 'center' },
  appearanceCopy: { flex: 1, gap: 2 },
  appearanceHint: { color: colors.muted, fontSize: 11 },
  rowText: { flex: 1, color: colors.navy, fontSize: 13, fontWeight: '500' },
  logout: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7, minHeight: 47, backgroundColor: colors.coralSoft, borderRadius: 14, marginTop: 18 },
  logoutText: { color: colors.coral, fontSize: 13, fontWeight: '700' },
  version: { textAlign: 'center', color: colors.muted, fontSize: 11, marginTop: 19 },
})
