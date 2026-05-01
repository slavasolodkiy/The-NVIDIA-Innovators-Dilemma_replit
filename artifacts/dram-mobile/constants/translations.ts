export type LangCode = "en" | "de" | "fr" | "it" | "zh" | "pt" | "es" | "ja" | "ko" | "ru" | "uk";

export interface Translations {
  tabs: { home: string; book: string; dram: string; quiz: string; settings: string };
  home: {
    tag: string; title: string; subtitle: string;
    viewBook: string; viewDram: string; viewQuiz: string;
    statNvidiaMargin: string; statAICapex: string; statDramShortage: string; statInference: string;
    statNvidiaMarginVal: string; statAICapexVal: string; statDramShortageVal: string; statInferenceVal: string;
    statNvidiaMarginCtx: string; statAICapexCtx: string; statDramShortageCtx: string; statInferenceCtx: string;
    sections: string; bookTeaser: string; dramTeaser: string; quizTeaser: string;
    access: string; ctaAnalysis: string; ticker: string;
  };
  book: {
    tag: string; title: string; subtitle: string; author: string;
    official: string; ironic: string; briefing: string; studyGuide: string; disruptions: string; pillars: string;
    officialTitle: string; ironicTitle: string;
    disruptionLabel: string; pillarLabel: string;
    readMore: string; readLess: string;
    metaBy: string; metaApr: string; metaPages: string; buyNow: string;
    disruptionsTag: string; pillarsTag: string; purchaseTag: string;
    overviewBody1: string; overviewBody2: string; overviewBody3: string; overviewPullQuote: string;
    ironicSubtitle: string; ironicBody1: string; ironicBody2: string; ironicBody3: string; ironicPullQuote: string;
    disruption1Title: string; disruption1Body: string; disruption1Stat: string;
    disruption2Title: string; disruption2Body: string; disruption2Stat: string;
    disruption3Title: string; disruption3Body: string; disruption3Stat: string;
    disruption4Title: string; disruption4Body: string; disruption4Stat: string;
    disruption5Title: string; disruption5Body: string; disruption5Stat: string;
    pillar1Title: string; pillar1Body: string; pillar1Badge: string;
    pillar2Title: string; pillar2Body: string; pillar2Badge: string;
    pillar3Title: string; pillar3Body: string; pillar3Badge: string;
    pillar4Title: string; pillar4Body: string; pillar4Badge: string;
    pillar5Title: string; pillar5Body: string; pillar5Badge: string;
    briefingTitle: string; briefingCls: string;
    briefingP1: string; briefingP1Body: string;
    briefingP2: string; briefingP2Body: string;
    briefingP3: string; briefingP3Body: string;
    sgTitle: string; sgNote: string;
    sgQ1: string; sgA1: string;
    sgQ2: string; sgA2: string;
    sgQ3: string; sgA3: string;
    sgQ4: string; sgA4: string;
    sgQ5: string; sgA5: string;
  };
  dram: {
    tag: string; title: string; subtitle: string;
    stat1Key: string; stat1Val: string; stat1Ctx: string;
    stat2Key: string; stat2Val: string; stat2Ctx: string;
    stat3Key: string; stat3Val: string; stat3Ctx: string;
    stat4Key: string; stat4Val: string; stat4Ctx: string;
    bodyTitle: string; body1: string; body2: string; body3: string;
    pullQuote: string; resourcesTitle: string;
    metaBy: string; metaRead: string; metaReadTime: string; open: string;
    timeline2023Val: string; timeline2023Ctx: string;
    timeline2024Val: string; timeline2024Ctx: string;
    timeline2025Val: string; timeline2025Ctx: string;
    res1Tag: string; res1Title: string; res1Desc: string;
    res2Tag: string; res2Title: string; res2Desc: string;
    res3Tag: string; res3Title: string; res3Desc: string;
    res4Tag: string; res4Title: string; res4Desc: string;
    res5Tag: string; res5Title: string; res5Desc: string;
    res6Tag: string; res6Title: string; res6Desc: string;
  };
  quiz: {
    tag: string; title: string; subtitle: string;
    start: string; questionOf: string; correct: string; wrong: string;
    score: string; highScore: string; finish: string; playAgain: string;
    flashcards: string; viewFlashcards: string;
    streak: string; finalScore: string; excellent: string; good: string; keepPracticing: string;
    leaderboard: string; clearScores: string; clearScoresConfirm: string;
  };
  flashcards: {
    tag: string; title: string; tapToFlip: string; swipeNext: string; cardOf: string; done: string; restart: string;
  };
  settings: {
    tag: string; title: string; language: string; selectLanguage: string;
    about: string; version: string; website: string; author: string; authorVal: string;
    bookLinks: string; amazon: string; openWeb: string;
    dataSection: string; changeLanguage: string;
  };
  common: { next: string; back: string; flip: string; close: string };
}

// Shared analytical body content — source material (English)
const D_BODIES = {
  disruption1Body: "NVIDIA's proprietary CUDA ecosystem — 6M developers, 20 years of tooling — is being bypassed by open alternatives like ROCm, Triton, and MLIR that abstract away hardware dependence.",
  disruption1Stat: "6M CUDA DEVS AT RISK",
  disruption2Body: "The transition from training to inference rewrites hardware requirements. Inference favors lower-cost distributed chips over monolithic H100 clusters. NVIDIA optimized for the wrong workload.",
  disruption2Stat: "2/3 AI IS NOW INFERENCE",
  disruption3Body: "Amazon (Trainium), Google (TPU), Microsoft (Maia), Meta (MTIA) — every major hyperscaler is designing around NVIDIA. These ASICs will displace 20–30% of datacenter revenue by 2027.",
  disruption3Stat: "4 HYPERSCALERS BUILDING ASICs",
  disruption4Body: "NVIDIA cannot serve the long tail of AI: edge inference, embedded AI, DePIN networks, sovereign AI. These markets require cheap power-efficient chips — the opposite of H100.",
  disruption4Stat: "$500B UNADDRESSED MARKET",
  disruption5Body: "DNA-based computing and neuromorphic architectures offer 9× better memory density per joule than silicon DRAM. The next generation of AI hardware may not use GPU or DRAM at all.",
  disruption5Stat: "9× MEMORY DENSITY GAIN",
};

const P_BODIES = {
  pillar1Body: "Decentralized Physical Infrastructure Networks aggregate idle consumer GPUs into distributed compute clouds. Render, io.net and Akash undercut NVIDIA cloud pricing by 80%.",
  pillar2Body: "Stranded energy assets — oil fields, gas flares, hydroelectric — become competitive AI compute sites when paired with cheap power-efficient non-NVIDIA chips.",
  pillar3Body: "Nations and enterprises are building inference infrastructure that deliberately avoids US-controlled supply chains. RISC-V, open silicon, and local foundries are the foundation.",
  pillar4Body: "AI agents require verified persistent digital identities. The infrastructure layer — blockchain attestation, zero-knowledge proofs — creates compute demand outside NVIDIA's stack.",
  pillar5Body: "The talent and institutional knowledge embedded in NVIDIA's 30,000-person workforce is non-transferable. As commoditization erodes margins, retaining this capital becomes existential.",
};

// Shared briefing + study guide body content (analytical, English)
const BRIEFING_BODIES = {
  briefingP1Body: "NVIDIA commands 95% of AI training silicon. Revenue: $100B TTM. Gross margin: 75%. Stock multiple: 35× revenue. The structural position creates both the moat and the vulnerability.",
  briefingP2Body: "Four simultaneous threat vectors: CUDA commoditization via open alternatives (ROCm, Triton, MLIR); hyperscaler ASIC programs (Amazon Trainium, Google TPU, Microsoft Maia, Meta MTIA); inference transition reducing H100 utility; biological computing potentially replacing silicon within 10 years.",
  briefingP3Body: "The bear case requires only that one vector succeeds partially. The probability of a $5T company sustaining 75% gross margin against simultaneous open-source and sovereign pressure approaches zero. Christensen's framework predicts the outcome.",
  sgA1: "NVIDIA's incentive to protect its high-margin H100 business prevents self-cannibalization with cheaper alternatives — exactly what disruption requires.",
  sgA2: "Training needs massive centralized H100 clusters. Inference runs on distributed, cheaper chips. NVIDIA optimized for training, but 2/3 of AI compute is now inference.",
  sgA3: "Amazon (Trainium), Google (TPU v5), Microsoft (Maia 100), Meta (MTIA). All four are reducing H100 dependence.",
  sgA4: "High Bandwidth Memory — stacked DRAM bonded to GPU silicon. Supply from Samsung, SK Hynix, Micron is the binding constraint on AI build-outs.",
  sgA5: "DNA-based and neuromorphic computing offer 9× better memory density per joule than silicon, potentially obsoleting the GPU+DRAM architecture.",
};

type BookSection = Pick<Translations["book"],
  | "disruption1Title" | "disruption1Body" | "disruption1Stat"
  | "disruption2Title" | "disruption2Body" | "disruption2Stat"
  | "disruption3Title" | "disruption3Body" | "disruption3Stat"
  | "disruption4Title" | "disruption4Body" | "disruption4Stat"
  | "disruption5Title" | "disruption5Body" | "disruption5Stat"
  | "pillar1Title" | "pillar1Body" | "pillar1Badge"
  | "pillar2Title" | "pillar2Body" | "pillar2Badge"
  | "pillar3Title" | "pillar3Body" | "pillar3Badge"
  | "pillar4Title" | "pillar4Body" | "pillar4Badge"
  | "pillar5Title" | "pillar5Body" | "pillar5Badge"
  | "briefingP1Body" | "briefingP2Body" | "briefingP3Body"
  | "sgA1" | "sgA2" | "sgA3" | "sgA4" | "sgA5"
>;

function bookSection(o: {
  d1: string; d2: string; d3: string; d4: string; d5: string;
  p1: string; p2: string; p3: string; p4: string; p5: string;
  b1: string; b2: string; b3: string; b4: string; b5: string;
}): BookSection {
  return {
    disruption1Title: o.d1, ...D_BODIES,
    disruption2Title: o.d2,
    disruption3Title: o.d3,
    disruption4Title: o.d4,
    disruption5Title: o.d5,
    pillar1Title: o.p1, pillar1Badge: o.b1, ...P_BODIES,
    pillar2Title: o.p2, pillar2Badge: o.b2,
    pillar3Title: o.p3, pillar3Badge: o.b3,
    pillar4Title: o.p4, pillar4Badge: o.b4,
    pillar5Title: o.p5, pillar5Badge: o.b5,
    ...BRIEFING_BODIES,
  };
}

const en: Translations = {
  tabs: { home: "HOME", book: "BOOK", dram: "DRAM", quiz: "QUIZ", settings: "SET" },
  home: {
    tag: "// TERMINAL · DRAM.GOLD", title: "DRAM IS\nTHE NEW\nGOLD.", subtitle: "Memory shortage at the heart of the AI economy.",
    viewBook: "READ THE BOOK", viewDram: "DRAM ESSAY", viewQuiz: "TAKE THE QUIZ",
    statNvidiaMargin: "NVIDIA MARGIN", statAICapex: "AI CAPEX 2025", statDramShortage: "HBM SHORTAGE", statInference: "AI = INFERENCE",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500B+", statDramShortageVal: "CRITICAL", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "GROSS MARGIN · STRUCTURAL TRAP", statAICapexCtx: "HYPERSCALER SPEND · 2025", statDramShortageCtx: "HBM SUPPLY CONSTRAINED", statInferenceCtx: "OF AI COMPUTE IS INFERENCE",
    sections: "// CONTENT", bookTeaser: "The NVIDIA Innovator's Dilemma", dramTeaser: "DRAM is the New Gold", quizTeaser: "Test Your Knowledge",
    access: "ACCESS", ctaAnalysis: "APRIL 2026 · STRATEGIC ANALYSIS",
    ticker: "DRAM IS THE NEW GOLD · NVIDIA INNOVATOR'S DILEMMA · HBM SHORTAGE CRITICAL · AI CAPEX $500B+ · CUDA ECOSYSTEM AT RISK · MEMORY BANDWIDTH IS THE SCARCE RESOURCE · ",
  },
  book: {
    tag: "// BOOK · APRIL 2026", title: "THE NVIDIA\nINNOVATOR'S\nDILEMMA.", subtitle: "AI Factories, the Compute Empire, and the Disruption from Below.",
    author: "SLAVA SOLODKIY", official: "OFFICIAL OVERVIEW", ironic: "ANTI-OVERVIEW", briefing: "BRIEFING DOC", studyGuide: "STUDY GUIDE",
    disruptions: "DISRUPTION VECTORS", pillars: "FIVE PILLARS",
    officialTitle: "THE $5 TRILLION TRAP", ironicTitle: "DO NOT READ THIS BOOK",
    disruptionLabel: "// CRACK", pillarLabel: "// PILLAR",
    readMore: "READ MORE", readLess: "SHOW LESS",
    metaBy: "BY", metaApr: "APR", metaPages: "PAGES", buyNow: "BUY NOW",
    disruptionsTag: "◆ DISRUPTION VECTORS", pillarsTag: "◆ FIVE PILLARS", purchaseTag: "◆ PURCHASE",
    overviewBody1: "Some business catastrophes only happen to truly excellent companies. Right now, NVIDIA is executing the most brilliant catastrophe in the history of computing.",
    overviewBody2: "At a $5 trillion valuation with a staggering 75% gross margin, NVIDIA isn't just selling chips — it's levying a relentless tax on the global AI economy. But what looks like an impenetrable technological empire is actually a textbook structural trap.",
    overviewBody3: "Drawing on Clayton Christensen's legendary framework, this book reveals why the very forces that built NVIDIA's monopoly are exactly what will dismantle it.",
    overviewPullQuote: "NVIDIA is not in trouble despite its excellence; it is in trouble because of it.",
    ironicSubtitle: "SELF-IRONIC ANTI-OVERVIEW",
    ironicBody1: "Are you tired of business books that celebrate actual success? Do you wake up in a cold sweat worrying that making $750 million a day is actually a terminal disease?",
    ironicBody2: "Slava Solodkiy — writing from Shoreditch — attempts to tell you why NVIDIA is doomed. Why? Because they are too good. Because they have a grotesque 75% gross margin.",
    ironicBody3: "Conclusion: If you enjoy watching a $5 trillion company successfully sell $40,000 chips, just read NVIDIA's quarterly earnings reports.",
    ironicPullQuote: "\"The author seriously proposes that NVIDIA should spin out autonomous units to corner the market on renting teenagers' idle RTX 4090s.\"",
    briefingTitle: "THE NVIDIA THRESHOLD", briefingCls: "CLASSIFICATION: PUBLIC",
    briefingP1: "MARKET POSITION", briefingP2: "STRUCTURAL RISKS", briefingP3: "INVESTMENT THESIS",
    sgTitle: "STUDY GUIDE", sgNote: "KEY EXAM QUESTIONS",
    sgQ1: "What is the Innovator's Dilemma as applied to NVIDIA?",
    sgQ2: "Why does the shift from training to inference threaten NVIDIA?",
    sgQ3: "Name four hyperscalers building their own AI chips.",
    sgQ4: "What is HBM and why does its shortage matter?",
    sgQ5: "What is the Biological Coda disruption?",
    ...bookSection({
      d1: "The CUDA Leak", d2: "The Workload Shift", d3: "Hyperscaler Defection", d4: "Zero-Billion Markets", d5: "The Biological Coda",
      p1: "DePIN Networks", p2: "Brownfield Energy", p3: "Sovereign AI", p4: "Digital Identity", p5: "Human Capital",
      b1: "DECENTRALIZED", b2: "ENERGY ARBITRAGE", b3: "GEOPOLITICAL", b4: "IDENTITY LAYER", b5: "TALENT MOAT",
    }),
  },
  dram: {
    tag: "// ESSAY · MEMORY ECONOMICS", title: "DRAM IS\nTHE NEW\nGOLD.", subtitle: "Why DRAM has become the binding constraint on AI infrastructure.",
    stat1Key: "HBM SUPPLY", stat1Val: "CRITICAL", stat1Ctx: "2025–2026 SHORTAGE",
    stat2Key: "PRICE SURGE", stat2Val: "3×", stat2Ctx: "HBM COST INCREASE",
    stat3Key: "AI FACTORIES", stat3Val: "MEMORY-BOUND", stat3Ctx: "PRIMARY BOTTLENECK",
    stat4Key: "DRAM DENSITY", stat4Val: "9× SILICON", stat4Ctx: "DNA COMPUTING TARGET",
    bodyTitle: "THE MEMORY ECONOMY",
    body1: "Every AI inference run is a memory transaction. The GPU's tensor cores sit idle while waiting for data to arrive from DRAM. In the new AI economy, memory bandwidth has become the scarce resource that determines what gets built and who can afford to build it.",
    body2: "High Bandwidth Memory (HBM) — the stacked DRAM that wraps around NVIDIA's H100 and H200 chips — is produced by exactly three companies: Samsung, SK Hynix, and Micron. Supply is structurally constrained. Demand compounds at 60% annually.",
    body3: "The DRAM shortage is not merely a supply chain problem. It is a structural feature of the AI economy: the more powerful the model, the more memory it needs, the more DRAM must be produced, and the tighter the constraint becomes.",
    pullQuote: "DRAM is not a commodity. It is the binding constraint on the $5 trillion AI compute empire.",
    resourcesTitle: "// RESOURCES",
    metaBy: "BY", metaRead: "READ", metaReadTime: "12 MIN", open: "OPEN",
    timeline2023Val: "Chips", timeline2023Ctx: "Hopper / Blackwell supply",
    timeline2024Val: "Power", timeline2024Ctx: "Energy bottleneck",
    timeline2025Val: "Memory", timeline2025Ctx: "DRAM / HBM shortage",
    res1Tag: "SUBSTACK", res1Title: "Memory Shortage Analysis", res1Desc: "In-depth research on HBM supply dynamics and AI infrastructure constraints.",
    res2Tag: "PODCAST", res2Title: "The DRAM Episode", res2Desc: "Audio breakdown of the memory economics argument.",
    res3Tag: "BOOK", res3Title: "The NVIDIA Innovator's Dilemma", res3Desc: "The full operational autopsy of the $5 trillion AI compute empire.",
    res4Tag: "ESSAY", res4Title: "The Token Standard", res4Desc: "What comes after NVIDIA — the AI token as the next reserve currency.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Real-time analysis and updates on AI infrastructure.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Professional network and long-form posts.",
  },
  quiz: {
    tag: "// INTELLIGENCE TEST", title: "TEST YOUR\nKNOWLEDGE.", subtitle: "How well do you understand the AI compute empire?",
    start: "START QUIZ", questionOf: "OF", correct: "CORRECT", wrong: "WRONG",
    score: "SCORE", highScore: "HIGH SCORE", finish: "FINISH", playAgain: "PLAY AGAIN",
    flashcards: "FLASHCARDS", viewFlashcards: "STUDY FLASHCARDS",
    streak: "STREAK", finalScore: "FINAL SCORE",
    excellent: "OUTSTANDING ANALYST", good: "SOLID UNDERSTANDING", keepPracticing: "KEEP STUDYING",
    leaderboard: "LEADERBOARD", clearScores: "CLEAR SCORES", clearScoresConfirm: "Delete all quiz history?",
  },
  flashcards: {
    tag: "// STUDY MODE", title: "FLASHCARDS.", tapToFlip: "TAP TO FLIP", swipeNext: "SWIPE FOR NEXT", cardOf: "OF", done: "COMPLETE", restart: "RESTART",
  },
  settings: {
    tag: "// SYSTEM CONFIG", title: "SETTINGS.", language: "LANGUAGE", selectLanguage: "SELECT LANGUAGE",
    about: "ABOUT", version: "VERSION", website: "WEBSITE", author: "AUTHOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "GET THE BOOK", amazon: "AMAZON", openWeb: "OPEN WEBSITE",
    dataSection: "// DATA", changeLanguage: "CHANGE LANGUAGE",
  },
  common: { next: "NEXT", back: "BACK", flip: "FLIP", close: "CLOSE" },
};

