import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { me } from '../../src/data/mock-data'
import { colors } from '../../src/theme/colors'
import { UserAvatar } from '../../src/components/user-avatar'

const rows = [
  { icon: 'person-outline' as const, label: 'Account' },
  { icon: 'notifications-outline' as const, label: 'Notifications' },
  { icon: 'lock-closed-outline' as const, label: 'Privacy & Security' },
  { icon: 'sunny-outline' as const, label: 'Appearance' },
  { icon: 'help-circle-outline' as const, label: 'Help & Support' },
  { icon: 'information-circle-outline' as const, label: 'About MeetU' },
]

export default function SettingsScreen() {
  const router = useRouter()
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>
      <Pressable accessibilityRole="button" onPress={() => router.push('/profile')} style={styles.profile}><UserAvatar uri={me.avatar} size={56} /><View style={{ flex: 1, gap: 4 }}><Text style={styles.name}>{me.name}</Text><Text style={styles.handle}>{me.handle}</Text><Text style={styles.edit}>Edit profile</Text></View><Ionicons name="chevron-forward" size={19} color={colors.muted} /></Pressable>
      <View style={styles.rows}>{rows.map((row) => <Pressable accessibilityRole="button" key={row.label} onPress={() => Alert.alert(row.label, 'This setting will be available in a future build.')} style={styles.row}><Ionicons name={row.icon} size={20} color={colors.navy} /><Text style={styles.rowText}>{row.label}</Text><Ionicons name="chevron-forward" size={17} color={colors.muted} /></Pressable>)}</View>
      <Pressable accessibilityRole="button" style={styles.logout} onPress={() => Alert.alert('Log out', 'Authentication is not connected in this prototype.', [{ text: 'Got it', style: 'cancel' }])}><Ionicons name="log-out-outline" size={18} color={colors.coral} /><Text style={styles.logoutText}>Log out</Text></Pressable>
      <Text style={styles.version}>MeetU · early preview</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 24 }, title: { color: colors.navy, fontSize: 27, fontWeight: '800', marginBottom: 20 }, profile: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: 14 }, name: { color: colors.navy, fontSize: 15, fontWeight: '700' }, handle: { color: colors.muted, fontSize: 12 }, edit: { color: colors.coral, fontSize: 12, fontWeight: '600' }, rows: { marginTop: 18, backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 14 }, row: { minHeight: 53, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderColor: colors.line }, rowText: { flex: 1, color: colors.navy, fontSize: 13, fontWeight: '500' }, logout: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7, minHeight: 47, backgroundColor: colors.coralSoft, borderRadius: 14, marginTop: 18 }, logoutText: { color: colors.coral, fontSize: 13, fontWeight: '700' }, version: { textAlign: 'center', color: colors.muted, fontSize: 11, marginTop: 19 } })
