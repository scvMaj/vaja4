import { useRouter } from 'expo-router';
import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Domov() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text>Seznam likov</Text>

      <Button
        title="Podrobnosti"
        onPress={() => router.push('/podrobnosti')}
      />
    </SafeAreaView>
  );
}