const de: Translations = {
  tabs: { home: "HOME", book: "BUCH", dram: "DRAM", quiz: "QUIZ", settings: "OPT" },
  home: {
    tag: "// TERMINAL · DRAM.GOLD", title: "DRAM IST\nDAS NEUE\nGOLD.", subtitle: "Speicherengpass im Kern der KI-Wirtschaft.",
    viewBook: "BUCH LESEN", viewDram: "DRAM-ESSAY", viewQuiz: "QUIZ STARTEN",
    statNvidiaMargin: "NVIDIA-MARGE", statAICapex: "KI-CAPEX 2025", statDramShortage: "HBM-ENGPASS", statInference: "KI = INFERENZ",
    statNvidiaMarginVal: "75%", statAICapexVal: "500 Mrd.$+", statDramShortageVal: "KRITISCH", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "BRUTTOMARGE · STRUKTURELLE FALLE", statAICapexCtx: "HYPERSCALER-AUSGABEN · 2025", statDramShortageCtx: "HBM-ANGEBOT EINGESCHRÄNKT", statInferenceCtx: "DER KI-BERECHNUNG IST INFERENZ",
    sections: "// INHALT", bookTeaser: "Das NVIDIA-Innovator's Dilemma", dramTeaser: "DRAM ist das neue Gold", quizTeaser: "Wissen testen",
    access: "ZUGRIFF", ctaAnalysis: "APRIL 2026 · STRATEGISCHE ANALYSE",
    ticker: "DRAM IST DAS NEUE GOLD · NVIDIA INNOVATORS DILEMMA · HBM-ENGPASS KRITISCH · KI-CAPEX 500 MRD.$ · CUDA-ÖKOSYSTEM IN GEFAHR · SPEICHERBANDBREITE IST DIE KNAPPE RESSOURCE · ",
  },
  book: {
    tag: "// BUCH · APRIL 2026", title: "DAS NVIDIA\nINNOVATOR'S\nDILEMMA.", subtitle: "KI-Fabriken, das Rechenimperium und die Disruption von unten.",
    author: "SLAVA SOLODKIY", official: "OFFIZIELLE ÜBERSICHT", ironic: "ANTI-ÜBERSICHT", briefing: "BRIEFING", studyGuide: "LERNHILFE",
    disruptions: "DISRUPTIONS-VEKTOREN", pillars: "FÜNF SÄULEN",
    officialTitle: "DIE $5-BILLIONEN-FALLE", ironicTitle: "LESEN SIE DIESES BUCH NICHT",
    disruptionLabel: "// RISS", pillarLabel: "// SÄULE",
    readMore: "MEHR LESEN", readLess: "WENIGER ANZEIGEN",
    metaBy: "VON", metaApr: "APR", metaPages: "SEITEN", buyNow: "JETZT KAUFEN",
    disruptionsTag: "◆ DISRUPTIONS-VEKTOREN", pillarsTag: "◆ FÜNF SÄULEN", purchaseTag: "◆ KAUFEN",
    overviewBody1: "Manche Geschäftskatastrophen geschehen nur wirklich exzellenten Unternehmen. Gerade jetzt führt NVIDIA die brillanteste Katastrophe in der Geschichte des Rechnens durch.",
    overviewBody2: "Mit einer Bewertung von 5 Billionen Dollar und einer unglaublichen Bruttomarge von 75% erhebt NVIDIA eine unerbittliche Steuer auf die globale KI-Wirtschaft. Was wie ein uneinnehmliches technologisches Imperium aussieht, ist in Wirklichkeit eine strukturelle Falle.",
    overviewBody3: "Basierend auf Clayton Christensens legendärem Rahmenwerk zeigt dieses Buch, warum genau die Kräfte, die NVIDIAs Monopol aufgebaut haben, es auch wieder demontieren werden.",
    overviewPullQuote: "NVIDIA ist nicht trotz seiner Exzellenz in Schwierigkeiten; es ist wegen ihr in Schwierigkeiten.",
    ironicSubtitle: "SELBST-IRONISCHE ANTI-ÜBERSICHT",
    ironicBody1: "Sind Sie es leid, Geschäftsbücher zu lesen, die tatsächlichen Erfolg feiern? Wachen Sie nachts schweißgebadet auf und machen sich Sorgen, dass 750 Millionen Dollar täglich zu verdienen eigentlich eine unheilbare Krankheit ist?",
    ironicBody2: "Slava Solodkiy — schreibend aus Shoreditch — versucht Ihnen zu erklären, warum NVIDIA dem Untergang geweiht ist. Weil sie zu gut sind. Weil sie eine groteske Bruttomarge von 75% haben.",
    ironicBody3: "Fazit: Wenn Sie den quälenden Schmerz genießen, einem 5-Billionen-Dollar-Unternehmen dabei zuzusehen, wie es erfolgreich 40.000-Dollar-Chips verkauft, lesen Sie einfach NVIDIAs Quartalsberichte.",
    ironicPullQuote: "\"Der Autor schlägt ernsthaft vor, dass NVIDIA autonome Einheiten ausgliedern sollte, um den Markt für die Vermietung ungenutzter RTX 4090 von Teenagern zu dominieren.\"",
    briefingTitle: "DIE NVIDIA-SCHWELLE", briefingCls: "KLASSIFIZIERUNG: ÖFFENTLICH",
    briefingP1: "MARKTPOSITION", briefingP2: "STRUKTURELLE RISIKEN", briefingP3: "INVESTITIONSTHESE",
    sgTitle: "LERNHILFE", sgNote: "PRÜFUNGSFRAGEN",
    sgQ1: "Was ist das Innovator's Dilemma bezogen auf NVIDIA?",
    sgQ2: "Warum bedroht der Wechsel von Training zu Inferenz NVIDIA?",
    sgQ3: "Nennen Sie vier Hyperscaler, die eigene KI-Chips entwickeln.",
    sgQ4: "Was ist HBM und warum ist sein Mangel wichtig?",
    sgQ5: "Was ist die 'Biologische Coda' Disruption?",
    ...bookSection({
      d1: "Der CUDA-Verlust", d2: "Die Workload-Verschiebung", d3: "Hyperscaler-Abwanderung", d4: "Null-Milliarden-Märkte", d5: "Die biologische Coda",
      p1: "DePIN-Netzwerke", p2: "Brownfield-Energie", p3: "Souveräne KI", p4: "Digitale Identität", p5: "Humankapital",
      b1: "DEZENTRAL", b2: "ENERGIEARBITRAGE", b3: "GEOPOLITISCH", b4: "IDENTITÄTSSCHICHT", b5: "TALENTMOAT",
    }),
  },
  dram: {
    tag: "// ESSAY · SPEICHERÖKONOMIE", title: "DRAM IST\nDAS NEUE\nGOLD.", subtitle: "Warum DRAM zur bindenden Einschränkung der KI-Infrastruktur wurde.",
    stat1Key: "HBM-ANGEBOT", stat1Val: "KRITISCH", stat1Ctx: "ENGPASS 2025–2026",
    stat2Key: "PREISANSTIEG", stat2Val: "3×", stat2Ctx: "HBM-KOSTENSTEIGERUNG",
    stat3Key: "KI-FABRIKEN", stat3Val: "SPEICHER-GEBUNDEN", stat3Ctx: "PRIMÄRER ENGPASS",
    stat4Key: "DRAM-DICHTE", stat4Val: "9× SILIZIUM", stat4Ctx: "DNA-COMPUTING-ZIEL",
    bodyTitle: "DIE SPEICHERÖKONOMIE",
    body1: "Jeder KI-Inferenzlauf ist eine Speichertransaktion. Die Tensor-Kerne der GPU sind inaktiv, während sie auf Daten aus dem DRAM warten. In der neuen KI-Wirtschaft ist die Speicherbandbreite zur knappen Ressource geworden.",
    body2: "High Bandwidth Memory (HBM) wird von genau drei Unternehmen produziert: Samsung, SK Hynix und Micron. Das Angebot ist strukturell eingeschränkt. Die Nachfrage wächst um 60% jährlich.",
    body3: "Der DRAM-Engpass ist nicht nur ein Lieferkettenproblem. Er ist ein strukturelles Merkmal der KI-Wirtschaft: Je leistungsfähiger das Modell, desto mehr Speicher benötigt es.",
    pullQuote: "DRAM ist kein Massenprodukt. Es ist die bindende Einschränkung des $5-Billionen-KI-Rechenimperiums.",
    resourcesTitle: "// RESSOURCEN",
    metaBy: "VON", metaRead: "LESEN", metaReadTime: "12 MIN", open: "ÖFFNEN",
    timeline2023Val: "Chips", timeline2023Ctx: "Hopper / Blackwell Versorgung",
    timeline2024Val: "Energie", timeline2024Ctx: "Energieengpass",
    timeline2025Val: "Speicher", timeline2025Ctx: "DRAM / HBM Mangel",
    res1Tag: "SUBSTACK", res1Title: "Speichermangel-Analyse", res1Desc: "Eingehende Forschung zu HBM-Angebotsdynamik und KI-Infrastruktureinschränkungen.",
    res2Tag: "PODCAST", res2Title: "Die DRAM-Episode", res2Desc: "Audio-Analyse des Speicherökonomie-Arguments.",
    res3Tag: "BUCH", res3Title: "Das NVIDIA Innovator's Dilemma", res3Desc: "Die vollständige operative Autopsie des $5 Billionen KI-Rechenimperiums.",
    res4Tag: "ESSAY", res4Title: "Der Token-Standard", res4Desc: "Was nach NVIDIA kommt — der KI-Token als nächste Reservewährung.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Echtzeit-Analysen und Updates zur KI-Infrastruktur.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Professionelles Netzwerk und ausführliche Beiträge.",
  },
  quiz: {
    tag: "// INTELLIGENZTEST", title: "WISSEN\nTESTEN.", subtitle: "Wie gut verstehen Sie das KI-Rechenimperium?",
    start: "QUIZ STARTEN", questionOf: "VON", correct: "RICHTIG", wrong: "FALSCH",
    score: "PUNKTE", highScore: "HÖCHSTPUNKTZAHL", finish: "BEENDEN", playAgain: "NOCHMAL SPIELEN",
    flashcards: "LERNKARTEN", viewFlashcards: "LERNKARTEN ANZEIGEN",
    streak: "SERIE", finalScore: "ENDPUNKTZAHL",
    excellent: "HERVORRAGENDER ANALYST", good: "SOLIDES VERSTÄNDNIS", keepPracticing: "WEITER ÜBEN",
    leaderboard: "BESTENLISTE", clearScores: "PUNKTE LÖSCHEN", clearScoresConfirm: "Alle Quiz-Verläufe löschen?",
  },
  flashcards: {
    tag: "// LERNMODUS", title: "LERNKARTEN.", tapToFlip: "TIPPEN ZUM UMDREHEN", swipeNext: "WISCHEN FÜR NÄCHSTE", cardOf: "VON", done: "ABGESCHLOSSEN", restart: "NEU STARTEN",
  },
  settings: {
    tag: "// SYSTEMKONFIGURATION", title: "EINSTELLUNGEN.", language: "SPRACHE", selectLanguage: "SPRACHE AUSWÄHLEN",
    about: "ÜBER", version: "VERSION", website: "WEBSEITE", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "BUCH KAUFEN", amazon: "AMAZON", openWeb: "WEBSEITE ÖFFNEN",
    dataSection: "// DATEN", changeLanguage: "SPRACHE ÄNDERN",
  },
  common: { next: "WEITER", back: "ZURÜCK", flip: "UMDREHEN", close: "SCHLIESSEN" },
};

