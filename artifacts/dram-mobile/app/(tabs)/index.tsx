import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { GlitchText, GlitchLoop } from "@/components/GlitchText";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

function NewsTicker({ text }: { text: string }) {
  const colors = useColors();
  const tickerWidth = text.length * 8.5;
  const translateX = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(translateX, {
        toValue: -tickerWidth,
        duration: tickerWidth * 28,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [text]);

  return (
    <View style={[styles.ticker, { borderTopColor: colors.border, borderBottomColor: colors.border, backgroundColor: colors.ink }]}>
      <Text style={[styles.tickerLabel, { color: colors.orange }]}>LIVE</Text>
      <View style={{ flex: 1, overflow: "hidden" }}>
        <Animated.Text
          style={[styles.tickerText, { color: colors.lime, transform: [{ translateX }] }]}
          numberOfLines={1}
        >
          {text}
        </Animated.Text>
      </View>
    </View>
  );
}

function StatCard({
  label, value, ctx, accent, delay,
}: {
  label: string; value: string; ctx: string; accent?: boolean; delay: number;
}) {
  const colors = useColors();
  const translateY = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, { toValue: 0, duration: 600, delay, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.statCard, { borderColor: colors.border, opacity, transform: [{ translateY }] }]}>
      <Text style={[styles.statKey, { color: colors.graphite }]}>{label}</Text>
      <Text style={[styles.statValue, accent ? { color: colors.orange } : { color: colors.gold }]}>{value}</Text>
      <Text style={[styles.statCtx, { color: colors.graphite }]}>{ctx}</Text>
    </Animated.View>
  );
}

function ContentTile({
  label, title, icon, onPress, delay, access,
}: {
  label: string; title: string; icon: keyof typeof Feather.glyphMap; onPress: () => void; delay: number; access: string;
}) {
  const colors = useColors();
  const scale = useRef(new Animated.Value(0.95)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, delay, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 500, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ scale }], flex: 1 }}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.contentTile, { borderColor: colors.border, backgroundColor: pressed ? colors.ink : colors.cream }]}
      >
        {({ pressed }) => (
          <>
            <Text style={[styles.tilePlatform, { color: pressed ? colors.lime : colors.orange }]}>{label}</Text>
            <View style={[styles.tileGlyph, { backgroundColor: pressed ? colors.cream : colors.ink }]}>
              <Feather name={icon} size={20} color={pressed ? colors.ink : colors.cream} />
            </View>
            <Text style={[styles.tileTitle, { color: pressed ? colors.cream : colors.ink }]} numberOfLines={2}>{title}</Text>
            <Text style={[styles.tileArrow, { color: pressed ? colors.lime : colors.graphite }]}>→ {access}</Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t } = useLang();
  const headerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1, zIndex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
          <Text style={[styles.headerTag, { color: colors.orange }]}>{t.home.tag}</Text>
          <LanguageToggle />
        </Animated.View>

        <View style={styles.hero}>
          <GlitchLoop text={t.home.title} style={[styles.heroTitle, { color: colors.gold }]} />
          <GlitchText text={t.home.subtitle} style={[styles.heroSubtitle, { color: colors.graphite }]} speed={30} />
        </View>

        <NewsTicker text={t.home.ticker} />

        <View style={styles.statsGrid}>
          <StatCard label={t.home.statNvidiaMargin} value={t.home.statNvidiaMarginVal} ctx={t.home.statNvidiaMarginCtx} accent delay={300} />
          <StatCard label={t.home.statAICapex} value={t.home.statAICapexVal} ctx={t.home.statAICapexCtx} delay={400} />
          <StatCard label={t.home.statDramShortage} value={t.home.statDramShortageVal} ctx={t.home.statDramShortageCtx} accent delay={500} />
          <StatCard label={t.home.statInference} value={t.home.statInferenceVal} ctx={t.home.statInferenceCtx} delay={600} />
        </View>

        <View style={[styles.divider, { borderColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.home.sections}</Text>
        </View>

        <View style={styles.tilesRow}>
          <ContentTile label={t.tabs.book} title={t.home.bookTeaser} icon="book-open" onPress={() => router.push("/(tabs)/book")} delay={700} access={t.home.access} />
          <ContentTile label={t.tabs.dram} title={t.home.dramTeaser} icon="cpu" onPress={() => router.push("/(tabs)/dram")} delay={800} access={t.home.access} />
          <ContentTile label={t.tabs.quiz} title={t.home.quizTeaser} icon="zap" onPress={() => router.push("/(tabs)/quiz")} delay={900} access={t.home.access} />
        </View>

        <View style={[styles.ctaBanner, { backgroundColor: colors.ink }]}>
          <Text style={[styles.ctaTag, { color: colors.orange }]}>// DRAM.GOLD</Text>
          <Text style={[styles.ctaTitle, { color: colors.cream }]}>solodkiy.cv</Text>
          <Text style={[styles.ctaBody, { color: "#c4bca8" }]}>{t.home.ctaAnalysis}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerTag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  hero: { paddingHorizontal: 20, paddingBottom: 24, borderBottomWidth: 1, borderColor: "#181818", marginBottom: 0 },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 52, lineHeight: 52, letterSpacing: -1, textTransform: "uppercase", marginBottom: 12 },
  heroSubtitle: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 18, letterSpacing: 1, textTransform: "uppercase" },
  ticker: { flexDirection: "row", alignItems: "center", paddingVertical: 8, borderTopWidth: 1, borderBottomWidth: 1, marginBottom: 16, overflow: "hidden" },
  tickerLabel: { fontFamily: "Inter_700Bold", fontSize: 8, letterSpacing: 2, paddingHorizontal: 10, textTransform: "uppercase" },
  tickerText: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 2, marginBottom: 16 },
  statCard: { width: (width - 36) / 2, borderWidth: 1, padding: 16, backgroundColor: "#F0E8D5" },
  statKey: { fontFamily: "Inter_500Medium", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 32, lineHeight: 34, letterSpacing: -1, marginBottom: 4 },
  statCtx: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 0.8, textTransform: "uppercase", lineHeight: 13 },
  divider: { paddingHorizontal: 20, paddingVertical: 12, borderTopWidth: 1, borderBottomWidth: 1, marginBottom: 16 },
  sectionLabel: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  tilesRow: { paddingHorizontal: 16, flexDirection: "row", gap: 8, marginBottom: 24 },
  contentTile: { padding: 18, borderWidth: 2, minHeight: 140 },
  tilePlatform: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 },
  tileGlyph: { width: 36, height: 36, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  tileTitle: { fontFamily: "Inter_700Bold", fontSize: 13, lineHeight: 16, marginBottom: 10 },
  tileArrow: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 1, textTransform: "uppercase" },
  ctaBanner: { marginHorizontal: 16, padding: 24, marginBottom: 8 },
  ctaTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 },
  ctaTitle: { fontFamily: "Inter_700Bold", fontSize: 28, letterSpacing: -0.5, marginBottom: 4 },
  ctaBody: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase" },
});
