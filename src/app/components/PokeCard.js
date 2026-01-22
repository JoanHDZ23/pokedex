import { useEffect, useState } from "react"
import { Image, StyleSheet, Text, View } from "react-native"
import { getPokemon } from "../../../services/pokemonApi";


export default function PokeCard({ poke }) {
    const [pokemon, setPokemon] = useState(null);

    useEffect(() => {
        let mounted = true;
        getPokemon(poke).then((data) => {
            if (mounted) setPokemon(data);
        });
    }, [poke]);

    if (!pokemon) return null;
  return (
    <>
    <View style={styles.card}>
      <Text style={styles.title}>{pokemon.name}</Text>

      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={styles.image}
      />

      <View style={styles.types}>
        {pokemon.types.map((t) => (
          <Text key={t.slot} style={styles.type}>
            {t.type.name}
          </Text>
        ))}
      </View>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
    card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    height: "80%",
    width: "100%",
    marginBottom: 10,
    alignItems: "center",
  },
  image: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  types: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  type: {
    fontSize: 14,
    color: "#444",
    textTransform: "capitalize",
  },
})