import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Pantalla from './src/app/view/Pantalla';
import NavBotones from './src/app/components/NavBotones';
import { useState } from 'react';
import Favorites from './src/app/components/Favorites';

export default function App() {
  const [mod, setMod] = useState(true);
  const [fav, setFav] = useState(false);
  const [save, setSave] = useState("home");

  return (
    <View style={styles.container}>
      {save === "home" ? (
        <Pantalla
          mod={mod}
          setMod={setMod}
          fav={fav}
          setFav={setFav}
        />
      ) : (
        <Favorites setFav={setFav} />
      )}
      <NavBotones mod={mod} setMod={setMod} fav={fav} setFav={setFav} save={save} setSave={setSave}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f30808',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 15,
  },
});


