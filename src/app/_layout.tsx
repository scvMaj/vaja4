import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTransparent: false,
        headerStyle: {
          backgroundColor: '#f5f5f5',
        },
        headerTintColor: '#222222',
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Rick and Morty' }}
      />

      <Stack.Screen
        name="podrobnosti"
        options={{ title: 'Podrobnosti' }}
      />
    </Stack>
  );
}