import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { MessageBubble } from '../src/components/message-bubble'
import { UserAvatar } from '../src/components/user-avatar'
import { conversationMessages, conversations, type ConversationMessage } from '../src/data/mock-data'
import { getMessagePalette } from '../src/theme/message-palette'
import { useTheme } from '../src/theme/theme-provider'

export default function ConversationScreen() {
  const { conversationId } = useLocalSearchParams<{ conversationId?: string }>()
  const { colors: themeColors, colorScheme } = useTheme()
  const colors = getMessagePalette(colorScheme, themeColors)
  const styles = createStyles(colors)
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const conversation = conversations.find((item) => item.id === conversationId) ?? conversations[0]
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null)
  const [messages, setMessages] = useState<ConversationMessage[]>(() => conversationMessages[conversation.id] ?? [])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    setMessages(conversationMessages[conversation.id] ?? [])
    setDraft('')
  }, [conversation.id])

  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }))
    return () => cancelAnimationFrame(frame)
  }, [conversation.id, messages.length])

  const sendMessage = () => {
    const text = draft.trim()
    if (!text) return
    setMessages((current) => [...current, {
      id: `local-${Date.now()}`,
      text,
      time: 'Now',
      direction: 'outgoing',
      status: 'sent',
    }])
    setDraft('')
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back to Messages" onPress={() => router.back()} style={({ pressed }) => [styles.headerButton, pressed && styles.pressed]}>
          <Ionicons name="arrow-back" size={23} color={colors.primary} />
        </Pressable>
        <UserAvatar uri={conversation.user.avatar} size={48} />
        <View style={styles.headerCopy}>
          <Text numberOfLines={1} style={styles.personName}>{conversation.user.name}</Text>
          <Text numberOfLines={1} style={styles.handle}>{conversation.user.handle}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="More conversation options"
          onPress={() => Alert.alert('Conversation options', 'Profile, mute, report, and block controls are not available in this prototype.')}
          style={({ pressed }) => [styles.headerButton, pressed && styles.pressed]}
        >
          <Ionicons name="ellipsis-horizontal" size={22} color={colors.primary} />
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.history}
        contentContainerStyle={styles.historyContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.datePill}><Text style={styles.dateText}>Today, {messages[0]?.time ?? 'now'}</Text></View>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} avatarUri={conversation.user.avatar} colors={colors} />
        ))}
      </ScrollView>

      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add an attachment"
          onPress={() => Alert.alert('Attachments', 'Photo and post sharing are planned for a later phase.')}
          style={({ pressed }) => [styles.attachmentButton, pressed && styles.pressed]}
        >
          <Ionicons name="add" size={25} color={colors.primary} />
        </Pressable>
        <TextInput
          accessibilityLabel={`Message ${conversation.user.name}`}
          value={draft}
          onChangeText={setDraft}
          placeholder="Type a message…"
          placeholderTextColor={colors.muted}
          style={styles.messageInput}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send message"
          accessibilityState={{ disabled: !draft.trim() }}
          disabled={!draft.trim()}
          onPress={sendMessage}
          style={({ pressed }) => [styles.sendButton, !draft.trim() && styles.disabledSend, pressed && styles.pressed]}
        >
          <Ionicons name="paper-plane" size={19} color={colors.surface} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

const createStyles = (colors: ReturnType<typeof getMessagePalette>) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line, backgroundColor: colors.surface },
  headerButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  headerCopy: { flex: 1, minWidth: 0, gap: 3 },
  personName: { color: colors.text, fontSize: 16, fontWeight: '700' },
  handle: { color: colors.muted, fontSize: 13 },
  history: { flex: 1 },
  historyContent: { flexGrow: 1, paddingHorizontal: 14, paddingTop: 18, paddingBottom: 14 },
  datePill: { alignSelf: 'center', paddingHorizontal: 13, paddingVertical: 6, borderRadius: 16, backgroundColor: colors.subtle, marginBottom: 23 },
  dateText: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 14, paddingTop: 11, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, backgroundColor: colors.surface },
  attachmentButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.subtle },
  messageInput: { flex: 1, minWidth: 0, minHeight: 48, paddingHorizontal: 16, borderRadius: 25, backgroundColor: colors.subtle, color: colors.text, fontSize: 16 },
  sendButton: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  disabledSend: { opacity: 0.5 },
})
