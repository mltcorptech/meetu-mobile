import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useRef, useState, type ComponentRef } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { ConversationListRow } from '../../src/components/conversation-list-row'
import { conversations, messageRequests } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import { getMessagePalette } from '../../src/theme/message-palette'

type InboxFilter = 'all' | 'unread' | 'groups'

const filters: { id: InboxFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'groups', label: 'Groups' },
]

export default function MessagesScreen() {
  const { colors: themeColors, colorScheme } = useTheme()
  const colors = getMessagePalette(colorScheme, themeColors)
  const styles = createStyles(colors)
  const router = useRouter()
  const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<InboxFilter>('all')
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const matchingConversations = conversations.filter(({ user, preview }) =>
    `${user.name} ${user.handle} ${preview}`.toLocaleLowerCase().includes(normalizedQuery),
  )
  const visibleConversations = activeFilter === 'unread'
    ? matchingConversations.filter((conversation) => conversation.unread > 0)
    : activeFilter === 'groups'
      ? []
      : matchingConversations

  const emptyTitle = normalizedQuery
    ? 'No conversations found'
    : activeFilter === 'groups'
      ? 'No group conversations yet'
      : 'You’re all caught up'
  const emptyDescription = normalizedQuery
    ? 'Try another name, handle, or message keyword.'
    : activeFilter === 'groups'
      ? 'Group conversations will appear here when you join one.'
      : 'Unread conversations will appear here.'

  return (
    <View style={styles.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Messages</Text>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Search conversations"
              accessibilityHint="Focuses the conversation search field"
              onPress={() => searchInputRef.current?.focus()}
              style={({ pressed }) => [styles.headerAction, pressed && styles.pressed]}
            >
              <Ionicons name="search-outline" size={22} color={colors.primary} />
            </Pressable>
            <View accessible accessibilityRole="image" accessibilityLabel="Activity, unread indicator; screen not available yet" style={styles.activityAction}>
              <Ionicons name="notifications-outline" size={22} color={colors.primary} />
              <View style={styles.activityBadge} />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Start a new message"
              onPress={() => router.push({ pathname: '/compose', params: { type: 'message' } })}
              style={({ pressed }) => [styles.newMessage, pressed && styles.pressed]}
            >
              <Ionicons name="create-outline" size={21} color={colors.surface} />
            </Pressable>
          </View>
        </View>

        <View style={styles.search}>
          <Ionicons name="search" size={20} color={colors.muted} />
          <TextInput
            ref={searchInputRef}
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
          {filters.map((filter) => {
            const selected = activeFilter === filter.id
            return (
              <Pressable
                key={filter.id}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => setActiveFilter(filter.id)}
                style={({ pressed }) => [styles.filter, selected ? styles.selectedFilter : styles.unselectedFilter, pressed && styles.pressed]}
              >
                <Text style={[styles.filterText, selected ? styles.selectedFilterText : styles.unselectedFilterText]}>{filter.label}</Text>
              </Pressable>
            )
          })}
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Open message requests, ${messageRequests.length} new`}
          style={({ pressed }) => [styles.requests, pressed && styles.pressed]}
          onPress={() => router.push('/message-requests')}
        >
          <View style={styles.requestIcon}>
            <Ionicons name="mail-unread-outline" size={19} color={colors.primary} />
          </View>
          <View style={styles.requestCopy}>
            <Text style={styles.name}>Message requests</Text>
            <Text style={styles.preview}>A quieter place for new conversations</Text>
          </View>
          <View style={styles.requestCount}><Text style={styles.requestCountText}>{messageRequests.length}</Text></View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </Pressable>

        <Text style={styles.section}>{activeFilter === 'all' ? 'Recent' : filters.find((filter) => filter.id === activeFilter)?.label}</Text>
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
  header: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 },
  title: { flex: 1, color: colors.primary, fontSize: 30, fontWeight: '800', letterSpacing: -0.7 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  headerAction: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  activityAction: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  activityBadge: { position: 'absolute', top: 8, right: 8, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.background },
  newMessage: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  search: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 18, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.surface },
  searchInput: { flex: 1, minWidth: 0, height: 50, color: colors.text, fontSize: 16 },
  clearSearch: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', gap: 9, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 7 },
  filter: { minHeight: 42, minWidth: 76, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 17, borderRadius: 22 },
  selectedFilter: { backgroundColor: colors.primary },
  unselectedFilter: { backgroundColor: colors.surface },
  filterText: { fontSize: 14, fontWeight: '700' },
  selectedFilterText: { color: colors.surface },
  unselectedFilterText: { color: colors.text },
  requests: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 11, marginHorizontal: 18, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  requestIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' },
  requestCopy: { flex: 1, gap: 4 },
  name: { color: colors.text, fontSize: 15, fontWeight: '700' },
  preview: { color: colors.muted, fontSize: 13 },
  requestCount: { minWidth: 24, height: 24, paddingHorizontal: 7, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  requestCountText: { color: colors.surface, fontSize: 12, fontWeight: '700' },
  section: { color: colors.text, fontSize: 16, fontWeight: '700', paddingHorizontal: 20, marginTop: 19, marginBottom: 8 },
  rows: { backgroundColor: colors.surface },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 37, paddingBottom: 32, backgroundColor: colors.surface },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginTop: 12 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6 },
})
