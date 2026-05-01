import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useLang } from "@/context/LanguageContext";
import { languageOptions, LangCode } from "@/constants/translations";
import { useColors } from "@/hooks/useColors";

export function LanguageToggle() {
  const { lang, setLang, t } = useLang();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const current = languageOptions.find((l) => l.code === lang);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          styles.toggle,
          { borderColor: pressed ? colors.orange : colors.graphite, backgroundColor: pressed ? colors.orange : "transparent" },
        ]}
        accessibilityLabel="Change language"
      >
        {({ pressed }) => (
          <Text style={[styles.toggleText, { color: pressed ? colors.cream : colors.graphite }]}>
            {current?.flag} {current?.code.toUpperCase()}
          </Text>
        )}
      </Pressable>

      <Modal visible={open} transparent animationType="slide">
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
        <View style={[styles.sheet, { backgroundColor: colors.cream, paddingBottom: insets.bottom + 16 }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.sheetTitle, { color: colors.ink }]}>{t.settings.selectLanguage}</Text>
            <Pressable onPress={() => setOpen(false)}>
              <Feather name="x" size={20} color={colors.ink} />
            </Pressable>
          </View>
          <ScrollView>
            {languageOptions.map((opt) => (
              <Pressable
                key={opt.code}
                onPress={() => { setLang(opt.code as LangCode); setOpen(false); }}
                style={[
                  styles.langRow,
                  { borderBottomColor: colors.border },
                  lang === opt.code && { backgroundColor: colors.ink },
                ]}
              >
                <Text style={styles.flag}>{opt.flag}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.nativeName, { color: lang === opt.code ? colors.cream : colors.ink }]}>{opt.nativeName}</Text>
                  <Text style={[styles.langName, { color: lang === opt.code ? "#c4bca8" : colors.graphite }]}>{opt.name}</Text>
                </View>
                {lang === opt.code && <Feather name="check" size={16} color={colors.orange} />}
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  toggle: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  toggleText: {
    fontFamily: "Inter_700Bold",
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(24,24,24,0.6)",
  },
  sheet: {
    maxHeight: "75%",
    borderTopWidth: 2,
    borderColor: "#181818",
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  sheetTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  langRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  flag: { fontSize: 22, width: 32 },
  nativeName: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.2 },
  langName: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 2 },
});