const fr: Translations = {
  tabs: { home: "ACCUEIL", book: "LIVRE", dram: "DRAM", quiz: "QUIZ", settings: "OPT" },
  home: {
    tag: "// TERMINAL · DRAM.GOLD", title: "LA DRAM EST\nLE NOUVEAU\nOR.", subtitle: "La pénurie de mémoire au cœur de l'économie IA.",
    viewBook: "LIRE LE LIVRE", viewDram: "ESSAI DRAM", viewQuiz: "FAIRE LE QUIZ",
    statNvidiaMargin: "MARGE NVIDIA", statAICapex: "CAPEX IA 2025", statDramShortage: "PÉNURIE HBM", statInference: "IA = INFÉRENCE",
    statNvidiaMarginVal: "75%", statAICapexVal: "500 Md$+", statDramShortageVal: "CRITIQUE", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "MARGE BRUTE · PIÈGE STRUCTUREL", statAICapexCtx: "DÉPENSES HYPERSCALER · 2025", statDramShortageCtx: "OFFRE HBM CONTRAINTE", statInferenceCtx: "DU CALCUL IA EST DE L'INFÉRENCE",
    sections: "// CONTENU", bookTeaser: "Le Dilemme de l'Innovateur NVIDIA", dramTeaser: "La DRAM est le Nouvel Or", quizTeaser: "Testez Vos Connaissances",
    access: "ACCÉDER", ctaAnalysis: "AVRIL 2026 · ANALYSE STRATÉGIQUE",
    ticker: "LA DRAM EST LE NOUVEL OR · DILEMME DE L'INNOVATEUR NVIDIA · PÉNURIE HBM CRITIQUE · CAPEX IA 500 MD$ · ÉCOSYSTÈME CUDA EN DANGER · LA BANDE PASSANTE MÉMOIRE EST LA RESSOURCE RARE · ",
  },
  book: {
    tag: "// LIVRE · AVRIL 2026", title: "LE DILEMME DE\nL'INNOVATEUR\nNVIDIA.", subtitle: "Les usines IA, l'empire du calcul et la disruption par le bas.",
    author: "SLAVA SOLODKIY", official: "VUE D'ENSEMBLE OFFICIELLE", ironic: "ANTI-VUE D'ENSEMBLE", briefing: "BRIEFING", studyGuide: "GUIDE D'ÉTUDE",
    disruptions: "VECTEURS DE DISRUPTION", pillars: "CINQ PILIERS",
    officialTitle: "LE PIÈGE À 5 BILLIONS", ironicTitle: "NE LISEZ PAS CE LIVRE",
    disruptionLabel: "// FISSURE", pillarLabel: "// PILIER",
    readMore: "LIRE PLUS", readLess: "MOINS AFFICHER",
    metaBy: "PAR", metaApr: "AVR", metaPages: "PAGES", buyNow: "ACHETER",
    disruptionsTag: "◆ VECTEURS DE DISRUPTION", pillarsTag: "◆ CINQ PILIERS", purchaseTag: "◆ ACHETER",
    overviewBody1: "Certaines catastrophes commerciales n'arrivent qu'aux entreprises vraiment excellentes. En ce moment, NVIDIA exécute la catastrophe la plus brillante de l'histoire de l'informatique.",
    overviewBody2: "Avec une valorisation de 5 000 milliards de dollars et une marge brute de 75%, NVIDIA ne se contente pas de vendre des puces — il prélève une taxe implacable sur l'économie mondiale de l'IA.",
    overviewBody3: "S'appuyant sur le cadre légendaire de Clayton Christensen, ce livre révèle pourquoi les forces mêmes qui ont bâti le monopole de NVIDIA sont exactement ce qui le démantelera.",
    overviewPullQuote: "NVIDIA n'est pas en difficulté malgré son excellence ; il est en difficulté à cause d'elle.",
    ironicSubtitle: "ANTI-VUE D'ENSEMBLE AUTO-IRONIQUE",
    ironicBody1: "Êtes-vous fatigué des livres d'affaires qui célèbrent le vrai succès ? Vous réveillez-vous en sueur en vous inquiétant que gagner 750 millions de dollars par jour est une maladie terminale ?",
    ironicBody2: "Slava Solodkiy — écrivant depuis Shoreditch — tente de vous expliquer pourquoi NVIDIA est condamné. Parce qu'ils sont trop bons. Parce qu'ils ont une marge brute grotesque de 75%.",
    ironicBody3: "Conclusion : Si vous aimez regarder une entreprise de 5 000 milliards vendre avec succès des puces à 40 000 dollars, lisez simplement les rapports trimestriels de NVIDIA.",
    ironicPullQuote: "\"L'auteur propose sérieusement que NVIDIA crée des unités autonomes pour s'emparer du marché de la location des RTX 4090 inactives des adolescents.\"",
    briefingTitle: "LE SEUIL NVIDIA", briefingCls: "CLASSIFICATION : PUBLIC",
    briefingP1: "POSITION DE MARCHÉ", briefingP2: "RISQUES STRUCTURELS", briefingP3: "THÈSE D'INVESTISSEMENT",
    sgTitle: "GUIDE D'ÉTUDE", sgNote: "QUESTIONS D'EXAMEN CLÉS",
    sgQ1: "Qu'est-ce que le Dilemme de l'Innovateur appliqué à NVIDIA ?",
    sgQ2: "Pourquoi la transition de l'entraînement à l'inférence menace-t-elle NVIDIA ?",
    sgQ3: "Nommez quatre hyperscalers qui développent leurs propres puces IA.",
    sgQ4: "Qu'est-ce que l'HBM et pourquoi sa pénurie est-elle importante ?",
    sgQ5: "Qu'est-ce que la disruption de la Coda Biologique ?",
    ...bookSection({
      d1: "La Fuite CUDA", d2: "Le Changement de Charge de Travail", d3: "Défection des Hyperscalers", d4: "Marchés Zéro-Milliard", d5: "La Coda Biologique",
      p1: "Réseaux DePIN", p2: "Énergie Brownfield", p3: "IA Souveraine", p4: "Identité Numérique", p5: "Capital Humain",
      b1: "DÉCENTRALISÉ", b2: "ARBITRAGE ÉNERGIE", b3: "GÉOPOLITIQUE", b4: "COUCHE IDENTITÉ", b5: "FOSSÉ DES TALENTS",
    }),
  },
  dram: {
    tag: "// ESSAI · ÉCONOMIE DE LA MÉMOIRE", title: "LA DRAM EST\nLE NOUVEAU\nOR.", subtitle: "Pourquoi la DRAM est devenue la contrainte liante de l'infrastructure IA.",
    stat1Key: "OFFRE HBM", stat1Val: "CRITIQUE", stat1Ctx: "PÉNURIE 2025–2026",
    stat2Key: "HAUSSE DES PRIX", stat2Val: "3×", stat2Ctx: "AUGMENTATION COÛT HBM",
    stat3Key: "USINES IA", stat3Val: "LIMITÉ PAR LA MÉMOIRE", stat3Ctx: "GOULOT D'ÉTRANGLEMENT",
    stat4Key: "DENSITÉ DRAM", stat4Val: "9× SILICIUM", stat4Ctx: "OBJECTIF DNA COMPUTING",
    bodyTitle: "L'ÉCONOMIE DE LA MÉMOIRE",
    body1: "Chaque inférence IA est une transaction de mémoire. Les cœurs tenseurs du GPU attendent les données de la DRAM. La bande passante mémoire est devenue la ressource rare.",
    body2: "La High Bandwidth Memory (HBM) est produite par seulement trois entreprises : Samsung, SK Hynix et Micron. L'offre est structurellement contrainte. La demande augmente de 60% par an.",
    body3: "La pénurie DRAM n'est pas un simple problème de chaîne d'approvisionnement. C'est une caractéristique structurelle de l'économie IA.",
    pullQuote: "La DRAM n'est pas une marchandise. C'est la contrainte liante de l'empire de calcul IA à 5 billions.",
    resourcesTitle: "// RESSOURCES",
    metaBy: "PAR", metaRead: "LIRE", metaReadTime: "12 MIN", open: "OUVRIR",
    timeline2023Val: "Puces", timeline2023Ctx: "Approvisionnement Hopper / Blackwell",
    timeline2024Val: "Énergie", timeline2024Ctx: "Goulot d'étranglement énergétique",
    timeline2025Val: "Mémoire", timeline2025Ctx: "Pénurie DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Analyse de la Pénurie de Mémoire", res1Desc: "Recherche approfondie sur la dynamique d'approvisionnement HBM et les contraintes d'infrastructure IA.",
    res2Tag: "PODCAST", res2Title: "L'Épisode DRAM", res2Desc: "Analyse audio de l'argument d'économie de la mémoire.",
    res3Tag: "LIVRE", res3Title: "Le Dilemme de l'Innovateur NVIDIA", res3Desc: "L'autopsie opérationnelle complète de l'empire de calcul IA à 5 billions.",
    res4Tag: "ESSAI", res4Title: "Le Standard Token", res4Desc: "Ce qui vient après NVIDIA — le token IA comme prochaine monnaie de réserve.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Analyses en temps réel et mises à jour sur l'infrastructure IA.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Réseau professionnel et publications longues.",
  },
  quiz: {
    tag: "// TEST D'INTELLIGENCE", title: "TESTEZ VOS\nCONNAISSANCES.", subtitle: "Comprenez-vous bien l'empire du calcul IA ?",
    start: "COMMENCER LE QUIZ", questionOf: "SUR", correct: "CORRECT", wrong: "INCORRECT",
    score: "SCORE", highScore: "MEILLEUR SCORE", finish: "TERMINER", playAgain: "REJOUER",
    flashcards: "FLASHCARDS", viewFlashcards: "ÉTUDIER LES FLASHCARDS",
    streak: "SÉRIE", finalScore: "SCORE FINAL",
    excellent: "ANALYSTE REMARQUABLE", good: "BONNE COMPRÉHENSION", keepPracticing: "CONTINUEZ À PRATIQUER",
    leaderboard: "CLASSEMENT", clearScores: "EFFACER LES SCORES", clearScoresConfirm: "Supprimer tout l'historique du quiz ?",
  },
  flashcards: {
    tag: "// MODE ÉTUDE", title: "FLASHCARDS.", tapToFlip: "APPUYER POUR RETOURNER", swipeNext: "GLISSER POUR SUIVANT", cardOf: "SUR", done: "TERMINÉ", restart: "RECOMMENCER",
  },
  settings: {
    tag: "// CONFIG SYSTÈME", title: "PARAMÈTRES.", language: "LANGUE", selectLanguage: "CHOISIR LA LANGUE",
    about: "À PROPOS", version: "VERSION", website: "SITE WEB", author: "AUTEUR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTENIR LE LIVRE", amazon: "AMAZON", openWeb: "OUVRIR LE SITE",
    dataSection: "// DONNÉES", changeLanguage: "CHANGER DE LANGUE",
  },
  common: { next: "SUIVANT", back: "RETOUR", flip: "RETOURNER", close: "FERMER" },
};

const it: Translations = {
  tabs: { home: "HOME", book: "LIBRO", dram: "DRAM", quiz: "QUIZ", settings: "OPT" },
  home: {
    tag: "// TERMINALE · DRAM.GOLD", title: "LA DRAM È\nIL NUOVO\nORO.", subtitle: "La carenza di memoria al centro dell'economia IA.",
    viewBook: "LEGGI IL LIBRO", viewDram: "SAGGIO DRAM", viewQuiz: "FAI IL QUIZ",
    statNvidiaMargin: "MARGINE NVIDIA", statAICapex: "CAPEX IA 2025", statDramShortage: "CARENZA HBM", statInference: "IA = INFERENZA",
    statNvidiaMarginVal: "75%", statAICapexVal: "500 Mrd$+", statDramShortageVal: "CRITICO", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "MARGINE LORDO · TRAPPOLA STRUTTURALE", statAICapexCtx: "SPESA HYPERSCALER · 2025", statDramShortageCtx: "FORNITURA HBM LIMITATA", statInferenceCtx: "DEL CALCOLO IA È INFERENZA",
    sections: "// CONTENUTO", bookTeaser: "Il Dilemma dell'Innovatore NVIDIA", dramTeaser: "La DRAM è il Nuovo Oro", quizTeaser: "Metti alla Prova le Tue Conoscenze",
    access: "ACCEDI", ctaAnalysis: "APRILE 2026 · ANALISI STRATEGICA",
    ticker: "LA DRAM È IL NUOVO ORO · DILEMMA DELL'INNOVATORE NVIDIA · CARENZA HBM CRITICA · CAPEX IA 500 MRD$ · ECOSISTEMA CUDA A RISCHIO · LA LARGHEZZA DI BANDA MEMORIA È LA RISORSA SCARSA · ",
  },
  book: {
    tag: "// LIBRO · APRILE 2026", title: "IL DILEMMA\nDELL'INNOVATORE\nNVIDIA.", subtitle: "Fabbriche IA, l'impero del calcolo e la disruption dal basso.",
    author: "SLAVA SOLODKIY", official: "PANORAMICA UFFICIALE", ironic: "ANTI-PANORAMICA", briefing: "BRIEFING", studyGuide: "GUIDA ALLO STUDIO",
    disruptions: "VETTORI DI DISRUPTION", pillars: "CINQUE PILASTRI",
    officialTitle: "LA TRAPPOLA DA 5 TRILIONI", ironicTitle: "NON LEGGERE QUESTO LIBRO",
    disruptionLabel: "// CREPA", pillarLabel: "// PILASTRO",
    readMore: "LEGGI ALTRO", readLess: "MOSTRA MENO",
    metaBy: "DI", metaApr: "APR", metaPages: "PAGINE", buyNow: "ACQUISTA ORA",
    disruptionsTag: "◆ VETTORI DI DISRUPTION", pillarsTag: "◆ CINQUE PILASTRI", purchaseTag: "◆ ACQUISTARE",
    overviewBody1: "Alcune catastrofi aziendali accadono solo alle aziende veramente eccellenti. In questo momento, NVIDIA sta eseguendo la catastrofe più brillante della storia dell'informatica.",
    overviewBody2: "Con una valutazione di 5 trilioni di dollari e un margine lordo del 75%, NVIDIA non vende solo chip — impone una tassa inesorabile sull'economia globale dell'IA.",
    overviewBody3: "Basandosi sul leggendario framework di Clayton Christensen, questo libro rivela perché le forze stesse che hanno costruito il monopolio di NVIDIA sono esattamente quelle che lo smanteleranno.",
    overviewPullQuote: "NVIDIA non è in difficoltà nonostante la sua eccellenza; è in difficoltà a causa di essa.",
    ironicSubtitle: "ANTI-PANORAMICA AUTO-IRONICA",
    ironicBody1: "Sei stanco dei libri di business che celebrano il vero successo? Ti svegli di notte preoccupandoti che guadagnare 750 milioni di dollari al giorno sia in realtà una malattia terminale?",
    ironicBody2: "Slava Solodkiy — scrivendo da Shoreditch — cerca di spiegarti perché NVIDIA è condannata. Perché? Perché sono troppo bravi. Perché hanno un margine lordo del 75%.",
    ironicBody3: "Conclusione: Se ti piace guardare un'azienda da 5 trilioni vendere con successo chip da 40.000 dollari, leggi semplicemente le relazioni trimestrali di NVIDIA.",
    ironicPullQuote: "\"L'autore propone seriamente che NVIDIA crei unità autonome per dominare il mercato dell'affitto delle RTX 4090 inattive degli adolescenti.\"",
    briefingTitle: "LA SOGLIA NVIDIA", briefingCls: "CLASSIFICAZIONE: PUBBLICA",
    briefingP1: "POSIZIONE DI MERCATO", briefingP2: "RISCHI STRUTTURALI", briefingP3: "TESI DI INVESTIMENTO",
    sgTitle: "GUIDA ALLO STUDIO", sgNote: "DOMANDE D'ESAME CHIAVE",
    sgQ1: "Cos'è il Dilemma dell'Innovatore applicato a NVIDIA?",
    sgQ2: "Perché il passaggio dall'addestramento all'inferenza minaccia NVIDIA?",
    sgQ3: "Nomina quattro hyperscaler che sviluppano i propri chip IA.",
    sgQ4: "Cos'è l'HBM e perché la sua carenza è importante?",
    sgQ5: "Cos'è la disruption della Coda Biologica?",
    ...bookSection({
      d1: "La Perdita CUDA", d2: "Il Cambiamento del Carico di Lavoro", d3: "Defezione degli Hyperscaler", d4: "Mercati Zero-Miliardi", d5: "La Coda Biologica",
      p1: "Reti DePIN", p2: "Energia Brownfield", p3: "IA Sovrana", p4: "Identità Digitale", p5: "Capitale Umano",
      b1: "DECENTRALIZZATO", b2: "ARBITRAGGIO ENERGETICO", b3: "GEOPOLITICO", b4: "LIVELLO IDENTITÀ", b5: "BARRIERA TALENTI",
    }),
  },
  dram: {
    tag: "// SAGGIO · ECONOMIA DELLA MEMORIA", title: "LA DRAM È\nIL NUOVO\nORO.", subtitle: "Perché la DRAM è diventata il vincolo vincolante dell'infrastruttura IA.",
    stat1Key: "FORNITURA HBM", stat1Val: "CRITICA", stat1Ctx: "CARENZA 2025–2026",
    stat2Key: "AUMENTO PREZZI", stat2Val: "3×", stat2Ctx: "AUMENTO COSTO HBM",
    stat3Key: "FABBRICHE IA", stat3Val: "MEMORIA-LIMITATA", stat3Ctx: "COLLO DI BOTTIGLIA",
    stat4Key: "DENSITÀ DRAM", stat4Val: "9× SILICIO", stat4Ctx: "OBIETTIVO DNA COMPUTING",
    bodyTitle: "L'ECONOMIA DELLA MEMORIA",
    body1: "Ogni inferenza IA è una transazione di memoria. I core tensori della GPU attendono i dati dalla DRAM. La larghezza di banda della memoria è diventata la risorsa scarsa.",
    body2: "L'High Bandwidth Memory (HBM) è prodotta da sole tre aziende: Samsung, SK Hynix e Micron. L'offerta è strutturalmente limitata. La domanda cresce del 60% annuo.",
    body3: "La carenza di DRAM non è solo un problema della catena di approvvigionamento. È una caratteristica strutturale dell'economia IA.",
    pullQuote: "La DRAM non è una commodity. È il vincolo vincolante dell'impero del calcolo IA da 5 trilioni.",
    resourcesTitle: "// RISORSE",
    metaBy: "DI", metaRead: "LEGGI", metaReadTime: "12 MIN", open: "APRI",
    timeline2023Val: "Chip", timeline2023Ctx: "Fornitura Hopper / Blackwell",
    timeline2024Val: "Energia", timeline2024Ctx: "Collo di bottiglia energetico",
    timeline2025Val: "Memoria", timeline2025Ctx: "Carenza DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Analisi della Carenza di Memoria", res1Desc: "Ricerca approfondita sulla dinamica di fornitura HBM e i vincoli dell'infrastruttura IA.",
    res2Tag: "PODCAST", res2Title: "L'Episodio DRAM", res2Desc: "Analisi audio dell'argomento dell'economia della memoria.",
    res3Tag: "LIBRO", res3Title: "Il Dilemma dell'Innovatore NVIDIA", res3Desc: "L'autopsia operativa completa dell'impero del calcolo IA da 5 trilioni.",
    res4Tag: "SAGGIO", res4Title: "Lo Standard Token", res4Desc: "Cosa viene dopo NVIDIA — il token IA come prossima valuta di riserva.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Analisi in tempo reale e aggiornamenti sull'infrastruttura IA.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Rete professionale e post di approfondimento.",
  },
  quiz: {
    tag: "// TEST DI INTELLIGENZA", title: "METTI ALLA\nPROVA LE TUE\nCONOSCENZE.", subtitle: "Quanto conosci l'impero del calcolo IA?",
    start: "INIZIA QUIZ", questionOf: "DI", correct: "CORRETTO", wrong: "SBAGLIATO",
    score: "PUNTEGGIO", highScore: "PUNTEGGIO MASSIMO", finish: "FINE", playAgain: "GIOCA ANCORA",
    flashcards: "FLASHCARD", viewFlashcards: "STUDIA LE FLASHCARD",
    streak: "SERIE", finalScore: "PUNTEGGIO FINALE",
    excellent: "ANALISTA ECCEZIONALE", good: "BUONA COMPRENSIONE", keepPracticing: "CONTINUA A STUDIARE",
    leaderboard: "CLASSIFICA", clearScores: "CANCELLA PUNTEGGI", clearScoresConfirm: "Eliminare tutta la cronologia del quiz?",
  },
  flashcards: {
    tag: "// MODALITÀ STUDIO", title: "FLASHCARD.", tapToFlip: "TOCCA PER GIRARE", swipeNext: "SCORRI PER AVANZARE", cardOf: "DI", done: "COMPLETATO", restart: "RICOMINCIA",
  },
  settings: {
    tag: "// CONFIG SISTEMA", title: "IMPOSTAZIONI.", language: "LINGUA", selectLanguage: "SELEZIONA LINGUA",
    about: "INFORMAZIONI", version: "VERSIONE", website: "SITO WEB", author: "AUTORE", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OTTIENI IL LIBRO", amazon: "AMAZON", openWeb: "APRI SITO WEB",
    dataSection: "// DATI", changeLanguage: "CAMBIA LINGUA",
  },
  common: { next: "AVANTI", back: "INDIETRO", flip: "GIRA", close: "CHIUDI" },
};

