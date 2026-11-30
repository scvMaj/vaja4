import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

type Lik = {
  id: number;
  name: string;
  image: string;
  species: string;
};

export default function Domov() {
  const [liki, setLiki] = useState<Lik[]>([]);

  async function naloziLike() {
    const odgovor = await fetch('https://rickandmortyapi.com/api/character');
    const podatki = await odgovor.json();

    setLiki(podatki.results);
  }

  useEffect(() => {
    naloziLike();
  }, []);

  return (
    <View style={styles.ozadje}>
      <FlatList
        data={liki}
        keyExtractor={lik => lik.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.kartica}>
            <Image
              source={{ uri: item.image }}
              style={styles.slika}
            />

            <View>
              <Text style={styles.ime}>{item.name}</Text>
              <Text style={styles.vrsta}>{item.species}</Text>
            </View>
          </View>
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