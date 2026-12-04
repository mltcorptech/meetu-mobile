import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { PostCard } from '../../src/components/post-card'
import { UserAvatar } from '../../src/components/user-avatar'
import { posts, stories } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import type { ThemeColors } from '../../src/theme/colors'

const tabs = ['For You', 'Trending', 'People', 'Hashtags', 'Topics'] as const
const trends = [
  { tag: '#SouthAfrica', count: '245K posts', image: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=480&q=80' },
  { tag: '#GoodVibes', count: '189K posts', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=480&q=80' },
  { tag: '#Tech', count: '112K posts', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=480&q=80' },
  { tag: '#Music', count: '97K posts', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=480&q=80' },
]
const categories = [
  { label: 'Music', icon: 'musical-notes-outline' as const, image: trends[1].image },
  { label: 'Sports', icon: 'basketball-outline' as const, image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=600&q=80' },
  { label: 'Technology', icon: 'laptop-outline' as const, image: trends[2].image },
  { label: 'Travel', icon: 'airplane-outline' as const, image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80' },
  { label: 'Education', icon: 'school-outline' as const, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80' },
  { label: 'Lifestyle', icon: 'heart-outline' as const, image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80' },
]

export default function DiscoverScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('For You')
  const [followed, setFollowed] = useState<string[]>([])
  const [dismissed, setDismissed] = useState<string[]>([])
  const normalizedQuery = query.trim().toLowerCase()
  const matchingPeople = useMemo(() => stories.filter((person) => !dismissed.includes(person.id) && `${person.name} ${person.handle}`.toLowerCase().includes(normalizedQuery)), [dismissed, normalizedQuery])
  const matchingPosts = useMemo(() => posts.filter((post) => `${post.author.name} ${post.caption} ${post.location ?? ''}`.toLowerCase().includes(normalizedQuery)), [normalizedQuery])
  const matchingTrends = useMemo(() => trends.filter((trend) => trend.tag.toLowerCase().includes(normalizedQuery)), [normalizedQuery])
  const matchingCategories = useMemo(() => categories.filter((category) => category.label.toLowerCase().includes(normalizedQuery)), [normalizedQuery])
  const hasSearch = normalizedQuery.length > 0

  const sectionTitle = (title: string, action?: string) => (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && <Pressable accessibilityRole="button" accessibilityLabel={`${action} ${title}`} hitSlop={8} onPress={() => setActiveTab(title.includes('People') ? 'People' : title.includes('Hashtag') || title.includes('Trending') ? 'Trending' : title.includes('Categor') || title.includes('Topic') ? 'Topics' : 'Trending')}><Text style={styles.seeAll}>{action} <Ionicons name="chevron-forward" size={12} color={colors.muted} /></Text></Pressable>}
    </View>
  )

  const renderPeople = (people = matchingPeople) => people.length ? (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.peopleRail}>
      {people.map((person) => (
        <View key={person.id} style={styles.personCard}>
          <Pressable accessibilityRole="button" accessibilityLabel={`Dismiss ${person.name}`} onPress={() => setDismissed((current) => [...current, person.id])} style={styles.dismiss} hitSlop={8}>
            <Ionicons name="close" size={18} color={colors.muted} />
          </Pressable>
          <UserAvatar uri={person.avatar} size={78} />
          <Text numberOfLines={1} style={styles.personName}>{person.name}</Text>
          <Text numberOfLines={1} style={styles.personHandle}>{person.handle}</Text>
          <Pressable accessibilityRole="button" accessibilityState={{ selected: followed.includes(person.id) }} accessibilityLabel={`${followed.includes(person.id) ? 'Unfollow' : 'Follow'} ${person.name}`} onPress={() => setFollowed((current) => current.includes(person.id) ? current.filter((id) => id !== person.id) : [...current, person.id])} style={[styles.followButton, followed.includes(person.id) && styles.followingButton]}>
            <Text style={[styles.followText, followed.includes(person.id) && styles.followingText]}>{followed.includes(person.id) ? 'Following' : 'Follow'}</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  ) : <Text style={styles.emptyText}>No people found. Try another search.</Text>

  const renderTrends = (items = matchingTrends) => items.length ? (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.trendRail}>
      {items.map((trend) => (
        <Pressable accessibilityRole="button" accessibilityLabel={`Search ${trend.tag}, ${trend.count}`} key={trend.tag} onPress={() => { setQuery(trend.tag.slice(1)); setActiveTab('Hashtags') }} style={styles.trendCard}>
          <Image source={{ uri: trend.image }} contentFit="cover" style={styles.trendImage} />
          <View style={styles.imageShade} />
          <View style={styles.trendCopy}><Text style={styles.trendTag}>{trend.tag}</Text><Text style={styles.trendCount}>{trend.count}</Text></View>
        </Pressable>
      ))}
    </ScrollView>
  ) : <Text style={styles.emptyText}>No trending hashtags match that search.</Text>

  const renderCategories = (items = categories) => (
    <View style={styles.categoryGrid}>
      {items.map((category) => (
        <Pressable accessibilityRole="button" accessibilityLabel={`Explore ${category.label}`} key={category.label} onPress={() => { setQuery(category.label); setActiveTab('Topics') }} style={styles.categoryCard}>
          <Image source={{ uri: category.image }} contentFit="cover" style={styles.categoryImage} />
          <View style={styles.imageShade} />
          <View style={styles.categoryLabel}><Ionicons name={category.icon} size={20} color="#FFFFFF" /><Text style={styles.categoryText}>{category.label}</Text></View>
        </Pressable>
      ))}
    </View>
  )

  const renderPosts = (items = matchingPosts) => items.length ? items.map((post) => <PostCard key={post.id} post={post} />) : <Text style={styles.emptyText}>No posts found. Try another search.</Text>

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Discover</Text>
      <View style={styles.search}>
        <Ionicons name="search" size={20} color={colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search people, posts, hashtags..." placeholderTextColor={colors.muted} style={styles.searchInput} returnKeyType="search" accessibilityLabel="Search people, posts, hashtags, or topics" />
        {!!query && <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={8} onPress={() => setQuery('')}><Ionicons name="close-circle" size={18} color={colors.muted} /></Pressable>}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRail} accessibilityLabel="Discover filters">
        {tabs.map((tab) => <Pressable accessibilityRole="button" accessibilityState={{ selected: activeTab === tab }} key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.activeTab]}><Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text></Pressable>)}
      </ScrollView>

      {hasSearch ? (
        <View>
          <Text style={styles.resultSummary}>Search results for “{query.trim()}”</Text>
          {(activeTab === 'For You' || activeTab === 'People') && <>{sectionTitle('People', 'See all')}{renderPeople()}</>}
          {(activeTab === 'For You' || activeTab === 'Trending' || activeTab === 'Hashtags') && <>{sectionTitle('Hashtags', 'See all')}{renderTrends()}</>}
          {(activeTab === 'For You' || activeTab === 'Topics') && <>{sectionTitle('Topics')}{matchingCategories.length ? renderCategories(matchingCategories) : <Text style={styles.emptyText}>No topics found. Try another search.</Text>}</>}
          {(activeTab === 'For You' || activeTab === 'Trending') && <>{sectionTitle('Posts', 'See all')}{renderPosts()}</>}
        </View>
      ) : (
        <>
          {(activeTab === 'For You' || activeTab === 'Trending' || activeTab === 'Hashtags') && <>{sectionTitle(activeTab === 'Hashtags' ? 'Trending Hashtags' : 'Trending Topics', 'See all')}{renderTrends(trends)}</>}
          {(activeTab === 'For You' || activeTab === 'People') && <>{sectionTitle('Suggested People', 'See all')}{renderPeople(matchingPeople)}</>}
          {(activeTab === 'For You' || activeTab === 'Topics') && <>{sectionTitle('Explore Categories', 'See all')}{renderCategories()}</>}
          {(activeTab === 'For You' || activeTab === 'Trending') && <>{sectionTitle('Popular Posts', 'See all')}{renderPosts()}</>}
        </>
      )}
      <View style={styles.bottomSpace} />
    </ScrollView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.navy, fontSize: 30, fontWeight: '800', letterSpacing: -0.8, marginHorizontal: 20, marginBottom: 16 },
  search: { minHeight: 50, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, gap: 10, marginHorizontal: 16, marginBottom: 14 },
  searchInput: { flex: 1, color: colors.navy, fontSize: 16, paddingVertical: 0 },
  tabRail: { paddingHorizontal: 16, gap: 8, paddingBottom: 16 },
  tab: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 14, backgroundColor: colors.subtle },
  activeTab: { backgroundColor: colors.navy },
  tabText: { color: colors.navy, fontSize: 14, fontWeight: '600' },
  activeTabText: { color: colors.surface },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 10, marginBottom: 12 },
  sectionTitle: { color: colors.navy, fontSize: 19, fontWeight: '800', letterSpacing: -0.35 },
  seeAll: { color: colors.navy, fontSize: 13, fontWeight: '500' },
  trendRail: { paddingHorizontal: 16, gap: 10, paddingBottom: 6 },
  trendCard: { width: 156, height: 164, borderRadius: 18, overflow: 'hidden', backgroundColor: colors.subtle },
  trendImage: { width: '100%', height: '100%' },
  imageShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.32)' },
  trendCopy: { position: 'absolute', left: 13, right: 8, bottom: 12 },
  trendTag: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  trendCount: { color: '#FFFFFF', fontSize: 12, marginTop: 2 },
  peopleRail: { paddingHorizontal: 16, gap: 10, paddingBottom: 6 },
  personCard: { width: 156, minHeight: 207, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, paddingTop: 17, paddingBottom: 12, backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.line },
  dismiss: { position: 'absolute', top: 8, right: 9, width: 30, height: 30, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  personName: { color: colors.navy, fontSize: 14, fontWeight: '700', marginTop: 9, maxWidth: '100%' },
  personHandle: { color: colors.muted, fontSize: 12, marginTop: 3, marginBottom: 11, maxWidth: '100%' },
  followButton: { minHeight: 42, width: '100%', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.navy, borderRadius: 22 },
  followingButton: { backgroundColor: colors.subtle, borderWidth: 1, borderColor: colors.line },
  followText: { color: colors.surface, fontSize: 14, fontWeight: '700' },
  followingText: { color: colors.navy },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 10 },
  categoryCard: { width: '48%', flexGrow: 1, height: 112, borderRadius: 16, overflow: 'hidden', backgroundColor: colors.subtle },
  categoryImage: { width: '100%', height: '100%' },
  categoryLabel: { position: 'absolute', left: 13, bottom: 12, gap: 5 },
  categoryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  resultSummary: { color: colors.muted, fontSize: 13, marginHorizontal: 20, marginBottom: 4 },
  emptyText: { color: colors.muted, fontSize: 14, lineHeight: 21, paddingHorizontal: 20, paddingVertical: 14 },
  bottomSpace: { height: 12 },
})
