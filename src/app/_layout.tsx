import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import "@/styles/global.css";

// Prevent the native splash from auto-hiding — we control when it goes
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // Dismiss the native OS splash immediately so our custom JS splash takes over
    SplashScreen.hideAsync();
  }, []);

  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="project/[id]"
          options={{
            headerShown: false,
            animation: "slide_from_right",
          }}
        />
      </Stack>
      <StatusBar style="dark" backgroundColor="#070709" />
    </>
  );
}
