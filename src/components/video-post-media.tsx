import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { VideoView, useVideoPlayer } from 'expo-video'
import { useTheme } from '../theme/theme-provider'
import type { ThemeColors } from '../theme/colors'

type Props = {
  video: string
  poster: string
  duration: string
}

export function VideoPostMedia({ video, poster, duration }: Props) {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const [isPlaying, setIsPlaying] = useState(false)
  const player = useVideoPlayer(video)

  const playVideo = () => {
    player.replay()
    player.play()
    setIsPlaying(true)
  }
  const closeVideo = () => {
    player.pause()
    setIsPlaying(false)
  }

  return (
    <View style={styles.mediaFrame}>
      <VideoView
        player={player}
        nativeControls
        playsInline
        contentFit="cover"
        style={styles.video}
      />
      {isPlaying ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close video playback"
          hitSlop={8}
          style={styles.closeButton}
          onPress={closeVideo}
        >
          <Ionicons name="close" size={18} color={colors.navy} />
        </Pressable>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Play demo video, ${duration}`}
          style={styles.posterOverlay}
          onPress={playVideo}
        >
          <Image source={{ uri: poster }} contentFit="cover" transition={200} style={styles.poster} />
          <View pointerEvents="none" style={styles.demoBadge}>
            <Text style={styles.demoText}>DEMO CLIP</Text>
          </View>
          <View pointerEvents="none" style={styles.playButton}>
            <Ionicons name="play" size={22} color={colors.navy} style={styles.playIcon} />
          </View>
          <View pointerEvents="none" style={styles.durationBadge}>
            <Text style={styles.durationText}>{duration}</Text>
          </View>
        </Pressable>
      )}
    </View>
  )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  mediaFrame: {
    width: '100%',
    aspectRatio: 1.2,
    overflow: 'hidden',
    borderRadius: 13,
    backgroundColor: colors.subtle,
  },
  poster: { width: '100%', height: '100%' },
  posterOverlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  demoBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  demoText: { color: colors.navy, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -26,
    marginTop: -26,
    borderRadius: 26,
    backgroundColor: colors.surface,
  },
  playIcon: { marginLeft: 3 },
  durationBadge: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: colors.surface,
  },
  durationText: { color: colors.navy, fontSize: 12, fontVariant: ['tabular-nums'], fontWeight: '600' },
  video: { width: '100%', height: '100%' },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
})
