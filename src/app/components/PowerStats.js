import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Polygon, Line, Text as SvgText } from "react-native-svg";
import { getPokemon } from "../../../services/pokemonApi";

const CARD_WIDTH = 250;
const SVG_SIZE = 220;
const CENTER = SVG_SIZE / 2;
const RADIUS = 85;
const MAX_STAT = 150;

const LABELS = ["HP", "Atk", "Def", "Sp.Atk", "Sp.Def", "Speed"];
const STAT_KEYS = [
  "hp",
  "attack",
  "defense",
  "special-attack",
  "special-defense",
  "speed",
];

export default function PowerStats({ pokemon }) {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    if (!pokemon) return;

    getPokemon(pokemon).then((data) => {
      const values = STAT_KEYS.map((key) => {
        const stat = data.stats.find((s) => s.stat.name === key);
        return stat ? stat.base_stat : 0;
      });
      setStats(values);
    });
  }, [pokemon]);

  if (!stats.length) return null;

  const angleStep = (Math.PI * 2) / stats.length;

  const getPoint = (value, index) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / MAX_STAT) * RADIUS;

    return {
      x: CENTER + r * Math.cos(angle),
      y: CENTER + r * Math.sin(angle),
    };
  };

  const polygonPoints = stats
    .map((value, i) => {
      const p = getPoint(value, i);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Stats</Text>

      <Svg width={SVG_SIZE} height={SVG_SIZE}>
        {/* GRID */}
        {[0.25, 0.5, 0.75, 1].map((scale, i) => (
          <Polygon
            key={i}
            points={stats
              .map((_, idx) => {
                const angle = angleStep * idx - Math.PI / 2;
                const r = RADIUS * scale;
                return `${CENTER + r * Math.cos(angle)},${
                  CENTER + r * Math.sin(angle)
                }`;
              })
              .join(" ")}
            fill="none"
            stroke="#ffffff33"
          />
        ))}

        {/* AXES */}
        {stats.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          return (
            <Line
              key={i}
              x1={CENTER}
              y1={CENTER}
              x2={CENTER + RADIUS * Math.cos(angle)}
              y2={CENTER + RADIUS * Math.sin(angle)}
              stroke="#ffffff33"
            />
          );
        })}

        {/* DATA */}
        <Polygon
          points={polygonPoints}
          fill="rgba(244,67,54,0.45)"
          stroke="#F44336"
          strokeWidth={2}
        />

        {/* LABELS */}
        {LABELS.map((label, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const x = CENTER + (RADIUS + 14) * Math.cos(angle);
          const y = CENTER + (RADIUS + 14) * Math.sin(angle);

          return (
            <SvgText
              key={i}
              x={x}
              y={y}
              fill="#fff"
              fontSize="11"
              textAnchor="middle"
            >
              {label}
            </SvgText>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0D2A4A",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    width: CARD_WIDTH,      
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 6,
    fontSize: 16,
  },
});
