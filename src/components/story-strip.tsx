import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { stories } from '../data/mock-data'
import { useTheme } from '../theme/theme-provider'
import type { ThemeColors } from '../theme/colors'
import { UserAvatar } from './user-avatar'

export function StoryStrip() {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      <Pressable accessibilityRole="button" accessibilityLabel="Create a story" style={styles.item} onPress={() => Alert.alert('Your story', 'Story creation is coming in the next MeetU build.') }>
        <View style={styles.addStory}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80' }} contentFit="cover" style={styles.addPhoto} />
          <View style={styles.addBadge}><Ionicons name="add" size={16} color={colors.surface} /></View>
        </View>
        <Text style={styles.label}>Your story</Text>
      </Pressable>
      {stories.map((story) => (
        <Pressable key={story.id} accessibilityRole="button" accessibilityLabel={`View ${story.name}'s story`} style={styles.item} onPress={() => Alert.alert(`${story.name}'s story`, 'Story viewer is coming in the next MeetU build.')}>
          <UserAvatar uri={story.avatar} size={60} ring seen={story.seen} />
          <Text style={styles.label} numberOfLines={1}>{story.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  row: { paddingHorizontal: 17, gap: 17, paddingTop: 10, paddingBottom: 16 },
  item: { alignItems: 'center', width: 62, gap: 6 },
  addStory: { width: 60, height: 60, borderRadius: 30, padding: 2, borderWidth: 1.5, borderColor: colors.line },
  addPhoto: { width: '100%', height: '100%', borderRadius: 30 },
  addBadge: { position: 'absolute', right: -2, bottom: -1, width: 23, height: 23, borderRadius: 12, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.background },
  label: { color: colors.navy, fontSize: 11, fontWeight: '500', maxWidth: 68 },
})