const zh: Translations = {
  tabs: { home: "主页", book: "书籍", dram: "内存", quiz: "测验", settings: "设置" },
  home: {
    tag: "// 终端 · DRAM.GOLD", title: "DRAM是\n新时代\n黄金。", subtitle: "人工智能经济核心的内存短缺问题。",
    viewBook: "阅读书籍", viewDram: "DRAM论文", viewQuiz: "参加测验",
    statNvidiaMargin: "英伟达利润率", statAICapex: "AI资本支出2025", statDramShortage: "HBM短缺", statInference: "AI=推理",
    statNvidiaMarginVal: "75%", statAICapexVal: "5000亿+", statDramShortageVal: "严重", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "毛利率·结构性陷阱", statAICapexCtx: "超大规模云厂商支出·2025", statDramShortageCtx: "HBM供应受限", statInferenceCtx: "AI计算用于推理",
    sections: "// 内容", bookTeaser: "英伟达创新者困境", dramTeaser: "DRAM是新黄金", quizTeaser: "测试你的知识",
    access: "进入", ctaAnalysis: "2026年4月 · 战略分析",
    ticker: "DRAM是新黄金 · 英伟达创新者困境 · HBM短缺严重 · AI资本支出5000亿+ · CUDA生态系统面临风险 · 内存带宽是稀缺资源 · ",
  },
  book: {
    tag: "// 书籍 · 2026年4月", title: "英伟达\n创新者\n困境。", subtitle: "AI工厂、计算帝国与来自下方的颠覆。",
    author: "斯拉瓦·索洛德基", official: "官方概述", ironic: "反讽概述", briefing: "简报", studyGuide: "学习指南",
    disruptions: "颠覆向量", pillars: "五大支柱",
    officialTitle: "5万亿美元陷阱", ironicTitle: "请勿阅读此书",
    disruptionLabel: "// 裂缝", pillarLabel: "// 支柱",
    readMore: "阅读更多", readLess: "收起",
    metaBy: "作者", metaApr: "四月", metaPages: "页数", buyNow: "立即购买",
    disruptionsTag: "◆ 颠覆向量", pillarsTag: "◆ 五大支柱", purchaseTag: "◆ 购买",
    overviewBody1: "有些商业灾难只会发生在真正优秀的公司身上。目前，英伟达正在执行计算机历史上最辉煌的灾难。",
    overviewBody2: "以5万亿美元的估值和75%的惊人毛利率，英伟达不仅仅在销售芯片——它在对全球AI经济征收不懈的税收。但这个看似坚不可摧的技术帝国实际上是一个典型的结构性陷阱。",
    overviewBody3: "借鉴克莱顿·克里斯滕森的传奇框架，本书揭示了为什么建立英伟达垄断的力量恰恰是将要摧毁它的力量。",
    overviewPullQuote: "英伟达的困境不是尽管其卓越，而是因为其卓越。",
    ironicSubtitle: "自我讽刺的反概述",
    ironicBody1: "你是否厌倦了那些庆祝真实成功的商业书籍？你是否半夜惊醒，担心每天赚7.5亿美元其实是一种绝症？",
    ironicBody2: "斯拉瓦·索洛德基——从肖尔迪奇写作——试图告诉你为什么英伟达注定失败。因为他们太好了，因为他们有高达75%的毛利率。",
    ironicBody3: "结论：如果你喜欢痛苦地看着一家5万亿美元的公司成功出售4万美元的芯片，只需阅读英伟达的季度收益报告即可。",
    ironicPullQuote: "\"作者认真地提议英伟达应该分拆自主单位，以垄断青少年闲置RTX 4090出租市场。\"",
    briefingTitle: "英伟达临界点", briefingCls: "分类：公开",
    briefingP1: "市场地位", briefingP2: "结构性风险", briefingP3: "投资论点",
    sgTitle: "学习指南", sgNote: "关键考题",
    sgQ1: "英伟达创新者困境是什么？",
    sgQ2: "为什么从训练到推理的转变会威胁英伟达？",
    sgQ3: "列举四家正在开发自己AI芯片的超大规模云商。",
    sgQ4: "什么是HBM，为什么它的短缺很重要？",
    sgQ5: "什么是生物学尾声颠覆？",
    ...bookSection({
      d1: "CUDA泄漏", d2: "工作负载转移", d3: "超大规模云商叛逃", d4: "零十亿市场", d5: "生物学尾声",
      p1: "DePIN网络", p2: "棕地能源", p3: "主权AI", p4: "数字身份", p5: "人力资本",
      b1: "去中心化", b2: "能源套利", b3: "地缘政治", b4: "身份层", b5: "人才护城河",
    }),
  },
  dram: {
    tag: "// 论文 · 内存经济学", title: "DRAM是\n新时代\n黄金。", subtitle: "为何DRAM成为AI基础设施的决定性约束。",
    stat1Key: "HBM供应", stat1Val: "严重", stat1Ctx: "2025-2026年短缺",
    stat2Key: "价格上涨", stat2Val: "3倍", stat2Ctx: "HBM成本增加",
    stat3Key: "AI工厂", stat3Val: "内存受限", stat3Ctx: "主要瓶颈",
    stat4Key: "DRAM密度", stat4Val: "9倍硅", stat4Ctx: "DNA计算目标",
    bodyTitle: "内存经济",
    body1: "每次AI推理都是一次内存事务。GPU的张量核心等待来自DRAM的数据。内存带宽已成为稀缺资源。",
    body2: "高带宽内存(HBM)仅由三家公司生产：三星、SK海力士和美光。供应结构性受限，需求每年增长60%。",
    body3: "DRAM短缺不仅仅是供应链问题，它是AI经济的结构性特征。",
    pullQuote: "DRAM不是商品，它是5万亿美元AI计算帝国的决定性约束。",
    resourcesTitle: "// 资源",
    metaBy: "作者", metaRead: "阅读", metaReadTime: "12分钟", open: "打开",
    timeline2023Val: "芯片", timeline2023Ctx: "Hopper / Blackwell供应",
    timeline2024Val: "能源", timeline2024Ctx: "能源瓶颈",
    timeline2025Val: "内存", timeline2025Ctx: "DRAM / HBM短缺",
    res1Tag: "SUBSTACK", res1Title: "内存短缺分析", res1Desc: "关于HBM供应动态和AI基础设施约束的深入研究。",
    res2Tag: "播客", res2Title: "DRAM专题", res2Desc: "内存经济学论点的音频解析。",
    res3Tag: "书籍", res3Title: "英伟达创新者困境", res3Desc: "5万亿美元AI计算帝国的全面运营解剖。",
    res4Tag: "论文", res4Title: "代币标准", res4Desc: "英伟达之后是什么——AI代币作为下一个储备货币。",
    res5Tag: "X / 推特", res5Title: "@solodkiy_slava", res5Desc: "AI基础设施的实时分析和更新。",
    res6Tag: "领英", res6Title: "Slava Solodkiy", res6Desc: "专业网络和深度帖子。",
  },
  quiz: {
    tag: "// 智力测试", title: "测试你的\n知识。", subtitle: "你对AI计算帝国了解多少？",
    start: "开始测验", questionOf: "/", correct: "正确", wrong: "错误",
    score: "得分", highScore: "最高分", finish: "结束", playAgain: "再玩一次",
    flashcards: "闪卡", viewFlashcards: "学习闪卡",
    streak: "连续", finalScore: "最终得分",
    excellent: "杰出分析师", good: "理解良好", keepPracticing: "继续学习",
    leaderboard: "排行榜", clearScores: "清除分数", clearScoresConfirm: "删除所有测验记录？",
  },
  flashcards: {
    tag: "// 学习模式", title: "闪卡。", tapToFlip: "点击翻转", swipeNext: "滑动下一张", cardOf: "/", done: "完成", restart: "重新开始",
  },
  settings: {
    tag: "// 系统配置", title: "设置。", language: "语言", selectLanguage: "选择语言",
    about: "关于", version: "版本", website: "网站", author: "作者", authorVal: "斯拉瓦·索洛德基",
    bookLinks: "获取书籍", amazon: "亚马逊", openWeb: "打开网站",
    dataSection: "// 数据", changeLanguage: "更改语言",
  },
  common: { next: "下一个", back: "返回", flip: "翻转", close: "关闭" },
};

