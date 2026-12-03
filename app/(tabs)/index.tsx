import { ScrollView, Text, View } from 'react-native'
import { AppHeader } from '../../src/components/app-header'
import { PostCard } from '../../src/components/post-card'
import { StoryStrip } from '../../src/components/story-strip'
import { posts } from '../../src/data/mock-data'

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-background dark:bg-background-dark">
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-3">
        <StoryStrip />
        <View className="flex-row items-baseline gap-2 px-[18px] pt-1 pb-2">
          <Text className="text-ink dark:text-ink-dark text-[17px] font-bold">Your feed</Text>
          <Text className="text-muted dark:text-muted-dark text-[11px]">From people you follow</Text>
        </View>
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
        <View className="items-center p-6"><Text className="text-muted dark:text-muted-dark text-xs">You&apos;re all caught up</Text></View>
      </ScrollView>
    </View>
  )
}
