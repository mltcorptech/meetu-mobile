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
  const isGroup = conversation.isGroup
  const title = isGroup ? conversation.name : conversation.user.name
  const accessibilityLabel = `${isGroup ? 'Group chat' : 'Conversation with ' + title}. ${conversation.preview}. ${conversation.unread ? `${conversation.unread} unread messages.` : ''}${isGroup ? ' Group chat details are not available in this inbox-only preview.' : ''}`
  const content = (
    <>
      {isGroup ? (
        <View accessible={false} style={styles.groupAvatar}>
          {conversation.participants.slice(0, 4).map((participant, index) => {
            const positions = [styles.groupAvatarCellOne, styles.groupAvatarCellTwo, styles.groupAvatarCellThree, styles.groupAvatarCellFour]
            return (
              <View key={participant.id} style={[styles.groupAvatarCell, positions[index]]}>
                <UserAvatar uri={participant.avatar} size={27} />
              </View>
            )
          })}
        </View>
      ) : (
        <UserAvatar uri={conversation.user.avatar} size={56} />
      )}
      <View style={styles.copy}>
        <View style={styles.topLine}>
          <Text numberOfLines={1} style={styles.name}>{title}</Text>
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
    </>
  )

  if (isGroup) {
    return <View accessible accessibilityLabel={accessibilityLabel} style={styles.row}>{content}</View>
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  )
}

const createStyles = (colors: MessagePalette) => StyleSheet.create({
  row: {
    minHeight: 90,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.72 },
  groupAvatar: { width: 56, height: 56, position: 'relative' },
  groupAvatarCell: { position: 'absolute', width: 29, height: 29, borderRadius: 15, borderWidth: 1, borderColor: colors.surface, overflow: 'hidden' },
  groupAvatarCellOne: { top: 0, left: 0 },
  groupAvatarCellTwo: { top: 0, right: 0 },
  groupAvatarCellThree: { bottom: 0, left: 0 },
  groupAvatarCellFour: { bottom: 0, right: 0 },
  copy: { flex: 1, minWidth: 0, gap: 7 },
  topLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
  time: { color: colors.muted, fontSize: 12 },
  bottomLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  preview: { flex: 1, color: colors.muted, fontSize: 14, lineHeight: 20 },
  unreadBadge: { minWidth: 23, height: 23, paddingHorizontal: 6, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  unreadText: { color: colors.surface, fontSize: 12, fontWeight: '700' },
})
