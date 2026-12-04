import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { me, posts } from '../src/data/mock-data'
import { useTheme } from '../src/theme/theme-provider'
import type { ThemeColors } from '../src/theme/colors'
import { UserAvatar } from '../src/components/user-avatar'

export default function ProfileScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const router = useRouter()
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.back}><Ionicons name="arrow-back" size={22} color={colors.navy} /></Pressable>
      <View style={styles.identity}><UserAvatar uri={me.avatar} size={82} /><Text style={styles.name}>{me.name}</Text><Text style={styles.handle}>{me.handle}</Text><Text style={styles.bio}>Dream bigger. Music · Travel · Good vibes.</Text></View>
      <View style={styles.stats}>{[['12', 'Posts'], ['1.2k', 'Followers'], ['348', 'Following']].map(([value, label]) => <View key={label} style={styles.stat}><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>)}</View>
      <Pressable accessibilityRole="button" style={styles.edit} onPress={() => Alert.alert('Edit profile', 'Profile editing is planned for a later build.')}><Text style={styles.editText}>Edit profile</Text></Pressable>
      <Text style={styles.section}>Your posts</Text>
      <View style={styles.grid}>{posts.filter((post) => post.type !== 'text').map((post) => <Image key={post.id} source={{ uri: post.type === 'video' ? post.poster : post.image }} contentFit="cover" style={styles.tile} />)}</View>
    </ScrollView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36 }, back: { width: 44, height: 44, alignItems: 'flex-start', justifyContent: 'center' }, identity: { alignItems: 'center', gap: 7, paddingTop: 8 }, name: { color: colors.navy, fontSize: 20, fontWeight: '800', marginTop: 4 }, handle: { color: colors.muted, fontSize: 13 }, bio: { color: colors.navy, fontSize: 13, marginTop: 6 }, stats: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 24, paddingVertical: 18, borderRadius: 18, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface }, stat: { flex: 1, alignItems: 'center', gap: 4 }, statValue: { color: colors.navy, fontSize: 16, fontWeight: '800' }, statLabel: { color: colors.muted, fontSize: 11 }, edit: { height: 44, backgroundColor: colors.coral, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 22 }, editText: { color: colors.surface, fontSize: 13, fontWeight: '700' }, section: { color: colors.navy, fontSize: 16, fontWeight: '700', marginTop: 25, marginBottom: 11 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, tile: { width: '31%', aspectRatio: 1, borderRadius: 12, backgroundColor: colors.subtle } })
