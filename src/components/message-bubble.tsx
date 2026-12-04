import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, Text, View } from 'react-native'
import { UserAvatar } from './user-avatar'
import type { ConversationMessage } from '../data/mock-data'
import type { MessagePalette } from '../theme/message-palette'

type MessageBubbleProps = {
  message: ConversationMessage
  avatarUri: string
  colors: MessagePalette
}

export function MessageBubble({ message, avatarUri, colors }: MessageBubbleProps) {
  const styles = createStyles(colors)
  const outgoing = message.direction === 'outgoing'

  return (
    <View style={[styles.row, outgoing ? styles.outgoingRow : styles.incomingRow]}>
      {!outgoing && <UserAvatar uri={avatarUri} size={34} />}
      <View style={[styles.messageColumn, outgoing ? styles.outgoingColumn : styles.incomingColumn]}>
        <View style={[styles.bubble, outgoing ? styles.outgoingBubble : styles.incomingBubble]}>
          <Text style={[styles.messageText, outgoing ? styles.outgoingText : styles.incomingText]}>{message.text}</Text>
        </View>
        <View style={[styles.meta, outgoing && styles.outgoingMeta]}>
          <Text style={styles.time}>{message.time}</Text>
          {outgoing && message.status && (
            <Ionicons
              name={message.status === 'read' ? 'checkmark-done' : 'checkmark'}
              size={14}
              color={colors.muted}
              accessibilityLabel={message.status === 'read' ? 'Read' : 'Sent'}
            />
          )}
        </View>
      </View>
    </View>
  )
}

const createStyles = (colors: MessagePalette) => StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'flex-end', gap: 9, marginBottom: 18 },
  incomingRow: { justifyContent: 'flex-start' },
  outgoingRow: { justifyContent: 'flex-end' },
  messageColumn: { maxWidth: '78%', gap: 5 },
  incomingColumn: { alignItems: 'flex-start' },
  outgoingColumn: { alignItems: 'flex-end' },
  bubble: { paddingHorizontal: 15, paddingVertical: 12, borderRadius: 20 },
  incomingBubble: { backgroundColor: colors.subtle, borderBottomLeftRadius: 8 },
  outgoingBubble: { backgroundColor: colors.outgoing, borderBottomRightRadius: 8 },
  messageText: { fontSize: 16, lineHeight: 23 },
  incomingText: { color: colors.text },
  outgoingText: { color: colors.onOutgoing },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 2 },
  outgoingMeta: { justifyContent: 'flex-end' },
  time: { color: colors.muted, fontSize: 11 },
})
