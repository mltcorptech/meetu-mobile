import { Pressable, StyleSheet, View } from 'react-native'
import { useRouter } from 'expo-router'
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
      <Pressable accessibilityRole="button" accessibilityLabel="Open your profile" hitSlop={8} onPress={() => router.push('/profile')}>
        <UserAvatar uri={me.avatar} size={40} />
      </Pressable>
      <MeetULogo />
      <View style={{ width: 40 }} />
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  header: { height: 54, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, backgroundColor: colors.background },
})
