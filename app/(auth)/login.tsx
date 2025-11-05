import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, Text, View } from 'react-native';
import { supabase } from '../../lib/supabase';
import colors from '../../theme/colors';

WebBrowser.maybeCompleteAuthSession();

export default function Login() {
  const handleGoogle = async () => {
    const redirectTo = AuthSession.makeRedirectUri({
      scheme: 'momly', // must match app.json
      path: 'auth/callback', // keep in Supabase URL config
      preferLocalhost: true, // better for dev on web
    });

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });
    if (error) console.log('Google auth error:', error.message);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.neutral50,
        padding: 20,
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: 12 }}>
        Welcome back
      </Text>
      <Pressable
        onPress={handleGoogle}
        style={{
          height: 52,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: colors.neutral200,
          backgroundColor: colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontWeight: '700' }}>Continue with Google</Text>
      </Pressable>
    </View>
  );
}
