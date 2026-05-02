import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useAccessibility } from "@/context/AccessibilityContext";

export function ScanlineOverlay() {
  const { reducedGlitch } = useAccessibility();
  const opacity = useRef(new Animated.Value(0.03)).current;

  useEffect(() => {
    if (reducedGlitch) {
      opacity.setValue(0.01);
      return;
    }
    const pulse = Animated.sequence([
      Animated.timing(opacity, { toValue: 0.06, duration: 2000, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.02, duration: 2000, useNativeDriver: true }),
    ]);
    const loop = Animated.loop(pulse);
    loop.start();
    return () => loop.stop();
  }, [opacity, reducedGlitch]);

  const lineCount = reducedGlitch ? 30 : 120;
  const lines = Array.from({ length: lineCount }, (_, i) => i);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity, zIndex: 0, pointerEvents: "none" }]}>
      {lines.map((i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            top: reducedGlitch ? i * 26 : i * 8,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: "#181818",
          }}
        />
      ))}
    </Animated.View>
  );
}

export function DotPattern() {
  return (
    <View style={[StyleSheet.absoluteFill, { zIndex: 0, pointerEvents: "none" }]}>
      {Array.from({ length: 40 }, (_, row) =>
        Array.from({ length: 20 }, (_, col) => (
          <View
            key={`${row}-${col}`}
            style={{
              position: "absolute",
              top: row * 24 + 12,
              left: col * 24 + 12,
              width: 1.5,
              height: 1.5,
              borderRadius: 1,
              backgroundColor: "#d4ccb6",
              opacity: 0.5,
            }}
          />
        ))
      )}
    </View>
  );
}
