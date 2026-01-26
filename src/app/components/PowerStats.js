import { View, Text, StyleSheet } from "react-native";
import CustomRadarChart from "./RadarChart";

export default function PowerStats({ value }) {
  // Fallback if data is missing
  if (!value || !value.stats || value.stats.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Loading Stats...</Text>
      </View>
    );
  }

  // Map stats to shorter labels for better fit
  const formatLabel = (name) => {
    const map = {
      hp: "HP",
      attack: "Atk",
      defense: "Def",
      "special-attack": "Sp.Atk",
      "special-defense": "Sp.Def",
      speed: "Spd",
    };
    return map[name] || name;
  };

  const chartData = value.stats.map((s) => ({
    label: formatLabel(s.name),
    value: s.value,
  }));

  return (
    <View style={styles.container}>
      <CustomRadarChart data={chartData} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#102A43",
    borderRadius: 10,
    width: "100%",
    height: "100%",
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});
