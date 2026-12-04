import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { UserAvatar } from '../src/components/user-avatar'
import { messageRequests } from '../src/data/mock-data'
import { useTheme } from '../src/theme/theme-provider'
import type { ThemeColors } from '../src/theme/colors'

export default function MessageRequestsScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const router = useRouter()
  const [requests, setRequests] = useState(messageRequests)
  const [acceptedIds, setAcceptedIds] = useState<string[]>([])
  const pendingCount = requests.filter((request) => !acceptedIds.includes(request.id)).length

  const acceptRequest = (id: string) => setAcceptedIds((current) => [...current, id])
  const removeRequest = (id: string) => setRequests((current) => current.filter((request) => request.id !== id))

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back to Messages" onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={21} color={colors.navy} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Message requests</Text>
          <Text style={styles.subtitle}>{pendingCount ? `${pendingCount} waiting for you` : 'You’re all caught up'}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {requests.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}><Ionicons name="mail-open-outline" size={26} color={colors.muted} /></View>
            <Text style={styles.emptyTitle}>No message requests</Text>
            <Text style={styles.emptyText}>New conversations from people you don’t know will show up here.</Text>
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle}>People you may know</Text>
            {requests.map((request) => {
              const accepted = acceptedIds.includes(request.id)
              return (
                <View key={request.id} style={styles.requestCard}>
                  <View style={styles.personRow}>
                    <UserAvatar uri={request.user.avatar} size={52} />
                    <View style={styles.personDetails}>
                      <Text style={styles.personName}>{request.user.name}</Text>
                      <Text style={styles.handle}>{request.user.handle} · {request.time}</Text>
                    </View>
                  </View>
                  <Text style={styles.messagePreview}>{request.preview}</Text>
                  {accepted ? (
                    <View style={styles.acceptedState}>
                      <Ionicons name="checkmark-circle" size={18} color={colors.muted} />
                      <Text style={styles.acceptedText}>Request accepted</Text>
                    </View>
                  ) : (
                    <>
                      <View style={styles.actions}>
                        <Pressable accessibilityRole="button" accessibilityLabel={`Decline request from ${request.user.name}`} onPress={() => removeRequest(request.id)} style={[styles.actionButton, styles.declineButton]}>
                          <Text style={styles.declineText}>Decline</Text>
                        </Pressable>
                        <Pressable accessibilityRole="button" accessibilityLabel={`Accept request from ${request.user.name}`} onPress={() => acceptRequest(request.id)} style={[styles.actionButton, styles.acceptButton]}>
                          <Text style={styles.acceptText}>Accept</Text>
                        </Pressable>
                      </View>
                      <Pressable accessibilityRole="button" accessibilityLabel={`Block ${request.user.name}`} onPress={() => removeRequest(request.id)} style={styles.blockButton}>
                        <Ionicons name="ban-outline" size={15} color={colors.muted} />
                        <Text style={styles.blockText}>Block {request.user.name}</Text>
                      </Pressable>
                    </>
                  )}
                </View>
              )
            })}
          </>
        )}
      </ScrollView>
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 17, paddingTop: 12, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.line, backgroundColor: colors.surface },
  backButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  headerCopy: { flex: 1, gap: 3 },
  title: { color: colors.navy, fontSize: 19, fontWeight: '800', letterSpacing: -0.3 },
  subtitle: { color: colors.muted, fontSize: 12 },
  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 28, gap: 12 },
  sectionTitle: { color: colors.navy, fontSize: 16, fontWeight: '700', marginBottom: 2 },
  requestCard: { padding: 17, borderRadius: 19, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  personDetails: { flex: 1, gap: 4 },
  personName: { color: colors.navy, fontSize: 15, fontWeight: '700' },
  handle: { color: colors.muted, fontSize: 12 },
  messagePreview: { color: colors.navy, fontSize: 14, lineHeight: 21, backgroundColor: colors.subtle, borderRadius: 13, paddingHorizontal: 12, paddingVertical: 11, marginTop: 14 },
  actions: { flexDirection: 'row', gap: 9, marginTop: 13 },
  actionButton: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 23 },
  declineButton: { backgroundColor: colors.subtle, borderWidth: 1, borderColor: colors.line },
  acceptButton: { backgroundColor: colors.coral },
  declineText: { color: colors.navy, fontSize: 14, fontWeight: '700' },
  acceptText: { color: colors.surface, fontSize: 14, fontWeight: '700' },
  blockButton: { minHeight: 44, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 12, marginTop: 2 },
  blockText: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  acceptedState: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 13, backgroundColor: colors.subtle, borderRadius: 23 },
  acceptedText: { color: colors.muted, fontSize: 13, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 68 },
  emptyIcon: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 29, backgroundColor: colors.subtle },
  emptyTitle: { color: colors.navy, fontSize: 17, fontWeight: '700', marginTop: 14 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 7 },
})
