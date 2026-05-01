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
  };
  book: {
    tag: string; title: string; subtitle: string; author: string;
    official: string; ironic: string; briefing: string; studyGuide: string; disruptions: string; pillars: string;
    officialTitle: string; ironicTitle: string;
    disruptionLabel: string; pillarLabel: string;
    readMore: string; readLess: string;
  };
  dram: {
    tag: string; title: string; subtitle: string;
    stat1Key: string; stat1Val: string; stat1Ctx: string;
    stat2Key: string; stat2Val: string; stat2Ctx: string;
    stat3Key: string; stat3Val: string; stat3Ctx: string;
    stat4Key: string; stat4Val: string; stat4Ctx: string;
    bodyTitle: string; body1: string; body2: string; body3: string;
    pullQuote: string;
    resourcesTitle: string;
  };
  quiz: {
    tag: string; title: string; subtitle: string;
    start: string; questionOf: string; correct: string; wrong: string;
    score: string; highScore: string; finish: string; playAgain: string;
    flashcards: string; viewFlashcards: string;
    streak: string; finalScore: string; excellent: string; good: string; keepPracticing: string;
  };
  flashcards: {
    tag: string; title: string; tapToFlip: string; swipeNext: string; cardOf: string; done: string; restart: string;
  };
  settings: {
    tag: string; title: string; language: string; selectLanguage: string;
    about: string; version: string; website: string; author: string; authorVal: string;
    bookLinks: string; amazon: string; openWeb: string;
  };
  common: { next: string; back: string; flip: string; close: string };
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
  },
  book: {
    tag: "// BOOK · APRIL 2026", title: "THE NVIDIA\nINNOVATOR'S\nDILEMMA.", subtitle: "AI Factories, the Compute Empire, and the Disruption from Below.",
    author: "SLAVA SOLODKIY", official: "OFFICIAL OVERVIEW", ironic: "ANTI-OVERVIEW", briefing: "BRIEFING DOC", studyGuide: "STUDY GUIDE",
    disruptions: "DISRUPTION VECTORS", pillars: "FIVE PILLARS",
    officialTitle: "THE $5 TRILLION TRAP", ironicTitle: "DO NOT READ THIS BOOK",
    disruptionLabel: "// CRACK", pillarLabel: "// PILLAR",
    readMore: "READ MORE", readLess: "SHOW LESS",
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
  },
  quiz: {
    tag: "// INTELLIGENCE TEST", title: "TEST YOUR\nKNOWLEDGE.", subtitle: "How well do you understand the AI compute empire?",
    start: "START QUIZ", questionOf: "OF", correct: "CORRECT", wrong: "WRONG",
    score: "SCORE", highScore: "HIGH SCORE", finish: "FINISH", playAgain: "PLAY AGAIN",
    flashcards: "FLASHCARDS", viewFlashcards: "STUDY FLASHCARDS",
    streak: "STREAK", finalScore: "FINAL SCORE",
    excellent: "OUTSTANDING ANALYST", good: "SOLID UNDERSTANDING", keepPracticing: "KEEP STUDYING",
  },
  flashcards: {
    tag: "// STUDY MODE", title: "FLASHCARDS.", tapToFlip: "TAP TO FLIP", swipeNext: "SWIPE FOR NEXT", cardOf: "OF", done: "COMPLETE", restart: "RESTART",
  },
  settings: {
    tag: "// SYSTEM CONFIG", title: "SETTINGS.", language: "LANGUAGE", selectLanguage: "SELECT LANGUAGE",
    about: "ABOUT", version: "VERSION", website: "WEBSITE", author: "AUTHOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "GET THE BOOK", amazon: "AMAZON", openWeb: "OPEN WEBSITE",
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
  },
  book: {
    tag: "// BUCH · APRIL 2026", title: "DAS NVIDIA\nINNOVATOR'S\nDILEMMA.", subtitle: "KI-Fabriken, das Rechenimperium und die Disruption von unten.",
    author: "SLAVA SOLODKIY", official: "OFFIZIELLE ÜBERSICHT", ironic: "ANTI-ÜBERSICHT", briefing: "BRIEFING-DOKUMENT", studyGuide: "LERNHILFE",
    disruptions: "DISRUPTIONS-VEKTOREN", pillars: "FÜNF SÄULEN",
    officialTitle: "DIE $5-BILLIONEN-FALLE", ironicTitle: "LESEN SIE DIESES BUCH NICHT",
    disruptionLabel: "// RISS", pillarLabel: "// SÄULE",
    readMore: "MEHR LESEN", readLess: "WENIGER ANZEIGEN",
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
  },
  quiz: {
    tag: "// INTELLIGENZTEST", title: "WISSEN\nTESTEN.", subtitle: "Wie gut verstehen Sie das KI-Rechenimperium?",
    start: "QUIZ STARTEN", questionOf: "VON", correct: "RICHTIG", wrong: "FALSCH",
    score: "PUNKTE", highScore: "HÖCHSTPUNKTZAHL", finish: "BEENDEN", playAgain: "NOCHMAL SPIELEN",
    flashcards: "LERNKARTEN", viewFlashcards: "LERNKARTEN ANZEIGEN",
    streak: "SERIE", finalScore: "ENDPUNKTZAHL",
    excellent: "HERVORRAGENDER ANALYST", good: "SOLIDES VERSTÄNDNIS", keepPracticing: "WEITER ÜBEN",
  },
  flashcards: {
    tag: "// LERNMODUS", title: "LERNKARTEN.", tapToFlip: "TIPPEN ZUM UMDREHEN", swipeNext: "WISCHEN FÜR NÄCHSTE", cardOf: "VON", done: "ABGESCHLOSSEN", restart: "NEU STARTEN",
  },
  settings: {
    tag: "// SYSTEMKONFIGURATION", title: "EINSTELLUNGEN.", language: "SPRACHE", selectLanguage: "SPRACHE AUSWÄHLEN",
    about: "ÜBER", version: "VERSION", website: "WEBSEITE", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "BUCH KAUFEN", amazon: "AMAZON", openWeb: "WEBSEITE ÖFFNEN",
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
  },
  book: {
    tag: "// LIVRE · AVRIL 2026", title: "LE DILEMME DE\nL'INNOVATEUR\nNVIDIA.", subtitle: "Les usines IA, l'empire du calcul et la disruption par le bas.",
    author: "SLAVA SOLODKIY", official: "VUE D'ENSEMBLE OFFICIELLE", ironic: "ANTI-VUE D'ENSEMBLE", briefing: "DOCUMENT DE BRIEFING", studyGuide: "GUIDE D'ÉTUDE",
    disruptions: "VECTEURS DE DISRUPTION", pillars: "CINQ PILIERS",
    officialTitle: "LE PIÈGE À 5 BILLIONS", ironicTitle: "NE LISEZ PAS CE LIVRE",
    disruptionLabel: "// FISSURE", pillarLabel: "// PILIER",
    readMore: "LIRE PLUS", readLess: "MOINS AFFICHER",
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
  },
  quiz: {
    tag: "// TEST D'INTELLIGENCE", title: "TESTEZ VOS\nCONNAISSANCES.", subtitle: "Comprenez-vous bien l'empire du calcul IA ?",
    start: "COMMENCER LE QUIZ", questionOf: "SUR", correct: "CORRECT", wrong: "INCORRECT",
    score: "SCORE", highScore: "MEILLEUR SCORE", finish: "TERMINER", playAgain: "REJOUER",
    flashcards: "FLASHCARDS", viewFlashcards: "ÉTUDIER LES FLASHCARDS",
    streak: "SÉRIE", finalScore: "SCORE FINAL",
    excellent: "ANALYSTE REMARQUABLE", good: "BONNE COMPRÉHENSION", keepPracticing: "CONTINUEZ À PRATIQUER",
  },
  flashcards: {
    tag: "// MODE ÉTUDE", title: "FLASHCARDS.", tapToFlip: "APPUYER POUR RETOURNER", swipeNext: "GLISSER POUR SUIVANT", cardOf: "SUR", done: "TERMINÉ", restart: "RECOMMENCER",
  },
  settings: {
    tag: "// CONFIG SYSTÈME", title: "PARAMÈTRES.", language: "LANGUE", selectLanguage: "CHOISIR LA LANGUE",
    about: "À PROPOS", version: "VERSION", website: "SITE WEB", author: "AUTEUR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTENIR LE LIVRE", amazon: "AMAZON", openWeb: "OUVRIR LE SITE",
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
  },
  book: {
    tag: "// LIBRO · APRILE 2026", title: "IL DILEMMA\nDELL'INNOVATORE\nNVIDIA.", subtitle: "Fabbriche IA, l'impero del calcolo e la disruption dal basso.",
    author: "SLAVA SOLODKIY", official: "PANORAMICA UFFICIALE", ironic: "ANTI-PANORAMICA", briefing: "DOCUMENTO DI BRIEFING", studyGuide: "GUIDA ALLO STUDIO",
    disruptions: "VETTORI DI DISRUPTION", pillars: "CINQUE PILASTRI",
    officialTitle: "LA TRAPPOLA DA 5 TRILIONI", ironicTitle: "NON LEGGERE QUESTO LIBRO",
    disruptionLabel: "// CREPA", pillarLabel: "// PILASTRO",
    readMore: "LEGGI ALTRO", readLess: "MOSTRA MENO",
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
  },
  quiz: {
    tag: "// TEST DI INTELLIGENZA", title: "METTI ALLA\nPROVA LE TUE\nCONOSCENZE.", subtitle: "Quanto conosci l'impero del calcolo IA?",
    start: "INIZIA QUIZ", questionOf: "DI", correct: "CORRETTO", wrong: "SBAGLIATO",
    score: "PUNTEGGIO", highScore: "PUNTEGGIO MASSIMO", finish: "FINE", playAgain: "GIOCA ANCORA",
    flashcards: "FLASHCARD", viewFlashcards: "STUDIA LE FLASHCARD",
    streak: "SERIE", finalScore: "PUNTEGGIO FINALE",
    excellent: "ANALISTA ECCEZIONALE", good: "BUONA COMPRENSIONE", keepPracticing: "CONTINUA A STUDIARE",
  },
  flashcards: {
    tag: "// MODALITÀ STUDIO", title: "FLASHCARD.", tapToFlip: "TOCCA PER GIRARE", swipeNext: "SCORRI PER AVANZARE", cardOf: "DI", done: "COMPLETATO", restart: "RICOMINCIA",
  },
  settings: {
    tag: "// CONFIG SISTEMA", title: "IMPOSTAZIONI.", language: "LINGUA", selectLanguage: "SELEZIONA LINGUA",
    about: "INFORMAZIONI", version: "VERSIONE", website: "SITO WEB", author: "AUTORE", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OTTIENI IL LIBRO", amazon: "AMAZON", openWeb: "APRI SITO WEB",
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
  },
  book: {
    tag: "// 书籍 · 2026年4月", title: "英伟达\n创新者\n困境。", subtitle: "AI工厂、计算帝国与来自下方的颠覆。",
    author: "斯拉瓦·索洛德基", official: "官方概述", ironic: "反讽概述", briefing: "简报文件", studyGuide: "学习指南",
    disruptions: "颠覆向量", pillars: "五大支柱",
    officialTitle: "5万亿美元陷阱", ironicTitle: "请勿阅读此书",
    disruptionLabel: "// 裂缝", pillarLabel: "// 支柱",
    readMore: "阅读更多", readLess: "收起",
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
  },
  quiz: {
    tag: "// 智力测试", title: "测试你的\n知识。", subtitle: "你对AI计算帝国了解多少？",
    start: "开始测验", questionOf: "/", correct: "正确", wrong: "错误",
    score: "得分", highScore: "最高分", finish: "结束", playAgain: "再玩一次",
    flashcards: "闪卡", viewFlashcards: "学习闪卡",
    streak: "连续", finalScore: "最终得分",
    excellent: "杰出分析师", good: "理解良好", keepPracticing: "继续学习",
  },
  flashcards: {
    tag: "// 学习模式", title: "闪卡。", tapToFlip: "点击翻转", swipeNext: "滑动下一张", cardOf: "/", done: "完成", restart: "重新开始",
  },
  settings: {
    tag: "// 系统配置", title: "设置。", language: "语言", selectLanguage: "选择语言",
    about: "关于", version: "版本", website: "网站", author: "作者", authorVal: "斯拉瓦·索洛德基",
    bookLinks: "获取书籍", amazon: "亚马逊", openWeb: "打开网站",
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
  },
  book: {
    tag: "// LIVRO · ABRIL 2026", title: "O DILEMA\nDO INOVADOR\nNVIDIA.", subtitle: "Fábricas de IA, o Império do Cálculo e a Disrupção de Baixo.",
    author: "SLAVA SOLODKIY", official: "VISÃO GERAL OFICIAL", ironic: "ANTI-VISÃO GERAL", briefing: "DOCUMENTO DE BRIEFING", studyGuide: "GUIA DE ESTUDO",
    disruptions: "VETORES DE DISRUPÇÃO", pillars: "CINCO PILARES",
    officialTitle: "A ARMADILHA DE $5 TRILHÕES", ironicTitle: "NÃO LEIA ESTE LIVRO",
    disruptionLabel: "// FISSURA", pillarLabel: "// PILAR",
    readMore: "LER MAIS", readLess: "MOSTRAR MENOS",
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
  },
  quiz: {
    tag: "// TESTE DE INTELIGÊNCIA", title: "TESTE SEU\nCONHECIMENTO.", subtitle: "O quanto você entende do império de cálculo de IA?",
    start: "INICIAR QUIZ", questionOf: "DE", correct: "CORRETO", wrong: "ERRADO",
    score: "PONTUAÇÃO", highScore: "MAIOR PONTUAÇÃO", finish: "TERMINAR", playAgain: "JOGAR NOVAMENTE",
    flashcards: "FLASHCARDS", viewFlashcards: "ESTUDAR FLASHCARDS",
    streak: "SEQUÊNCIA", finalScore: "PONTUAÇÃO FINAL",
    excellent: "ANALISTA EXCEPCIONAL", good: "BOM ENTENDIMENTO", keepPracticing: "CONTINUE PRATICANDO",
  },
  flashcards: {
    tag: "// MODO ESTUDO", title: "FLASHCARDS.", tapToFlip: "TOQUE PARA VIRAR", swipeNext: "DESLIZE PARA PRÓXIMO", cardOf: "DE", done: "CONCLUÍDO", restart: "REINICIAR",
  },
  settings: {
    tag: "// CONFIG DO SISTEMA", title: "CONFIGURAÇÕES.", language: "IDIOMA", selectLanguage: "SELECIONAR IDIOMA",
    about: "SOBRE", version: "VERSÃO", website: "SITE", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTER O LIVRO", amazon: "AMAZON", openWeb: "ABRIR SITE",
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
  },
  book: {
    tag: "// LIBRO · ABRIL 2026", title: "EL DILEMA\nDEL INNOVADOR\nNVIDIA.", subtitle: "Fábricas de IA, el Imperio del Cómputo y la Disrupción desde Abajo.",
    author: "SLAVA SOLODKIY", official: "RESUMEN OFICIAL", ironic: "ANTI-RESUMEN", briefing: "DOCUMENTO DE BRIEFING", studyGuide: "GUÍA DE ESTUDIO",
    disruptions: "VECTORES DE DISRUPCIÓN", pillars: "CINCO PILARES",
    officialTitle: "LA TRAMPA DE $5 BILLONES", ironicTitle: "NO LEAS ESTE LIBRO",
    disruptionLabel: "// GRIETA", pillarLabel: "// PILAR",
    readMore: "LEER MÁS", readLess: "MOSTRAR MENOS",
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
  },
  quiz: {
    tag: "// PRUEBA DE INTELIGENCIA", title: "PON A PRUEBA\nTU CONOCIMIENTO.", subtitle: "¿Cuánto entiendes del imperio de cómputo IA?",
    start: "INICIAR QUIZ", questionOf: "DE", correct: "CORRECTO", wrong: "INCORRECTO",
    score: "PUNTUACIÓN", highScore: "MEJOR PUNTUACIÓN", finish: "TERMINAR", playAgain: "JUGAR DE NUEVO",
    flashcards: "FLASHCARDS", viewFlashcards: "ESTUDIAR FLASHCARDS",
    streak: "RACHA", finalScore: "PUNTUACIÓN FINAL",
    excellent: "ANALISTA EXCEPCIONAL", good: "BUENA COMPRENSIÓN", keepPracticing: "SIGUE PRACTICANDO",
  },
  flashcards: {
    tag: "// MODO ESTUDIO", title: "FLASHCARDS.", tapToFlip: "TOCA PARA VOLTEAR", swipeNext: "DESLIZA PARA SIGUIENTE", cardOf: "DE", done: "COMPLETADO", restart: "REINICIAR",
  },
  settings: {
    tag: "// CONFIG DEL SISTEMA", title: "AJUSTES.", language: "IDIOMA", selectLanguage: "SELECCIONAR IDIOMA",
    about: "ACERCA DE", version: "VERSIÓN", website: "SITIO WEB", author: "AUTOR", authorVal: "SLAVA SOLODKIY",
    bookLinks: "OBTENER EL LIBRO", amazon: "AMAZON", openWeb: "ABRIR SITIO WEB",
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
  },
  book: {
    tag: "// 書籍 · 2026年4月", title: "NVIDIAイノ\nベーターの\nジレンマ。", subtitle: "AIファクトリー、コンピューティング帝国、そして下からの混乱。",
    author: "スラバ・ソロドキー", official: "公式概要", ironic: "反概要", briefing: "ブリーフィング文書", studyGuide: "学習ガイド",
    disruptions: "混乱ベクトル", pillars: "五つの柱",
    officialTitle: "5兆ドルの罠", ironicTitle: "この本を読まないでください",
    disruptionLabel: "// 亀裂", pillarLabel: "// 柱",
    readMore: "もっと読む", readLess: "折りたたむ",
  },
  dram: {
    tag: "// エッセイ · メモリ経済学", title: "DRAMは\n新しい\n金だ。", subtitle: "DRAMがAIインフラの決定的制約になった理由。",
    stat1Key: "HBM供給", stat1Val: "深刻", stat1Ctx: "2025-2026年不足",
    stat2Key: "価格上昇", stat2Val: "3倍", stat2Ctx: "HBMコスト増加",
    stat3Key: "AIファクトリー", stat3Val: "メモリ制約", stat3Ctx: "主要ボトルネック",
    stat4Key: "DRAM密度", stat4Val: "9倍シリコン", stat4Ctx: "DNAコンピューティング目標",
    bodyTitle: "メモリ経済",
    body1: "すべてのAI推論はメモリトランザクションです。GPUのテンソルコアはDRAMからのデータを待っています。メモリ帯域幅が希少資源になりました。",
    body2: "高帯域幅メモリ(HBM)はサムスン、SKハイニックス、マイクロンの3社のみが生産しています。供給は構造的に制約されており、需要は年60%増加しています。",
    body3: "DRAMの不足はサプライチェーンの問題だけではありません。AI経済の構造的特徴です。",
    pullQuote: "DRAMはコモディティではありません。5兆ドルのAIコンピューティング帝国の決定的制約です。",
    resourcesTitle: "// リソース",
  },
  quiz: {
    tag: "// 知識テスト", title: "知識を\nテストしよう。", subtitle: "AIコンピューティング帝国をどれほど理解していますか？",
    start: "クイズ開始", questionOf: "/", correct: "正解", wrong: "不正解",
    score: "スコア", highScore: "ハイスコア", finish: "終了", playAgain: "もう一度",
    flashcards: "フラッシュカード", viewFlashcards: "フラッシュカードで学習",
    streak: "連続正解", finalScore: "最終スコア",
    excellent: "優秀なアナリスト", good: "しっかり理解", keepPracticing: "引き続き学習",
  },
  flashcards: {
    tag: "// 学習モード", title: "フラッシュカード。", tapToFlip: "タップして裏返す", swipeNext: "スワイプで次へ", cardOf: "/", done: "完了", restart: "最初から",
  },
  settings: {
    tag: "// システム設定", title: "設定。", language: "言語", selectLanguage: "言語を選択",
    about: "このアプリについて", version: "バージョン", website: "ウェブサイト", author: "著者", authorVal: "スラバ・ソロドキー",
    bookLinks: "書籍を入手", amazon: "アマゾン", openWeb: "ウェブサイトを開く",
  },
  common: { next: "次へ", back: "戻る", flip: "裏返す", close: "閉じる" },
};

