
export const getPokemon = async (name) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const data = await res.json();
  console.log(data);
  return data;
};


export const getPokemonList = async () => {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0");

    if (!res.ok) {
      throw new Error("Error al cargar la lista")
    }

    const data = await res.json();

    return data.results;

  } catch (error) {
    console.log(error);
    return [];
  }
};