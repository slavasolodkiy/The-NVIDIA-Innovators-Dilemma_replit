import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import {
  Alert,
  Linking,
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
import { languageOptions, LangCode } from "@/constants/translations";
import { useColors } from "@/hooks/useColors";
import { useAccessibility } from "@/context/AccessibilityContext";

const LEADERBOARD_KEY = "@dram_quiz_leaderboard_v2";
const HIGHLIGHTS_KEY = "@dram_highlights_v1";

const ALL_STORES = [
  { name: "Amazon US", region: "United States", url: "https://amazon.com/dp/B0GCZA70NY" },
  { name: "Amazon UK", region: "United Kingdom", url: "https://amzn.to/4unQMzi" },
  { name: "Apple Books", region: "Apple Store", url: "https://books.apple.com/us/book/the-nvidia-innovators-dilemma/id6765670316" },
  { name: "Barnes & Noble", region: "United States", url: "https://www.barnesandnoble.com/w/the-nvidia-innovators-dilemma-slava-solodkiy/1150068107" },
  { name: "eBay UK", region: "United Kingdom", url: "https://www.ebay.co.uk/itm/377152805299" },
  { name: "Kobo", region: "Global", url: "https://www.kobo.com/gb/en/ebook/the-nvidia-innovator-s-dilemma" },
  { name: "Everand", region: "Global", url: "https://www.everand.com/book/1033632193/The-Nvidia-Innovator-s-Dilemma" },
  { name: "Bookshop.org", region: "United States", url: "https://bookshop.org/p/books/the-nvidia-innovator-s-dilemma-slava-solodkiy/9c14452f225f0706" },
  { name: "Thalia", region: "Germany", url: "https://www.thalia.de/shop/home/artikeldetails/A1079613287" },
  { name: "Smashwords", region: "Global", url: "https://www.smashwords.com/books/view/2022379" },
  { name: "Draft2Digital", region: "Global", url: "https://books2read.com/u/meWRNg" },
  { name: "Fable", region: "Global", url: "https://fable.co/book/x-9798235142671" },
  { name: "DRAM.gold", region: "Official Website", url: "https://dram.gold" },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t, lang, setLang } = useLang();
  const { reducedGlitch, setReducedGlitch } = useAccessibility();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const clearScores = () => {
    Alert.alert(
      t.quiz.clearScores,
      t.quiz.clearScoresConfirm,
      [
        { text: t.common.back, style: "cancel" },
        {
          text: t.quiz.clearScores,
          style: "destructive",
          onPress: () => AsyncStorage.removeItem(LEADERBOARD_KEY),
        },
      ]
    );
  };

  const clearHighlights = () => {
    Alert.alert(
      t.settings.clearNotesAlert,
      t.settings.clearNotesDesc,
      [
        { text: t.common.back, style: "cancel" },
        {
          text: t.settings.clearNotesCta,
          style: "destructive",
          onPress: () => AsyncStorage.removeItem(HIGHLIGHTS_KEY),
        },
      ]
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1, zIndex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.pageHeader]}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.settings.tag}</Text>
          <LanguageToggle />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
          <GlitchText text={t.settings.title} style={[styles.heroTitle, { color: colors.ink }]} speed={20} />
        </View>

        {/* ── LANGUAGE ── */}
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.changeLanguage}</Text>
          {languageOptions.map((opt) => {
            const isActive = opt.code === lang;
            return (
              <Pressable
                key={opt.code}
                onPress={() => setLang(opt.code as LangCode)}
                style={({ pressed }) => [
                  styles.langRow,
                  { borderColor: colors.border, backgroundColor: isActive ? colors.ink : pressed ? colors.card : colors.cream },
                ]}
              >
                {({ pressed }) => (
                  <>
                    <Text style={styles.langFlag}>{opt.flag}</Text>
                    <View style={{ flex: 1, paddingLeft: 12 }}>
                      <Text style={[styles.langNative, { color: isActive ? colors.cream : colors.ink }]}>{opt.nativeName}</Text>
                      <Text style={[styles.langName, { color: isActive ? colors.lime : colors.graphite }]}>{opt.name}</Text>
                    </View>
                    {isActive && <Feather name="check" size={16} color={colors.lime} />}
                  </>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* ── ACCESSIBILITY ── */}
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.accessibilitySection}</Text>

          <Pressable
            onPress={() => setReducedGlitch(!reducedGlitch)}
            style={({ pressed }) => [
              styles.settingRow,
              { borderColor: colors.border, backgroundColor: pressed ? colors.card : colors.cream },
            ]}
          >
            <Feather name="eye" size={18} color={colors.graphite} />
            <View style={{ flex: 1, paddingLeft: 12 }}>
              <Text style={[styles.settingRowTitle, { color: colors.ink }]}>{t.settings.reducedGlitch}</Text>
              <Text style={[styles.settingRowSub, { color: colors.graphite }]}>{t.settings.reducedGlitchDesc}</Text>
            </View>
            <View style={[
              styles.togglePill,
              { backgroundColor: reducedGlitch ? colors.lime : colors.border },
            ]}>
              <Text style={[styles.toggleLabel, { color: reducedGlitch ? colors.ink : colors.graphite }]}>
                {reducedGlitch ? t.settings.toggleOn : t.settings.toggleOff}
              </Text>
            </View>
          </Pressable>

          <View style={[styles.settingRow, { borderColor: colors.border, backgroundColor: colors.cream }]}>
            <Feather name="wifi-off" size={18} color={colors.lime} />
            <View style={{ flex: 1, paddingLeft: 12 }}>
              <Text style={[styles.settingRowTitle, { color: colors.ink }]}>{t.settings.offlineReady}</Text>
              <Text style={[styles.settingRowSub, { color: colors.graphite }]}>{t.settings.offlineReadyDesc}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: colors.lime }]}>
              <Text style={[styles.badgeText, { color: colors.ink }]}>✓</Text>
            </View>
          </View>

          <View style={[styles.settingRow, { borderColor: colors.border, backgroundColor: colors.cream }]}>
            <Feather name="link" size={18} color={colors.graphite} />
            <View style={{ flex: 1, paddingLeft: 12 }}>
              <Text style={[styles.settingRowTitle, { color: colors.ink }]}>{t.settings.deepLinks}</Text>
              <Text style={[styles.settingRowSub, { color: colors.graphite }]}>dramgold://book · dramgold://quiz · dramgold://flashcards</Text>
            </View>
          </View>
        </View>

        {/* ── BUY THE BOOK ── */}
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.bookLinks}</Text>
          {ALL_STORES.map((store) => (
            <Pressable
              key={store.name}
              onPress={() => Linking.openURL(store.url)}
              style={({ pressed }) => [styles.settingRow, { borderColor: colors.border, backgroundColor: pressed ? colors.ink : colors.cream }]}
            >
              {({ pressed }) => (
                <>
                  <Feather name="shopping-bag" size={18} color={pressed ? colors.orange : colors.graphite} />
                  <View style={{ flex: 1, paddingLeft: 12 }}>
                    <Text style={[styles.settingRowTitle, { color: pressed ? colors.cream : colors.ink }]}>{store.name}</Text>
                    <Text style={[styles.settingRowSub, { color: pressed ? "#c4bca8" : colors.graphite }]}>{store.region}</Text>
                  </View>
                  <Feather name="external-link" size={14} color={pressed ? colors.orange : colors.graphite} />
                </>
              )}
            </Pressable>
          ))}
        </View>

        {/* ── ABOUT ── */}
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.about}</Text>
          {[
            { label: t.settings.author, value: t.settings.authorVal, icon: "user" as const },
            { label: t.settings.website, value: "dram.gold", icon: "globe" as const, url: "https://dram.gold" },
            { label: t.settings.version, value: "1.0.0", icon: "info" as const },
          ].map((item) => (
            <Pressable
              key={item.label}
              onPress={() => item.url && Linking.openURL(item.url)}
              disabled={!item.url}
              style={({ pressed }) => [styles.settingRow, { borderColor: colors.border, backgroundColor: pressed ? colors.card : colors.cream }]}
            >
              <Feather name={item.icon} size={18} color={colors.graphite} />
              <View style={{ flex: 1, paddingLeft: 12 }}>
                <Text style={[styles.settingRowSub, { color: colors.graphite }]}>{item.label}</Text>
                <Text style={[styles.settingRowTitle, { color: colors.ink }]}>{item.value}</Text>
              </View>
              {item.url && <Feather name="external-link" size={14} color={colors.graphite} />}
            </Pressable>
          ))}
        </View>

        {/* ── DATA ── */}
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.dataSection}</Text>
          <Pressable
            onPress={clearScores}
            style={({ pressed }) => [styles.settingRow, { borderColor: colors.border, backgroundColor: pressed ? "#ef4444" : colors.cream }]}
          >
            {({ pressed }) => (
              <>
                <Feather name="trash-2" size={18} color={pressed ? colors.cream : "#ef4444"} />
                <View style={{ flex: 1, paddingLeft: 12 }}>
                  <Text style={[styles.settingRowTitle, { color: pressed ? colors.cream : "#ef4444" }]}>{t.quiz.clearScores}</Text>
                  <Text style={[styles.settingRowSub, { color: pressed ? "#ffaaaa" : colors.graphite }]}>{t.quiz.clearScoresConfirm}</Text>
                </View>
              </>
            )}
          </Pressable>
          <Pressable
            onPress={clearHighlights}
            style={({ pressed }) => [styles.settingRow, { borderColor: colors.border, backgroundColor: pressed ? "#ef4444" : colors.cream }]}
          >
            {({ pressed }) => (
              <>
                <Feather name="x-circle" size={18} color={pressed ? colors.cream : "#ef4444"} />
                <View style={{ flex: 1, paddingLeft: 12 }}>
                  <Text style={[styles.settingRowTitle, { color: pressed ? colors.cream : "#ef4444" }]}>{t.settings.clearNotes}</Text>
                  <Text style={[styles.settingRowSub, { color: pressed ? "#ffaaaa" : colors.graphite }]}>{t.settings.clearNotesDesc}</Text>
                </View>
              </>
            )}
          </Pressable>
        </View>

        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[styles.footerText, { color: colors.graphite }]}>TE_MANUAL.1.5 // STRATEGIC</Text>
          <Text style={[styles.footerText, { color: colors.graphite }]}>[CLASSIFICATION: PUBLIC]</Text>
          <Text style={[styles.footerText, { color: colors.orange }]}>NODE_001 // SYSTEM_REF: $ST_INCUMBENT</Text>
          <Text style={[styles.footerText, { color: colors.graphite }]}>SLAVA SOLODKIY · APRIL 2026</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pageHeader: { paddingHorizontal: 20, marginBottom: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 40, lineHeight: 40, letterSpacing: -1, textTransform: "uppercase" },
  section: { borderTopWidth: 1, paddingTop: 0 },
  sectionLabel: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  langRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1 },
  langFlag: { fontSize: 22, width: 32 },
  langNative: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.2 },
  langName: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 2 },
  settingRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1 },
  settingRowTitle: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.2 },
  settingRowSub: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 2 },
  togglePill: { paddingHorizontal: 10, paddingVertical: 4, minWidth: 44, alignItems: "center" },
  toggleLabel: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5 },
  badge: { width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  badgeText: { fontFamily: "Inter_700Bold", fontSize: 12 },
  footer: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 16, borderTopWidth: 1, gap: 4, marginTop: 16 },
  footerText: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 1, textTransform: "uppercase" },
});
