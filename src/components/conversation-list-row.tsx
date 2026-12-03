import { Pressable, StyleSheet, Text, View } from 'react-native'
import { UserAvatar } from './user-avatar'
import type { conversations } from '../data/mock-data'
import type { MessagePalette } from '../theme/message-palette'

type Conversation = (typeof conversations)[number]

type ConversationListRowProps = {
  conversation: Conversation
  colors: MessagePalette
  onPress: () => void
}

export function ConversationListRow({ conversation, colors, onPress }: ConversationListRowProps) {
  const styles = createStyles(colors)

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open conversation with ${conversation.user.name}. ${conversation.preview}. ${conversation.unread ? `${conversation.unread} unread messages.` : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <UserAvatar uri={conversation.user.avatar} size={56} />
      <View style={styles.copy}>
        <View style={styles.topLine}>
          <Text numberOfLines={1} style={styles.name}>{conversation.user.name}</Text>
          <Text style={styles.time}>{conversation.time} ago</Text>
        </View>
        <View style={styles.bottomLine}>
          <Text numberOfLines={1} style={styles.preview}>{conversation.preview}</Text>
          {conversation.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{conversation.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  )
}

const createStyles = (colors: MessagePalette) => StyleSheet.create({
  row: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.72 },
  copy: { flex: 1, minWidth: 0, gap: 7 },
  topLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
  time: { color: colors.muted, fontSize: 12 },
  bottomLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  preview: { flex: 1, color: colors.muted, fontSize: 14, lineHeight: 20 },
  unreadBadge: { minWidth: 23, height: 23, paddingHorizontal: 6, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  unreadText: { color: colors.surface, fontSize: 12, fontWeight: '700' },
})