const pt: Translations = {
  tabs: { home: "INÍCIO", book: "LIVRO", dram: "DRAM", quiz: "QUIZ", settings: "OPT" },
  home: {
    tag: "// TERMINAL · DRAM.GOLD", title: "DRAM É O\nNOVO\nOURO.", subtitle: "A escassez de memória no coração da economia de IA.",
    viewBook: "LER O LIVRO", viewDram: "ENSAIO DRAM", viewQuiz: "FAZER O QUIZ",
    statNvidiaMargin: "MARGEM NVIDIA", statAICapex: "CAPEX IA 2025", statDramShortage: "ESCASSEZ HBM", statInference: "IA = INFERÊNCIA",
    statNvidiaMarginVal: "75%", statAICapexVal: "US$500B+", statDramShortageVal: "CRÍTICO", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "MARGEM BRUTA · ARMADILHA ESTRUTURAL", statAICapexCtx: "GASTOS HYPERSCALER · 2025", statDramShortageCtx: "FORNECIMENTO HBM LIMITADO", statInferenceCtx: "DO CÁLCULO DE IA É INFERÊNCIA",
    sections: "// CONTEÚDO", bookTeaser: "O Dilema do Inovador NVIDIA", dramTeaser: "DRAM é o Novo Ouro", quizTeaser: "Teste Seu Conhecimento",
    access: "ACESSAR", ctaAnalysis: "ABRIL 2026 · ANÁLISE ESTRATÉGICA",
    ticker: "DRAM É O NOVO OURO · DILEMA DO INOVADOR NVIDIA · ESCASSEZ HBM CRÍTICA · CAPEX IA US$500B · ECOSSISTEMA CUDA EM RISCO · LARGURA DE BANDA DE MEMÓRIA É O RECURSO ESCASSO · ",
  },
  book: {
    tag: "// LIVRO · ABRIL 2026", title: "O DILEMA\nDO INOVADOR\nNVIDIA.", subtitle: "Fábricas de IA, o Império do Cálculo e a Disrupção de Baixo.",
    author: "SLAVA SOLODKIY", official: "VISÃO GERAL OFICIAL", ironic: "ANTI-VISÃO GERAL", briefing: "BRIEFING", studyGuide: "GUIA DE ESTUDO",
    disruptions: "VETORES DE DISRUPÇÃO", pillars: "CINCO PILARES",
    officialTitle: "A ARMADILHA DE $5 TRILHÕES", ironicTitle: "NÃO LEIA ESTE LIVRO",
    disruptionLabel: "// FISSURA", pillarLabel: "// PILAR",
    readMore: "LER MAIS", readLess: "MOSTRAR MENOS",
    metaBy: "POR", metaApr: "ABR", metaPages: "PÁGINAS", buyNow: "COMPRAR AGORA",
    disruptionsTag: "◆ VETORES DE DISRUPÇÃO", pillarsTag: "◆ CINCO PILARES", purchaseTag: "◆ COMPRAR",
    overviewBody1: "Algumas catástrofes empresariais só acontecem com empresas verdadeiramente excelentes. Neste momento, a NVIDIA está executando a catástrofe mais brilhante da história da computação.",
    overviewBody2: "Com uma avaliação de $5 trilhões e uma margem bruta de 75%, a NVIDIA não está apenas vendendo chips — está cobrando um imposto implacável sobre a economia global de IA.",
    overviewBody3: "Baseando-se no lendário framework de Clayton Christensen, este livro revela por que as próprias forças que construíram o monopólio da NVIDIA são exatamente o que o desmantelará.",
    overviewPullQuote: "A NVIDIA não está em apuros apesar de sua excelência; está em apuros por causa dela.",
    ironicSubtitle: "ANTI-VISÃO GERAL AUTO-IRÔNICA",
    ironicBody1: "Você está cansado de livros de negócios que celebram o sucesso real? Você acorda em suor frio preocupado que ganhar $750 milhões por dia é na verdade uma doença terminal?",
    ironicBody2: "Slava Solodkiy — escrevendo de Shoreditch — tenta lhe dizer por que a NVIDIA está condenada. Porque são bons demais. Porque têm uma margem bruta grotesca de 75%.",
    ironicBody3: "Conclusão: Se você gosta de assistir uma empresa de $5 trilhões vender chips de $40.000, basta ler os relatórios trimestrais da NVIDIA.",
    ironicPullQuote: "\"O autor propõe seriamente que a NVIDIA crie unidades autônomas para dominar o mercado de aluguel de RTX 4090 ociosas de adolescentes.\"",
    briefingTitle: "O LIMIAR NVIDIA", briefingCls: "CLASSIFICAÇÃO: PÚBLICA",
    briefingP1: "POSIÇÃO DE MERCADO", briefingP2: "RISCOS ESTRUTURAIS", briefingP3: "TESE DE INVESTIMENTO",
    sgTitle: "GUIA DE ESTUDO", sgNote: "QUESTÕES-CHAVE DE EXAME",
    sgQ1: "O que é o Dilema do Inovador aplicado à NVIDIA?",
    sgQ2: "Por que a transição do treinamento para a inferência ameaça a NVIDIA?",
    sgQ3: "Nomeie quatro hyperscalers que desenvolvem seus próprios chips de IA.",
    sgQ4: "O que é HBM e por que sua escassez importa?",
    sgQ5: "O que é a disrupção da Coda Biológica?",
    ...bookSection({
      d1: "O Vazamento CUDA", d2: "A Mudança de Carga de Trabalho", d3: "Deserção dos Hyperscalers", d4: "Mercados Zero-Bilhão", d5: "A Coda Biológica",
      p1: "Redes DePIN", p2: "Energia Brownfield", p3: "IA Soberana", p4: "Identidade Digital", p5: "Capital Humano",
      b1: "DESCENTRALIZADO", b2: "ARBITRAGEM DE ENERGIA", b3: "GEOPOLÍTICO", b4: "CAMADA DE IDENTIDADE", b5: "FOSSO DE TALENTOS",
    }),
  },
  dram: {
    tag: "// ENSAIO · ECONOMIA DE MEMÓRIA", title: "DRAM É O\nNOVO\nOURO.", subtitle: "Por que a DRAM tornou-se a restrição vinculante da infraestrutura de IA.",
    stat1Key: "FORNECIMENTO HBM", stat1Val: "CRÍTICO", stat1Ctx: "ESCASSEZ 2025–2026",
    stat2Key: "AUMENTO DE PREÇOS", stat2Val: "3×", stat2Ctx: "AUMENTO CUSTO HBM",
    stat3Key: "FÁBRICAS DE IA", stat3Val: "LIMITADA À MEMÓRIA", stat3Ctx: "GARGALO PRINCIPAL",
    stat4Key: "DENSIDADE DRAM", stat4Val: "9× SILÍCIO", stat4Ctx: "OBJETIVO DNA COMPUTING",
    bodyTitle: "A ECONOMIA DE MEMÓRIA",
    body1: "Cada inferência de IA é uma transação de memória. Os núcleos tensores da GPU aguardam dados da DRAM. A largura de banda de memória tornou-se o recurso escasso.",
    body2: "A High Bandwidth Memory (HBM) é produzida por apenas três empresas: Samsung, SK Hynix e Micron. O fornecimento é estruturalmente limitado. A demanda cresce 60% ao ano.",
    body3: "A escassez de DRAM não é apenas um problema de cadeia de suprimentos. É uma característica estrutural da economia de IA.",
    pullQuote: "A DRAM não é uma commodity. É a restrição vinculante do império de cálculo de IA de $5 trilhões.",
    resourcesTitle: "// RECURSOS",
    metaBy: "POR", metaRead: "LER", metaReadTime: "12 MIN", open: "ABRIR",
    timeline2023Val: "Chips", timeline2023Ctx: "Fornecimento Hopper / Blackwell",
    timeline2024Val: "Energia", timeline2024Ctx: "Gargalo de energia",
    timeline2025Val: "Memória", timeline2025Ctx: "Escassez DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Análise da Escassez de Memória", res1Desc: "Pesquisa aprofundada sobre dinâmica de fornecimento HBM e restrições de infraestrutura de IA.",
    res2Tag: "PODCAST", res2Title: "O Episódio DRAM", res2Desc: "Análise em áudio do argumento de economia de memória.",
    res3Tag: "LIVRO", res3Title: "O Dilema do Inovador NVIDIA", res3Desc: "A autópsia operacional completa do império de cálculo de IA de $5 trilhões.",
    res4Tag: "ENSAIO", res4Title: "O Padrão Token", res4Desc: "O que vem depois da NVIDIA — o token de IA como a próxima moeda de reserva.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Análises em tempo real e atualizações sobre infraestrutura de IA.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Rede profissional e publicações longas.",
  },
  quiz: {
    tag: "// TESTE DE INTELIGÊNCIA", title: "TESTE SEU\nCONHECIMENTO.", subtitle: "O quanto você entende do império de cálculo de IA?",
    start: "INICIAR QUIZ", questionOf: "DE", correct: "CORRETO", wrong: "ERRADO",
    score: "PONTUAÇÃO", highScore: "MAIOR PONTUAÇÃO", finish: "TERMINAR", playAgain: "JOGAR NOVAMENTE",
    flashcards: "FLASHCARDS", viewFlashcards: "ESTUDAR FLASHCARDS",
    streak: "SEQUÊNCIA", finalScore: "PONTUAÇÃO FINAL",
    excellent: "ANALISTA EXCEPCIONAL", good: "BOM ENTENDIMENTO", keepPracticing: "CONTINUE PRATICANDO",
    leaderboard: "CLASSIFICAÇÃO", clearScores: "LIMPAR PONTUAÇÕES", clearScoresConfirm: "Excluir todo o histórico do quiz?",
  },
  flashcards: {
    tag: "// MODO ESTUDO", title: "FLASHCARDS.", tapToFlip: "TOQUE PARA VIRAR", swipeNext: "DESLIZE PARA PRÓXIMO", cardOf: "DE", done: "CONCLUÍDO", restart: "REINICIAR",
  },
  settings: {
    tag: "// CONFIG DO SISTEMA", title: "CONFIGURAÇÕES.", language: "IDIOMA", selectLanguage: "SELECIONAR IDIOMA",
    about: "SOBRE", version: "VERSÃO", website: "SITE", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTER O LIVRO", amazon: "AMAZON", openWeb: "ABRIR SITE",
    dataSection: "// DADOS", changeLanguage: "ALTERAR IDIOMA",
  },
  common: { next: "PRÓXIMO", back: "VOLTAR", flip: "VIRAR", close: "FECHAR" },
};

const es: Translations = {
  tabs: { home: "INICIO", book: "LIBRO", dram: "DRAM", quiz: "QUIZ", settings: "OPT" },
  home: {
    tag: "// TERMINAL · DRAM.GOLD", title: "DRAM ES\nEL NUEVO\nORO.", subtitle: "La escasez de memoria en el corazón de la economía de IA.",
    viewBook: "LEER EL LIBRO", viewDram: "ENSAYO DRAM", viewQuiz: "HACER EL QUIZ",
    statNvidiaMargin: "MARGEN NVIDIA", statAICapex: "CAPEX IA 2025", statDramShortage: "ESCASEZ HBM", statInference: "IA = INFERENCIA",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500B+", statDramShortageVal: "CRÍTICO", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "MARGEN BRUTO · TRAMPA ESTRUCTURAL", statAICapexCtx: "GASTO HYPERSCALER · 2025", statDramShortageCtx: "SUMINISTRO HBM LIMITADO", statInferenceCtx: "DEL CÓMPUTO IA ES INFERENCIA",
    sections: "// CONTENIDO", bookTeaser: "El Dilema del Innovador NVIDIA", dramTeaser: "La DRAM es el Nuevo Oro", quizTeaser: "Pon a Prueba tu Conocimiento",
    access: "ACCEDER", ctaAnalysis: "ABRIL 2026 · ANÁLISIS ESTRATÉGICO",
    ticker: "DRAM ES EL NUEVO ORO · DILEMA DEL INNOVADOR NVIDIA · ESCASEZ HBM CRÍTICA · CAPEX IA $500B · ECOSISTEMA CUDA EN RIESGO · EL ANCHO DE BANDA DE MEMORIA ES EL RECURSO ESCASO · ",
  },
  book: {
    tag: "// LIBRO · ABRIL 2026", title: "EL DILEMA\nDEL INNOVADOR\nNVIDIA.", subtitle: "Fábricas de IA, el Imperio del Cómputo y la Disrupción desde Abajo.",
    author: "SLAVA SOLODKIY", official: "RESUMEN OFICIAL", ironic: "ANTI-RESUMEN", briefing: "BRIEFING", studyGuide: "GUÍA DE ESTUDIO",
    disruptions: "VECTORES DE DISRUPCIÓN", pillars: "CINCO PILARES",
    officialTitle: "LA TRAMPA DE $5 BILLONES", ironicTitle: "NO LEAS ESTE LIBRO",
    disruptionLabel: "// GRIETA", pillarLabel: "// PILAR",
    readMore: "LEER MÁS", readLess: "MOSTRAR MENOS",
    metaBy: "POR", metaApr: "ABR", metaPages: "PÁGINAS", buyNow: "COMPRAR AHORA",
    disruptionsTag: "◆ VECTORES DE DISRUPCIÓN", pillarsTag: "◆ CINCO PILARES", purchaseTag: "◆ COMPRAR",
    overviewBody1: "Algunas catástrofes empresariales solo ocurren en empresas verdaderamente excelentes. En este momento, NVIDIA está ejecutando la catástrofe más brillante en la historia de la informática.",
    overviewBody2: "Con una valoración de $5 billones y un margen bruto del 75%, NVIDIA no solo vende chips — cobra un impuesto implacable a la economía global de IA.",
    overviewBody3: "Basándose en el legendario marco de Clayton Christensen, este libro revela por qué las mismas fuerzas que construyeron el monopolio de NVIDIA son exactamente lo que lo desmantelará.",
    overviewPullQuote: "NVIDIA no está en apuros a pesar de su excelencia; está en apuros a causa de ella.",
    ironicSubtitle: "ANTI-RESUMEN AUTO-IRÓNICO",
    ironicBody1: "¿Estás cansado de los libros de negocios que celebran el éxito real? ¿Te despiertas sudando frío preocupado de que ganar $750 millones al día sea en realidad una enfermedad terminal?",
    ironicBody2: "Slava Solodkiy — escribiendo desde Shoreditch — intenta decirte por qué NVIDIA está condenada. Porque son demasiado buenos. Porque tienen un grotesco margen bruto del 75%.",
    ironicBody3: "Conclusión: Si disfrutas viendo a una empresa de $5 billones vender chips de $40.000, simplemente lee los informes trimestrales de NVIDIA.",
    ironicPullQuote: "\"El autor propone en serio que NVIDIA cree unidades autónomas para acaparar el mercado del alquiler de RTX 4090 ociosas de adolescentes.\"",
    briefingTitle: "EL UMBRAL NVIDIA", briefingCls: "CLASIFICACIÓN: PÚBLICA",
    briefingP1: "POSICIÓN DE MERCADO", briefingP2: "RIESGOS ESTRUCTURALES", briefingP3: "TESIS DE INVERSIÓN",
    sgTitle: "GUÍA DE ESTUDIO", sgNote: "PREGUNTAS CLAVE DE EXAMEN",
    sgQ1: "¿Qué es el Dilema del Innovador aplicado a NVIDIA?",
    sgQ2: "¿Por qué la transición del entrenamiento a la inferencia amenaza a NVIDIA?",
    sgQ3: "Nombra cuatro hyperscalers que desarrollen sus propios chips de IA.",
    sgQ4: "¿Qué es el HBM y por qué importa su escasez?",
    sgQ5: "¿Qué es la disrupción de la Coda Biológica?",
    ...bookSection({
      d1: "La Fuga CUDA", d2: "El Cambio de Carga de Trabajo", d3: "Defección de Hyperscalers", d4: "Mercados Cero-Millones", d5: "La Coda Biológica",
      p1: "Redes DePIN", p2: "Energía Brownfield", p3: "IA Soberana", p4: "Identidad Digital", p5: "Capital Humano",
      b1: "DESCENTRALIZADO", b2: "ARBITRAJE DE ENERGÍA", b3: "GEOPOLÍTICO", b4: "CAPA DE IDENTIDAD", b5: "FOSO DE TALENTO",
    }),
  },
  dram: {
    tag: "// ENSAYO · ECONOMÍA DE MEMORIA", title: "DRAM ES\nEL NUEVO\nORO.", subtitle: "Por qué la DRAM se ha convertido en la restricción vinculante de la infraestructura IA.",
    stat1Key: "SUMINISTRO HBM", stat1Val: "CRÍTICO", stat1Ctx: "ESCASEZ 2025–2026",
    stat2Key: "AUMENTO PRECIO", stat2Val: "3×", stat2Ctx: "AUMENTO COSTO HBM",
    stat3Key: "FÁBRICAS IA", stat3Val: "LIMITADA POR MEMORIA", stat3Ctx: "CUELLO DE BOTELLA",
    stat4Key: "DENSIDAD DRAM", stat4Val: "9× SILICIO", stat4Ctx: "OBJETIVO DNA COMPUTING",
    bodyTitle: "LA ECONOMÍA DE MEMORIA",
    body1: "Cada inferencia de IA es una transacción de memoria. Los núcleos tensoriales de la GPU esperan datos de la DRAM. El ancho de banda de memoria se ha convertido en el recurso escaso.",
    body2: "La High Bandwidth Memory (HBM) es producida por solo tres empresas: Samsung, SK Hynix y Micron. El suministro es estructuralmente limitado. La demanda crece un 60% anual.",
    body3: "La escasez de DRAM no es solo un problema de cadena de suministro. Es una característica estructural de la economía de IA.",
    pullQuote: "La DRAM no es una mercancía. Es la restricción vinculante del imperio de cómputo IA de $5 billones.",
    resourcesTitle: "// RECURSOS",
    metaBy: "POR", metaRead: "LEER", metaReadTime: "12 MIN", open: "ABRIR",
    timeline2023Val: "Chips", timeline2023Ctx: "Suministro Hopper / Blackwell",
    timeline2024Val: "Energía", timeline2024Ctx: "Cuello de botella energético",
    timeline2025Val: "Memoria", timeline2025Ctx: "Escasez DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Análisis de la Escasez de Memoria", res1Desc: "Investigación profunda sobre la dinámica de suministro HBM y restricciones de infraestructura IA.",
    res2Tag: "PODCAST", res2Title: "El Episodio DRAM", res2Desc: "Análisis en audio del argumento de economía de memoria.",
    res3Tag: "LIBRO", res3Title: "El Dilema del Innovador NVIDIA", res3Desc: "La autopsia operativa completa del imperio de cómputo IA de $5 billones.",
    res4Tag: "ENSAYO", res4Title: "El Estándar Token", res4Desc: "Qué viene después de NVIDIA — el token de IA como la próxima moneda de reserva.",
    res5Tag: "X / TWITTER", res5Title: "@solodkiy_slava", res5Desc: "Análisis en tiempo real y actualizaciones sobre infraestructura IA.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Red profesional y publicaciones extensas.",
  },
  quiz: {
    tag: "// PRUEBA DE INTELIGENCIA", title: "PON A PRUEBA\nTU CONOCIMIENTO.", subtitle: "¿Cuánto entiendes del imperio de cómputo IA?",
    start: "INICIAR QUIZ", questionOf: "DE", correct: "CORRECTO", wrong: "INCORRECTO",
    score: "PUNTUACIÓN", highScore: "MEJOR PUNTUACIÓN", finish: "TERMINAR", playAgain: "JUGAR DE NUEVO",
    flashcards: "FLASHCARDS", viewFlashcards: "ESTUDIAR FLASHCARDS",
    streak: "RACHA", finalScore: "PUNTUACIÓN FINAL",
    excellent: "ANALISTA EXCEPCIONAL", good: "BUENA COMPRENSIÓN", keepPracticing: "SIGUE PRACTICANDO",
    leaderboard: "CLASIFICACIÓN", clearScores: "BORRAR PUNTUACIONES", clearScoresConfirm: "¿Eliminar todo el historial del quiz?",
  },
  flashcards: {
    tag: "// MODO ESTUDIO", title: "FLASHCARDS.", tapToFlip: "TOCA PARA VOLTEAR", swipeNext: "DESLIZA PARA SIGUIENTE", cardOf: "DE", done: "COMPLETADO", restart: "REINICIAR",
  },
  settings: {
    tag: "// CONFIG DEL SISTEMA", title: "AJUSTES.", language: "IDIOMA", selectLanguage: "SELECCIONAR IDIOMA",
    about: "ACERCA DE", version: "VERSIÓN", website: "SITIO WEB", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTENER EL LIBRO", amazon: "AMAZON", openWeb: "ABRIR SITIO WEB",
    dataSection: "// DATOS", changeLanguage: "CAMBIAR IDIOMA",
  },
  common: { next: "SIGUIENTE", back: "ATRÁS", flip: "VOLTEAR", close: "CERRAR" },
};

