import { View, Text, StyleSheet, FlatList, Dimensions } from "react-native";
import { useEffect, useState } from "react";
import { getFavorites } from "../../../utils/storage";
import PokeCard from "./PokeCard";

const CARD_WIDTH = 300;
const SPACING = 15;

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  if (!favorites.length) {
    return (
      <View style={styles.empty}>
        <Text>No hay favoritos ⭐</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>⭐ Favoritos</Text>

      {/* 👇 VENTANA DEL CARRUSEL */}
      <View style={styles.carouselContainer}>
        <FlatList
          data={favorites}
          horizontal
          keyExtractor={(item) => item.pokemon}
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + SPACING}
          decelerationRate="fast"
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <PokeCard poke={item.pokemon} />
            </View>
          )}
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    marginTop: 20,
  },

  title: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 16,
  },

  carouselContainer: {
    width: CARD_WIDTH,
    overflow: "hidden", // 🔥 CLAVE
  },

  list: {
    paddingHorizontal: 0,
  },

  card: {
    width: CARD_WIDTH,
    marginRight: SPACING,
  },

  empty: {
    marginTop: 40,
  },
});

