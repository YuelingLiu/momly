// app/(auth)/welcome.tsx
import * as AuthSession from 'expo-auth-session';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import {
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabase';
import color from '../../theme/colors';
WebBrowser.maybeCompleteAuthSession();

export default function Welcome() {
  const router = useRouter();

  const handleGoogle = async () => {
    const redirectTo = AuthSession.makeRedirectUri({
      scheme: 'momly', // must match app.json
      path: 'auth/callback', // add in Supabase URL config
      preferLocalhost: true,
    });

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });
    if (error) console.log('Google auth error:', error.message);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.neutral50 }}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 20,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo + Illustration */}
        <View style={{ width: '100%', alignItems: 'center', marginTop: 8 }}>
          <Text
            style={{
              fontSize: 40,
              fontWeight: '800',
              color: color.rose500,
              letterSpacing: 0.5,
            }}
          >
            Momly
          </Text>
          <Image
            source={require('../../assets/images/mom_baby.png')}
            style={{ width: 260, height: 260, marginTop: 8 }}
            resizeMode="contain"
          />
        </View>

        {/* Subtitle + Buttons */}
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text
            style={{
              textAlign: 'center',
              color: color.neutral600,
              fontSize: 20,
              lineHeight: 28,
              marginBottom: 16,
            }}
          >
            Your community of local moms — join or sign in below.
          </Text>

          {/* Sign Up */}
          <Pressable
            onPress={() => router.push('/signup')}
            style={({ pressed }) => [
              {
                width: '100%',
                height: 52,
                borderRadius: 16,
                backgroundColor: color.rose500,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
                ...(Platform.OS === 'web'
                  ? { boxShadow: '0 4px 8px rgba(244,63,94,0.25)' }
                  : {
                      shadowColor: color.rose500,
                      shadowOpacity: 0.25,
                      shadowOffset: { width: 0, height: 4 },
                      shadowRadius: 8,
                      elevation: 3,
                    }),
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text
              style={{ color: color.white, fontWeight: '700', fontSize: 16 }}
            >
              Sign Up
            </Text>
          </Pressable>

          {/* Log In */}
          <Pressable
            onPress={() => router.push('/login')}
            style={({ pressed }) => [
              {
                width: '100%',
                height: 52,
                borderRadius: 16,
                backgroundColor: color.white,
                borderColor: color.neutral200,
                borderWidth: 1,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text
              style={{
                color: color.neutral900,
                fontWeight: '700',
                fontSize: 16,
              }}
            >
              Log In
            </Text>
          </Pressable>

          {/* Continue with Google (direct) */}
          <Pressable
            onPress={handleGoogle}
            style={({ pressed }) => [
              {
                width: '100%',
                height: 52,
                borderRadius: 16,
                marginTop: 12,
                backgroundColor: color.white,
                borderColor: color.neutral200,
                borderWidth: 1,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text style={{ fontWeight: '700', fontSize: 16 }}>
              Continue with Google
            </Text>
          </Pressable>
        </View>

        <View style={{ paddingVertical: 20 }} />
      </View>
    </SafeAreaView>
  );
}
