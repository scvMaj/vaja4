import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Image, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
      <FlatList
        data={liki}
        keyExtractor={lik => lik.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={osvezevanje}
            onRefresh={() => naloziLike(true)}
          />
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
});