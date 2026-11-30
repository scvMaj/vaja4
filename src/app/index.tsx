import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Domov() {
  const router = useRouter();
  const [liki, setLiki] = useState([]);

  async function naloziLike() {
    const odgovor = await fetch('https://rickandmortyapi.com/api/character');
    const podatki = await odgovor.json();

    setLiki(podatki.results);
  }

  useEffect(() => {
    naloziLike();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text>Seznam likov</Text>
      <Text>Število pridobljenih likov: {liki.length}</Text>

      <Button
        title="Podrobnosti"
        onPress={() => router.push('/podrobnosti')}
      />
    </SafeAreaView>
  );
}