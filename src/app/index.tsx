import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Image, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Lik = {
  id: number;
  name: string;
  image: string;
  species: string;
};

export default function Domov() {
  const [liki, setLiki] = useState<Lik[]>([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState(false);
  const [osvezevanje, setOsvezevanje] = useState(false);
  const [iskanje, setIskanje] = useState('');
  const router = useRouter();

  async function naloziLike(osvezi = false) {
    if (osvezi) {
      setOsvezevanje(true);
    } else {
      setNalaganje(true);
    }

    setNapaka(false);

    try {
      const odgovor = await fetch('https://rickandmortyapi.com/api/character');

      if (!odgovor.ok) {
        throw new Error();
      }

      const podatki = await odgovor.json();
      setLiki(podatki.results);
    } catch {
      setNapaka(true);
    } finally {
      setNalaganje(false);
      setOsvezevanje(false);
    }
  }

  useEffect(() => {
    naloziLike();
  }, []);

  const filtriraniLiki = liki.filter(lik =>
    lik.name.toLowerCase().includes(iskanje.trim().toLowerCase())
  );

  if (nalaganje) {
    return (
      <View style={styles.sredina}>
        <ActivityIndicator size="large" color="#333333" />
        <Text>Nalaganje likov...</Text>
      </View>
    );
  }

  if (napaka) {
    return (
      <View style={styles.sredina}>
        <Text>Napaka pri pridobivanju podatkov.</Text>
        <Text>Preveri internetno povezavo.</Text>
        <Button title="Poskusi znova" onPress={() => naloziLike()} />
      </View>
    );
  }

  return (
    <View style={styles.ozadje}>
      <TextInput
        style={styles.iskalnik}
        placeholder="Poisci lik..."
        placeholderTextColor="#888888"
        value={iskanje}
        onChangeText={setIskanje}
      />

      <FlatList
        data={filtriraniLiki}
        keyExtractor={lik => lik.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={osvezevanje}
            onRefresh={() => naloziLike(true)}
          />
        }
        ListEmptyComponent={
          <Text style={styles.prazno}>Ni zadetkov.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.kartica}
            onPress={() => router.push({
              pathname: '/podrobnosti',
              params: { id: item.id.toString() },
            })}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.slika}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.ime}>{item.name}</Text>
              <Text style={styles.vrsta}>{item.species}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ozadje: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 15,
  },
  sredina: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    gap: 10,
  },
  iskalnik: {
    backgroundColor: '#eeeeee',
    color: '#222222',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
  },
  kartica: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eeeeee',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    gap: 15,
  },
  slika: {
    width: 75,
    height: 75,
    borderRadius: 5,
  },
  ime: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  vrsta: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
  prazno: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666666',
  },
});