import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Polygon, Line, Text as SvgText, Rect, G } from "react-native-svg";

export default function CustomRadarChart({ data, maxValue = 150 }) {
  const size = 240;
  const center = size / 2;
  const radius = 80; // Radius of the chart
  const statsCount = data.length;
  const angleSlice = (Math.PI * 2) / statsCount;

  // Helper to calculate coordinates
  const getCoordinates = (value, index) => {
    const angle = index * angleSlice - Math.PI / 2; // Start from top
    // Clamp value to maxValue for visual representation
    const visualValue = Math.min(value, maxValue);
    const r = (visualValue / maxValue) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Generate grid webs (concentric polygons)
  const gridLevels = 5;
  const gridWebs = [];
  for (let i = 1; i <= gridLevels; i++) {
    const levelRadius = (radius / gridLevels) * i;
    const points = data
      .map((_, index) => {
        const angle = index * angleSlice - Math.PI / 2;
        const x = center + levelRadius * Math.cos(angle);
        const y = center + levelRadius * Math.sin(angle);
        return `${x},${y}`;
      })
      .join(" ");
    gridWebs.push(points);
  }

  // Generate axis lines
  const axisLines = data.map((_, index) => {
    const angle = index * angleSlice - Math.PI / 2;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return { x1: center, y1: center, x2: x, y2: y };
  });

  // Generate data polygon
  const dataPoints = data
    .map((stat, index) => {
      const { x, y } = getCoordinates(stat.value, index);
      return `${x},${y}`;
    })
    .join(" ");

  // Generate labels
  const labels = data.map((stat, index) => {
    const angle = index * angleSlice - Math.PI / 2;
    const labelRadius = radius + 25; // Distance for labels
    const x = center + labelRadius * Math.cos(angle);
    const y = center + labelRadius * Math.sin(angle);
    return { x, y, text: stat.label };
  });

  // Generate value badges (small rects with numbers)
  const badges = data.map((stat, index) => {
    const { x, y } = getCoordinates(stat.value, index);
    return { x, y, value: stat.value };
  });

  // Generate axis values (0, 30, 60, 90, 120, 150) along the top axis (index 0 usually Speed or HP)
  const axisValues = [];
  for (let i = 1; i <= gridLevels; i++) {
    const val = Math.round((maxValue / gridLevels) * i);
    const r = (radius / gridLevels) * i;
    const angle = -Math.PI / 2; // Top axis
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    axisValues.push({ x, y, value: val });
  }

  return (
    <View style={styles.container}>
      <Svg height={size} width={size + 40} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid Webs */}
        {gridWebs.map((points, i) => (
          <Polygon
            key={`grid-${i}`}
            points={points}
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="1"
            fill="none"
          />
        ))}

        {/* Axis Lines */}
        {axisLines.map((line, i) => (
          <Line
            key={`axis-${i}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="1"
          />
        ))}

        {/* Axis Values (Scale) - Optional, minimal visibility */}
        {axisValues.map((av, i) => (
           <SvgText
             key={`axis-val-${i}`}
             x={av.x + 2} // Slightly offset to right
             y={av.y - 2}
             fill="rgba(255,255,255,0.5)"
             fontSize="8"
             textAnchor="start"
           >
             {av.value}
           </SvgText>
        ))}

        {/* Data Polygon */}
        <Polygon
          points={dataPoints}
          fill="rgba(229, 115, 115, 0.6)" // Reddish transparent
          stroke="#FF8A65" // Orange-Red stroke
          strokeWidth="2"
        />

        {/* Labels (Stat Names) */}
        {labels.map((label, i) => (
          <SvgText
            key={`label-${i}`}
            x={label.x}
            y={label.y}
            fill="#fff"
            fontSize="11"
            fontWeight="bold"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {label.text}
          </SvgText>
        ))}

        {/* Value Badges (Numbers on vertices) */}
        {badges.map((b, i) => (
          <G key={`badge-${i}`} x={b.x} y={b.y}>
            <Rect
              x="-14"
              y="-9"
              width="28"
              height="18"
              rx="4"
              fill="#FFA726" // Orange background
            />
            <SvgText
              x="0"
              y="2" // slight vertical adjustment
              fill="#000"
              fontSize="10"
              fontWeight="bold"
              textAnchor="middle"
              alignmentBaseline="middle"
            >
              {b.value}
            </SvgText>
          </G>
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
