import { View, Text, Image, StyleSheet } from "react-native";

export default function PokeCard({ value }) {
  if (!value.pokemon) return null;

  return (
    <View style={styles.card}>
      <Image source={{ uri: value.img }} style={styles.img} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  img: {
    width: 150,
    height: 150,
  },
  // name: {
  //   fontWeight: "bold",
  //   marginVertical: 5,
  //   textTransform: "capitalize",
  //   color: "#fff", 
  // },
  // types: {
  //   flexDirection: "row",
  //   gap: 5,
  // },
  // type: {
  //   backgroundColor: "#4CAF50",
  //   color: "#fff",
  //   paddingHorizontal: 6,
  //   borderRadius: 5,
  // },
});
