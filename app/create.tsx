import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useTheme } from '../src/theme/theme-provider'
import type { ThemeColors } from '../src/theme/colors'

const choices = [
  { type: 'post', icon: 'images-outline' as const, title: 'Create a post', detail: 'Share photos, thoughts, or updates.' },
  { type: 'story', icon: 'add-circle-outline' as const, title: 'Create a story', detail: 'Share a moment that disappears tomorrow.' },
]

export default function CreateScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const router = useRouter()
  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to Home" onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={20} color={colors.navy} />
      </Pressable>
      <Text style={styles.eyebrow}>A moment worth sharing</Text>
      <Text style={styles.title}>Create something</Text>
      <Text style={styles.subtitle}>Choose how you want to show up today.</Text>
      <View style={styles.choices}>{choices.map((choice) => <Pressable key={choice.type} accessibilityRole="button" onPress={() => router.push({ pathname: '/compose', params: { type: choice.type } })} style={styles.choice}><View style={styles.icon}><Ionicons name={choice.icon} size={26} color={colors.coral} /></View><View style={styles.choiceText}><Text style={styles.choiceTitle}>{choice.title}</Text><Text style={styles.choiceDetail}>{choice.detail}</Text></View><Ionicons name="chevron-forward" size={20} color={colors.muted} /></Pressable>)}</View>
      <View style={styles.note}><Ionicons name="heart-outline" size={17} color={colors.coral} /><Text style={styles.noteText}>Your corner of the internet, your way.</Text></View>
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 22, paddingTop: 20 }, backButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, marginBottom: 16 }, eyebrow: { color: colors.coral, fontSize: 12, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' }, title: { color: colors.navy, fontSize: 28, fontWeight: '800', letterSpacing: -0.8, marginTop: 8 }, subtitle: { color: colors.muted, fontSize: 14, marginTop: 7 }, choices: { gap: 12, marginTop: 31 }, choice: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 15, paddingVertical: 17, minHeight: 91 }, icon: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.coralSoft, alignItems: 'center', justifyContent: 'center' }, choiceText: { flex: 1, gap: 5 }, choiceTitle: { color: colors.navy, fontSize: 15, fontWeight: '700' }, choiceDetail: { color: colors.muted, fontSize: 12, lineHeight: 17 }, note: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 22 }, noteText: { color: colors.muted, fontSize: 12 } })
