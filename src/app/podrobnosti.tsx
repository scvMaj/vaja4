import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Podrobnosti() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }} edges={['left', 'right', 'bottom']}>
      <Text>Podatki o liku</Text>
    </SafeAreaView>
  );
}