const ja: Translations = {
  tabs: { home: "ホーム", book: "書籍", dram: "DRAM", quiz: "クイズ", settings: "設定" },
  home: {
    tag: "// ターミナル · DRAM.GOLD", title: "DRAMは\n新しい\n金だ。", subtitle: "AI経済の中心にあるメモリ不足問題。",
    viewBook: "書籍を読む", viewDram: "DRAMエッセイ", viewQuiz: "クイズに挑戦",
    statNvidiaMargin: "NVIDIAマージン", statAICapex: "AI設備投資2025", statDramShortage: "HBM不足", statInference: "AI=推論",
    statNvidiaMarginVal: "75%", statAICapexVal: "5000億ドル+", statDramShortageVal: "深刻", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "粗利率·構造的罠", statAICapexCtx: "ハイパースケーラー支出·2025", statDramShortageCtx: "HBM供給制約", statInferenceCtx: "AI計算は推論",
    sections: "// コンテンツ", bookTeaser: "NVIDIAイノベーターのジレンマ", dramTeaser: "DRAMは新しい金", quizTeaser: "知識をテストする",
    access: "アクセス", ctaAnalysis: "2026年4月 · 戦略分析",
    ticker: "DRAMは新しい金 · NVIDIAイノベーターのジレンマ · HBM不足深刻 · AI設備投資5000億ドル · CUDAエコシステム危機 · メモリ帯域幅が希少資源 · ",
  },
  book: {
    tag: "// 書籍 · 2026年4月", title: "NVIDIAイノ\nベーターの\nジレンマ。", subtitle: "AIファクトリー、コンピューティング帝国、そして下からの混乱。",
    author: "スラバ・ソロドキー", official: "公式概要", ironic: "反概要", briefing: "ブリーフィング", studyGuide: "学習ガイド",
    disruptions: "混乱ベクトル", pillars: "五つの柱",
    officialTitle: "5兆ドルの罠", ironicTitle: "この本を読まないでください",
    disruptionLabel: "// 亀裂", pillarLabel: "// 柱",
    readMore: "もっと読む", readLess: "折りたたむ",
    metaBy: "著者", metaApr: "4月", metaPages: "ページ", buyNow: "今すぐ購入",
    disruptionsTag: "◆ 混乱ベクトル", pillarsTag: "◆ 五つの柱", purchaseTag: "◆ 購入",
    overviewBody1: "一部のビジネス上の大惨事は、本当に優れた企業にのみ起こります。現在、NVIDIAはコンピューティング史上最も輝かしい大惨事を実行しています。",
    overviewBody2: "5兆ドルの評価額と75%という驚異的な粗利率で、NVIDIAは単にチップを販売しているのではなく、グローバルなAI経済に絶え間ない税金を課しています。",
    overviewBody3: "クレイトン・クリステンセンの伝説的なフレームワークを基に、この本はNVIDIAの独占を築いた力がまさにそれを解体するものであることを明らかにします。",
    overviewPullQuote: "NVIDIAはその卓越さにもかかわらず困難に陥っているのではなく、その卓越さのために困難に陥っている。",
    ironicSubtitle: "自己皮肉的な反概要",
    ironicBody1: "実際の成功を称えるビジネス書に疲れましたか？1日7億5000万ドルを稼ぐことが実は末期病だと心配して冷や汗をかいて目が覚めますか？",
    ironicBody2: "ショーディッチから執筆しているスラバ・ソロドキーが、なぜNVIDIAが運命づけられているかを教えようとしています。彼らが良すぎるから。75%という醜い粗利率があるから。",
    ironicBody3: "結論：5兆ドルの企業が4万ドルのチップを正常に販売するのを見ることを楽しむなら、NVIDIAの四半期決算報告書を読むだけでいい。",
    ironicPullQuote: "\"著者は、NVIDIAが十代の若者のアイドルRTX 4090のレンタル市場を独占するために自律ユニットを分社化すべきだと真剣に提案しています。\"",
    briefingTitle: "NVIDIAの閾値", briefingCls: "分類：公開",
    briefingP1: "市場ポジション", briefingP2: "構造的リスク", briefingP3: "投資論文",
    sgTitle: "学習ガイド", sgNote: "試験重要問題",
    sgQ1: "NVIDIAに適用されるイノベーターのジレンマとは何ですか？",
    sgQ2: "なぜトレーニングから推論へのシフトがNVIDIAを脅かすのですか？",
    sgQ3: "独自のAIチップを開発している4つのハイパースケーラーを挙げてください。",
    sgQ4: "HBMとは何ですか？なぜその不足が重要なのですか？",
    sgQ5: "生物学的コーダの混乱とは何ですか？",
    ...bookSection({
      d1: "CUDAの漏洩", d2: "ワークロードの移行", d3: "ハイパースケーラーの離反", d4: "ゼロ十億市場", d5: "生物学的コーダ",
      p1: "DePINネットワーク", p2: "ブラウンフィールドエネルギー", p3: "ソブリンAI", p4: "デジタルアイデンティティ", p5: "人的資本",
      b1: "分散型", b2: "エネルギーアービトラージ", b3: "地政学的", b4: "アイデンティティ層", b5: "タレントモート",
    }),
  },
  dram: {
    tag: "// エッセイ · メモリ経済学", title: "DRAMは\n新しい\n金だ。", subtitle: "DRAMがAIインフラの決定的制約になった理由。",
    stat1Key: "HBM供給", stat1Val: "深刻", stat1Ctx: "2025-2026年不足",
    stat2Key: "価格上昇", stat2Val: "3倍", stat2Ctx: "HBMコスト増加",
    stat3Key: "AIファクトリー", stat3Val: "メモリ制約", stat3Ctx: "主要ボトルネック",
    stat4Key: "DRAM密度", stat4Val: "シリコン9倍", stat4Ctx: "DNAコンピューティング目標",
    bodyTitle: "メモリ経済",
    body1: "すべてのAI推論はメモリトランザクションです。GPUのテンソルコアはDRAMからデータが届くのを待っています。メモリ帯域幅が希少なリソースになりました。",
    body2: "高帯域幅メモリ（HBM）は、Samsung、SK Hynix、Micronの3社のみが製造。供給は構造的に制約されており、需要は年間60%増加しています。",
    body3: "DRAM不足は単なるサプライチェーンの問題ではありません。AI経済の構造的な特徴です。",
    pullQuote: "DRAMは汎用品ではない。5兆ドルのAIコンピューティング帝国の決定的制約だ。",
    resourcesTitle: "// リソース",
    metaBy: "著者", metaRead: "読む", metaReadTime: "12分", open: "開く",
    timeline2023Val: "チップ", timeline2023Ctx: "Hopper / Blackwell供給",
    timeline2024Val: "エネルギー", timeline2024Ctx: "エネルギーボトルネック",
    timeline2025Val: "メモリ", timeline2025Ctx: "DRAM / HBM不足",
    res1Tag: "SUBSTACK", res1Title: "メモリ不足分析", res1Desc: "HBM供給動態とAIインフラ制約の深層研究。",
    res2Tag: "ポッドキャスト", res2Title: "DRAMエピソード", res2Desc: "メモリ経済学の議論を音声で解説。",
    res3Tag: "書籍", res3Title: "NVIDIAイノベーターのジレンマ", res3Desc: "5兆ドルAIコンピューティング帝国の完全な運営解剖。",
    res4Tag: "エッセイ", res4Title: "トークンスタンダード", res4Desc: "NVIDIAの後に来るもの — 次の基軸通貨としてのAIトークン。",
    res5Tag: "X / ツイッター", res5Title: "@solodkiy_slava", res5Desc: "AIインフラのリアルタイム分析と更新。",
    res6Tag: "リンクトイン", res6Title: "Slava Solodkiy", res6Desc: "プロフェッショナルネットワークと長文投稿。",
  },
  quiz: {
    tag: "// 知識テスト", title: "知識を\nテストする。", subtitle: "AIコンピューティング帝国をどれだけ理解していますか？",
    start: "クイズ開始", questionOf: "/", correct: "正解", wrong: "不正解",
    score: "スコア", highScore: "ハイスコア", finish: "終了", playAgain: "もう一度プレイ",
    flashcards: "フラッシュカード", viewFlashcards: "フラッシュカードを学習",
    streak: "連続", finalScore: "最終スコア",
    excellent: "卓越したアナリスト", good: "良好な理解", keepPracticing: "引き続き学習",
    leaderboard: "ランキング", clearScores: "スコアを消去", clearScoresConfirm: "すべてのクイズ履歴を削除しますか？",
  },
  flashcards: {
    tag: "// 学習モード", title: "フラッシュカード。", tapToFlip: "タップして裏返す", swipeNext: "スワイプで次へ", cardOf: "/", done: "完了", restart: "再起動",
  },
  settings: {
    tag: "// システム設定", title: "設定。", language: "言語", selectLanguage: "言語を選択",
    about: "について", version: "バージョン", website: "ウェブサイト", author: "著者", authorVal: "スラバ・ソロドキー",
    bookLinks: "本を入手", amazon: "Amazon", openWeb: "ウェブサイトを開く",
    dataSection: "// データ", changeLanguage: "言語を変更",
  },
  common: { next: "次へ", back: "戻る", flip: "裏返す", close: "閉じる" },
};

