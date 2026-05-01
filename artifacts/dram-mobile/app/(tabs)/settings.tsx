import React, { useState } from "react";
import {
  Linking,
  Modal,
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
import { languageOptions, LangCode } from "@/constants/translations";
import { useColors } from "@/hooks/useColors";

function LanguagePicker({ onClose }: { onClose: () => void }) {
  const { lang, setLang, t } = useLang();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.pickerOverlay, { backgroundColor: "rgba(24,24,24,0.9)" }]}>
      <View style={[styles.pickerSheet, { backgroundColor: colors.cream, paddingBottom: insets.bottom + 16 }]}>
        <View style={[styles.pickerHeader, { borderBottomColor: colors.border }]}>
          <Text style={[styles.pickerTitle, { color: colors.ink }]}>{t.settings.selectLanguage}</Text>
          <Pressable onPress={onClose}>
            <Feather name="x" size={20} color={colors.ink} />
          </Pressable>
        </View>
        <ScrollView>
          {languageOptions.map((opt) => (
            <Pressable
              key={opt.code}
              onPress={() => { setLang(opt.code as LangCode); onClose(); }}
              style={[
                styles.langOption,
                { borderBottomColor: colors.border },
                lang === opt.code && { backgroundColor: colors.ink },
              ]}
            >
              <Text style={styles.langFlag}>{opt.flag}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.langNative, { color: lang === opt.code ? colors.cream : colors.ink }]}>{opt.nativeName}</Text>
                <Text style={[styles.langName, { color: lang === opt.code ? "#c4bca8" : colors.graphite }]}>{opt.name}</Text>
              </View>
              {lang === opt.code && <Feather name="check" size={16} color={colors.orange} />}
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t, lang } = useLang();
  const [showPicker, setShowPicker] = useState(false);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const currentLang = languageOptions.find((l) => l.code === lang);

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={[styles.tag, { color: colors.orange }]}>{t.settings.tag}</Text>
          <GlitchText text={t.settings.title} style={[styles.heroTitle, { color: colors.ink }]} speed={20} />
        </View>

        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.language}</Text>
          <Pressable
            onPress={() => setShowPicker(true)}
            style={({ pressed }) => [styles.settingRow, { borderColor: colors.border, backgroundColor: pressed ? colors.card : colors.cream }]}
          >
            <Text style={styles.langFlag}>{currentLang?.flag}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.settingRowTitle, { color: colors.ink }]}>{currentLang?.nativeName}</Text>
              <Text style={[styles.settingRowSub, { color: colors.graphite }]}>{currentLang?.name}</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.graphite} />
          </Pressable>
        </View>

        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.graphite }]}>{t.settings.bookLinks}</Text>
          {[
            { name: "Amazon US", region: "United States", url: "https://amazon.com/dp/B0GCZA70NY" },
            { name: "Amazon UK", region: "United Kingdom", url: "https://amazon.co.uk" },
            { name: "Amazon DE", region: "Germany", url: "https://amazon.de" },
          ].map((store) => (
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

        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[styles.footerText, { color: colors.graphite }]}>TE_MANUAL.1.5 // STRATEGIC</Text>
          <Text style={[styles.footerText, { color: colors.graphite }]}>[CLASSIFICATION: PUBLIC]</Text>
          <Text style={[styles.footerText, { color: colors.orange }]}>NODE_001 // SYSTEM_REF: $ST_INCUMBENT</Text>
          <Text style={[styles.footerText, { color: colors.graphite }]}>SLAVA SOLODKIY · APRIL 2026</Text>
        </View>
      </ScrollView>

      <Modal visible={showPicker} transparent animationType="slide">
        <LanguagePicker onClose={() => setShowPicker(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, borderColor: "#181818", marginBottom: 0 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 40, lineHeight: 40, letterSpacing: -1, textTransform: "uppercase" },
  section: { borderTopWidth: 1, paddingTop: 0 },
  sectionLabel: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  settingRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1 },
  settingRowTitle: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.2 },
  settingRowSub: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 2 },
  footer: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 16, borderTopWidth: 1, gap: 4, marginTop: 16 },
  footerText: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 1, textTransform: "uppercase" },
  pickerOverlay: { flex: 1, justifyContent: "flex-end" },
  pickerSheet: { maxHeight: "80%", borderTopWidth: 2, borderColor: "#181818" },
  pickerHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1 },
  pickerTitle: { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 1, textTransform: "uppercase" },
  langOption: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1 },
  langFlag: { fontSize: 24, width: 36 },
  langNative: { fontFamily: "Inter_700Bold", fontSize: 16, letterSpacing: -0.2 },
  langName: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase" },
});
