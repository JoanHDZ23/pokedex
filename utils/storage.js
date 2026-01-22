const KEY = "favorites";

// Obtener todos
export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

// Guardar SIN repetir
export const saveFavorite = (pokemon) => {
  const data = getFavorites();

  const exists = data.some((p) => p.pokemon === pokemon.pokemon);
  if (exists) return; // 🚫 NO DUPLICA

  data.push(pokemon);
  localStorage.setItem(KEY, JSON.stringify(data));
};

// Eliminar
export const removeFavorites = (name) => {
  const data = getFavorites().filter((p) => p.pokemon !== name);
  localStorage.setItem(KEY, JSON.stringify(data));
};

// Validar si existe
export const isFavorite = (name) => {
  const data = getFavorites();
  return data.some((p) => p.pokemon === name);
};
