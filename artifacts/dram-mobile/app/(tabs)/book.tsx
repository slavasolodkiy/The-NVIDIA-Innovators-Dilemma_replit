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
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const DISRUPTIONS = [
  {
    num: "01",
    title: "The CUDA Leak",
    body: "NVIDIA's deepest moat — its proprietary software lock-in — is being bypassed. OpenAI's Triton and vLLM are making AI hardware completely agnostic. The moat isn't breaking; it's being quietly routed around.",
    stat: "6M CUDA DEVS AT RISK",
  },
  {
    num: "02",
    title: "The Workload Shift",
    body: "Two-thirds of AI compute cycles are now inference. NVIDIA's $40,000, 1,000-watt GPUs are wildly over-engineered for this new reality — leaving the door open for Groq, Etched, and Cerebras.",
    stat: "2/3 = INFERENCE",
  },
  {
    num: "03",
    title: "Hyperscaler Defection",
    body: "Google, Amazon, Meta, and Microsoft aren't just best customers — they are NVIDIA's deadliest future rivals. Sick of the NVIDIA Tax, they are aggressively pivoting to custom ASIC silicon.",
    stat: "39% REVENUE FROM 2 CLIENTS",
  },
  {
    num: "04",
    title: "Zero-Billion Markets",
    body: "The real disruption emerges from markets NVIDIA's $5T structure rationally ignores: DePIN consumer GPUs, brownfield energy sites, sovereign AI metastates, digital identity layers.",
    stat: "INVISIBLE TO NVIDIA",
  },
  {
    num: "05",
    title: "The Biological Coda",
    body: "In 20–30 years, silicon will be obsolete. DNA computing brewed in vats by robot scientists offers 9 orders of magnitude density advantage. The ultimate disruption from below.",
    stat: "9× DENSITY ADVANTAGE",
  },
];

const PILLARS = [
  { num: "P1", title: "DePIN", body: "Airbnb for AI. Aggregates idle consumer GPUs at 30-50% cloud cost.", badge: "DECENTRALIZED" },
  { num: "P2", title: "Brownfield Energy", body: "Repurposed coal plants and smelters solving the AI power bottleneck.", badge: "INFRASTRUCTURE" },
  { num: "P3", title: "Sovereign AI", body: "Hardware heterogeneity driven by geopolitics and chartered metastates.", badge: "GEOPOLITICAL" },
  { num: "P4", title: "Digital Identity", body: "Cryptographic trust layers and high-quality data annotation networks.", badge: "IDENTITY" },
  { num: "P5", title: "Human Capital", body: "Marginalized workforces fueling the next generation of AI training data.", badge: "LABOR" },
];

function CollapseSection({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const { t } = useLang();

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

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.book.tag}</Text>
          <GlitchText text={t.book.title} style={[styles.heroTitle, { color: colors.ink }]} speed={25} />
          <Text style={[styles.heroSubtitle, { color: colors.graphite }]}>{t.book.subtitle}</Text>
          <View style={[styles.metaRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>BY <Text style={{ color: colors.ink }}>{t.book.author}</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>APR <Text style={{ color: colors.ink }}>2026</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>PAGES <Text style={{ color: colors.ink }}>300+</Text></Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <CollapseSection title={t.book.officialTitle} tag={`◆ ${t.book.official}`}>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              Some business catastrophes only happen to truly excellent companies. Right now, NVIDIA is executing the most brilliant catastrophe in the history of computing.
            </Text>
            <View style={[styles.pullQuote, { borderLeftColor: colors.orange }]}>
              <Text style={[styles.pullText, { color: colors.ink }]}>"NVIDIA is not in trouble despite its excellence; it is in trouble because of it."</Text>
            </View>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              At a $5 trillion valuation with a staggering 75% gross margin, NVIDIA isn't just selling chips — it's levying a relentless tax on the global AI economy. But what looks like an impenetrable technological empire is actually a textbook structural trap.
            </Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              Drawing on Clayton Christensen's legendary framework, this book reveals why the very forces that built NVIDIA's monopoly are exactly what will dismantle it.
            </Text>
          </CollapseSection>

          <CollapseSection title={t.book.ironicTitle} tag={`◆ ${t.book.ironic}`}>
            <Text style={[styles.ironicTag, { color: colors.lime }]}>SELF-IRONIC ANTI-OVERVIEW</Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              Are you tired of business books that celebrate actual success? Do you wake up in a cold sweat worrying that making $750 million a day is actually a terminal disease?
            </Text>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              Slava Solodkiy — writing from Shoreditch — attempts to tell you why NVIDIA is doomed. Why? Because they are too good. Because they have a grotesque 75% gross margin.
            </Text>
            <View style={[styles.pullQuote, { borderLeftColor: colors.lime }]}>
              <Text style={[styles.pullText, { color: colors.ink }]}>"The author seriously proposes that NVIDIA should spin out autonomous units to corner the market on renting teenagers' idle RTX 4090s."</Text>
            </View>
            <Text style={[styles.bodyText, { color: colors.ink }]}>
              Conclusion: If you enjoy the agonizing, self-inflicted pain of watching a $5 trillion company successfully sell $40,000 chips, just read NVIDIA's quarterly earnings reports.
            </Text>
          </CollapseSection>

          <CollapseSection title={t.book.disruptions} tag="◆ DISRUPTION VECTORS">
            {DISRUPTIONS.map((d) => (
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

          <CollapseSection title={t.book.pillars} tag="◆ FIVE PILLARS">
            {PILLARS.map((p) => (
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

          <CollapseSection title="GET THE BOOK" tag="◆ PURCHASE">
            {[
              { name: "Amazon US", region: "United States", url: "https://amazon.com" },
              { name: "Amazon UK", region: "United Kingdom", url: "https://amazon.co.uk" },
              { name: "Amazon DE", region: "Germany", url: "https://amazon.de" },
              { name: "DRAM.gold", region: "Official Website", url: "https://dram.gold" },
            ].map((store) => (
              <View key={store.name} style={[styles.storeCard, { borderColor: colors.border }]}>
                <Text style={[styles.storeName, { color: colors.ink }]}>{store.name}</Text>
                <Text style={[styles.storeRegion, { color: colors.graphite }]}>{store.region}</Text>
                <Text style={[styles.storeArrow, { color: colors.orange }]}>→ BUY NOW</Text>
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
  hero: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, borderColor: "#181818", marginBottom: 16 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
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
  crackCard: { borderWidth: 1, padding: 16, marginBottom: 8, position: "relative" },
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
  storeCard: { borderWidth: 1, padding: 16, marginBottom: 8 },
  storeName: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.3, marginBottom: 4 },
  storeRegion: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 },
  storeArrow: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase" },
});
