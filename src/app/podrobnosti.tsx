import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text } from 'react-native';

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

  async function naloziLik() {
    const odgovor = await fetch(
      'https://rickandmortyapi.com/api/character/' + id
    );

    const podatki = await odgovor.json();
    setLik(podatki);
  }

  useEffect(() => {
    if (id) {
      naloziLik();
    }
  }, [id]);

  if (!lik) {
    return <Text>Nalaganje...</Text>;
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