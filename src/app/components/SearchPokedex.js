import { useEffect, useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { getPokemonList } from "../../../services/pokemonApi";

export default function SearchPokedex({ onSelect }) {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    getPokemonList().then(setList);
  }, []);

  const getScore = (name, search) => {
    if (name === search) return 100;
    if (name.startsWith(search)) return 80;
    if (name.includes(search)) return 50;
    return 0;
  };

  const handleSearch = (text) => {
    setQuery(text);

    if (!text) {
      setResults([]);
      return;
    }

    const search = text.toLowerCase();

    const filtered = list
      .map((p) => ({
        ...p,
        score: getScore(p.name.toLowerCase(), search),
      }))
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    setResults(filtered);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar Pokémon..."
        value={query}
        onChangeText={handleSearch}
        style={styles.input}
        autoCapitalize="none"
      />

      {results.length > 0 && (
    <View style={styles.dropdown}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              onSelect(item.name);
              setQuery("");
              setResults([]);
            }}
          >
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 360,
    position: "relative",
    zIndex: 10, // iOS
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },

  dropdown: {
    position: "absolute",
    top: 55, 
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    zIndex: 20,
    elevation: 20, 
    maxHeight: 220,
    overflow: "hidden",
  },

  item: {
    backgroundColor: "#868282",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#777",
  },

  text: {
    color: "#fff",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
});