const ko: Translations = {
  tabs: { home: "홈", book: "책", dram: "DRAM", quiz: "퀴즈", settings: "설정" },
  home: {
    tag: "// 터미널 · DRAM.GOLD", title: "DRAM은\n새로운\n금이다.", subtitle: "AI 경제 중심부의 메모리 부족 문제.",
    viewBook: "책 읽기", viewDram: "DRAM 에세이", viewQuiz: "퀴즈 풀기",
    statNvidiaMargin: "NVIDIA 마진", statAICapex: "AI 설비투자 2025", statDramShortage: "HBM 부족", statInference: "AI=추론",
    statNvidiaMarginVal: "75%", statAICapexVal: "5000억$+", statDramShortageVal: "심각", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "매출총이익·구조적 함정", statAICapexCtx: "하이퍼스케일러 지출·2025", statDramShortageCtx: "HBM 공급 제한", statInferenceCtx: "AI 연산은 추론",
    sections: "// 콘텐츠", bookTeaser: "NVIDIA 이노베이터의 딜레마", dramTeaser: "DRAM은 새로운 금", quizTeaser: "지식 테스트",
  },
  book: {
    tag: "// 책 · 2026년 4월", title: "NVIDIA\n이노베이터의\n딜레마。", subtitle: "AI 팩토리, 컴퓨팅 제국, 그리고 아래로부터의 파괴.",
    author: "슬라바 솔로드키", official: "공식 개요", ironic: "반(反)개요", briefing: "브리핑 문서", studyGuide: "학습 가이드",
    disruptions: "파괴 벡터", pillars: "다섯 가지 기둥",
    officialTitle: "5조 달러의 함정", ironicTitle: "이 책을 읽지 마세요",
    disruptionLabel: "// 균열", pillarLabel: "// 기둥",
    readMore: "더 읽기", readLess: "접기",
  },
  dram: {
    tag: "// 에세이 · 메모리 경제학", title: "DRAM은\n새로운\n금이다。", subtitle: "DRAM이 AI 인프라의 결정적 제약이 된 이유.",
    stat1Key: "HBM 공급", stat1Val: "심각", stat1Ctx: "2025-2026년 부족",
    stat2Key: "가격 급등", stat2Val: "3배", stat2Ctx: "HBM 비용 증가",
    stat3Key: "AI 팩토리", stat3Val: "메모리 제한", stat3Ctx: "주요 병목",
    stat4Key: "DRAM 밀도", stat4Val: "실리콘 9배", stat4Ctx: "DNA 컴퓨팅 목표",
    bodyTitle: "메모리 경제",
    body1: "모든 AI 추론은 메모리 트랜잭션입니다. GPU의 텐서 코어는 DRAM의 데이터를 기다립니다. 메모리 대역폭이 희소 자원이 되었습니다.",
    body2: "고대역폭 메모리(HBM)는 삼성, SK하이닉스, 마이크론 단 세 회사만 생산합니다. 공급은 구조적으로 제한되고 수요는 연 60% 증가합니다.",
    body3: "DRAM 부족은 단순한 공급망 문제가 아닙니다. AI 경제의 구조적 특성입니다.",
    pullQuote: "DRAM은 상품이 아닙니다. 5조 달러 AI 컴퓨팅 제국의 결정적 제약입니다.",
    resourcesTitle: "// 리소스",
  },
  quiz: {
    tag: "// 지식 테스트", title: "지식을\n테스트하세요。", subtitle: "AI 컴퓨팅 제국을 얼마나 이해하고 있나요?",
    start: "퀴즈 시작", questionOf: "/", correct: "정답", wrong: "오답",
    score: "점수", highScore: "최고 점수", finish: "완료", playAgain: "다시 하기",
    flashcards: "플래시카드", viewFlashcards: "플래시카드 학습",
    streak: "연속 정답", finalScore: "최종 점수",
    excellent: "뛰어난 분석가", good: "탄탄한 이해", keepPracticing: "계속 학습하세요",
  },
  flashcards: {
    tag: "// 학습 모드", title: "플래시카드。", tapToFlip: "탭하여 뒤집기", swipeNext: "스와이프로 다음", cardOf: "/", done: "완료", restart: "다시 시작",
  },
  settings: {
    tag: "// 시스템 설정", title: "설정。", language: "언어", selectLanguage: "언어 선택",
    about: "앱 정보", version: "버전", website: "웹사이트", author: "저자", authorVal: "슬라바 솔로드키",
    bookLinks: "책 구매", amazon: "아마존", openWeb: "웹사이트 열기",
  },
  common: { next: "다음", back: "뒤로", flip: "뒤집기", close: "닫기" },
};

