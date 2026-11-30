import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTransparent: false,
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTintColor: '#000000',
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