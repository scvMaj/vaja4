import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';

type Lik = {
  name: string;
  image: string;
  status: string;
  species: string;
  gender: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
};

export default function Podrobnosti() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lik, setLik] = useState<Lik | null>(null);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState(false);

  async function naloziLik() {
    setNalaganje(true);
    setNapaka(false);

    try {
      if (!id) {
        throw new Error();
      }

      const odgovor = await fetch(
        'https://rickandmortyapi.com/api/character/' + id
      );

      if (!odgovor.ok) {
        throw new Error();
      }

      const podatki = await odgovor.json();
      setLik(podatki);
    } catch {
      setNapaka(true);
    } finally {
      setNalaganje(false);
    }
  }

  useEffect(() => {
    naloziLik();
  }, [id]);

  if (nalaganje) {
    return (
      <View style={styles.sredina}>
        <ActivityIndicator size="large" color="#333333" />
        <Text>Nalaganje podatkov...</Text>
      </View>
    );
  }

  if (napaka || !lik) {
    return (
      <View style={styles.sredina}>
        <Text>Podatkov ni bilo mogoče pridobiti.</Text>
        <Button title="Poskusi znova" onPress={naloziLik} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.ozadje}>
      <Image
        source={{ uri: lik.image }}
        style={styles.slika}
      />

      <Text style={styles.ime}>{lik.name}</Text>

      <Text style={styles.podatek}>Stanje: {lik.status}</Text>
      <Text style={styles.podatek}>Vrsta: {lik.species}</Text>
      <Text style={styles.podatek}>Spol: {lik.gender}</Text>
      <Text style={styles.podatek}>Izvor: {lik.origin.name}</Text>
      <Text style={styles.podatek}>Lokacija: {lik.location.name}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ozadje: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  sredina: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    gap: 10,
  },
  slika: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
  },
  ime: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
  },
  podatek: {
    fontSize: 17,
    marginBottom: 12,
  },
});