import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { translations as allTranslations, LangCode, Translations } from "@/constants/translations";

const STORAGE_KEY = "@dram_language";

interface LanguageContextType {
  lang: LangCode;
  t: Translations;
  setLang: (code: LangCode) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  t: allTranslations.en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored && stored in allTranslations) {
        setLangState(stored as LangCode);
      }
    });
  }, []);

  const setLang = useCallback((code: LangCode) => {
    setLangState(code);
    AsyncStorage.setItem(STORAGE_KEY, code);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, t: allTranslations[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
