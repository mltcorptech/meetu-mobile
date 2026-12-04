import { ScrollView, Text, View } from 'react-native'
import { AppHeader } from '../../src/components/app-header'
import { PostCard } from '../../src/components/post-card'
import { StoryStrip } from '../../src/components/story-strip'
import { posts } from '../../src/data/mock-data'
import { useTheme } from '../../src/theme/theme-provider'

export default function HomeScreen() {
  const { colors } = useTheme()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-3">
        <StoryStrip />
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}>
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>Your feed</Text>
          <Text style={{ color: colors.mutedText, fontSize: 12 }}>For you</Text>
        </View>
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
        <View className="items-center p-6"><Text className="text-muted dark:text-muted-dark text-xs">You&apos;re all caught up</Text></View>
      </ScrollView>
    </View>
  )
}
