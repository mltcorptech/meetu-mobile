import { Text, View } from 'react-native'
import { colors } from '../theme/colors'

export function MeetULogo() {
  return (
    <View accessibilityLabel="MeetU" style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ color: colors.navy, fontFamily: 'System', fontSize: 25, fontWeight: '800', letterSpacing: -1.4 }}>
        Meet<Text style={{ color: colors.coral }}>U</Text>
      </Text>
      <Text accessibilityElementsHidden importantForAccessibility="no" style={{ color: colors.coral, fontSize: 12, marginLeft: -3, marginTop: -17 }}>♥</Text>
    </View>
  )
}
