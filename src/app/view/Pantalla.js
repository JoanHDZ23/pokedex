
import { StyleSheet, Text, View } from 'react-native'
import PokeCard from '../components/PokeCard';
import PowerStats from '../components/PowerStats';
import SearchPokedex from '../components/SearchPokedex';
import { useEffect, useState } from 'react';
import { getPokemon } from '../../../services/pokemonApi';
import { isFavorite, removeFavorites, saveFavorite } from '../../../utils/storage';


export default function Pantalla({ mod, setMod, fav, setFav }) {
  const [pokemon, setPokemon] = useState("rattata");
  const [value, setValue] = useState({
    pokemon: "",
    img: "",
    types: [],
    stats: []
  });
  useEffect(() => {
    if (!pokemon) return;

    let mounted = true;

    getPokemon(pokemon).then((data)=> {
      if (!mounted) return;

      setValue({
        pokemon: data.name,
        img: data.sprites.front_default,
        types: data.types.map((t)=> t.type.name),
        stats: data.stats.map((s)=> ({
          name: s.stat.name,
          value: s.base_stat,
        })),
      });
    });

    return ()=> {
      mounted= false;
    };
  }, [pokemon]);

  // Guardar Favorito
  useEffect(() => {
    if (!fav || !value.pokemon) return;

    saveFavorite(value);
    console.log(value);
  }, [fav, value]);

  useEffect(() => {
    if (!pokemon) return;

    setFav(isFavorite(pokemon));
  }, [pokemon]);

  // 🔹 Eliminar favorito
  useEffect(() => {
    if (fav || !pokemon) return;

    removeFavorites(pokemon);
  }, [fav, pokemon]);

  

  return (
    <View style={styles.container}>
      <View style={styles.screen}>
        <SearchPokedex
        onSelect={(name) => {
          setPokemon(name);
          setMod(true);
        }}
      />

        {mod ? (
          <PokeCard poke={pokemon} />
        ) : (
          <PowerStats pokemon={pokemon} />
        )}
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#E10600",
    alignItems: "center",
  },
  screen: {
    width: 300,  
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
});