const ko: Translations = {
  tabs: { home: "홈", book: "책", dram: "DRAM", quiz: "퀴즈", settings: "설정" },
  home: {
    tag: "// 터미널 · DRAM.GOLD", title: "DRAM은\n새로운\n금이다。", subtitle: "AI 경제 핵심의 메모리 부족 문제.",
    viewBook: "책 읽기", viewDram: "DRAM 에세이", viewQuiz: "퀴즈 도전",
    statNvidiaMargin: "엔비디아 마진", statAICapex: "AI 설비투자 2025", statDramShortage: "HBM 부족", statInference: "AI=추론",
    statNvidiaMarginVal: "75%", statAICapexVal: "5000억$+", statDramShortageVal: "심각", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "총이익률·구조적 함정", statAICapexCtx: "하이퍼스케일러 지출·2025", statDramShortageCtx: "HBM 공급 제한", statInferenceCtx: "AI 연산은 추론",
    sections: "// 콘텐츠", bookTeaser: "엔비디아 혁신가의 딜레마", dramTeaser: "DRAM은 새로운 금", quizTeaser: "지식 테스트",
    access: "접근", ctaAnalysis: "2026년 4월 · 전략 분석",
    ticker: "DRAM은 새로운 금 · 엔비디아 혁신가의 딜레마 · HBM 부족 심각 · AI 설비투자 5000억$ · CUDA 생태계 위기 · 메모리 대역폭이 희소 자원 · ",
  },
  book: {
    tag: "// 책 · 2026년 4월", title: "엔비디아\n혁신가의\n딜레마。", subtitle: "AI 공장, 컴퓨팅 제국, 아래로부터의 파괴.",
    author: "슬라바 솔로드키", official: "공식 개요", ironic: "반(反) 개요", briefing: "브리핑", studyGuide: "학습 가이드",
    disruptions: "파괴 벡터", pillars: "다섯 기둥",
    officialTitle: "5조 달러 함정", ironicTitle: "이 책을 읽지 마세요",
    disruptionLabel: "// 균열", pillarLabel: "// 기둥",
    readMore: "더 읽기", readLess: "접기",
    metaBy: "저자", metaApr: "4월", metaPages: "페이지", buyNow: "지금 구매",
    disruptionsTag: "◆ 파괴 벡터", pillarsTag: "◆ 다섯 기둥", purchaseTag: "◆ 구매",
    overviewBody1: "일부 비즈니스 재앙은 정말 뛰어난 기업에만 발생합니다. 현재 엔비디아는 컴퓨팅 역사상 가장 찬란한 재앙을 실행하고 있습니다.",
    overviewBody2: "5조 달러의 가치 평가와 75%의 놀라운 총이익률로, 엔비디아는 단순히 칩을 판매하는 것이 아니라 글로벌 AI 경제에 끊임없는 세금을 부과하고 있습니다.",
    overviewBody3: "클레이튼 크리스텐슨의 전설적인 프레임워크를 바탕으로, 이 책은 엔비디아의 독점을 구축한 바로 그 힘이 그것을 무너뜨릴 것임을 밝힙니다.",
    overviewPullQuote: "엔비디아는 탁월함에도 불구하고 어려움에 처한 것이 아니라 그 탁월함 때문에 어려움에 처해 있습니다.",
    ironicSubtitle: "자기 풍자적 반(反) 개요",
    ironicBody1: "실제 성공을 축하하는 비즈니스 책에 지쳤나요? 하루에 7억 5천만 달러를 버는 것이 사실은 불치병이라는 걱정으로 식은땀을 흘리며 깨어나나요?",
    ironicBody2: "쇼어디치에서 글을 쓰는 슬라바 솔로드키가 엔비디아가 왜 운명에 처해 있는지 말하려 합니다. 그들이 너무 뛰어나기 때문입니다. 75%라는 기괴한 총이익률이 있기 때문입니다.",
    ironicBody3: "결론: 5조 달러 기업이 4만 달러짜리 칩을 성공적으로 판매하는 것을 지켜보는 고통을 즐긴다면, 엔비디아의 분기 수익 보고서를 읽으면 됩니다.",
    ironicPullQuote: "\"저자는 엔비디아가 청소년들의 유휴 RTX 4090 임대 시장을 독점하기 위해 자율 부문을 분사해야 한다고 진지하게 제안합니다.\"",
    briefingTitle: "엔비디아 임계점", briefingCls: "분류: 공개",
    briefingP1: "시장 위치", briefingP2: "구조적 위험", briefingP3: "투자 논문",
    sgTitle: "학습 가이드", sgNote: "핵심 시험 문제",
    sgQ1: "엔비디아에 적용된 혁신가의 딜레마란 무엇입니까?",
    sgQ2: "왜 훈련에서 추론으로의 전환이 엔비디아를 위협합니까?",
    sgQ3: "자체 AI 칩을 개발 중인 하이퍼스케일러 4개를 들어보세요.",
    sgQ4: "HBM이란 무엇이며 왜 부족이 중요합니까?",
    sgQ5: "생물학적 코다 혼란이란 무엇입니까?",
    ...bookSection({
      d1: "CUDA 누출", d2: "워크로드 전환", d3: "하이퍼스케일러 이탈", d4: "제로 십억 시장", d5: "생물학적 코다",
      p1: "DePIN 네트워크", p2: "브라운필드 에너지", p3: "주권 AI", p4: "디지털 아이덴티티", p5: "인적 자본",
      b1: "탈중앙화", b2: "에너지 차익거래", b3: "지정학적", b4: "아이덴티티 레이어", b5: "인재 해자",
    }),
  },
  dram: {
    tag: "// 에세이 · 메모리 경제학", title: "DRAM은\n새로운\n금이다。", subtitle: "DRAM이 AI 인프라의 결정적 제약이 된 이유.",
    stat1Key: "HBM 공급", stat1Val: "심각", stat1Ctx: "2025-2026년 부족",
    stat2Key: "가격 급등", stat2Val: "3배", stat2Ctx: "HBM 비용 증가",
    stat3Key: "AI 공장", stat3Val: "메모리 제한", stat3Ctx: "주요 병목",
    stat4Key: "DRAM 밀도", stat4Val: "실리콘 9배", stat4Ctx: "DNA 컴퓨팅 목표",
    bodyTitle: "메모리 경제",
    body1: "모든 AI 추론 실행은 메모리 트랜잭션입니다. GPU의 텐서 코어는 DRAM에서 데이터가 도착하기를 기다리며 유휴 상태입니다. 메모리 대역폭이 희소 자원이 되었습니다.",
    body2: "고대역폭 메모리(HBM)는 삼성, SK하이닉스, 마이크론 세 회사만이 생산합니다. 공급은 구조적으로 제한되어 있으며 수요는 연간 60% 증가합니다.",
    body3: "DRAM 부족은 단순한 공급망 문제가 아닙니다. AI 경제의 구조적 특징입니다.",
    pullQuote: "DRAM은 상품이 아닙니다. 5조 달러 AI 컴퓨팅 제국의 결정적 제약입니다.",
    resourcesTitle: "// 리소스",
    metaBy: "저자", metaRead: "읽기", metaReadTime: "12분", open: "열기",
    timeline2023Val: "칩", timeline2023Ctx: "Hopper / Blackwell 공급",
    timeline2024Val: "에너지", timeline2024Ctx: "에너지 병목",
    timeline2025Val: "메모리", timeline2025Ctx: "DRAM / HBM 부족",
    res1Tag: "SUBSTACK", res1Title: "메모리 부족 분석", res1Desc: "HBM 공급 역학 및 AI 인프라 제약에 관한 심층 연구.",
    res2Tag: "팟캐스트", res2Title: "DRAM 에피소드", res2Desc: "메모리 경제학 논거의 오디오 해설.",
    res3Tag: "도서", res3Title: "엔비디아 혁신가의 딜레마", res3Desc: "5조 달러 AI 컴퓨팅 제국의 전체 운영 해부.",
    res4Tag: "에세이", res4Title: "토큰 표준", res4Desc: "엔비디아 이후 무엇이 오는가 — 다음 기축통화로서의 AI 토큰.",
    res5Tag: "X / 트위터", res5Title: "@solodkiy_slava", res5Desc: "AI 인프라에 대한 실시간 분석 및 업데이트.",
    res6Tag: "링크드인", res6Title: "Slava Solodkiy", res6Desc: "전문 네트워크 및 장문 게시물.",
  },
  quiz: {
    tag: "// 지식 테스트", title: "지식을\n테스트하세요。", subtitle: "AI 컴퓨팅 제국을 얼마나 이해하나요?",
    start: "퀴즈 시작", questionOf: "/", correct: "정답", wrong: "오답",
    score: "점수", highScore: "최고 점수", finish: "종료", playAgain: "다시 플레이",
    flashcards: "플래시카드", viewFlashcards: "플래시카드 학습",
    streak: "연속", finalScore: "최종 점수",
    excellent: "탁월한 분석가", good: "양호한 이해", keepPracticing: "계속 학습",
    leaderboard: "리더보드", clearScores: "점수 초기화", clearScoresConfirm: "모든 퀴즈 기록을 삭제하시겠습니까?",
  },
  flashcards: {
    tag: "// 학습 모드", title: "플래시카드。", tapToFlip: "탭하여 뒤집기", swipeNext: "스와이프하여 다음으로", cardOf: "/", done: "완료", restart: "다시 시작",
  },
  settings: {
    tag: "// 시스템 설정", title: "설정。", language: "언어", selectLanguage: "언어 선택",
    about: "정보", version: "버전", website: "웹사이트", author: "저자", authorVal: "슬라바 솔로드키",
    bookLinks: "책 구매", amazon: "Amazon", openWeb: "웹사이트 열기",
    dataSection: "// 데이터", changeLanguage: "언어 변경",
  },
  common: { next: "다음", back: "뒤로", flip: "뒤집기", close: "닫기" },
};

const ru: Translations = {
  tabs: { home: "ГЛАВНАЯ", book: "КНИГА", dram: "DRAM", quiz: "ТЕСТ", settings: "ОПЦ" },
  home: {
    tag: "// ТЕРМИНАЛ · DRAM.GOLD", title: "DRAM —\nНОВОЕ\nЗОЛОТО.", subtitle: "Дефицит памяти в центре экономики ИИ.",
    viewBook: "ЧИТАТЬ КНИГУ", viewDram: "ЭССЕ О DRAM", viewQuiz: "ПРОЙТИ ТЕСТ",
    statNvidiaMargin: "МАРЖА NVIDIA", statAICapex: "КАПЗАТРАТЫ НА ИИ", statDramShortage: "ДЕФИЦИТ HBM", statInference: "ИИ = ИНФЕРЕНС",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500 млрд+", statDramShortageVal: "КРИТИЧНО", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "ВАЛОВАЯ МАРЖА · СТРУКТУРНАЯ ЛОВУШКА", statAICapexCtx: "РАСХОДЫ ГИПЕРСКЕЙЛЕРОВ · 2025", statDramShortageCtx: "ПОСТАВКИ HBM ОГРАНИЧЕНЫ", statInferenceCtx: "ВЫЧИСЛЕНИЙ ИИ — ИНФЕРЕНС",
    sections: "// КОНТЕНТ", bookTeaser: "Дилемма инноватора NVIDIA", dramTeaser: "DRAM — новое золото", quizTeaser: "Проверь свои знания",
    access: "ДОСТУП", ctaAnalysis: "АПРЕЛЬ 2026 · СТРАТЕГИЧЕСКИЙ АНАЛИЗ",
    ticker: "DRAM — НОВОЕ ЗОЛОТО · ДИЛЕММА ИННОВАТОРА NVIDIA · ДЕФИЦИТ HBM КРИТИЧЕН · КАПЗАТРАТЫ НА ИИ $500 МЛД · ЭКОСИСТЕМА CUDA ПОД УГРОЗОЙ · ПРОПУСКНАЯ СПОСОБНОСТЬ ПАМЯТИ — ДЕФИЦИТНЫЙ РЕСУРС · ",
  },
  book: {
    tag: "// КНИГА · АПРЕЛЬ 2026", title: "ДИЛЕММА\nИННОВАТОРА\nNVIDIA.", subtitle: "ИИ-заводы, вычислительная империя и разрушение снизу.",
    author: "СЛАВА СОЛОДКИЙ", official: "ОФИЦИАЛЬНЫЙ ОБЗОР", ironic: "АНТИ-ОБЗОР", briefing: "БРИФИНГ", studyGuide: "УЧЕБНОЕ РУКОВОДСТВО",
    disruptions: "ВЕКТОРЫ РАЗРУШЕНИЯ", pillars: "ПЯТЬ СТОЛПОВ",
    officialTitle: "ЛОВУШКА НА $5 ТРЛН", ironicTitle: "НЕ ЧИТАЙТЕ ЭТУ КНИГУ",
    disruptionLabel: "// ТРЕЩИНА", pillarLabel: "// СТОЛП",
    readMore: "ЧИТАТЬ ДАЛЕЕ", readLess: "СВЕРНУТЬ",
    metaBy: "АВТОР", metaApr: "АПР", metaPages: "СТРАНИЦ", buyNow: "КУПИТЬ СЕЙЧАС",
    disruptionsTag: "◆ ВЕКТОРЫ РАЗРУШЕНИЯ", pillarsTag: "◆ ПЯТЬ СТОЛПОВ", purchaseTag: "◆ КУПИТЬ",
    overviewBody1: "Некоторые деловые катастрофы случаются только с по-настоящему превосходными компаниями. Прямо сейчас NVIDIA осуществляет самую блестящую катастрофу в истории вычислений.",
    overviewBody2: "При оценке в $5 трлн и поразительной валовой марже в 75%, NVIDIA не просто продаёт чипы — она взимает неустанный налог с мировой экономики ИИ. Но то, что выглядит как непроницаемая технологическая империя, на самом деле является структурной ловушкой.",
    overviewBody3: "Опираясь на легендарную концепцию Клейтона Кристенсена, эта книга раскрывает, почему именно те силы, которые создали монополию NVIDIA, являются тем, что её разрушит.",
    overviewPullQuote: "NVIDIA испытывает трудности не вопреки своему превосходству, а именно из-за него.",
    ironicSubtitle: "САМОИРОНИЧНЫЙ АНТИ-ОБЗОР",
    ironicBody1: "Вы устали от деловых книг, которые прославляют реальный успех? Просыпаетесь ли вы в холодном поту, беспокоясь о том, что зарабатывать $750 млн в день — это на самом деле смертельная болезнь?",
    ironicBody2: "Слава Солодкий — пишущий из Шордича — пытается объяснить вам, почему NVIDIA обречена. Потому что они слишком хороши. Потому что у них чудовищная валовая маржа в 75%.",
    ironicBody3: "Вывод: если вам нравится мучительно наблюдать за тем, как компания с оценкой $5 трлн успешно продаёт чипы за $40 000, просто читайте квартальные отчёты о прибылях NVIDIA.",
    ironicPullQuote: "\"Автор серьёзно предлагает, чтобы NVIDIA выделила автономные подразделения для захвата рынка аренды простаивающих RTX 4090 подростков.\"",
    briefingTitle: "ПОРОГ NVIDIA", briefingCls: "КЛАССИФИКАЦИЯ: ПУБЛИЧНАЯ",
    briefingP1: "РЫНОЧНАЯ ПОЗИЦИЯ", briefingP2: "СТРУКТУРНЫЕ РИСКИ", briefingP3: "ИНВЕСТИЦИОННАЯ ГИПОТЕЗА",
    sgTitle: "УЧЕБНОЕ РУКОВОДСТВО", sgNote: "КЛЮЧЕВЫЕ ВОПРОСЫ ЭКЗАМЕНА",
    sgQ1: "Что такое Дилемма инноватора применительно к NVIDIA?",
    sgQ2: "Почему переход от обучения к инференсу угрожает NVIDIA?",
    sgQ3: "Назовите четыре гиперскейлера, разрабатывающих собственные ИИ-чипы.",
    sgQ4: "Что такое HBM и почему важен его дефицит?",
    sgQ5: "Что такое разрушение «Биологической коды»?",
    ...bookSection({
      d1: "Утечка CUDA", d2: "Смещение рабочей нагрузки", d3: "Дезертирство гиперскейлеров", d4: "Нулевые рынки", d5: "Биологическая кода",
      p1: "Сети DePIN", p2: "Буроземная энергия", p3: "Суверенный ИИ", p4: "Цифровая идентичность", p5: "Человеческий капитал",
      b1: "ДЕЦЕНТРАЛИЗОВАННЫЙ", b2: "ЭНЕРГЕТИЧЕСКИЙ АРБИТРАЖ", b3: "ГЕОПОЛИТИЧЕСКИЙ", b4: "СЛОЙ ИДЕНТИЧНОСТИ", b5: "РОВ ТАЛАНТОВ",
    }),
  },
  dram: {
    tag: "// ЭССЕ · ЭКОНОМИКА ПАМЯТИ", title: "DRAM —\nНОВОЕ\nЗОЛОТО.", subtitle: "Почему DRAM стала связующим ограничением инфраструктуры ИИ.",
    stat1Key: "ПОСТАВКИ HBM", stat1Val: "КРИТИЧНО", stat1Ctx: "ДЕФИЦИТ 2025–2026",
    stat2Key: "РОСТ ЦЕН", stat2Val: "3×", stat2Ctx: "РОСТ СТОИМОСТИ HBM",
    stat3Key: "ИИ-ЗАВОДЫ", stat3Val: "ОГРАНИЧЕНЫ ПАМЯТЬЮ", stat3Ctx: "ОСНОВНОЕ УЗКОЕ МЕСТО",
    stat4Key: "ПЛОТНОСТЬ DRAM", stat4Val: "9× КРЕМНИЙ", stat4Ctx: "ЦЕЛЬ ДНК-ВЫЧИСЛЕНИЙ",
    bodyTitle: "ЭКОНОМИКА ПАМЯТИ",
    body1: "Каждый запуск инференса ИИ — это транзакция памяти. Тензорные ядра GPU простаивают в ожидании данных из DRAM. В новой экономике ИИ пропускная способность памяти стала дефицитным ресурсом.",
    body2: "Высокопропускная память (HBM) производится всего тремя компаниями: Samsung, SK Hynix и Micron. Предложение структурно ограничено. Спрос растёт на 60% в год.",
    body3: "Дефицит DRAM — это не просто проблема цепочки поставок. Это структурная особенность экономики ИИ.",
    pullQuote: "DRAM — это не товар. Это связующее ограничение вычислительной империи ИИ стоимостью $5 трлн.",
    resourcesTitle: "// РЕСУРСЫ",
    metaBy: "АВТОР", metaRead: "ЧИТАТЬ", metaReadTime: "12 МИН", open: "ОТКРЫТЬ",
    timeline2023Val: "Чипы", timeline2023Ctx: "Поставки Hopper / Blackwell",
    timeline2024Val: "Энергия", timeline2024Ctx: "Энергетическое узкое место",
    timeline2025Val: "Память", timeline2025Ctx: "Дефицит DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Анализ дефицита памяти", res1Desc: "Углублённые исследования динамики поставок HBM и ограничений ИИ-инфраструктуры.",
    res2Tag: "ПОДКАСТ", res2Title: "Эпизод о DRAM", res2Desc: "Аудиоанализ аргумента об экономике памяти.",
    res3Tag: "КНИГА", res3Title: "Дилемма инноватора NVIDIA", res3Desc: "Полная операционная аутопсия $5-триллионной вычислительной империи ИИ.",
    res4Tag: "ЭССЕ", res4Title: "Стандарт токена", res4Desc: "Что придёт после NVIDIA — токен ИИ как следующая резервная валюта.",
    res5Tag: "X / ТВИТТЕР", res5Title: "@solodkiy_slava", res5Desc: "Анализ в реальном времени и обновления об ИИ-инфраструктуре.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Профессиональная сеть и развёрнутые публикации.",
  },
  quiz: {
    tag: "// ТЕСТ ЗНАНИЙ", title: "ПРОВЕРЬ\nСВОИ\nЗНАНИЯ.", subtitle: "Насколько хорошо вы понимаете вычислительную империю ИИ?",
    start: "НАЧАТЬ ТЕСТ", questionOf: "ИЗ", correct: "ВЕРНО", wrong: "НЕВЕРНО",
    score: "ОЧКИ", highScore: "РЕКОРД", finish: "ЗАВЕРШИТЬ", playAgain: "ИГРАТЬ СНОВА",
    flashcards: "КАРТОЧКИ", viewFlashcards: "УЧИТЬ КАРТОЧКИ",
    streak: "СЕРИЯ", finalScore: "ИТОГОВЫЙ СЧЁТ",
    excellent: "ВЫДАЮЩИЙСЯ АНАЛИТИК", good: "ХОРОШЕЕ ПОНИМАНИЕ", keepPracticing: "ПРОДОЛЖАЙ УЧИТЬСЯ",
    leaderboard: "РЕЙТИНГ", clearScores: "ОЧИСТИТЬ ОЧКИ", clearScoresConfirm: "Удалить всю историю тестов?",
  },
  flashcards: {
    tag: "// РЕЖИМ ОБУЧЕНИЯ", title: "КАРТОЧКИ.", tapToFlip: "НАЖМИТЕ, ЧТОБЫ ПЕРЕВЕРНУТЬ", swipeNext: "СМАХНИТЕ ДЛЯ СЛЕДУЮЩЕЙ", cardOf: "ИЗ", done: "ЗАВЕРШЕНО", restart: "НАЧАТЬ СНОВА",
  },
  settings: {
    tag: "// КОНФИГУРАЦИЯ СИСТЕМЫ", title: "НАСТРОЙКИ.", language: "ЯЗЫК", selectLanguage: "ВЫБРАТЬ ЯЗЫК",
    about: "О ПРОГРАММЕ", version: "ВЕРСИЯ", website: "ВЕБ-САЙТ", author: "АВТОР", authorVal: "СЛАВА СОЛОДКИЙ",
    bookLinks: "КУПИТЬ КНИГУ", amazon: "AMAZON", openWeb: "ОТКРЫТЬ САЙТ",
    dataSection: "// ДАННЫЕ", changeLanguage: "ИЗМЕНИТЬ ЯЗЫК",
  },
  common: { next: "ДАЛЕЕ", back: "НАЗАД", flip: "ПЕРЕВЕРНУТЬ", close: "ЗАКРЫТЬ" },
};

