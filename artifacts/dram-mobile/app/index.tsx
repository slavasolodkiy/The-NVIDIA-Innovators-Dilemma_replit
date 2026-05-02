import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { useColors } from "@/hooks/useColors";

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const { width } = Dimensions.get("window");

function useGlitchReveal(target: string, startDelay: number, duration: number) {
  const [text, setText] = useState(Array(target.length).fill("_").join(""));
  const done = useRef(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let frame = 0;
      const totalFrames = 30;
      const interval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const revealed = Math.floor(progress * target.length);
        const chars = target.split("").map((c, i) => {
          if (c === "\n") return "\n";
          if (i < revealed) return c;
          return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        });
        setText(chars.join(""));
        if (frame >= totalFrames) {
          clearInterval(interval);
          setText(target);
          done.current = true;
        }
      }, duration / totalFrames);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, []);

  return text;
}

export default function SplashScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const lineOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const barWidth = useRef(new Animated.Value(0)).current;

  const titleText = useGlitchReveal("DRAM.GOLD", 300, 800);
  const taglineText = useGlitchReveal("INTELLIGENCE TERMINAL", 1300, 600);
  const subtitleText = useGlitchReveal("THE NVIDIA INNOVATOR'S DILEMMA", 900, 700);

  useEffect(() => {
    Animated.sequence([
      Animated.delay(100),
      Animated.timing(lineOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(titleOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(300),
      Animated.timing(subtitleOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(200),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(barWidth, { toValue: 1, duration: 1000, useNativeDriver: false }),
    ]).start(() => {
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 400);
    });
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.ink, paddingTop: topPad, paddingBottom: bottomPad }]}>
      <ScanlineOverlay />

      <View style={[styles.content, { zIndex: 1 }]}>
        <Animated.Text style={[styles.classTag, { color: colors.orange, opacity: lineOpacity }]}>
          {"// CLASSIFICATION: STRATEGIC · APRIL 2026"}
        </Animated.Text>
        <Animated.Text style={[styles.classTag, { color: colors.graphite, opacity: lineOpacity }]}>
          {"TE_MANUAL.1.5 · NODE_001 · DRAM.GOLD"}
        </Animated.Text>

        <View style={styles.titleBlock}>
          <Animated.Text style={[styles.title, { color: colors.gold, opacity: titleOpacity }]}>
            {titleText}
          </Animated.Text>
          <Animated.Text style={[styles.subtitle, { color: colors.cream, opacity: subtitleOpacity }]}>
            {subtitleText}
          </Animated.Text>
        </View>

        <View style={[styles.divider, { borderTopColor: colors.orange }]} />

        <Animated.Text style={[styles.tagline, { color: colors.orange, opacity: taglineOpacity }]}>
          {taglineText}
        </Animated.Text>

        <View style={[styles.progressTrack, { borderColor: "#5a5a5a" }]}>
          <Animated.View style={[styles.progressFill, {
            backgroundColor: colors.orange,
            width: barWidth.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
          }]} />
        </View>

        <Animated.Text style={[styles.bootText, { color: colors.graphite, opacity: taglineOpacity }]}>
          {"LOADING SYSTEM…"}
        </Animated.Text>
      </View>

      <View style={[styles.footer, { borderTopColor: "#2a2a2a", zIndex: 1 }]}>
        <Text style={[styles.footerText, { color: "#3a3a3a" }]}>
          {"SYS_REF: $ST_INCUMBENT  ///  STATUS: OPERATIONAL"}
        </Text>
        <Text style={[styles.footerText, { color: "#3a3a3a" }]}>
          {"[SYSTEM_BOOT_v1.0.0]  ///  SLAVA SOLODKIY"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: "center", gap: 12 },
  classTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" },
  titleBlock: { marginTop: 32, marginBottom: 8 },
  title: { fontFamily: "Inter_700Bold", fontSize: 64, lineHeight: 64, letterSpacing: -2, textTransform: "uppercase" },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16, letterSpacing: 2, textTransform: "uppercase", marginTop: 12 },
  divider: { borderTopWidth: 2, marginVertical: 20 },
  tagline: { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 3, textTransform: "uppercase" },
  progressTrack: { borderWidth: 1, height: 3, marginTop: 24 },
  progressFill: { height: "100%" },
  bootText: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", marginTop: 8 },
  footer: { borderTopWidth: 1, paddingHorizontal: 24, paddingVertical: 12, gap: 4 },
  footerText: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 1 },
});
