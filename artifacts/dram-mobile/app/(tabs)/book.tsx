import React, { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { useHighlights } from "@/hooks/useHighlights";

const BOOK_LOGO = require("@/assets/images/book-logo.png") as number;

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

function sectionHidden(search: string, ...fields: string[]): boolean {
  if (!search.trim()) return false;
  const q = search.toLowerCase().trim();
  return !fields.some((f) => f.toLowerCase().includes(q));
}

function CollapseSection({
  title, tag, children, highlighted, onLongPress, searchHidden,
}: {
  title: string;
  tag: string;
  children: React.ReactNode;
  highlighted?: boolean;
  onLongPress?: () => void;
  searchHidden?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const colors = useColors();

  if (searchHidden) return null;

  return (
    <View style={[styles.section, { borderColor: colors.border }]}>
      <Pressable
        onPress={() => setOpen(!open)}
        onLongPress={onLongPress}
        delayLongPress={600}
        style={styles.sectionHeader}
      >
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <Text style={[styles.sectionTag, { color: colors.orange }]}>{tag}</Text>
            {highlighted && (
              <View style={[styles.highlightDot, { backgroundColor: colors.gold }]} />
            )}
          </View>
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

  const [activeTab, setActiveTab] = useState<"content" | "notes">("content");
  const [search, setSearch] = useState("");
  const { highlights, addHighlight, removeHighlight, isHighlighted } = useHighlights();

  function handleHighlight(section: string, tag: string) {
    if (isHighlighted(section)) {
      Alert.alert(t.book.alreadySaved, t.book.alreadySavedMsg);
      return;
    }
    addHighlight(section, tag);
    Alert.alert(t.book.saved, t.book.savedMsg);
  }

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

  const allHidden =
    search.trim() &&
    sectionHidden(search, t.book.officialTitle, t.book.official, "nvidia trap 5 trillion christensen official overview") &&
    sectionHidden(search, t.book.ironicTitle, t.book.ironic, "ironic anti overview satire 75% margin shoreditch") &&
    sectionHidden(search, t.book.briefingTitle, t.book.briefing, "briefing classification intelligence market risks investment") &&
    sectionHidden(search, t.book.disruptions, t.book.disruptionsTag, "cuda disruption workload hyperscaler asic inference edge biological") &&
    sectionHidden(search, t.book.pillars, t.book.pillarsTag, "depin brownfield sovereign identity human capital") &&
    sectionHidden(search, t.book.sgTitle, t.book.studyGuide, "study guide questions exam hbm training inference") &&
    sectionHidden(search, t.settings.bookLinks, t.book.purchaseTag, "buy purchase amazon apple kobo bookshop store thalia smashwords");

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1, zIndex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageHeader}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.book.tag}</Text>
          <LanguageToggle />
        </View>

        <View style={styles.hero}>
          <Image source={BOOK_LOGO} style={styles.bookLogo} resizeMode="contain" />
          <Text style={[styles.heroSubtitle, { color: colors.graphite }]}>{t.book.subtitle}</Text>
          <View style={[styles.appendixNote, { borderColor: colors.border }]}>
            <Text style={[styles.appendixLabel, { color: colors.lime }]}>{t.book.appendixBadge}</Text>
          </View>
          <View style={[styles.metaRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaBy} <Text style={{ color: colors.ink }}>{t.book.author}</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaApr} <Text style={{ color: colors.ink }}>2026</Text></Text>
            <Text style={[styles.metaItem, { color: colors.graphite }]}>{t.book.metaPages} <Text style={{ color: colors.ink }}>300+</Text></Text>
          </View>
        </View>

        {/* Tab bar */}
        <View style={[styles.tabBar, { borderColor: colors.border }]}>
          <Pressable
            onPress={() => setActiveTab("content")}
            style={[styles.tabBtn, activeTab === "content" && { backgroundColor: colors.ink }]}
          >
            <Text style={[styles.tabBtnText, { color: activeTab === "content" ? colors.lime : colors.graphite }]}>
              ◆ {t.book.tabIntel}
            </Text>
          </Pressable>
          <View style={[styles.tabDivider, { backgroundColor: colors.border }]} />
          <Pressable
            onPress={() => setActiveTab("notes")}
            style={[styles.tabBtn, activeTab === "notes" && { backgroundColor: colors.ink }]}
          >
            <Text style={[styles.tabBtnText, { color: activeTab === "notes" ? colors.gold : colors.graphite }]}>
              ★ {t.book.tabNotes}{highlights.length > 0 ? ` (${highlights.length})` : ""}
            </Text>
          </Pressable>
        </View>

        {/* ── CONTENT TAB ── */}
        {activeTab === "content" && (
          <View style={{ paddingHorizontal: 16 }}>
            <View style={[styles.searchBar, { borderColor: colors.border }]}>
              <Feather name="search" size={14} color={colors.graphite} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder={t.book.searchPlaceholder}
                placeholderTextColor={colors.graphite}
                style={[styles.searchInput, { color: colors.ink }]}
                autoCapitalize="characters"
                returnKeyType="search"
              />
              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")}>
                  <Feather name="x" size={14} color={colors.graphite} />
                </Pressable>
              )}
            </View>

            {allHidden && (
              <View style={[styles.noResults, { borderColor: colors.border }]}>
                <Text style={[styles.noResultsText, { color: colors.graphite }]}>{t.book.noResults}</Text>
              </View>
            )}

            <CollapseSection
              title={t.book.officialTitle}
              tag={`◆ ${t.book.official}`}
              highlighted={isHighlighted(t.book.officialTitle)}
              onLongPress={() => handleHighlight(t.book.officialTitle, t.book.official)}
              searchHidden={sectionHidden(search, t.book.officialTitle, t.book.official, "nvidia trap 5 trillion christensen official overview")}
            >
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody1}</Text>
              <View style={[styles.pullQuote, { borderLeftColor: colors.orange }]}>
                <Text style={[styles.pullText, { color: colors.ink }]}>{t.book.overviewPullQuote}</Text>
              </View>
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody2}</Text>
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.overviewBody3}</Text>
            </CollapseSection>

            <CollapseSection
              title={t.book.ironicTitle}
              tag={`◆ ${t.book.ironic}`}
              highlighted={isHighlighted(t.book.ironicTitle)}
              onLongPress={() => handleHighlight(t.book.ironicTitle, t.book.ironic)}
              searchHidden={sectionHidden(search, t.book.ironicTitle, t.book.ironic, "ironic anti overview satire 75% margin shoreditch")}
            >
              <Text style={[styles.ironicTag, { color: colors.lime }]}>{t.book.ironicSubtitle}</Text>
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody1}</Text>
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody2}</Text>
              <View style={[styles.pullQuote, { borderLeftColor: colors.lime }]}>
                <Text style={[styles.pullText, { color: colors.ink }]}>{t.book.ironicPullQuote}</Text>
              </View>
              <Text style={[styles.bodyText, { color: colors.ink }]}>{t.book.ironicBody3}</Text>
            </CollapseSection>

            <CollapseSection
              title={t.book.briefingTitle}
              tag={`◆ ${t.book.briefing}`}
              highlighted={isHighlighted(t.book.briefingTitle)}
              onLongPress={() => handleHighlight(t.book.briefingTitle, t.book.briefing)}
              searchHidden={sectionHidden(search, t.book.briefingTitle, t.book.briefing, "briefing classification intelligence market risks investment")}
            >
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

            <CollapseSection
              title={t.book.disruptions}
              tag={t.book.disruptionsTag}
              highlighted={isHighlighted(t.book.disruptions)}
              onLongPress={() => handleHighlight(t.book.disruptions, t.book.disruptionsTag)}
              searchHidden={sectionHidden(search, t.book.disruptions, t.book.disruptionsTag, "cuda disruption workload hyperscaler asic inference edge biological")}
            >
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

            <CollapseSection
              title={t.book.pillars}
              tag={t.book.pillarsTag}
              highlighted={isHighlighted(t.book.pillars)}
              onLongPress={() => handleHighlight(t.book.pillars, t.book.pillarsTag)}
              searchHidden={sectionHidden(search, t.book.pillars, t.book.pillarsTag, "depin brownfield sovereign identity human capital")}
            >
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

            <CollapseSection
              title={t.book.sgTitle}
              tag={`◆ ${t.book.studyGuide}`}
              highlighted={isHighlighted(t.book.sgTitle)}
              onLongPress={() => handleHighlight(t.book.sgTitle, t.book.studyGuide)}
              searchHidden={sectionHidden(search, t.book.sgTitle, t.book.studyGuide, "study guide questions exam hbm training inference")}
            >
              <Text style={[styles.sgNote, { color: colors.orange }]}>{t.book.sgNote}</Text>
              {studyQA.map((item, i) => (
                <View key={i} style={[styles.sgCard, { borderColor: colors.border }]}>
                  <Text style={[styles.sgQ, { color: colors.ink }]}>Q{i + 1}. {item.q}</Text>
                  <View style={[styles.sgDivider, { backgroundColor: colors.orange }]} />
                  <Text style={[styles.sgA, { color: colors.graphite }]}>{item.a}</Text>
                </View>
              ))}
            </CollapseSection>

            <CollapseSection
              title={t.settings.bookLinks}
              tag={t.book.purchaseTag}
              highlighted={isHighlighted(t.settings.bookLinks)}
              onLongPress={() => handleHighlight(t.settings.bookLinks, t.book.purchaseTag)}
              searchHidden={sectionHidden(search, t.settings.bookLinks, t.book.purchaseTag, "buy purchase amazon apple kobo bookshop store thalia smashwords")}
            >
              {ALL_STORES.map((store) => (
                <Pressable
                  key={store.name}
                  onPress={() => Linking.openURL(store.url)}
                  style={({ pressed }) => [
                    styles.storeCard,
                    { borderColor: colors.border, backgroundColor: pressed ? colors.ink : colors.cream },
                  ]}
                >
                  {({ pressed }) => (
                    <>
                      <Text style={[styles.storeName, { color: pressed ? colors.cream : colors.ink }]}>{store.name}</Text>
                      <Text style={[styles.storeRegion, { color: pressed ? "#c4bca8" : colors.graphite }]}>{store.region}</Text>
                      <Text style={[styles.storeArrow, { color: colors.orange }]}>→ {t.book.buyNow}</Text>
                    </>
                  )}
                </Pressable>
              ))}
            </CollapseSection>

            <View style={[styles.holdHint, { borderColor: colors.border }]}>
              <Feather name="bookmark" size={11} color={colors.graphite} />
              <Text style={[styles.holdHintText, { color: colors.graphite }]}>  {t.book.holdHint}</Text>
            </View>
          </View>
        )}

        {/* ── MY NOTES TAB ── */}
        {activeTab === "notes" && (
          <View style={{ paddingHorizontal: 16 }}>
            {highlights.length === 0 ? (
              <View style={[styles.emptyNotes, { borderColor: colors.border }]}>
                <Feather name="bookmark" size={32} color={colors.graphite} style={{ marginBottom: 16 }} />
                <Text style={[styles.emptyNotesTitle, { color: colors.ink }]}>{t.book.emptyNotesTitle}</Text>
                <Text style={[styles.emptyNotesBody, { color: colors.graphite }]}>
                  {t.book.emptyNotesBody}
                </Text>
              </View>
            ) : (
              <>
                <Text style={[styles.notesCount, { color: colors.graphite }]}>
                  {highlights.length} {highlights.length !== 1 ? t.book.savedSections : t.book.savedSection}
                </Text>
                {highlights.map((h) => (
                  <View key={h.id} style={[styles.noteCard, { borderColor: colors.gold }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.noteTag, { color: colors.orange }]}>{h.tag}</Text>
                      <Text style={[styles.noteSection, { color: colors.ink }]}>{h.section}</Text>
                      <Text style={[styles.noteDate, { color: colors.graphite }]}>
                        {new Date(h.savedAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => removeHighlight(h.id)}
                      style={({ pressed }) => [
                        styles.noteDelete,
                        { backgroundColor: pressed ? "#ef4444" : "transparent" },
                      ]}
                    >
                      {({ pressed }) => (
                        <Feather name="trash-2" size={16} color={pressed ? "#fff" : "#ef4444"} />
                      )}
                    </Pressable>
                  </View>
                ))}
              </>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pageHeader: { paddingHorizontal: 20, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  hero: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, borderColor: "#181818", marginBottom: 0 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 40, lineHeight: 40, letterSpacing: -1, textTransform: "uppercase", marginBottom: 12 },
  bookLogo: { width: "100%", height: 80, marginBottom: 12 },
  heroSubtitle: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 10 },
  appendixNote: { borderWidth: 1, padding: 8, marginBottom: 12 },
  appendixLabel: { fontFamily: "Inter_700Bold", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase" },
  metaRow: { flexDirection: "row", gap: 20, borderTopWidth: 1, paddingTop: 12 },
  metaItem: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase" },
  tabBar: { flexDirection: "row", borderTopWidth: 1, borderBottomWidth: 1 },
  tabBtn: { flex: 1, paddingVertical: 13, alignItems: "center" },
  tabBtnText: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  tabDivider: { width: 1 },
  searchBar: { flexDirection: "row", alignItems: "center", borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, marginTop: 12, marginBottom: 4, gap: 8 },
  searchInput: { flex: 1, fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 1.5, padding: 0 },
  noResults: { borderWidth: 1, padding: 20, margin: 8, alignItems: "center" },
  noResultsText: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  section: { borderTopWidth: 1 },
  sectionHeader: { flexDirection: "row", alignItems: "center", paddingVertical: 16, gap: 12 },
  sectionTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.3 },
  sectionContent: { paddingBottom: 20, gap: 12 },
  highlightDot: { width: 7, height: 7, borderRadius: 3.5 },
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
  storeName: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.3, marginBottom: 4 },
  storeRegion: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 },
  storeArrow: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase" },
  holdHint: { borderWidth: 1, borderStyle: "dashed", padding: 12, marginTop: 8, marginBottom: 8, flexDirection: "row", alignItems: "center" },
  holdHintText: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 1, textTransform: "uppercase" },
  emptyNotes: { borderWidth: 1, padding: 40, marginTop: 16, alignItems: "center" },
  emptyNotesTitle: { fontFamily: "Inter_700Bold", fontSize: 14, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  emptyNotesBody: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, textAlign: "center" },
  notesCount: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", paddingVertical: 12, paddingHorizontal: 4 },
  noteCard: { borderWidth: 2, padding: 16, marginBottom: 8, flexDirection: "row", alignItems: "center" },
  noteTag: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 },
  noteSection: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.3, marginBottom: 6 },
  noteDate: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 0.8, textTransform: "uppercase" },
  noteDelete: { padding: 10, borderRadius: 4 },
});
