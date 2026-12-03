import { Image } from 'expo-image'
import { StyleSheet, View } from 'react-native'
import { useTheme } from '../theme/theme-provider'
import type { ThemeColors } from '../theme/colors'

type UserAvatarProps = { uri: string; size?: number; ring?: boolean; seen?: boolean }

export function UserAvatar({ uri, size = 42, ring = false, seen = false }: UserAvatarProps) {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  return (
    <View style={[styles.frame, ring && { borderColor: seen ? colors.line : colors.coral, padding: 2 }, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image source={{ uri }} contentFit="cover" transition={160} style={{ width: '100%', height: '100%', borderRadius: size / 2 }} />
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ frame: { borderWidth: 1, borderColor: 'transparent', overflow: 'hidden', backgroundColor: colors.subtle } })
