import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useState } from 'react'
import { Alert, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native'
import type { MeetUPost } from '../data/mock-data'
import { useTheme } from '../theme/theme-provider'
import type { ThemeColors } from '../theme/colors'
import { UserAvatar } from './user-avatar'

type Props = { post: MeetUPost }

export function PostCard({ post }: Props) {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [captionExpanded, setCaptionExpanded] = useState(false)
  const [comment, setComment] = useState('')
  const [sentComment, setSentComment] = useState('')
  const captionIsLong = post.caption.length > 104
  const caption = captionIsLong && !captionExpanded ? `${post.caption.slice(0, 104)}…` : post.caption

  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <UserAvatar uri={post.author.avatar} size={42} />
        <View style={styles.authorText}>
          <View style={styles.nameLine}>
            <Text style={styles.name}>{post.author.name}</Text>
            {post.author.verified && <Ionicons name="checkmark-circle" color={colors.coral} size={15} />}
          </View>
          <Text style={styles.meta}>{post.location ? `${post.location} · ` : ''}{post.time}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={`More options for ${post.author.name}'s post`} hitSlop={8} onPress={() => Alert.alert('Post options', 'Choose an action', [{ text: saved ? 'Remove from saved' : 'Save post', onPress: () => setSaved(!saved) }, { text: 'Hide this post' }, { text: 'Report post', style: 'destructive' }, { text: 'Cancel', style: 'cancel' }])}>
          <Ionicons name="ellipsis-horizontal" size={21} color={colors.navy} />
        </Pressable>
      </View>

      <Pressable accessibilityRole="button" accessibilityLabel={`Open post by ${post.author.name}`} onPress={() => Alert.alert('Post details', 'Full post details are coming in the next MeetU build.')}>
        <Image source={{ uri: post.image }} contentFit="cover" transition={200} style={styles.postImage} />
      </Pressable>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel={liked ? 'Unlike post' : 'Like post'} hitSlop={9} style={styles.actionWithCount} onPress={() => setLiked(!liked)}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={25} color={liked ? colors.coral : colors.navy} />
          <Text style={styles.count}>{post.likes + (liked ? 1 : 0)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Open comments" hitSlop={9} style={styles.actionWithCount} onPress={() => Alert.alert('Comments', 'The full comment thread is coming in the next MeetU build.')}>
          <Ionicons name="chatbubble-outline" size={23} color={colors.navy} />
          <Text style={styles.count}>{post.comments}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remove saved post' : 'Save post'} hitSlop={9} onPress={() => setSaved(!saved)}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={23} color={saved ? colors.coral : colors.navy} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Share post" hitSlop={9} style={styles.share} onPress={() => Share.share({ message: `${post.caption}\nShared from MeetU` })}>
          <Ionicons name="paper-plane-outline" size={22} color={colors.navy} />
        </Pressable>
      </View>
      <Text style={styles.likedBy}>Liked by <Text style={styles.strong}>{post.likedBy[0]}</Text> and <Text style={styles.strong}>{post.likes - 1 + (liked ? 1 : 0)} others</Text></Text>
      <Text style={styles.caption}><Text style={styles.strong}>{post.author.name} </Text>{caption}{captionIsLong && <Text onPress={() => setCaptionExpanded(!captionExpanded)} style={styles.more}> {captionExpanded ? 'less' : 'more'}</Text>}</Text>
      <Pressable accessibilityRole="button" onPress={() => Alert.alert('Comments', `${post.comments} comments are waiting for you.`)}>
        <Text style={styles.viewComments}>View all {post.comments} comments</Text>
      </Pressable>
      <Text style={styles.comment}><Text style={styles.strong}>{sentComment ? 'You' : post.previewComment.author} </Text>{sentComment || post.previewComment.text}</Text>
      <View style={styles.commentInputRow}>
        <TextInput accessibilityLabel="Write a comment" value={comment} onChangeText={setComment} placeholder="Add a comment..." placeholderTextColor={colors.muted} style={styles.input} returnKeyType="default" />
        {comment.trim().length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Send comment" onPress={() => { setSentComment(comment.trim()); setComment('') }}><Text style={styles.send}>Post</Text></Pressable>}
      </View>
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { paddingHorizontal: 17, paddingTop: 14, paddingBottom: 17, borderBottomWidth: 1, borderBottomColor: colors.line, backgroundColor: colors.surface },
  authorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 },
  authorText: { flex: 1, gap: 3 },
  nameLine: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { color: colors.navy, fontSize: 14, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 11 },
  postImage: { width: '100%', aspectRatio: 1.2, borderRadius: 13, backgroundColor: colors.subtle },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 19, paddingTop: 12, paddingBottom: 8 },
  actionWithCount: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  share: { marginLeft: 'auto' },
  count: { color: colors.navy, fontSize: 12 },
  likedBy: { color: colors.navy, fontSize: 12, marginBottom: 7 },
  strong: { fontWeight: '700', color: colors.navy },
  caption: { color: colors.navy, fontSize: 13, lineHeight: 19 },
  more: { color: colors.muted },
  viewComments: { color: colors.muted, fontSize: 12, paddingTop: 7, paddingBottom: 5 },
  comment: { color: colors.navy, fontSize: 12, paddingBottom: 8 },
  commentInputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, paddingVertical: 7, color: colors.navy, fontSize: 12 },
  send: { color: colors.coral, fontSize: 12, fontWeight: '700', paddingLeft: 12 },
})
