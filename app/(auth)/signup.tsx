import { SafeAreaView, Text, View } from 'react-native';
import { colors } from '../../theme/colors';

export default function Signup() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.neutral50 }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: '800' }}>
          Create your account
        </Text>
        {/* Replace with your email magic-link or OAuth UI */}
      </View>
    </SafeAreaView>
  );
}