const ru: Translations = {
  tabs: { home: "ГЛАВНАЯ", book: "КНИГА", dram: "ДРАМ", quiz: "ТЕСТ", settings: "НАС" },
  home: {
    tag: "// ТЕРМИНАЛ · DRAM.GOLD", title: "DRAM — ЭТО\nНОВОЕ\nЗОЛОТО.", subtitle: "Дефицит памяти в сердце экономики ИИ.",
    viewBook: "ЧИТАТЬ КНИГУ", viewDram: "ЭССЕ О DRAM", viewQuiz: "ПРОЙТИ ТЕСТ",
    statNvidiaMargin: "МАРЖА NVIDIA", statAICapex: "CAPEX ИИ 2025", statDramShortage: "ДЕФИЦИТ HBM", statInference: "ИИ = ИНФЕРЕНС",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500B+", statDramShortageVal: "КРИТИЧНО", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "ВАЛОВАЯ МАРЖА · СТРУКТУРНАЯ ЛОВУШКА", statAICapexCtx: "РАСХОДЫ ГИПЕРСКЕЙЛЕРОВ · 2025", statDramShortageCtx: "ОГРАНИЧЕННОЕ ПРЕДЛОЖЕНИЕ HBM", statInferenceCtx: "ВЫЧИСЛЕНИЙ ИИ — ИНФЕРЕНС",
    sections: "// КОНТЕНТ", bookTeaser: "Дилемма Инноватора NVIDIA", dramTeaser: "DRAM — Новое Золото", quizTeaser: "Проверь Свои Знания",
  },
  book: {
    tag: "// КНИГА · АПРЕЛЬ 2026", title: "ДИЛЕММА\nИННОВАТОРА\nNVIDIA.", subtitle: "ИИ-фабрики, вычислительная империя и разрушение снизу.",
    author: "СЛАВА СОЛОДКИЙ", official: "ОФИЦИАЛЬНЫЙ ОБЗОР", ironic: "АНТИ-ОБЗОР", briefing: "БРИФИНГ-ДОКУМЕНТ", studyGuide: "УЧЕБНОЕ ПОСОБИЕ",
    disruptions: "ВЕКТОРЫ РАЗРУШЕНИЯ", pillars: "ПЯТЬ СТОЛПОВ",
    officialTitle: "ЛОВУШКА НА $5 ТРЛН", ironicTitle: "НЕ ЧИТАЙТЕ ЭТУ КНИГУ",
    disruptionLabel: "// ТРЕЩИНА", pillarLabel: "// СТОЛП",
    readMore: "ЧИТАТЬ БОЛЬШЕ", readLess: "СВЕРНУТЬ",
  },
  dram: {
    tag: "// ЭССЕ · ЭКОНОМИКА ПАМЯТИ", title: "DRAM — ЭТО\nНОВОЕ\nЗОЛОТО.", subtitle: "Почему DRAM стала ключевым ограничением инфраструктуры ИИ.",
    stat1Key: "ПРЕДЛОЖЕНИЕ HBM", stat1Val: "КРИТИЧНО", stat1Ctx: "ДЕФИЦИТ 2025–2026",
    stat2Key: "РОСТ ЦЕН", stat2Val: "3×", stat2Ctx: "РОСТ СТОИМОСТИ HBM",
    stat3Key: "ИИ-ФАБРИКИ", stat3Val: "ПАМЯТЕОГРАНИЧЕНЫ", stat3Ctx: "ОСНОВНОЕ УЗКОЕ МЕСТО",
    stat4Key: "ПЛОТНОСТЬ DRAM", stat4Val: "9× КРЕМНИЯ", stat4Ctx: "ЦЕЛЬ ДНК-ВЫЧИСЛЕНИЙ",
    bodyTitle: "ЭКОНОМИКА ПАМЯТИ",
    body1: "Каждый инференс ИИ — это транзакция памяти. Тензорные ядра GPU ожидают данные из DRAM. Пропускная способность памяти стала дефицитным ресурсом.",
    body2: "High Bandwidth Memory (HBM) производится только тремя компаниями: Samsung, SK Hynix и Micron. Предложение структурно ограничено. Спрос растёт на 60% в год.",
    body3: "Дефицит DRAM — это не просто проблема цепочки поставок. Это структурная особенность экономики ИИ.",
    pullQuote: "DRAM — не товар. Это ключевое ограничение вычислительной империи ИИ стоимостью $5 трлн.",
    resourcesTitle: "// РЕСУРСЫ",
  },
  quiz: {
    tag: "// ИНТЕЛЛЕКТ-ТЕСТ", title: "ПРОВЕРЬ СВОИ\nЗНАНИЯ.", subtitle: "Насколько хорошо ты понимаешь вычислительную империю ИИ?",
    start: "НАЧАТЬ ТЕСТ", questionOf: "ИЗ", correct: "ВЕРНО", wrong: "НЕВЕРНО",
    score: "ОЧКИ", highScore: "РЕКОРД", finish: "ЗАВЕРШИТЬ", playAgain: "ИГРАТЬ СНОВА",
    flashcards: "КАРТОЧКИ", viewFlashcards: "УЧИТЬ ПО КАРТОЧКАМ",
    streak: "СЕРИЯ", finalScore: "ИТОГОВЫЙ СЧЁТ",
    excellent: "ВЫДАЮЩИЙСЯ АНАЛИТИК", good: "ХОРОШЕЕ ПОНИМАНИЕ", keepPracticing: "ПРОДОЛЖАЙ УЧИТЬСЯ",
  },
  flashcards: {
    tag: "// РЕЖИМ УЧЁБЫ", title: "КАРТОЧКИ.", tapToFlip: "НАЖМИ ДЛЯ ПОВОРОТА", swipeNext: "СВАЙП ДЛЯ СЛЕДУЮЩЕЙ", cardOf: "ИЗ", done: "ЗАВЕРШЕНО", restart: "ЗАНОВО",
  },
  settings: {
    tag: "// КОНФИГ СИСТЕМЫ", title: "НАСТРОЙКИ.", language: "ЯЗЫК", selectLanguage: "ВЫБРАТЬ ЯЗЫК",
    about: "О ПРИЛОЖЕНИИ", version: "ВЕРСИЯ", website: "САЙТ", author: "АВТОР", authorVal: "СЛАВА СОЛОДКИЙ",
    bookLinks: "КУПИТЬ КНИГУ", amazon: "АМАЗОН", openWeb: "ОТКРЫТЬ САЙТ",
  },
  common: { next: "ДАЛЕЕ", back: "НАЗАД", flip: "ПЕРЕВЕРНУТЬ", close: "ЗАКРЫТЬ" },
};

