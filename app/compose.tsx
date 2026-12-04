import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { me, posts } from '../src/data/mock-data'
import { useTheme } from '../src/theme/theme-provider'
import type { ThemeColors } from '../src/theme/colors'
import { UserAvatar } from '../src/components/user-avatar'

export default function ComposeScreen() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const { type, name } = useLocalSearchParams<{ type?: string; name?: string }>()
  const router = useRouter()
  const [caption, setCaption] = useState('')
  const [published, setPublished] = useState(false)
  const isMessage = type === 'message'
  const isStory = type === 'story'
  const title = isMessage ? `Message ${name ?? ''}` : isStory ? 'Create a story' : type === 'edit-profile' ? 'Edit profile' : 'Create a post'
  const submit = () => {
    if (!isMessage && !isStory && !caption.trim()) {
      Alert.alert('Add a caption', 'Write a few words before sharing your post.')
      return
    }
    setPublished(true)
  }
  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.top}><Pressable accessibilityRole="button" accessibilityLabel="Close composer" onPress={() => router.back()} style={styles.close}><Ionicons name="close" size={23} color={colors.navy} /></Pressable><Text style={styles.title}>{title}</Text><Pressable accessibilityRole="button" onPress={submit} style={styles.publish}><Text style={styles.publishText}>{isMessage ? 'Send' : isStory ? 'Share' : 'Publish'}</Text></Pressable></View>
      {published ? <View style={styles.success}><View style={styles.successIcon}><Ionicons name="checkmark" size={28} color={colors.surface} /></View><Text style={styles.successTitle}>{isMessage ? 'Message sent' : isStory ? 'Story shared' : 'Post published'}</Text><Text style={styles.successDetail}>This prototype keeps your preview on this device only.</Text><Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.done}><Text style={styles.publishText}>Done</Text></Pressable></View> : <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <View style={styles.author}><UserAvatar uri={me.avatar} size={42} /><View><Text style={styles.authorName}>{isMessage ? `To ${name ?? 'a friend'}` : me.name}</Text><Text style={styles.audience}>Public · change</Text></View></View>
        <TextInput accessibilityLabel={isMessage ? 'Write a message' : 'Write a caption'} value={caption} onChangeText={setCaption} placeholder={isMessage ? 'Write a message...' : 'What’s on your mind?'} placeholderTextColor={colors.muted} multiline style={styles.input} textAlignVertical="top" />
        {!isMessage && <><Image source={{ uri: posts[0].image }} contentFit="cover" style={styles.preview} /><Pressable accessibilityRole="button" style={styles.addMedia} onPress={() => Alert.alert('Media picker', 'Photo uploads will be added in a later phase.')}><Ionicons name="images-outline" size={18} color={colors.navy} /><Text style={styles.addMediaText}>Add photos / videos</Text></Pressable><View style={styles.options}>{[['location-outline', 'Add location'], ['pricetag-outline', 'Tag people'], ['musical-notes-outline', 'Add music']].map(([icon, label]) => <Pressable key={label} accessibilityRole="button" style={styles.option} onPress={() => Alert.alert(label, 'This is optional and will be added in a later phase.')}><Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={19} color={colors.navy} /><Text style={styles.optionText}>{label}</Text><Ionicons name="chevron-forward" size={17} color={colors.muted} /></Pressable>)}</View></>}
      </ScrollView>}
    </KeyboardAvoidingView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, top: { minHeight: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.surface }, close: { width: 44, height: 44, justifyContent: 'center' }, title: { color: colors.navy, fontSize: 16, fontWeight: '700' }, publish: { minHeight: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }, publishText: { color: colors.surface, fontSize: 12, fontWeight: '700' }, content: { padding: 18 }, author: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }, authorName: { color: colors.navy, fontSize: 13, fontWeight: '700' }, audience: { color: colors.muted, fontSize: 11, marginTop: 3 }, input: { minHeight: 96, fontSize: 16, color: colors.navy, lineHeight: 23, padding: 0 }, preview: { width: '100%', aspectRatio: 1.2, borderRadius: 14, marginTop: 9, backgroundColor: colors.subtle }, addMedia: { height: 48, borderRadius: 14, backgroundColor: colors.subtle, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 13 }, addMediaText: { color: colors.navy, fontSize: 13, fontWeight: '600' }, options: { marginTop: 9, borderTopWidth: 1, borderColor: colors.line }, option: { height: 50, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderColor: colors.line }, optionText: { flex: 1, color: colors.navy, fontSize: 13 }, success: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 }, successIcon: { width: 58, height: 58, borderRadius: 29, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }, successTitle: { color: colors.navy, fontSize: 20, fontWeight: '800', marginTop: 14 }, successDetail: { color: colors.muted, fontSize: 13, marginTop: 7, textAlign: 'center', lineHeight: 19 }, done: { minHeight: 44, alignSelf: 'stretch', marginTop: 24, borderRadius: 14, backgroundColor: colors.coral, justifyContent: 'center', alignItems: 'center' } })
