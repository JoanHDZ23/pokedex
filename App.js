import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import Pantalla from "./src/app/view/Pantalla";

export default function App() {
  return (
    <View style={styles.container}>
      <Pantalla />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E10600",
    alignItems: "center",
    justifyContent: "center",
  },
});
