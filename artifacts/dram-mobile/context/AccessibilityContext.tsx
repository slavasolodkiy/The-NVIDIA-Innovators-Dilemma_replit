import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "@dram_accessibility_v1";

interface AccessibilityContextType {
  reducedGlitch: boolean;
  setReducedGlitch: (v: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType>({
  reducedGlitch: false,
  setReducedGlitch: () => {},
});

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [reducedGlitch, setReducedGlitchState] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val !== null) setReducedGlitchState(val === "true");
    });
  }, []);

  const setReducedGlitch = useCallback((v: boolean) => {
    setReducedGlitchState(v);
    AsyncStorage.setItem(STORAGE_KEY, v ? "true" : "false");
  }, []);

  return (
    <AccessibilityContext.Provider value={{ reducedGlitch, setReducedGlitch }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
