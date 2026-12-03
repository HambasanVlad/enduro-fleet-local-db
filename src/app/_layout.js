// Rădăcina aplicației. Expo Router citește folderul src/app:
// fiecare fișier de aici e un ecran (index = lista, add = adăugare,
// edit/[id] = modificare). Acest _layout le pune într-o stivă (Stack)
// și le dă tuturor ACEEAȘI listă de motociclete (MotorcycleProvider).

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MotorcycleProvider } from '../data/MotorcycleStore';
import { colors } from '../components/theme';

export default function RootLayout() {
  return (
    <MotorcycleProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Fleet' }} />
        <Stack.Screen name="add" options={{ title: 'Add Motorcycle' }} />
        <Stack.Screen name="edit/[id]" options={{ title: 'Edit Motorcycle' }} />
      </Stack>
    </MotorcycleProvider>
  );
}
