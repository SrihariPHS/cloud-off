import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useReducedMotion } from 'react-native-reanimated';
import { CloudOffProvider } from '../state/CloudOffProvider';
import { colors } from '../theme';

export default function RootLayout() {
  const reducedMotion = useReducedMotion();
  const isIos = Platform.OS === 'ios';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CloudOffProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
              animation: reducedMotion ? 'fade' : 'default',
              animationMatchesGesture: isIos && !reducedMotion,
            }}
          >
            <Stack.Screen
              name="flow"
              options={
                isIos
                  ? {
                      presentation: 'modal',
                      animation: reducedMotion ? 'fade' : 'default',
                    }
                  : undefined
              }
            />
          </Stack>
        </CloudOffProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
