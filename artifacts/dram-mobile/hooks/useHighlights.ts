import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect, useCallback } from "react";

export interface Highlight {
  id: string;
  section: string;
  tag: string;
  savedAt: number;
}

const STORAGE_KEY = "@dram_highlights_v1";

export function useHighlights() {
  const [highlights, setHighlights] = useState<Highlight[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try { setHighlights(JSON.parse(raw)); } catch {}
      }
    });
  }, []);

  const addHighlight = useCallback((section: string, tag: string) => {
    setHighlights((prev) => {
      if (prev.some((h) => h.section === section)) return prev;
      const next = [{ id: Date.now().toString(), section, tag, savedAt: Date.now() }, ...prev];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeHighlight = useCallback((id: string) => {
    setHighlights((prev) => {
      const next = prev.filter((h) => h.id !== id);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isHighlighted = useCallback(
    (section: string) => highlights.some((h) => h.section === section),
    [highlights]
  );

  return { highlights, addHighlight, removeHighlight, isHighlighted };
}
