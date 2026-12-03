import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useRef, useState, type ComponentRef } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { ConversationListRow } from '../../src/components/conversation-list-row'
import { conversations } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import { getMessagePalette } from '../../src/theme/message-palette'

export default function MessagesScreen() {
  const { colors: themeColors, colorScheme } = useTheme()
  const colors = getMessagePalette(colorScheme, themeColors)
  const styles = createStyles(colors)
  const router = useRouter()
  const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const visibleConversations = conversations.filter(({ user, preview }) =>
    `${user.name} ${user.handle} ${preview}`.toLocaleLowerCase().includes(normalizedQuery),
  )

  const emptyTitle = normalizedQuery ? 'No conversations found' : 'No conversations yet'
  const emptyDescription = normalizedQuery
    ? 'Try another name, handle, or message keyword.'
    : 'Start a conversation and it will appear here.'

  const openSearch = () => {
    setSearchOpen(true)
    requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  const closeSearch = () => {
    searchInputRef.current?.blur()
    setSearchQuery('')
    setSearchOpen(false)
  }

  return (
    <View style={styles.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        {searchOpen ? (
          <View style={styles.searchHeader}>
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
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close search"
              onPress={closeSearch}
              style={({ pressed }) => [styles.headerAction, pressed && styles.pressed]}
            >
              <Ionicons name="close" size={23} color={colors.primary} />
            </Pressable>
          </View>
        ) : (
          <View style={styles.header}>
            <Text style={styles.title}>Messages</Text>
            <View style={styles.headerActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Search conversations"
                accessibilityHint="Opens conversation search"
                onPress={openSearch}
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
        )}

        <Text style={styles.section}>Recent</Text>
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
  searchHeader: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 18, marginBottom: 14 },
  search: { flex: 1, minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.surface },
  searchInput: { flex: 1, minWidth: 0, height: 50, color: colors.text, fontSize: 16 },
  clearSearch: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  section: { color: colors.text, fontSize: 16, fontWeight: '700', paddingHorizontal: 20, marginTop: 19, marginBottom: 8 },
  rows: { backgroundColor: colors.surface },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 37, paddingBottom: 32, backgroundColor: colors.surface },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginTop: 12 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6 },
})
