
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Image, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Lik = {
  id: number;
  name: string;
  image: string;
  species: string;
  status: string;
};

export default function Domov() {
  const [liki, setLiki] = useState<Lik[]>([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState(false);
  const [osvezevanje, setOsvezevanje] = useState(false);
  const [iskanje, setIskanje] = useState('');
  const router = useRouter();

  function nakljucniLik() {
  const indeks = Math.floor(Math.random() * liki.length);
  const lik = liki[indeks];

  if (lik) {
    router.push({
      pathname: '/podrobnosti',
      params: { id: lik.id.toString() },
    });
  }
}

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
        <ActivityIndicator size="large" color="#33482e" />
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
        data={filtriraniLiki}
        keyExtractor={lik => lik.id.toString()}
        numColumns={2}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={osvezevanje}
            onRefresh={() => naloziLike(true)}
          />
        }
        ListHeaderComponent={
          <View>
            <Image
              source={require('../../assets/images/slika6.jpeg')}
              style={styles.naslovna}
            />

            <Text style={styles.naslov}>Rick & Morty</Text>

            <TouchableOpacity
              style={styles.nakljucniGumb}
                onPress={nakljucniLik}
>
                <Text style={styles.besediloGumba}>Naključen lik</Text>
              </TouchableOpacity>

            <TextInput
              style={styles.iskalnik}
              placeholder="Poišči lik..."
              placeholderTextColor="#888888"
              value={iskanje}
              onChangeText={setIskanje}
            />

            <Text style={styles.podnaslov}>Liki</Text>
          </View>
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

            <Text style={styles.ime}>{item.name}</Text>

            <Text style={styles.vrsta}>
              {item.species} · {item.status}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  nakljucniGumb: {
  backgroundColor: '#33482e',
  padding: 14,
  borderRadius: 8,
  marginTop: 15,
  marginBottom: 15,
  alignItems: 'center',
  },
besediloGumba: {
  color: '#ffffff',
  fontSize: 16,
  fontWeight: 'bold',
  },

  ozadje: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 15,
  },
  sredina: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    gap: 10,
  },
  naslovna: {
    width: '100%',
    height: 190,
    borderRadius: 8,
    marginTop: 10,
  },
  naslov: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 18,
  },
  opis: {
    fontSize: 15,
    color: '#666666',
    marginTop: 5,
    marginBottom: 20,
  },
  iskalnik: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    color: '#222222',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20,
  },
  podnaslov: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222222',
  },
  kartica: {
    width: '48%',
    marginHorizontal: '1%',
    marginBottom: 20,
  },
  slika: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
  },
  ime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 8,
  },
  vrsta: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },
  prazno: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666666',
  },
});
