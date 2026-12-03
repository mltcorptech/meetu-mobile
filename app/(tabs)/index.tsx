import { AppHeader } from '../../src/components/app-header'
import { PostCard } from '../../src/components/post-card'
import { StoryStrip } from '../../src/components/story-strip'
import { posts } from '../../src/data/mock-data'
import { colors } from '../../src/theme/colors'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <StoryStrip />
        <View style={styles.feedHeading}><Text style={styles.heading}>Your feed</Text><Text style={styles.subheading}>From people you follow</Text></View>
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
        <View style={styles.end}><Text style={styles.endText}>You&apos;re all caught up</Text></View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 14 },
  feedHeading: { flexDirection: 'row', alignItems: 'baseline', gap: 8, paddingHorizontal: 18, paddingTop: 4, paddingBottom: 7 },
  heading: { color: colors.navy, fontSize: 17, fontWeight: '700' },
  subheading: { color: colors.muted, fontSize: 11 },
  end: { padding: 25, alignItems: 'center' },
  endText: { color: colors.muted, fontSize: 12 },
})
