import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Explicitly hide header for the whole (auth) group */}
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      {/* If you have tabs later, hide there too */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
