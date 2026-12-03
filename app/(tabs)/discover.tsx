import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { posts, stories } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import type { ThemeColors } from '../../src/theme/colors'
import { UserAvatar } from '../../src/components/user-avatar'

const topics = ['For you', 'Trending', 'Photography', 'Travel', 'Music']

export default function DiscoverScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const [query, setQuery] = useState('')
  const [followed, setFollowed] = useState<string[]>([])
  const [activeTopic, setActiveTopic] = useState('For you')
  const filteredPeople = useMemo(() => stories.filter((person) => `${person.name} ${person.handle}`.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Discover</Text>
      <Text style={styles.subtitle}>Find your people and your next inspiration.</Text>
      <View style={styles.search}><Ionicons name="search" size={18} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Search people, posts, hashtags" placeholderTextColor={colors.muted} style={styles.searchInput} returnKeyType="search" accessibilityLabel="Search people, posts, or hashtags" /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicRow}>{topics.map((topic) => <Pressable key={topic} onPress={() => setActiveTopic(topic)} style={[styles.topic, activeTopic === topic && styles.topicActive]}><Text style={[styles.topicText, activeTopic === topic && styles.topicTextActive]}>{topic}</Text></Pressable>)}</ScrollView>
      <View style={styles.sectionHead}><Text style={styles.section}>People to know</Text><Text style={styles.seeAll}>See all</Text></View>
      {filteredPeople.length ? filteredPeople.slice(0, 4).map((person) => <View key={person.id} style={styles.person}><UserAvatar uri={person.avatar} size={46} /><View style={styles.personInfo}><Text style={styles.personName}>{person.name}</Text><Text style={styles.handle}>{person.handle}</Text></View><Pressable accessibilityRole="button" accessibilityLabel={followed.includes(person.id) ? `Unfollow ${person.name}` : `Follow ${person.name}`} onPress={() => setFollowed((current) => current.includes(person.id) ? current.filter((id) => id !== person.id) : [...current, person.id])} style={[styles.follow, followed.includes(person.id) && styles.following]}><Text style={[styles.followText, followed.includes(person.id) && styles.followingText]}>{followed.includes(person.id) ? 'Following' : 'Follow'}</Text></Pressable></View>) : <Text style={styles.noResults}>No people found. Try another search.</Text>}
      <View style={[styles.sectionHead, { marginTop: 22 }]}><Text style={styles.section}>A little inspiration</Text><Ionicons name="sparkles-outline" size={17} color={colors.coral} /></View>
      <View style={styles.grid}>{posts.map((post, index) => <Pressable key={post.id} accessibilityRole="button" accessibilityLabel={`Post by ${post.author.name}`} style={[styles.tile, index === 0 && styles.tileTall]}><Image source={{ uri: post.image }} contentFit="cover" style={styles.tileImage} /><View style={styles.tileLabel}><Text numberOfLines={1} style={styles.tileText}>{post.author.name}</Text></View></Pressable>)}<Pressable style={styles.tile}><Image source={{ uri: stories[2].avatar }} contentFit="cover" style={styles.tileImage} /><View style={styles.tileLabel}><Text style={styles.tileText}>People & places</Text></View></Pressable></View>
    </ScrollView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 19, paddingTop: 18, paddingBottom: 24 }, title: { color: colors.navy, fontSize: 27, fontWeight: '800', letterSpacing: -0.8 }, subtitle: { color: colors.muted, fontSize: 13, marginTop: 5 }, search: { height: 48, borderRadius: 14, backgroundColor: colors.subtle, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, gap: 9, marginTop: 20 }, searchInput: { flex: 1, color: colors.navy, fontSize: 14, paddingVertical: 0 }, topicRow: { gap: 8, paddingVertical: 16 }, topic: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line }, topicActive: { backgroundColor: colors.coralSoft, borderColor: colors.coralSoft }, topicText: { color: colors.muted, fontSize: 12, fontWeight: '600' }, topicTextActive: { color: colors.coral }, sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }, section: { color: colors.navy, fontSize: 16, fontWeight: '700' }, seeAll: { color: colors.coral, fontSize: 12, fontWeight: '600' }, person: { minHeight: 61, flexDirection: 'row', alignItems: 'center', gap: 10 }, personInfo: { flex: 1, gap: 3 }, personName: { color: colors.navy, fontSize: 13, fontWeight: '700' }, handle: { color: colors.muted, fontSize: 11 }, follow: { minHeight: 36, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 19, backgroundColor: colors.coral }, followText: { color: colors.surface, fontSize: 12, fontWeight: '700' }, following: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line }, followingText: { color: colors.navy }, noResults: { color: colors.muted, fontSize: 13, paddingVertical: 15 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, tile: { width: '48%', height: 150, flexGrow: 1, borderRadius: 14, overflow: 'hidden', backgroundColor: colors.subtle }, tileTall: { height: 190 }, tileImage: { width: '100%', height: '100%' }, tileLabel: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(32,43,64,0.55)', paddingHorizontal: 9, paddingVertical: 8 }, tileText: { color: colors.surface, fontSize: 12, fontWeight: '700' } })
