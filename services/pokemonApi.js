
export const getPokemon = async (name) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const data = await res.json();
  
  // Fetch species for description
  let description = "";
  try {
    const speciesRes = await fetch(data.species.url);
    const speciesData = await speciesRes.json();
    const entry = speciesData.flavor_text_entries.find(
      (e) => e.language.name === "es"
    );
    description = entry ? entry.flavor_text.replace(/\n/g, " ") : "";
  } catch (e) {
    console.log("Error fetching species", e);
  }

  return { ...data, description };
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