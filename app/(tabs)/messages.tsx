import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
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
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()

  const closeSearch = () => {
    setIsSearchOpen(false)
    Keyboard.dismiss()
  }
  const visibleConversations = conversations.filter((conversation) => {
    const searchableText = conversation.isGroup
      ? `${conversation.name} ${conversation.participants.map(({ name, handle }) => `${name} ${handle}`).join(' ')} ${conversation.preview}`
      : `${conversation.user.name} ${conversation.user.handle} ${conversation.preview}`
    return searchableText.toLocaleLowerCase().includes(normalizedQuery)
  })
  const emptyTitle = normalizedQuery ? 'No conversations found' : 'No conversations yet'
  const emptyDescription = normalizedQuery
    ? 'Try another name, handle, or message keyword.'
    : 'Start a conversation and it will appear here.'

  return (
    <View style={styles.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <View style={[styles.header, isSearchOpen && styles.searchHeader]}>
          {isSearchOpen ? (
            <View style={styles.search}>
              <Ionicons name="search-outline" size={20} color={colors.muted} />
              <TextInput
                autoFocus
                placeholder="Search conversations…"
                placeholderTextColor={colors.muted}
                style={styles.searchInput}
                accessibilityLabel="Search conversations"
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={closeSearch}
                returnKeyType="search"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={normalizedQuery ? 'Search conversations' : 'Close search'}
                onPress={closeSearch}
                style={styles.searchAction}
              >
                <Text style={styles.searchActionText}>{normalizedQuery ? 'Search' : 'Close'}</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={styles.title}>Messages</Text>
              <View style={styles.headerActions}>
                <View style={styles.headerAction}>
                  <Ionicons name="create-outline" size={21} color={colors.primary} />
                </View>
                <View style={styles.headerAction}>
                  <Ionicons name="notifications-outline" size={21} color={colors.primary} />
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Search conversations"
                  onPress={() => setIsSearchOpen(true)}
                  style={styles.headerAction}
                >
                  <Ionicons name="search-outline" size={21} color={colors.primary} />
                </Pressable>
              </View>
            </>
          )}
        </View>

        {isSearchOpen && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close search"
            onPress={closeSearch}
            style={styles.dismissSearchOverlay}
          />
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Message requests, ${messageRequests.length}`}
          onPress={() => router.push('/message-requests')}
          style={({ pressed }) => [styles.requestsEntry, pressed && styles.pressed]}
        >
          <View style={styles.requestsCopy}>
            <Text style={styles.requestsTitle}>Message requests</Text>
            <Text style={styles.requestsDescription}>Messages from people you don’t follow</Text>
          </View>
          <View style={styles.requestsTrailing}>
            {!!messageRequests.length && (
              <Text style={styles.requestsCount}>{messageRequests.length}</Text>
            )}
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </View>
        </Pressable>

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
  searchHeader: { position: 'relative', zIndex: 3, paddingHorizontal: 18 },
  title: { flex: 1, color: colors.primary, fontSize: 30, fontWeight: '800', letterSpacing: -0.7 },
  dismissSearchOverlay: { position: 'absolute', top: 70, right: 0, bottom: 0, left: 0, zIndex: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  headerAction: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  search: { flex: 1, minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.surface },
  searchInput: { flex: 1, minWidth: 0, height: 50, color: colors.text, fontSize: 16 },
  searchAction: { minWidth: 54, height: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  searchActionText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  requestsEntry: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 18, marginTop: 14, marginBottom: 16, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16, backgroundColor: colors.surface },
  requestsCopy: { flex: 1, gap: 3 },
  requestsTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
  requestsDescription: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  requestsTrailing: { flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 12 },
  requestsCount: { minWidth: 22, color: colors.surface, backgroundColor: colors.primary, borderRadius: 11, paddingHorizontal: 6, paddingVertical: 3, fontSize: 12, fontWeight: '700', textAlign: 'center', overflow: 'hidden' },
  rows: { backgroundColor: colors.surface },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 37, paddingBottom: 32, marginHorizontal: 18, borderRadius: 18, backgroundColor: colors.surface },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginTop: 12 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6 },
})