const uk: Translations = {
  tabs: { home: "ГОЛОВНА", book: "КНИГА", dram: "ДРАМ", quiz: "ТЕСТ", settings: "НАЛ" },
  home: {
    tag: "// ТЕРМІНАЛ · DRAM.GOLD", title: "DRAM — ЦЕ\nНОВЕ\nЗОЛОТО.", subtitle: "Дефіцит пам'яті в серці економіки ШІ.",
    viewBook: "ЧИТАТИ КНИГУ", viewDram: "ЕСЕЙ ПРО DRAM", viewQuiz: "ПРОЙТИ ТЕСТ",
    statNvidiaMargin: "МАРЖА NVIDIA", statAICapex: "CAPEX ШІ 2025", statDramShortage: "ДЕФІЦИТ HBM", statInference: "ШІ = ІНФЕРЕНС",
    statNvidiaMarginVal: "75%", statAICapexVal: "$500B+", statDramShortageVal: "КРИТИЧНО", statInferenceVal: "2/3",
    statNvidiaMarginCtx: "ВАЛОВА МАРЖА · СТРУКТУРНА ПАСТКА", statAICapexCtx: "ВИТРАТИ ГІПЕРСКЕЙЛЕРІВ · 2025", statDramShortageCtx: "ОБМЕЖЕНА ПРОПОЗИЦІЯ HBM", statInferenceCtx: "ОБЧИСЛЕНЬ ШІ — ІНФЕРЕНС",
    sections: "// КОНТЕНТ", bookTeaser: "Дилема Інноватора NVIDIA", dramTeaser: "DRAM — Нове Золото", quizTeaser: "Перевір Свої Знання",
  },
  book: {
    tag: "// КНИГА · КВІТЕНЬ 2026", title: "ДИЛЕМА\nІННОВАТОРА\nNVIDIA.", subtitle: "ШІ-фабрики, обчислювальна імперія і руйнування знизу.",
    author: "СЛАВА СОЛОДКИЙ", official: "ОФІЦІЙНИЙ ОГЛЯД", ironic: "АНТИ-ОГЛЯД", briefing: "БРИФІНГ-ДОКУМЕНТ", studyGuide: "НАВЧАЛЬНИЙ ПОСІБНИК",
    disruptions: "ВЕКТОРИ РУЙНУВАННЯ", pillars: "П'ЯТЬ СТОВПІВ",
    officialTitle: "ПАСТКА НА $5 ТРЛН", ironicTitle: "НЕ ЧИТАЙТЕ ЦЮ КНИГУ",
    disruptionLabel: "// ТРІЩИНА", pillarLabel: "// СТОВП",
    readMore: "ЧИТАТИ БІЛЬШЕ", readLess: "ЗГОРНУТИ",
  },
  dram: {
    tag: "// ЕСЕЙ · ЕКОНОМІКА ПАМ'ЯТІ", title: "DRAM — ЦЕ\nНОВЕ\nЗОЛОТО.", subtitle: "Чому DRAM стала ключовим обмеженням інфраструктури ШІ.",
    stat1Key: "ПРОПОЗИЦІЯ HBM", stat1Val: "КРИТИЧНО", stat1Ctx: "ДЕФІЦИТ 2025–2026",
    stat2Key: "ЗРОСТАННЯ ЦІН", stat2Val: "3×", stat2Ctx: "ЗРОСТАННЯ ВАРТОСТІ HBM",
    stat3Key: "ШІ-ФАБРИКИ", stat3Val: "ПАМ'ЯТЬ-ОБМЕЖЕНІ", stat3Ctx: "ОСНОВНЕ ВУЗЬКЕ МІСЦЕ",
    stat4Key: "ЩІЛЬНІСТЬ DRAM", stat4Val: "9× КРЕМНІЮ", stat4Ctx: "ЦІЛЬ ДНК-ОБЧИСЛЕНЬ",
    bodyTitle: "ЕКОНОМІКА ПАМ'ЯТІ",
    body1: "Кожен інференс ШІ — це транзакція пам'яті. Тензорні ядра GPU очікують дані з DRAM. Пропускна здатність пам'яті стала дефіцитним ресурсом.",
    body2: "High Bandwidth Memory (HBM) виробляється лише трьома компаніями: Samsung, SK Hynix і Micron. Пропозиція структурно обмежена. Попит зростає на 60% на рік.",
    body3: "Дефіцит DRAM — це не просто проблема ланцюга постачань. Це структурна особливість економіки ШІ.",
    pullQuote: "DRAM — не товар. Це ключове обмеження обчислювальної імперії ШІ вартістю $5 трлн.",
    resourcesTitle: "// РЕСУРСИ",
  },
  quiz: {
    tag: "// ТЕСТ ІНТЕЛЕКТУ", title: "ПЕРЕВІР СВОЇ\nЗНАННЯ.", subtitle: "Наскільки добре ти розумієш обчислювальну імперію ШІ?",
    start: "ПОЧАТИ ТЕСТ", questionOf: "ІЗ", correct: "ВІРНО", wrong: "НЕВІРНО",
    score: "ОЧКИ", highScore: "РЕКОРД", finish: "ЗАВЕРШИТИ", playAgain: "ГРАТИ ЗНОВУ",
    flashcards: "КАРТКИ", viewFlashcards: "ВЧИТИ ЗА КАРТКАМИ",
    streak: "СЕРІЯ", finalScore: "ПІДСУМКОВИЙ РАХУНОК",
    excellent: "ВИДАТНИЙ АНАЛІТИК", good: "ХОРОШЕ РОЗУМІННЯ", keepPracticing: "ПРОДОВЖУЙ ВЧИТИСЯ",
  },
  flashcards: {
    tag: "// РЕЖИМ НАВЧАННЯ", title: "КАРТКИ.", tapToFlip: "НАТИСНИ ДЛЯ ПОВОРОТУ", swipeNext: "СВАЙП ДЛЯ НАСТУПНОЇ", cardOf: "ІЗ", done: "ЗАВЕРШЕНО", restart: "ЗАНОВО",
  },
  settings: {
    tag: "// КОНФІГ СИСТЕМИ", title: "НАЛАШТУВАННЯ.", language: "МОВА", selectLanguage: "ВИБРАТИ МОВУ",
    about: "ПРО ДОДАТОК", version: "ВЕРСІЯ", website: "САЙТ", author: "АВТОР", authorVal: "СЛАВА СОЛОДКИЙ",
    bookLinks: "КУПИТИ КНИГУ", amazon: "АМАЗОН", openWeb: "ВІДКРИТИ САЙТ",
  },
  common: { next: "ДАЛІ", back: "НАЗАД", flip: "ПЕРЕГОРНУТИ", close: "ЗАКРИТИ" },
};

export const allTranslations: Record<LangCode, Translations> = { en, de, fr, it, zh, pt, es, ja, ko, ru, uk };

export const languageOptions: { code: LangCode; name: string; nativeName: string; flag: string }[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇧🇷" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷" },
  { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська", flag: "🇺🇦" },
];
