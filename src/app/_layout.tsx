import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '../constants/colors';
import { AppDataProvider } from '../context/AppDataContext';

/** Layout raiz: os dados ficam disponíveis para todas as telas. */
export default function RootLayout() {
  return (
    <AppDataProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.cream },
          headerStyle: { backgroundColor: colors.cream },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Voltar' }} />
        <Stack.Screen name="dica/[id]" options={{ title: 'Dica' }} />
      </Stack>
    </AppDataProvider>
  );
}
