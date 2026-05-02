import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { GlitchText } from "@/components/GlitchText";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { LanguageToggle } from "@/components/LanguageToggle";
import { flashcards } from "@/constants/flashcardData";
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const SWIPE_THRESHOLD = 80;

export default function FlashcardsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t } = useLang();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  const flipAnim = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(1)).current;

  const currentCard = flashcards[index];

  const flipCard = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!flipped) {
      Animated.spring(flipAnim, { toValue: 1, useNativeDriver: true }).start();
    } else {
      Animated.spring(flipAnim, { toValue: 0, useNativeDriver: true }).start();
    }
    setFlipped(!flipped);
  };

  const goNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.timing(cardOpacity, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      flipAnim.setValue(0);
      setFlipped(false);
      translateX.setValue(0);
      if (index + 1 >= flashcards.length) {
        setDone(true);
      } else {
        setIndex(index + 1);
        Animated.timing(cardOpacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      }
    });
  };

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setDone(false);
    flipAnim.setValue(0);
    cardOpacity.setValue(1);
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10,
      onPanResponderMove: (_, g) => translateX.setValue(g.dx),
      onPanResponderRelease: (_, g) => {
        if (g.dx > SWIPE_THRESHOLD) {
          goNext();
        } else {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ["180deg", "360deg"] });

  if (done) {
    return (
      <View style={[styles.root, { backgroundColor: colors.ink }]}>
        <ScanlineOverlay />
        <View style={[styles.center, { paddingTop: topPad, paddingBottom: bottomPad, zIndex: 1 }]}>
          <Text style={[styles.doneTag, { color: colors.orange }]}>{t.flashcards.tag}</Text>
          <GlitchText text={t.flashcards.done} style={[styles.doneTitle, { color: colors.cream }]} speed={20} />
          <Text style={[styles.doneCount, { color: colors.gold }]}>{flashcards.length}/{flashcards.length}</Text>
          <Pressable onPress={restart} style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? colors.orange : colors.cream }]}>
            {({ pressed }) => <Text style={[styles.btnText, { color: pressed ? colors.cream : colors.ink }]}>{t.flashcards.restart}</Text>}
          </Pressable>
          <Pressable onPress={() => router.back()} style={styles.backBtnWrap}>
            <Text style={[styles.backBtnText, { color: "#c4bca8" }]}>{t.common.back}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <View style={{ flex: 1, zIndex: 1 }}>
      <View style={[styles.header, { paddingTop: topPad + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backPress}>
          <Feather name="x" size={20} color={colors.ink} />
        </Pressable>
        <Text style={[styles.headerTag, { color: colors.orange }]}>{t.flashcards.tag}</Text>
        <Text style={[styles.headerProgress, { color: colors.graphite }]}>
          {index + 1} {t.flashcards.cardOf} {flashcards.length}
        </Text>
        <LanguageToggle />
      </View>

      <View style={styles.progressRow}>
        {flashcards.map((_, i) => (
          <View
            key={i}
            style={[styles.progressDot, { backgroundColor: i <= index ? colors.orange : colors.muted }]}
          />
        ))}
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.cardContainer, { opacity: cardOpacity, transform: [{ translateX }] }]}
      >
        <Pressable onPress={flipCard} style={{ flex: 1 }}>
          <Animated.View style={[styles.cardFace, styles.cardFront, { borderColor: colors.border, backgroundColor: colors.cream, transform: [{ rotateY: frontInterpolate }] }]}>
            <Text style={[styles.cardTag, { color: colors.orange }]}>{currentCard.tag}</Text>
            <Text style={[styles.cardFrontText, { color: colors.ink }]}>{currentCard.front}</Text>
            <View style={styles.cardHint}>
              <Text style={[styles.cardHintText, { color: colors.graphite }]}>{t.flashcards.tapToFlip}</Text>
              <Feather name="refresh-cw" size={12} color={colors.graphite} />
            </View>
          </Animated.View>
          <Animated.View style={[styles.cardFace, styles.cardBack, { backgroundColor: colors.ink, borderColor: colors.ink, transform: [{ rotateY: backInterpolate }] }]}>
            <Text style={[styles.cardTag, { color: colors.orange }]}>{currentCard.tag}</Text>
            <Text style={[styles.cardBackTitle, { color: colors.cream }]}>{currentCard.front}</Text>
            <Text style={[styles.cardBackBody, { color: "#c4bca8" }]}>{currentCard.back}</Text>
          </Animated.View>
        </Pressable>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + 16 }]}>
        <Text style={[styles.footerHint, { color: colors.graphite }]}>
          {t.flashcards.swipeNext}
        </Text>
        <Pressable
          onPress={goNext}
          style={({ pressed }) => [styles.nextBtn, { backgroundColor: pressed ? colors.orange : colors.ink }]}
        >
          <Text style={[styles.nextBtnText, { color: colors.cream }]}>{t.common.next}</Text>
          <Feather name="arrow-right" size={16} color={colors.cream} />
        </Pressable>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  backPress: { padding: 4 },
  headerTag: { flex: 1, fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  headerProgress: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1 },
  progressRow: { flexDirection: "row", flexWrap: "wrap", gap: 3, paddingHorizontal: 20, paddingVertical: 12 },
  progressDot: { width: 6, height: 6 },
  cardContainer: { flex: 1, paddingHorizontal: 20, paddingVertical: 12 },
  cardFace: { position: "absolute", width: "100%", height: "100%", padding: 28, borderWidth: 2, backfaceVisibility: "hidden" },
  cardFront: {},
  cardBack: { top: 0 },
  cardTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 },
  cardFrontText: { fontFamily: "Inter_700Bold", fontSize: 32, lineHeight: 36, letterSpacing: -0.5, flex: 1 },
  cardHint: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: "auto" },
  cardHintText: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase" },
  cardBackTitle: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.3, marginBottom: 16 },
  cardBackBody: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 20, flex: 1 },
  footer: { paddingHorizontal: 20, paddingTop: 12, flexDirection: "row", alignItems: "center", gap: 12 },
  footerHint: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", flex: 1 },
  nextBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 14, paddingHorizontal: 20 },
  nextBtnText: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase" },
  doneTag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  doneTitle: { fontFamily: "Inter_700Bold", fontSize: 40, letterSpacing: -1, textTransform: "uppercase", marginBottom: 16 },
  doneCount: { fontFamily: "Inter_700Bold", fontSize: 60, letterSpacing: -2, marginBottom: 32 },
  btn: { padding: 18, width: "100%", alignItems: "center", marginBottom: 12 },
  btnText: { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" },
  backBtnWrap: { padding: 12 },
  backBtnText: { fontFamily: "Inter_400Regular", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" },
});
