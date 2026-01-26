import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Image, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { getPokemon } from "../../../services/pokemonApi";
import {
  saveFavorite,
  removeFavorites,
  isFavorite,
  getFavorites,
} from "../../../utils/storage";

import PokeCard from "../components/PokeCard";
import PowerStats from "../components/PowerStats";
import SearchPokedex from "../components/SearchPokedex";

export default function Pantalla() {
  const [pokemon, setPokemon] = useState("pikachu");
  const [showStats, setShowStats] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [fav, setFav] = useState(false);
  const [favoritesList, setFavoritesList] = useState([]);

  const [value, setValue] = useState({
    id: 0,
    pokemon: "",
    img: "",
    types: [],
    stats: [],
    description: "",
  });

  // 🔹 ÚNICA PETICIÓN
  useEffect(() => {
    let mounted = true;

    getPokemon(pokemon).then((data) => {
      if (!mounted) return;

      const newValue = {
        id: data.id,
        pokemon: data.name,
        img: data.sprites.front_default,
        types: data.types.map((t) => t.type.name),
        stats: data.stats.map((s) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
        description: data.description || "No description available.",
      };

      setValue(newValue);
      setFav(isFavorite(data.name));
    });

    return () => (mounted = false);
  }, [pokemon]);

  // Navigation handlers
  const handleNext = () => {
    if (value.id) setPokemon(value.id + 1);
  };

  const handlePrev = () => {
    if (value.id > 1) setPokemon(value.id - 1);
  };

  // ⭐ Toggle favorito
  const toggleFavorite = () => {
    if (fav) {
      removeFavorites(value.pokemon);
      setFav(false);
    } else {
      saveFavorite(value);
      setFav(true);
    }
  };

  const handleShowFavorites = () => {
    setFavoritesList(getFavorites());
    setShowFavorites(true);
    setShowStats(false);
  };

  const selectFavorite = (favPokemon) => {
    setPokemon(favPokemon.pokemon);
    setShowFavorites(false);
  };

  return (
    <View style={styles.pokedex}>
      {/* Screen Area */}
      <View style={[styles.screenContainer, (showStats || showFavorites) && styles.screenContainerExpanded]}>
        <View style={[styles.screen, (showStats || showFavorites) && styles.screenExpanded]}>
          {showStats ? (
            <View style={styles.statsContainer}>
              <PowerStats value={value} />
              <TouchableOpacity
                style={styles.statsBackBtn}
                onPress={() => setShowStats(false)}
              >
                <Text style={styles.statsBackText}>◀ BACK</Text>
              </TouchableOpacity>
            </View>
          ) : showFavorites ? (
            <View style={[styles.statsContainer, styles.favoritesContainer]}>
              <Text style={styles.favTitle}>Stored Favorites</Text>
              {favoritesList.length === 0 ? (
                <Text style={styles.noFavText}>No favorites yet!</Text>
              ) : (
                <FlatList
                  data={favoritesList}
                  keyExtractor={(item) => item.pokemon}
                  style={styles.favList}
                  contentContainerStyle={{ paddingBottom: 50 }}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.favItem}
                      onPress={() => selectFavorite(item)}
                    >
                      <Image source={{ uri: item.img }} style={styles.favImg} />
                      <Text style={styles.favName}>
                        #{item.id} {item.pokemon}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              )}
              <TouchableOpacity
                style={styles.statsBackBtn}
                onPress={() => setShowFavorites(false)}
              >
                <Text style={styles.statsBackText}>◀ BACK</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <PokeCard value={value} />
          )}
        </View>
        {(!showStats && !showFavorites) && (
          <View style={styles.screenDecor}>
            <View style={styles.redDot} />
            <View style={styles.redDot} />
            <View style={styles.lines} />
          </View>
        )}
      </View>

      {/* Controls Area */}
      {(!showStats && !showFavorites) && (
        <>
          <View style={styles.controls}>
            <View style={styles.controlsRow}>
              {/* Big Blue Button & Fav */}
              <View style={styles.leftControls}>
                <TouchableOpacity
                  style={styles.bigBlueBtn}
                  onPress={() => setShowStats(true)}
                >
                  <View style={styles.bigBlueBtnHighlight} />
                </TouchableOpacity>
                
                <TouchableOpacity
                   style={styles.smallBtn}
                   onPress={toggleFavorite}
                 >
                   <Text style={styles.smallBtnText}>{fav ? "★" : "☆"}</Text>
                 </TouchableOpacity>

                <TouchableOpacity
                   style={[styles.smallBtn, { backgroundColor: "#5C6BC0", borderColor: "#3949AB" }]}
                   onPress={handleShowFavorites}
                 >
                   <Text style={[styles.smallBtnText, { fontSize: 12, fontWeight: "bold" }]}>LIST</Text>
                 </TouchableOpacity>
              </View>

              {/* D-Pad */}
              <View style={styles.dpad}>
                <View style={styles.dpadRow}>
                  <View style={styles.dpadBtnInvisible} />
                  <TouchableOpacity style={styles.dpadBtn} />
                  <View style={styles.dpadBtnInvisible} />
                </View>
                <View style={styles.dpadRow}>
                  <TouchableOpacity style={styles.dpadBtn} onPress={handlePrev}>
                    <Text style={styles.arrow}>◀</Text>
                  </TouchableOpacity>
                  <View style={styles.dpadCenter} />
                  <TouchableOpacity style={styles.dpadBtn} onPress={handleNext}>
                    <Text style={styles.arrow}>▶</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.dpadRow}>
                  <View style={styles.dpadBtnInvisible} />
                  <TouchableOpacity style={styles.dpadBtn} />
                  <View style={styles.dpadBtnInvisible} />
                </View>
              </View>
            </View>

            <SearchPokedex onSelect={setPokemon} />
          </View>

          {/* Description Area */}
          <View style={styles.descriptionBox}>
            <Text style={styles.pokemonName}>
              #{value.id} {value.pokemon}
            </Text>
            <Text style={styles.descriptionText}>{value.description}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pokedex: {
    width: 350,
    backgroundColor: "#DC0A2D", // Pokedex Red
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  screenContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    paddingBottom: 10,
    marginBottom: 20,
    borderBottomLeftRadius: 30,
  },
  screen: {
    backgroundColor: "#232323", // Dark screen background
    borderRadius: 10,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#555",
  },
  statsContainer: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  statsBackBtn: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  statsBackText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  screenDecor: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
    paddingHorizontal: 10,
  },
  redDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FF0000",
    marginRight: 5,
  },
  lines: {
    width: 20,
    height: 2,
    backgroundColor: "#333",
  },
  controls: {
    width: "100%",
    marginBottom: 15,
    zIndex: 10,
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  leftControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  bigBlueBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#102A43", // Dark Blue
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    elevation: 5,
  },
  bigBlueBtnHighlight: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1F4263", // Lighter blue for 3D effect
  },
  smallBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FFD700", // Gold for Fav
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DAA520",
  },
  smallBtnText: {
    fontSize: 16,
    color: "#fff",
  },
  dpad: {
    width: 90,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  dpadRow: {
    flexDirection: "row",
  },
  dpadBtn: {
    width: 30,
    height: 30,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
  dpadBtnInvisible: {
    width: 30,
    height: 30,
  },
  dpadCenter: {
    width: 30,
    height: 30,
    backgroundColor: "#222",
  },
  arrow: {
    color: "#555",
    fontSize: 18,
    fontWeight: "bold",
  },
  descriptionBox: {
    width: "100%",
    backgroundColor: "#4CAF50", // Green box
    borderRadius: 10,
    padding: 10,
    minHeight: 80,
    borderWidth: 2,
    borderColor: "#2E7D32",
  },
  pokemonName: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
    textTransform: "capitalize",
    color: "#000",
  },
  descriptionText: {
    fontSize: 12,
    color: "#000",
    lineHeight: 16,
  },
  screenContainerExpanded: {
    flex: 1,
    marginBottom: 0,
    minHeight: 400,
  },
  screenExpanded: {
    height: 480, // Fixed height to ensure scrolling works within bounds
  },
  favoritesContainer: {
    justifyContent: "flex-start",
    paddingTop: 10,
  },
  favTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  noFavText: {
    color: "#aaa",
    marginTop: 20,
  },
  favList: {
    width: "100%",
    paddingHorizontal: 20,
    flex: 1, // Take available space
  },
  favItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 8,
    padding: 8,
    borderRadius: 8,
  },
  favImg: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  favName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
});
