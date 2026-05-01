import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { GlitchText } from "@/components/GlitchText";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

function CollapseSection({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();

  return (
    <View style={[styles.section, { borderColor: colors.border }]}>
      <Pressable onPress={() => setOpen(!open)} style={styles.sectionHeader}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.sectionTag, { color: colors.orange }]}>{tag}</Text>
          <Text style={[styles.sectionTitle, { color: colors.ink }]}>{title}</Text>
        </View>
        <Feather name={open ? "minus" : "plus"} size={20} color={colors.orange} />
      </Pressable>
      {open && <View style={styles.sectionContent}>{children}</View>}
    </View>
  );
}

export default function BookScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t } = useLang();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const disruptions = [
    { num: "01", title: t.book.disruption1Title, body: t.book.disruption1Body, stat: t.book.disruption1Stat },
    { num: "02", title: t.book.disruption2Title, body: t.book.disruption2Body, stat: t.book.disruption2Stat },
    { num: "03", title: t.book.disruption3Title, body: t.book.disruption3Body, stat: t.book.disruption3Stat },
    { num: "04", title: t.book.disruption4Title, body: t.book.disruption4Body, stat: t.book.disruption4Stat },
    { num: "05", title: t.book.disruption5Title, body: t.book.disruption5Body, stat: t.book.disruption5Stat },
  ];

  const pillars = [
    { num: "P1", title: t.book.pillar1Title, body: t.book.pillar1Body, badge: t.book.pillar1Badge },
    { num: "P2", title: t.book.pillar2Title, body: t.book.pillar2Body, badge: t.book.pillar2Badge },
    { num: "P3", title: t.book.pillar3Title, body: t.book.pillar3Body, badge: t.book.pillar3Badge },
    { num: "P4", title: t.book.pillar4Title, body: t.book.pillar4Body, badge: t.book.pillar4Badge },
    { num: "P5", title: t.book.pillar5Title, body: t.book.pillar5Body, badge: t.book.pillar5Badge },
  ];

  const studyQA = [
    { q: t.book.sgQ1, a: t.book.sgA1 },
    { q: t.book.sgQ2, a: t.book.sgA2 },
    { q: t.book.sgQ3, a: t.book.sgA3 },
    { q: t.book.sgQ4, a: t.book.sgA4 },
    { q: t.book.sgQ5, a: t.book.sgA5 },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageHeader}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.book.tag}</Text>
          <LanguageToggle />
        </View>

        <View style={styles.hero}>
          <GlitchText text={t.book.title} style={[styles.heroTitle, { color: colors.ink }]} speed={25} />
          <Text style={[styles.heroSubtitle, { color: colors.graphite }]}>{t.book.subtitle}</Text>
          <View style={[styles.metaRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaBy} <Text style={{ color: colors.ink }}>{t.book.author}</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaApr} <Text style={{ color: colors.ink }}>2026</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaPages} <Text style={{ color: colors.ink }}>300+</Text></Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <CollapseSection title={t.book.officialTitle} tag={`◆ ${t.book.official}`}>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody1}</Text>
            <View style={[styles.pullQuote, { borderLeftColor: colors.orange }]}>
              <Text style={[styles.pullText, { color: colors.ink }]}>{t.book.overviewPullQuote}</Text>
            </View>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody2}</Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody3}</Text>
          </CollapseSection>

          <CollapseSection title={t.book.ironicTitle} tag={`◆ ${t.book.ironic}`}>
            <Text style={[styles.ironicTag, { color: colors.lime }]}>{t.book.ironicSubtitle}</Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody1}</Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody2}</Text>
            <View style={[styles.pullQuote, { borderLeftColor: colors.lime }]}>
              <Text style={[styles.pullText, { color: colors.ink }]}>{t.book.ironicPullQuote}</Text>
            </View>
            <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody3}</Text>
          </CollapseSection>

          <CollapseSection title={t.book.briefingTitle} tag={`◆ ${t.book.briefing}`}>
            <View style={[styles.clsRow, { borderColor: colors.border }]}>
              <Text style={[styles.clsText, { color: colors.orange }]}>{t.book.briefingCls}</Text>
            </View>
            {[
              { label: t.book.briefingP1, body: t.book.briefingP1Body },
              { label: t.book.briefingP2, body: t.book.briefingP2Body },
              { label: t.book.briefingP3, body: t.book.briefingP3Body },
            ].map((pt) => (
              <View key={pt.label} style={[styles.briefingPoint, { borderLeftColor: colors.gold }]}>
                <Text style={[styles.briefingLabel, { color: colors.gold }]}>{pt.label}</Text>
                <Text style={[styles.briefingBody, { color: colors.ink }]}>{pt.body}</Text>
              </View>
            ))}
          </CollapseSection>

          <CollapseSection title={t.book.disruptions} tag={t.book.disruptionsTag}>
            {disruptions.map((d) => (
              <View key={d.num} style={[styles.crackCard, { borderColor: colors.border }]}>
                <Text style={[styles.crackNum, { color: colors.orange }]}>{t.book.disruptionLabel} {d.num}</Text>
                <Text style={[styles.crackTitle, { color: colors.ink }]}>{d.title}</Text>
                <Text style={[styles.crackBody, { color: colors.graphite }]}>{d.body}</Text>
                <View style={[styles.crackStat, { borderTopColor: colors.border }]}>
                  <Text style={[styles.crackStatText, { color: colors.graphite }]}>{d.stat}</Text>
                </View>
              </View>
            ))}
          </CollapseSection>

          <CollapseSection title={t.book.pillars} tag={t.book.pillarsTag}>
            {pillars.map((p) => (
              <View key={p.num} style={[styles.pillarCard, { backgroundColor: colors.ink }]}>
                <View style={styles.pillarHeader}>
                  <View style={[styles.pillarIcon, { borderColor: colors.lime }]}>
                    <View style={[styles.pillarIconFill, { backgroundColor: colors.lime }]} />
                  </View>
                  <View style={[styles.pillarBadge, { borderColor: colors.lime }]}>
                    <Text style={[styles.pillarBadgeText, { color: colors.lime }]}>{p.badge}</Text>
                  </View>
                </View>
                <Text style={[styles.pillarTitle, { color: colors.cream }]}>{p.title}</Text>
                <Text style={[styles.pillarBody, { color: "#c4bca8" }]}>{p.body}</Text>
              </View>
            ))}
          </CollapseSection>

          <CollapseSection title={t.book.sgTitle} tag={`◆ ${t.book.studyGuide}`}>
            <Text style={[styles.sgNote, { color: colors.orange }]}>{t.book.sgNote}</Text>
            {studyQA.map((item, i) => (
              <View key={i} style={[styles.sgCard, { borderColor: colors.border }]}>
                <Text style={[styles.sgQ, { color: colors.ink }]}>Q{i + 1}. {item.q}</Text>
                <View style={[styles.sgDivider, { backgroundColor: colors.orange }]} />
                <Text style={[styles.sgA, { color: colors.graphite }]}>{item.a}</Text>
              </View>
            ))}
          </CollapseSection>

          <CollapseSection title={t.settings.bookLinks} tag={t.book.purchaseTag}>
            {[
              { name: "Amazon US", region: "United States", url: "https://amazon.com/dp/B0GCZA70NY" },
              { name: "Amazon UK", region: "United Kingdom", url: "https://amazon.co.uk" },
              { name: "Amazon DE", region: "Germany", url: "https://amazon.de" },
              { name: "DRAM.gold", region: t.settings.website, url: "https://dram.gold" },
            ].map((store) => (
              <View key={store.name} style={[styles.storeCard, { borderColor: colors.border }]}>
                <Text style={[styles.storeName, { color: colors.ink }]}>{store.name}</Text>
                <Text style={[styles.storeRegion, { color: colors.graphite }]}>{store.region}</Text>
                <Text style={[styles.storeArrow, { color: colors.orange }]}>→ {t.book.buyNow}</Text>
              </View>
            ))}
          </CollapseSection>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pageHeader: { paddingHorizontal: 20, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  hero: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, borderColor: "#181818", marginBottom: 16 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 40, lineHeight: 40, letterSpacing: -1, textTransform: "uppercase", marginBottom: 12 },
  heroSubtitle: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 16 },
  metaRow: { flexDirection: "row", gap: 20, borderTopWidth: 1, paddingTop: 12 },
  metaItem: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase" },
  section: { borderTopWidth: 1, marginBottom: 0 },
  sectionHeader: { flexDirection: "row", alignItems: "center", paddingVertical: 16, gap: 12 },
  sectionTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.3 },
  sectionContent: { paddingBottom: 20, gap: 12 },
  bodyText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, marginBottom: 4 },
  pullQuote: { borderLeftWidth: 4, paddingLeft: 16, marginVertical: 12 },
  pullText: { fontFamily: "Inter_700Bold", fontSize: 15, lineHeight: 22, fontStyle: "italic" },
  ironicTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 },
  clsRow: { borderWidth: 1, padding: 10, marginBottom: 12 },
  clsText: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase" },
  briefingPoint: { borderLeftWidth: 3, paddingLeft: 14, marginBottom: 14 },
  briefingLabel: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 },
  briefingBody: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 20 },
  crackCard: { borderWidth: 1, padding: 16, marginBottom: 8 },
  crackNum: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 },
  crackTitle: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.3, marginBottom: 8 },
  crackBody: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, marginBottom: 12 },
  crackStat: { borderTopWidth: 1, paddingTop: 8 },
  crackStatText: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" },
  pillarCard: { padding: 20, marginBottom: 8 },
  pillarHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  pillarIcon: { width: 24, height: 24, borderWidth: 2, position: "relative" },
  pillarIconFill: { position: "absolute", top: 4, left: 4, right: 4, bottom: 4 },
  pillarBadge: { borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2 },
  pillarBadgeText: { fontFamily: "Inter_700Bold", fontSize: 8, letterSpacing: 1 },
  pillarTitle: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.3, marginBottom: 8 },
  pillarBody: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18 },
  sgNote: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  sgCard: { borderWidth: 1, padding: 16, marginBottom: 8 },
  sgQ: { fontFamily: "Inter_700Bold", fontSize: 13, lineHeight: 19, marginBottom: 10 },
  sgDivider: { height: 2, width: 24, marginBottom: 10 },
  sgA: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18 },
  storeCard: { borderWidth: 1, padding: 16, marginBottom: 8 },
  storeName: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.3, marginBottom: 4 },
  storeRegion: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 },
  storeArrow: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase" },
});
