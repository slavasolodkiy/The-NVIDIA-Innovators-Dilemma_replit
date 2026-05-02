import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TextStyle } from "react-native";
import { useAccessibility } from "@/context/AccessibilityContext";

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scramble(original: string, progress: number): string {
  return original
    .split("")
    .map((char, i) => {
      if (char === "\n") return "\n";
      if (char === " ") return " ";
      const revealed = i / original.replace(/\n/g, "").length;
      if (revealed < progress) return char;
      return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
    })
    .join("");
}

interface GlitchTextProps {
  text: string;
  style?: TextStyle | TextStyle[];
  animate?: boolean;
  speed?: number;
}

export function GlitchText({ text, style, animate = true, speed = 40 }: GlitchTextProps) {
  const { reducedGlitch } = useAccessibility();
  const [displayed, setDisplayed] = useState(text);
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef(0);
  const iterationRef = useRef(0);

  useEffect(() => {
    if (!animate || reducedGlitch) {
      setDisplayed(text);
      return;
    }

    progressRef.current = 0;
    iterationRef.current = 0;
    const totalFrames = 30;

    frameRef.current = setInterval(() => {
      iterationRef.current += 1;
      progressRef.current = Math.min(iterationRef.current / totalFrames, 1);
      setDisplayed(scramble(text, progressRef.current));

      if (progressRef.current >= 1) {
        setDisplayed(text);
        if (frameRef.current) clearInterval(frameRef.current);
      }
    }, speed);

    return () => {
      if (frameRef.current) clearInterval(frameRef.current);
    };
  }, [text, animate, speed, reducedGlitch]);

  return <Text style={style}>{displayed}</Text>;
}

export function GlitchLoop({ text, style }: { text: string; style?: TextStyle | TextStyle[] }) {
  const { reducedGlitch } = useAccessibility();
  const [displayed, setDisplayed] = useState(text);
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (reducedGlitch) {
      setDisplayed(text);
      return;
    }

    let phase = 0;
    let glitching = false;

    const tick = () => {
      phase++;
      if (phase % 120 < 5) {
        glitching = true;
        const chars = text.split("").map((c) => {
          if (c === "\n" || c === " ") return c;
          return Math.random() > 0.6 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : c;
        });
        setDisplayed(chars.join(""));
      } else if (glitching) {
        glitching = false;
        setDisplayed(text);
      }
    };

    frameRef.current = setInterval(tick, 80);
    return () => {
      if (frameRef.current) clearInterval(frameRef.current);
    };
  }, [text, reducedGlitch]);

  return <Text style={style}>{displayed}</Text>;
}
