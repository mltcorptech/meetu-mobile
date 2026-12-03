import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { conversations, messageRequests } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'
import type { ThemeColors } from '../../src/theme/colors'
import { UserAvatar } from '../../src/components/user-avatar'

export default function MessagesScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const router = useRouter()
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Messages</Text>
        <Text style={styles.subtitle}>Pick up where the conversation left off.</Text>
        <View style={styles.search}><Ionicons name="search" size={17} color={colors.muted} /><TextInput placeholder="Search messages" placeholderTextColor={colors.muted} style={styles.searchInput} accessibilityLabel="Search messages" /></View>
        <Pressable accessibilityRole="button" accessibilityLabel={`Open message requests, ${messageRequests.length} new`} style={styles.requests} onPress={() => router.push('/message-requests')}><View style={styles.requestIcon}><Ionicons name="mail-unread-outline" size={19} color={colors.coral} /></View><View style={{ flex: 1 }}><Text style={styles.name}>Message requests</Text><Text style={styles.preview}>A quieter place for new conversations</Text></View><View style={styles.requestCount}><Text style={styles.requestCountText}>{messageRequests.length}</Text></View><Ionicons name="chevron-forward" size={18} color={colors.muted} /></Pressable>
        <Text style={styles.section}>Recent</Text>
        {conversations.map((conversation) => <Pressable key={conversation.id} style={styles.row} onPress={() => router.push({ pathname: '/compose', params: { type: 'message', name: conversation.user.name } })}><UserAvatar uri={conversation.user.avatar} size={50} /><View style={styles.conversation}><Text style={styles.name}>{conversation.user.name}</Text><Text numberOfLines={1} style={styles.preview}>{conversation.preview}</Text></View><View style={styles.right}><Text style={styles.time}>{conversation.time}</Text>{conversation.unread > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{conversation.unread}</Text></View>}</View></Pressable>)}
      </ScrollView>
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 19, paddingTop: 18, paddingBottom: 20 }, title: { color: colors.navy, fontSize: 27, fontWeight: '800', letterSpacing: -0.7 }, subtitle: { color: colors.muted, fontSize: 13, marginTop: 5 }, search: { height: 46, borderRadius: 13, backgroundColor: colors.subtle, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8, marginTop: 20 }, searchInput: { flex: 1, fontSize: 13, color: colors.navy }, requests: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 15, borderBottomWidth: 1, borderColor: colors.line }, requestIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.coralSoft, alignItems: 'center', justifyContent: 'center' }, requestCount: { minWidth: 24, height: 24, borderRadius: 12, paddingHorizontal: 7, backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' }, requestCountText: { color: colors.navy, fontSize: 11, fontWeight: '700' }, section: { color: colors.navy, fontSize: 15, fontWeight: '700', marginTop: 22, marginBottom: 4 }, row: { flexDirection: 'row', alignItems: 'center', gap: 11, minHeight: 72, borderBottomWidth: 1, borderColor: colors.line }, conversation: { flex: 1, gap: 5 }, name: { color: colors.navy, fontSize: 13, fontWeight: '700' }, preview: { color: colors.muted, fontSize: 12 }, right: { alignItems: 'flex-end', gap: 6 }, time: { color: colors.muted, fontSize: 10 }, badge: { minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 5, backgroundColor: colors.coral, justifyContent: 'center', alignItems: 'center' }, badgeText: { color: colors.surface, fontSize: 10, fontWeight: '700' } })
