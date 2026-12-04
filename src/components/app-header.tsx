import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, View } from 'react-native'
import { me } from '../data/mock-data'
import { useTheme } from '../theme/theme-provider'
import type { ThemeColors } from '../theme/colors'
import { MeetULogo } from './meet-u-logo'
import { UserAvatar } from './user-avatar'

export function AppHeader() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const router = useRouter()
  return (
    <View style={styles.header}>
      <MeetULogo />
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel="Create a post or story" onPress={() => router.push('/create')} style={styles.createButton}>
          <Ionicons name="add" size={25} color={colors.surface} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Open your profile" onPress={() => router.push('/profile')} style={styles.profileButton}>
          <UserAvatar uri={me.avatar} size={40} />
        </Pressable>
      </View>
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  header: { minHeight: 66, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, backgroundColor: colors.background },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  createButton: { width: 44, height: 44, borderRadius: 16, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  profileButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1, borderColor: colors.border },
})
