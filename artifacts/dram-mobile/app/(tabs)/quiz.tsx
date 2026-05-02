import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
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
import { quizQuestions } from "@/constants/quizData";
import { useLang } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const LEADERBOARD_KEY = "@dram_quiz_leaderboard_v2";

interface ScoreEntry {
  score: number;
  total: number;
  timestamp: number;
  pct: number;
}

async function saveScore(entry: ScoreEntry) {
  try {
    const stored = await AsyncStorage.getItem(LEADERBOARD_KEY);
    const existing: ScoreEntry[] = stored ? JSON.parse(stored) : [];
    const updated = [entry, ...existing].slice(0, 10);
    await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  } catch {}
}

async function loadLeaderboard(): Promise<ScoreEntry[]> {
  try {
    const stored = await AsyncStorage.getItem(LEADERBOARD_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate().toString().padStart(2, "0")}.${(d.getMonth() + 1).toString().padStart(2, "0")}.${d.getFullYear()}`;
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

type Phase = "start" | "question" | "finish";

export default function QuizScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { t } = useLang();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [phase, setPhase] = useState<Phase>("start");
  const [questions, setQuestions] = useState(quizQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
  const [finishedScore, setFinishedScore] = useState(0);

  const feedbackOpacity = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadLeaderboard().then(setLeaderboard);
  }, []);

  const startQuiz = () => {
    const shuffled = shuffle(quizQuestions).slice(0, 20);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setPhase("question");
    progressAnim.setValue(0);
  };

  const handleAnswer = useCallback(async (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);

    const q = questions[currentIndex];
    const correct = idx === q.correctIndex;

    if (correct) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setStreak(0);
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }

    Animated.sequence([
      Animated.timing(feedbackOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1200),
    ]).start(async () => {
      feedbackOpacity.setValue(0);
      setSelected(null);
      const newScore = correct ? score + 1 : score;
      if (currentIndex + 1 >= questions.length) {
        const entry: ScoreEntry = { score: newScore, total: questions.length, timestamp: Date.now(), pct: newScore / questions.length };
        await saveScore(entry);
        const updated = await loadLeaderboard();
        setLeaderboard(updated);
        setFinishedScore(newScore);
        setPhase("finish");
      } else {
        setCurrentIndex((i) => i + 1);
        Animated.timing(progressAnim, {
          toValue: (currentIndex + 1) / questions.length,
          duration: 400,
          useNativeDriver: false,
        }).start();
      }
    });
  }, [selected, questions, currentIndex, score]);

  const current = questions[currentIndex];
  const isCorrect = selected !== null && selected === current?.correctIndex;
  const isWrong = selected !== null && selected !== current?.correctIndex;
  const pct = finishedScore / questions.length;

  let performanceLabel = t.quiz.keepPracticing;
  if (pct >= 0.85) performanceLabel = t.quiz.excellent;
  else if (pct >= 0.6) performanceLabel = t.quiz.good;

  const topScore = leaderboard.length > 0 ? Math.max(...leaderboard.map((e) => e.score)) : 0;

  if (phase === "start") {
    return (
      <View style={[styles.root, { backgroundColor: colors.cream }]}>
        <ScanlineOverlay />
        <ScrollView style={{ zIndex: 1 }} contentContainerStyle={{ flexGrow: 1, paddingTop: topPad + 8, paddingBottom: bottomPad + 100 }} showsVerticalScrollIndicator={false}>
          <View style={[styles.startPageHeader]}>
            <Text style={[styles.tag, { color: colors.orange }]}>{t.quiz.tag}</Text>
            <LanguageToggle />
          </View>
          <View style={styles.startContainer}>
            <GlitchText text={t.quiz.title} style={[styles.startTitle, { color: colors.ink }]} speed={20} />
            <Text style={[styles.startSubtitle, { color: colors.graphite }]}>{t.quiz.subtitle}</Text>

            <View style={[styles.startStats, { borderColor: colors.border }]}>
              <View style={[styles.startStat, { borderRightWidth: 1, borderRightColor: colors.border }]}>
                <Text style={[styles.startStatVal, { color: colors.orange }]}>{quizQuestions.length}</Text>
                <Text style={[styles.startStatKey, { color: colors.graphite }]}>{t.quiz.questions}</Text>
              </View>
              <View style={styles.startStat}>
                <Text style={[styles.startStatVal, { color: colors.gold }]}>{topScore}</Text>
                <Text style={[styles.startStatKey, { color: colors.graphite }]}>{t.quiz.highScore}</Text>
              </View>
            </View>

            <Pressable
              onPress={startQuiz}
              style={({ pressed }) => [styles.startBtn, { backgroundColor: pressed ? colors.orange : colors.ink }]}
            >
              <Text style={[styles.startBtnText, { color: colors.cream }]}>{t.quiz.start}</Text>
              <Feather name="zap" size={16} color={colors.cream} />
            </Pressable>

            <Pressable
              onPress={() => router.push("/flashcards")}
              style={({ pressed }) => [styles.flashcardBtn, { borderColor: colors.ink, backgroundColor: pressed ? colors.ink : "transparent" }]}
            >
              {({ pressed }) => (
                <Text style={[styles.flashcardBtnText, { color: pressed ? colors.cream : colors.ink }]}>{t.quiz.viewFlashcards}</Text>
              )}
            </Pressable>
          </View>

          {leaderboard.length > 0 && (
            <View style={[styles.leaderboard, { borderTopColor: colors.border }]}>
              <Text style={[styles.leaderboardTitle, { color: colors.graphite }]}>// {t.quiz.leaderboard}</Text>
              {leaderboard.slice(0, 5).map((entry, i) => (
                <View key={i} style={[styles.leaderboardRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.leaderboardRank, { color: i === 0 ? colors.gold : colors.graphite }]}>#{i + 1}</Text>
                  <Text style={[styles.leaderboardScore, { color: colors.ink }]}>{entry.score}/{entry.total}</Text>
                  <View style={[styles.leaderboardBar, { backgroundColor: colors.muted }]}>
                    <View style={[styles.leaderboardFill, { backgroundColor: entry.pct >= 0.85 ? colors.lime : entry.pct >= 0.6 ? colors.gold : colors.orange, width: `${Math.round(entry.pct * 100)}%` as `${number}%` }]} />
                  </View>
                  <Text style={[styles.leaderboardDate, { color: colors.graphite }]}>{formatDate(entry.timestamp)}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  if (phase === "finish") {
    return (
      <View style={[styles.root, { backgroundColor: colors.ink }]}>
        <ScanlineOverlay />
        <ScrollView style={{ zIndex: 1 }} contentContainerStyle={{ flexGrow: 1, paddingTop: topPad + 32, paddingBottom: bottomPad + 100, paddingHorizontal: 24 }} showsVerticalScrollIndicator={false}>
          <View style={styles.finishHeader}>
            <Text style={[styles.finishTag, { color: colors.orange }]}>{t.quiz.tag}</Text>
            <LanguageToggle />
          </View>
          <GlitchText text={t.quiz.finalScore} style={[styles.finishLabel, { color: colors.cream }]} speed={20} />
          <Text style={[styles.finishScore, { color: pct >= 0.85 ? colors.lime : pct >= 0.6 ? colors.gold : colors.orange }]}>
            {finishedScore}/{questions.length}
          </Text>
          <Text style={[styles.finishPerf, { color: colors.cream }]}>{performanceLabel}</Text>

          {finishedScore === topScore && finishedScore > 0 && (
            <View style={[styles.newHighScore, { borderColor: colors.lime }]}>
              <Text style={[styles.newHighScoreText, { color: colors.lime }]}>{t.quiz.newHighScore}</Text>
            </View>
          )}

          {leaderboard.length > 0 && (
            <View style={[styles.finishLeaderboard, { borderColor: "#2a2a2a" }]}>
              <Text style={[styles.leaderboardTitle, { color: "#5a5a5a" }]}>// {t.quiz.leaderboard}</Text>
              {leaderboard.slice(0, 5).map((entry, i) => (
                <View key={i} style={[styles.leaderboardRow, { borderBottomColor: "#2a2a2a" }]}>
                  <Text style={[styles.leaderboardRank, { color: i === 0 ? colors.gold : "#5a5a5a" }]}>#{i + 1}</Text>
                  <Text style={[styles.leaderboardScore, { color: colors.cream }]}>{entry.score}/{entry.total}</Text>
                  <View style={[styles.leaderboardBar, { backgroundColor: "#2a2a2a" }]}>
                    <View style={[styles.leaderboardFill, { backgroundColor: entry.pct >= 0.85 ? colors.lime : entry.pct >= 0.6 ? colors.gold : colors.orange, width: `${Math.round(entry.pct * 100)}%` as `${number}%` }]} />
                  </View>
                  <Text style={[styles.leaderboardDate, { color: "#5a5a5a" }]}>{formatDate(entry.timestamp)}</Text>
                </View>
              ))}
            </View>
          )}

          <Pressable onPress={startQuiz} style={({ pressed }) => [styles.replayBtn, { backgroundColor: pressed ? colors.orange : colors.cream }]}>
            {({ pressed }) => <Text style={[styles.replayBtnText, { color: pressed ? colors.cream : colors.ink }]}>{t.quiz.playAgain}</Text>}
          </Pressable>

          <Pressable onPress={() => router.push("/flashcards")} style={({ pressed }) => [styles.flashcardBtn2, { borderColor: colors.cream, backgroundColor: pressed ? colors.cream : "transparent" }]}>
            {({ pressed }) => <Text style={[styles.flashcardBtnText2, { color: pressed ? colors.ink : colors.cream }]}>{t.quiz.viewFlashcards}</Text>}
          </Pressable>

          <Pressable onPress={() => setPhase("start")} style={styles.backBtn}>
            <Text style={[styles.backBtnText, { color: "#c4bca8" }]}>{t.common.back}</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.cream }]}>
      <ScanlineOverlay />
      <View style={{ paddingTop: topPad + 8, paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1, borderColor: colors.border }}>
        <View style={styles.quizTopRow}>
          <Text style={[styles.quizProgress, { color: colors.graphite }]}>
            {currentIndex + 1} {t.quiz.questionOf} {questions.length}
          </Text>
          <LanguageToggle />
          <View style={styles.scoreChip}>
            <Text style={[styles.scoreChipLabel, { color: colors.graphite }]}>{t.quiz.score}</Text>
            <Text style={[styles.scoreChipVal, { color: colors.orange }]}>{score}</Text>
          </View>
          {streak > 1 && (
            <View style={[styles.streakChip, { borderColor: colors.lime }]}>
              <Text style={[styles.streakText, { color: colors.lime }]}>{streak}× {t.quiz.streak}</Text>
            </View>
          )}
        </View>
        <View style={[styles.progressBar, { backgroundColor: colors.muted }]}>
          <Animated.View
            style={[styles.progressFill, {
              backgroundColor: colors.orange,
              width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
            }]}
          />
        </View>
      </View>

      <ScrollView style={{ zIndex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: bottomPad + 120 }} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
          <Text style={[styles.questionText, { color: colors.ink }]}>{current?.question}</Text>
        </Animated.View>

        <View style={styles.options}>
          {current?.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrectOpt = i === current.correctIndex;
            let bg = colors.cream;
            let border = colors.border;
            let textColor = colors.ink;

            if (isSelected && isCorrect) { bg = colors.lime; border = colors.lime; textColor = colors.ink; }
            else if (isSelected && isWrong) { bg = colors.orange; border = colors.orange; textColor = colors.cream; }
            else if (selected !== null && isCorrectOpt) { bg = colors.lime; border = colors.lime; textColor = colors.ink; }

            return (
              <Pressable
                key={i}
                onPress={() => handleAnswer(i)}
                disabled={selected !== null}
                style={[styles.optionBtn, { backgroundColor: bg, borderColor: border }]}
              >
                <Text style={[styles.optionIndex, { color: textColor === colors.ink ? colors.orange : textColor }]}>
                  {String.fromCharCode(65 + i)}
                </Text>
                <Text style={[styles.optionText, { color: textColor }]}>{opt}</Text>
                {isSelected && isCorrect && <Feather name="check" size={16} color={colors.ink} />}
                {isSelected && isWrong && <Feather name="x" size={16} color={colors.cream} />}
              </Pressable>
            );
          })}
        </View>

        {selected !== null && (
          <Animated.View style={[styles.explanation, { borderColor: colors.border, opacity: feedbackOpacity }]}>
            <Text style={[styles.explanationLabel, { color: isCorrect ? colors.lime : colors.orange }]}>
              {isCorrect ? `◆ ${t.quiz.correct}` : `◆ ${t.quiz.wrong}`}
            </Text>
            <Text style={[styles.explanationText, { color: colors.ink }]}>{current.explanation}</Text>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  tag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  startPageHeader: { paddingHorizontal: 20, paddingBottom: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  startContainer: { paddingHorizontal: 20, paddingVertical: 20 },
  startTitle: { fontFamily: "Inter_700Bold", fontSize: 44, lineHeight: 44, letterSpacing: -1, textTransform: "uppercase", marginBottom: 12 },
  startSubtitle: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 20, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 32 },
  startStats: { flexDirection: "row", borderWidth: 2, marginBottom: 32 },
  startStat: { flex: 1, padding: 20, alignItems: "center" },
  startStatVal: { fontFamily: "Inter_700Bold", fontSize: 40, letterSpacing: -1, marginBottom: 4 },
  startStatKey: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" },
  startBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, padding: 18, marginBottom: 12 },
  startBtnText: { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" },
  flashcardBtn: { borderWidth: 2, padding: 16, alignItems: "center" },
  flashcardBtnText: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase" },
  leaderboard: { borderTopWidth: 1, marginHorizontal: 20, paddingTop: 20, gap: 0 },
  leaderboardTitle: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  leaderboardRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1 },
  leaderboardRank: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 0.5, width: 28 },
  leaderboardScore: { fontFamily: "Inter_700Bold", fontSize: 15, letterSpacing: -0.3, width: 48 },
  leaderboardBar: { flex: 1, height: 4 },
  leaderboardFill: { height: 4 },
  leaderboardDate: { fontFamily: "Inter_400Regular", fontSize: 9, letterSpacing: 0.5, width: 60, textAlign: "right" },
  finishLeaderboard: { borderWidth: 1, padding: 16, marginBottom: 20 },
  quizTopRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 },
  quizProgress: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", flex: 1 },
  scoreChip: { flexDirection: "row", gap: 6, alignItems: "center" },
  scoreChipLabel: { fontFamily: "Inter_400Regular", fontSize: 10, letterSpacing: 1 },
  scoreChipVal: { fontFamily: "Inter_700Bold", fontSize: 16 },
  streakChip: { borderWidth: 1, paddingHorizontal: 8, paddingVertical: 2 },
  streakText: { fontFamily: "Inter_700Bold", fontSize: 9, letterSpacing: 1 },
  progressBar: { height: 3 },
  progressFill: { height: 3 },
  questionText: { fontFamily: "Inter_700Bold", fontSize: 18, lineHeight: 26, letterSpacing: -0.3, marginBottom: 24 },
  options: { gap: 10 },
  optionBtn: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderWidth: 2 },
  optionIndex: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 1, width: 20 },
  optionText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20, flex: 1 },
  explanation: { marginTop: 20, borderWidth: 1, padding: 16 },
  explanationLabel: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 },
  explanationText: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 20 },
  finishHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  finishTag: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" },
  finishLabel: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 },
  finishScore: { fontFamily: "Inter_700Bold", fontSize: 72, letterSpacing: -2, lineHeight: 72, marginBottom: 8 },
  finishPerf: { fontFamily: "Inter_700Bold", fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24 },
  newHighScore: { borderWidth: 1, padding: 12, alignSelf: "flex-start", marginBottom: 16 },
  newHighScoreText: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 2 },
  replayBtn: { padding: 18, alignItems: "center", marginBottom: 12 },
  replayBtnText: { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" },
  flashcardBtn2: { borderWidth: 2, padding: 16, alignItems: "center", marginBottom: 12 },
  flashcardBtnText2: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase" },
  backBtn: { padding: 12, alignItems: "center" },
  backBtnText: { fontFamily: "Inter_400Regular", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" },
});
