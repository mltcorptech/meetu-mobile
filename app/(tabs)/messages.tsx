import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { ConversationListRow } from '../../src/components/conversation-list-row'
import { conversations, messageRequests } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import { getMessagePalette } from '../../src/theme/message-palette'

export default function MessagesScreen() {
  const { colors: themeColors, colorScheme } = useTheme()
  const colors = getMessagePalette(colorScheme, themeColors)
  const styles = createStyles(colors)
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread' | 'Groups'>('All')
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const matchingConversations = conversations.filter((conversation) => {
    const searchableText = conversation.isGroup
      ? `${conversation.name} ${conversation.participants.map(({ name, handle }) => `${name} ${handle}`).join(' ')} ${conversation.preview}`
      : `${conversation.user.name} ${conversation.user.handle} ${conversation.preview}`
    const matchesSearch = searchableText.toLocaleLowerCase().includes(normalizedQuery)
    const matchesFilter = activeFilter === 'All'
      || (activeFilter === 'Unread' && conversation.unread > 0)
      || (activeFilter === 'Groups' && conversation.isGroup)
    return matchesSearch && matchesFilter
  })
  const visibleConversations = matchingConversations
  const emptyTitle = normalizedQuery
    ? 'No conversations found'
    : activeFilter === 'Groups'
      ? 'No group conversations yet'
      : activeFilter === 'Unread'
        ? 'You’re all caught up'
        : 'No conversations yet'
  const emptyDescription = normalizedQuery
    ? 'Try another name, handle, or message keyword.'
    : activeFilter === 'Groups'
      ? 'Group conversations will appear here when you’re added to one.'
      : activeFilter === 'Unread'
        ? 'Unread conversations will appear here.'
        : 'Start a conversation and it will appear here.'

  const openFilter = (filter: 'All' | 'Unread' | 'Groups' | 'Requests') => {
    if (filter === 'Requests') {
      router.push('/message-requests')
      return
    }
    setActiveFilter(filter)
  }

  const filters = [
    { label: 'All' as const, count: undefined },
    { label: 'Unread' as const, count: conversations.reduce((total, conversation) => total + conversation.unread, 0) },
    { label: 'Groups' as const, count: undefined },
    { label: 'Requests' as const, count: messageRequests.length },
  ]

  return (
    <View style={styles.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Messages</Text>
          <View style={styles.headerActions} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <View style={styles.headerAction}>
              <Ionicons name="create-outline" size={21} color={colors.primary} />
            </View>
            <View style={styles.headerAction}>
              <Ionicons name="notifications-outline" size={21} color={colors.primary} />
            </View>
            <View style={styles.headerAction}>
              <Ionicons name="search-outline" size={21} color={colors.primary} />
            </View>
          </View>
        </View>

        <View style={styles.search}>
          <Ionicons name="search-outline" size={20} color={colors.muted} />
          <TextInput
            placeholder="Search conversations…"
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
            accessibilityLabel="Search conversations"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clearSearch}
            >
              <Ionicons name="close-circle" size={19} color={colors.muted} />
            </Pressable>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {filters.map(({ label, count }) => {
            const selected = label === activeFilter
            return (
              <Pressable
                key={label}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={count ? `${label}, ${count}` : label}
                onPress={() => openFilter(label)}
                style={({ pressed }) => [styles.filter, selected && styles.filterSelected, pressed && styles.pressed]}
              >
                <Text style={[styles.filterText, selected && styles.filterTextSelected]}>{label}</Text>
                {!!count && <Text style={[styles.filterCount, selected && styles.filterCountSelected]}>{count}</Text>}
              </Pressable>
            )
          })}
        </ScrollView>

        {visibleConversations.length > 0 ? (
          <View style={styles.rows}>
            {visibleConversations.map((conversation) => (
              <ConversationListRow
                key={conversation.id}
                conversation={conversation}
                colors={colors}
                onPress={() => router.push({ pathname: '/conversation', params: { conversationId: conversation.id } })}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}><Ionicons name="chatbubble-ellipses-outline" size={22} color={colors.muted} /></View>
            <Text style={styles.emptyTitle}>{emptyTitle}</Text>
            <Text style={styles.emptyText}>{emptyDescription}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const createStyles = (colors: ReturnType<typeof getMessagePalette>) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 12, paddingBottom: 20 },
  header: { minHeight: 54, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 },
  title: { flex: 1, color: colors.primary, fontSize: 30, fontWeight: '800', letterSpacing: -0.7 },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  headerAction: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  search: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 18, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.surface },
  searchInput: { flex: 1, minWidth: 0, height: 50, color: colors.text, fontSize: 16 },
  clearSearch: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', gap: 8, paddingHorizontal: 18, paddingVertical: 16 },
  filter: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
  filterSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  filterTextSelected: { color: colors.surface },
  filterCount: { minWidth: 20, color: colors.muted, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  filterCountSelected: { color: colors.surface },
  rows: { backgroundColor: colors.surface },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 37, paddingBottom: 32, marginHorizontal: 18, borderRadius: 18, backgroundColor: colors.surface },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginTop: 12 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6 },
})