const uk: Translations = {
  tabs: { home: "ГОЛОВНА", book: "КНИГА", dram: "DRAM", quiz: "ТЕСТ", settings: "ОПЦ" },
  home: {
    tag: "// ТЕРМІНАЛ · DRAM.GOLD", title: "DRAM —\nНОВЕ\nЗОЛОТО.", subtitle: "Дефіцит пам'яті в центрі економіки ШІ.",
    viewBook: "ЧИТАТИ КНИГУ", viewDram: "ЕСЕЙ ПРО DRAM", viewQuiz: "ПРОЙТИ ТЕСТ",
    statNvidiaMargin: "МАРЖА NVIDIA", statAICapex: "КАПВИТРАТИ НА ШІ", statDramShortage: "ДЕФІЦИТ HBM", statInference: "ШІ = ІНФЕРЕНС",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500 млрд+", statDramShortageVal: "КРИТИЧНО", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "ВАЛОВА МАРЖА · СТРУКТУРНА ПАСТКА", statAICapexCtx: "ВИТРАТИ ГІПЕРСКЕЙЛЕРІВ · 2025", statDramShortageCtx: "ПОСТАЧАННЯ HBM ОБМЕЖЕНО", statInferenceCtx: "ОБЧИСЛЕНЬ ШІ — ІНФЕРЕНС",
    sections: "// КОНТЕНТ", bookTeaser: "Дилема інноватора NVIDIA", dramTeaser: "DRAM — нове золото", quizTeaser: "Перевір свої знання",
    access: "ДОСТУП", ctaAnalysis: "КВІТЕНЬ 2026 · СТРАТЕГІЧНИЙ АНАЛІЗ",
    ticker: "DRAM — НОВЕ ЗОЛОТО · ДИЛЕМА ІННОВАТОРА NVIDIA · ДЕФІЦИТ HBM КРИТИЧНИЙ · КАПВИТРАТИ НА ШІ $500 МЛД · ЕКОСИСТЕМА CUDA ПІД ЗАГРОЗОЮ · ПРОПУСКНА ЗДАТНІСТЬ ПАМ'ЯТІ — ДЕФІЦИТНИЙ РЕСУРС · ",
  },
  book: {
    tag: "// КНИГА · КВІТЕНЬ 2026", title: "ДИЛЕМА\nІННОВАТОРА\nNVIDIA.", subtitle: "ШІ-заводи, обчислювальна імперія та руйнування знизу.",
    author: "СЛАВА СОЛОДКІЙ", official: "ОФІЦІЙНИЙ ОГЛЯД", ironic: "АНТИ-ОГЛЯД", briefing: "БРИФІНГ", studyGuide: "НАВЧАЛЬНИЙ ПОСІБНИК",
    disruptions: "ВЕКТОРИ РУЙНУВАННЯ", pillars: "П'ЯТЬ СТОВПІВ",
    officialTitle: "ПАСТКА НА $5 ТРЛН", ironicTitle: "НЕ ЧИТАЙТЕ ЦЮ КНИГУ",
    disruptionLabel: "// ТРІЩИНА", pillarLabel: "// СТОВП",
    readMore: "ЧИТАТИ ДАЛІ", readLess: "ЗГОРНУТИ",
    metaBy: "АВТОР", metaApr: "КВТ", metaPages: "СТОРІНОК", buyNow: "КУПИТИ ЗАРАЗ",
    disruptionsTag: "◆ ВЕКТОРИ РУЙНУВАННЯ", pillarsTag: "◆ П'ЯТЬ СТОВПІВ", purchaseTag: "◆ КУПИТИ",
    overviewBody1: "Деякі ділові катастрофи трапляються лише з по-справжньому видатними компаніями. Прямо зараз NVIDIA здійснює найблискучішу катастрофу в історії обчислень.",
    overviewBody2: "При оцінці у $5 трлн і приголомшливій валовій маржі 75%, NVIDIA не просто продає чіпи — вона стягує невпинний податок зі світової економіки ШІ. Але те, що виглядає як непроникна технологічна імперія, насправді є структурною пасткою.",
    overviewBody3: "Спираючись на легендарну концепцію Клейтона Крістенсена, ця книга розкриває, чому саме ті сили, що створили монополію NVIDIA, є тим, що її зруйнує.",
    overviewPullQuote: "NVIDIA зазнає труднощів не попри свою перевагу, а саме через неї.",
    ironicSubtitle: "САМОІРОНІЧНИЙ АНТИ-ОГЛЯД",
    ironicBody1: "Ви втомилися від ділових книг, які прославляють реальний успіх? Прокидаєтесь у холодному поті, турбуючись про те, що заробляти $750 млн на день — це насправді смертельна хвороба?",
    ironicBody2: "Слава Солодкій — пишучи з Шордича — намагається пояснити вам, чому NVIDIA приречена. Тому що вони надто хороші. Тому що у них потворна валова маржа 75%.",
    ironicBody3: "Висновок: якщо вам подобається мученицьки спостерігати за тим, як компанія з оцінкою $5 трлн успішно продає чіпи за $40 000, просто читайте квартальні звіти про прибутки NVIDIA.",
    ironicPullQuote: "\"Автор серйозно пропонує, щоб NVIDIA виділила автономні підрозділи для захоплення ринку оренди простоюючих RTX 4090 підлітків.\"",
    briefingTitle: "ПОРІГ NVIDIA", briefingCls: "КЛАСИФІКАЦІЯ: ПУБЛІЧНА",
    briefingP1: "РИНКОВА ПОЗИЦІЯ", briefingP2: "СТРУКТУРНІ РИЗИКИ", briefingP3: "ІНВЕСТИЦІЙНА ГІПОТЕЗА",
    sgTitle: "НАВЧАЛЬНИЙ ПОСІБНИК", sgNote: "КЛЮЧОВІ ПИТАННЯ ІСПИТУ",
    sgQ1: "Що таке Дилема інноватора стосовно NVIDIA?",
    sgQ2: "Чому перехід від навчання до інференсу загрожує NVIDIA?",
    sgQ3: "Назвіть чотири гіперскейлери, що розробляють власні ШІ-чіпи.",
    sgQ4: "Що таке HBM і чому важливий його дефіцит?",
    sgQ5: "Що таке руйнування «Біологічної коди»?",
    ...bookSection({
      d1: "Витік CUDA", d2: "Зміщення робочого навантаження", d3: "Дезертирство гіперскейлерів", d4: "Нульові ринки", d5: "Біологічна кода",
      p1: "Мережі DePIN", p2: "Буроземна енергетика", p3: "Суверенний ШІ", p4: "Цифрова ідентичність", p5: "Людський капітал",
      b1: "ДЕЦЕНТРАЛІЗОВАНИЙ", b2: "ЕНЕРГЕТИЧНИЙ АРБІТРАЖ", b3: "ГЕОПОЛІТИЧНИЙ", b4: "ШАР ІДЕНТИЧНОСТІ", b5: "РІВ ТАЛАНТІВ",
    }),
  },
  dram: {
    tag: "// ЕСЕЙ · ЕКОНОМІКА ПАМ'ЯТІ", title: "DRAM —\nНОВЕ\nЗОЛОТО.", subtitle: "Чому DRAM стала зв'язуючим обмеженням інфраструктури ШІ.",
    stat1Key: "ПОСТАЧАННЯ HBM", stat1Val: "КРИТИЧНО", stat1Ctx: "ДЕФІЦИТ 2025–2026",
    stat2Key: "ЗРОСТАННЯ ЦІН", stat2Val: "3×", stat2Ctx: "ЗРОСТАННЯ ВАРТОСТІ HBM",
    stat3Key: "ШІ-ЗАВОДИ", stat3Val: "ОБМЕЖЕНІ ПАМ'ЯТТЮ", stat3Ctx: "ОСНОВНЕ ВУЗЬКЕ МІСЦЕ",
    stat4Key: "ЩІЛЬНІСТЬ DRAM", stat4Val: "9× КРЕМНІЙ", stat4Ctx: "МЕТА ДНК-ОБЧИСЛЕНЬ",
    bodyTitle: "ЕКОНОМІКА ПАМ'ЯТІ",
    body1: "Кожен запуск інференсу ШІ — це транзакція пам'яті. Тензорні ядра GPU простоюють в очікуванні даних із DRAM. У новій економіці ШІ пропускна здатність пам'яті стала дефіцитним ресурсом.",
    body2: "Високопропускна пам'ять (HBM) виробляється лише трьома компаніями: Samsung, SK Hynix і Micron. Пропозиція структурно обмежена. Попит зростає на 60% на рік.",
    body3: "Дефіцит DRAM — це не просто проблема ланцюга постачань. Це структурна особливість економіки ШІ.",
    pullQuote: "DRAM — це не товар. Це зв'язуюче обмеження обчислювальної імперії ШІ вартістю $5 трлн.",
    resourcesTitle: "// РЕСУРСИ",
    metaBy: "АВТОР", metaRead: "ЧИТАТИ", metaReadTime: "12 ХВ", open: "ВІДКРИТИ",
    timeline2023Val: "Чіпи", timeline2023Ctx: "Постачання Hopper / Blackwell",
    timeline2024Val: "Енергія", timeline2024Ctx: "Енергетичне вузьке місце",
    timeline2025Val: "Пам'ять", timeline2025Ctx: "Дефіцит DRAM / HBM",
    res1Tag: "SUBSTACK", res1Title: "Аналіз дефіциту пам'яті", res1Desc: "Поглиблені дослідження динаміки постачань HBM та обмежень ШІ-інфраструктури.",
    res2Tag: "ПОДКАСТ", res2Title: "Епізод про DRAM", res2Desc: "Аудіоаналіз аргументу про економіку пам'яті.",
    res3Tag: "КНИГА", res3Title: "Дилема інноватора NVIDIA", res3Desc: "Повна операційна аутопсія $5-трильйонної обчислювальної імперії ШІ.",
    res4Tag: "ЕСЕЙ", res4Title: "Стандарт токена", res4Desc: "Що прийде після NVIDIA — токен ШІ як наступна резервна валюта.",
    res5Tag: "X / ТВІТТЕР", res5Title: "@solodkiy_slava", res5Desc: "Аналіз у реальному часі та оновлення про ШІ-інфраструктуру.",
    res6Tag: "LINKEDIN", res6Title: "Slava Solodkiy", res6Desc: "Професійна мережа та розгорнуті публікації.",
  },
  quiz: {
    tag: "// ТЕСТ ЗНАНЬ", title: "ПЕРЕВІР\nСВОЇ\nЗНАННЯ.", subtitle: "Наскільки добре ви розумієте обчислювальну імперію ШІ?",
    start: "ПОЧАТИ ТЕСТ", questionOf: "З", correct: "ВІРНО", wrong: "НЕВІРНО",
    score: "ОЧКИ", highScore: "РЕКОРД", finish: "ЗАВЕРШИТИ", playAgain: "ГРАТИ ЗНОВУ",
    flashcards: "КАРТКИ", viewFlashcards: "ВЧИТИ КАРТКИ",
    streak: "СЕРІЯ", finalScore: "ПІДСУМКОВИЙ РАХУНОК",
    excellent: "ВИДАТНИЙ АНАЛІТИК", good: "ХОРОШЕ РОЗУМІННЯ", keepPracticing: "ПРОДОВЖУЙ ВЧИТИСЯ",
    leaderboard: "РЕЙТИНГ", clearScores: "ОЧИСТИТИ ОЧКИ", clearScoresConfirm: "Видалити всю історію тестів?",
  },
  flashcards: {
    tag: "// РЕЖИМ НАВЧАННЯ", title: "КАРТКИ.", tapToFlip: "НАТИСНІТЬ, ЩОБ ПЕРЕГОРНУТИ", swipeNext: "ЗМАХНІТЬ ДЛЯ НАСТУПНОЇ", cardOf: "З", done: "ЗАВЕРШЕНО", restart: "ПОЧАТИ ЗНОВУ",
  },
  settings: {
    tag: "// КОНФІГУРАЦІЯ СИСТЕМИ", title: "НАЛАШТУВАННЯ.", language: "МОВА", selectLanguage: "ВИБРАТИ МОВУ",
    about: "ПРО ПРОГРАМУ", version: "ВЕРСІЯ", website: "ВЕБ-САЙТ", author: "АВТОР", authorVal: "СЛАВА СОЛОДКІЙ",
    bookLinks: "КУПИТИ КНИГУ", amazon: "AMAZON", openWeb: "ВІДКРИТИ САЙТ",
    dataSection: "// ДАНІ", changeLanguage: "ЗМІНИТИ МОВУ",
  },
  common: { next: "ДАЛІ", back: "НАЗАД", flip: "ПЕРЕГОРНУТИ", close: "ЗАКРИТИ" },
};

export const translations: Record<LangCode, Translations> = { en, de, fr, it, zh, pt, es, ja, ko, ru, uk };

export const languageOptions: { code: LangCode; flag: string; name: string; nativeName: string }[] = [
  { code: "en", flag: "🇬🇧", name: "English", nativeName: "English" },
  { code: "de", flag: "🇩🇪", name: "German", nativeName: "Deutsch" },
  { code: "fr", flag: "🇫🇷", name: "French", nativeName: "Français" },
  { code: "it", flag: "🇮🇹", name: "Italian", nativeName: "Italiano" },
  { code: "zh", flag: "🇨🇳", name: "Chinese", nativeName: "中文" },
  { code: "pt", flag: "🇧🇷", name: "Portuguese", nativeName: "Português" },
  { code: "es", flag: "🇪🇸", name: "Spanish", nativeName: "Español" },
  { code: "ja", flag: "🇯🇵", name: "Japanese", nativeName: "日本語" },
  { code: "ko", flag: "🇰🇷", name: "Korean", nativeName: "한국어" },
  { code: "ru", flag: "🇷🇺", name: "Russian", nativeName: "Русский" },
  { code: "uk", flag: "🇺🇦", name: "Ukrainian", nativeName: "Українська" },
];
