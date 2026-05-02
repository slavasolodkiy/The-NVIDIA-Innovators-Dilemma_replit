import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Linking } from "react-native";

import { GlitchText, GlitchLoop } from "@/components/GlitchText";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/context/LanguageContext";
import { languageOptions } from "@/constants/translations";
import { useColors } from "@/hooks/useColors";

const BOOK_COVER = require("@/assets/images/book-front.png") as number;

function ResourceCard({ tag, title, desc, url, delay }: { tag: string; title: string; desc: string; url: string; delay: number }) {
  const colors = useColors();
  const { t } = useLang();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      <Pressable
        onPress={() => Linking.openURL(url)}
        style={({ pressed }) => [styles.resourceCard, { borderColor: colors.border, backgroundColor: pressed ? colors.ink : colors.cream }]}
      >
        {({ pressed }) => (
          <>
            <Text style={[styles.resourceTag, { color: pressed ? colors.lime : colors.orange }]}>{tag}</Text>
            <Text style={[styles.resourceTitle, { color: pressed ? colors.cream : colors.ink }]}>{title}</Text>
            <Text style={[styles.resourceDesc, { color: pressed ? "#c4bca8" : colors.graphite }]}>{desc}</Text>
            <Text style={[styles.resourceArrow, { color: pressed ? colors.lime : colors.graphite }]}>→ {t.dram.open}</Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function DramScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t } = useLang();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const resources = [
    { tag: t.dram.res1Tag, title: t.dram.res1Title, desc: t.dram.res1Desc, url: "https://dram.gold" },
    { tag: t.dram.res2Tag, title: t.dram.res2Title, desc: t.dram.res2Desc, url: "https://dram.gold" },
    { tag: t.dram.res3Tag, title: t.dram.res3Title, desc: t.dram.res3Desc, url: "https://dram.gold" },
    { tag: t.dram.res4Tag, title: t.dram.res4Title, desc: t.dram.res4Desc, url: "https://dram.gold" },
    { tag: t.dram.res5Tag, title: t.dram.res5Title, desc: t.dram.res5Desc, url: "https://x.com/SlavaSolodkiy" },
    { tag: t.dram.res6Tag, title: t.dram.res6Title, desc: t.dram.res6Desc, url: "https://linkedin.com/in/slavasolodkiy" },
  ];

  const explainers = [
    { tag: t.dram.res7Tag, title: t.dram.res7Title, desc: t.dram.res7Desc, url: "https://www.slideshare.net/slideshow/the-nvidia-innovator-s-dilemma-ai-factories-the-compute-empire-and-the-disruption-that-comes-from-below/287288356" },
    { tag: t.dram.res8Tag, title: t.dram.res8Title, desc: t.dram.res8Desc, url: "https://figshare.com/articles/book/The_Nvidia_Innovator_s_Dilemma/32133316" },
    { tag: t.dram.res9Tag, title: t.dram.res9Title, desc: t.dram.res9Desc, url: "https://open.spotify.com/episode/624jFRaxTMb5D5Qe67rO3H" },
    { tag: t.dram.res10Tag, title: t.dram.res10Title, desc: t.dram.res10Desc, url: "https://podcasts.apple.com/us/podcast/the-nvidia-innovators-dilemma/id1896016219" },
    { tag: t.dram.res11Tag, title: t.dram.res11Title, desc: t.dram.res11Desc, url: "https://youtu.be/6w0B6gKvybI" },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1, zIndex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.pageHeader]}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.dram.tag}</Text>
          <LanguageToggle />
        </View>

        <View style={[styles.hero, { borderBottomColor: colors.border }]}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <GlitchLoop text={t.dram.title} style={[styles.heroTitle, { color: colors.gold }]} />
              <Text style={[styles.heroSubtitle, { color: colors.graphite }]}>{t.dram.subtitle}</Text>
            </View>
            <Image source={BOOK_COVER} style={styles.heroBookCover} resizeMode="contain" />
          </View>
          <View style={[styles.metaRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.dram.metaBy} <Text style={{ color: colors.ink }}>SLAVA SOLODKIY</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.dram.metaRead} <Text style={{ color: colors.ink }}>{t.dram.metaReadTime}</Text></Text>
          </View>
        </View>

        <View style={[styles.statsGrid, { borderBottomColor: colors.border }]}>
          {[
            { key: t.dram.stat1Key, val: t.dram.stat1Val, ctx: t.dram.stat1Ctx, accent: true },
            { key: t.dram.stat2Key, val: t.dram.stat2Val, ctx: t.dram.stat2Ctx, accent: false },
            { key: t.dram.stat3Key, val: t.dram.stat3Val, ctx: t.dram.stat3Ctx, accent: true },
            { key: t.dram.stat4Key, val: t.dram.stat4Val, ctx: t.dram.stat4Ctx, accent: false },
          ].map((s, i) => (
            <View key={i} style={[styles.statCard, { borderColor: colors.border, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: i < 2 ? 1 : 0 }]}>
              <Text style={[styles.statKey, { color: colors.graphite }]}>{s.key}</Text>
              <Text style={[styles.statVal, s.accent ? { color: colors.orange } : { color: colors.gold }]}>{s.val}</Text>
              <Text style={[styles.statCtx, { color: colors.graphite }]}>{s.ctx}</Text>
            </View>
          ))}
        </View>

        <View style={styles.body}>
          <Text style={[styles.bodyTitle, { color: colors.ink }]}>{t.dram.bodyTitle}</Text>
          <Text style={[styles.bodyText, { color: colors.ink }]}>{t.dram.body1}</Text>

          <View style={[styles.pullQuote, { borderLeftColor: colors.orange }]}>
            <Text style={[styles.pullText, { color: colors.ink }]}>{t.dram.pullQuote}</Text>
          </View>

          <Text style={[styles.bodyText, { color: colors.ink }]}>{t.dram.body2}</Text>
          <Text style={[styles.bodyText, { color: colors.ink }]}>{t.dram.body3}</Text>

          <View style={[styles.statBlock, { borderColor: colors.border }]}>
            {[
              { label: "2023", value: t.dram.timeline2023Val, ctx: t.dram.timeline2023Ctx },
              { label: "2024", value: t.dram.timeline2024Val, ctx: t.dram.timeline2024Ctx },
              { label: "2025", value: t.dram.timeline2025Val, ctx: t.dram.timeline2025Ctx },
            ].map((item) => (
              <View key={item.label} style={styles.statBlockItem}>
                <Text style={[styles.statBlockYear, { color: colors.orange }]}>{item.label}</Text>
                <Text style={[styles.statBlockValue, { color: colors.ink }]}>{item.value}</Text>
                <Text style={[styles.statBlockCtx, { color: colors.graphite }]}>{item.ctx}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.availabilitySection, { borderTopColor: colors.border }]}>
          <Text style={[styles.availabilityTitle, { color: colors.graphite }]}>{t.dram.availabilityTitle}</Text>
          <View style={styles.availabilityGrid}>
            {languageOptions.map((opt) => (
              <View key={opt.code} style={[styles.availabilityCell, { borderColor: colors.border }]}>
                <Text style={styles.availabilityFlag}>{opt.flag}</Text>
                <Text style={[styles.availabilityName, { color: colors.ink }]}>{opt.nativeName}</Text>
                <View style={[styles.availabilityDot, { backgroundColor: colors.lime }]} />
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.resourcesSection, { borderTopColor: colors.border }]}>
          <Text style={[styles.resourcesTitle, { color: colors.graphite }]}>{t.dram.explainersTitle}</Text>
          {explainers.map((r, i) => (
            <ResourceCard key={i} tag={r.tag} title={r.title} desc={r.desc} url={r.url} delay={i * 80} />
          ))}
        </View>

        <View style={[styles.resourcesSection, { borderTopColor: colors.border }]}>
          <Text style={[styles.resourcesTitle, { color: colors.graphite }]}>{t.dram.resourcesTitle}</Text>
          {resources.map((r, i) => (
            <ResourceCard key={i} tag={r.tag} title={r.title} desc={r.desc} url={r.url} delay={i * 80} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pageHeader: { paddingHorizontal: 20, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  hero: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, marginBottom: 0 },
  heroRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 0 },
  heroBookCover: { width: 100, height: 145, marginTop: 4 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 44, lineHeight: 44, letterSpacing: -1, textTransform: "uppercase", marginBottom: 12 },
  heroSubtitle: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 16 },
  metaRow: { flexDirection: "row", gap: 20, borderTopWidth: 1, paddingTop: 12 },
  metaItem: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", borderTopWidth: 1, borderBottomWidth: 1 },
  statCard: { width: "50%", padding: 18 },
  statKey: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 },
  statVal: { fontFamily: "Inter_700Bold", fontSize: 30, lineHeight: 32, letterSpacing: -1, marginBottom: 4 },
  statCtx: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 0.8, textTransform: "uppercase", lineHeight: 13 },
  body: { paddingHorizontal: 20, paddingVertical: 24, borderBottomWidth: 1, borderColor: "#181818" },
  bodyTitle: { fontFamily: "Inter_700Bold", fontSize: 20, letterSpacing: -0.5, marginBottom: 16, textTransform: "uppercase" },
  bodyText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, marginBottom: 16 },
  pullQuote: { borderLeftWidth: 4, paddingLeft: 16, marginVertical: 20 },
  pullText: { fontFamily: "Inter_700Bold", fontSize: 16, lineHeight: 24 },
  statBlock: { borderWidth: 2, padding: 20, flexDirection: "row", gap: 16, marginTop: 8 },
  statBlockItem: { flex: 1 },
  statBlockYear: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 },
  statBlockValue: { fontFamily: "Inter_700Bold", fontSize: 22, letterSpacing: -0.5, marginBottom: 4 },
  statBlockCtx: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 0.8, textTransform: "uppercase", lineHeight: 14 },
  availabilitySection: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 20, borderTopWidth: 1 },
  availabilityTitle: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 },
  availabilityGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  availabilityCell: { borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, alignItems: "center", width: "30%", gap: 4 },
  availabilityFlag: { fontSize: 22 },
  availabilityName: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 0.5, textAlign: "center" },
  availabilityDot: { width: 6, height: 6 },
  resourcesSection: { paddingHorizontal: 16, paddingTop: 20, borderTopWidth: 1 },
  resourcesTitle: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 },
  resourceCard: { borderWidth: 2, padding: 18, marginBottom: 8 },
  resourceTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 },
  resourceTitle: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.3, marginBottom: 6 },
  resourceDesc: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, marginBottom: 12 },
  resourceArrow: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" },
});
