const DB_NAME = "memory-dungeon-db";
const DB_VERSION = 1;
const STORE_NAME = "app_state";
const STORAGE_KEY = "memory-dungeon-widget-state";
const LEGACY_KEYS = ["memoria-rapida-dungeon-v3", "memoria-rapida-v2", "memoria-rapida-v1"];
const BASE_INTERVALS_HOURS = [24, 72, 168, 336, 720];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const refs = {
  tutorialBtn: $("#tutorialBtn"),
  tutorialOverlay: $("#tutorialOverlay"),
  tutorialEyebrow: $("#tutorialEyebrow"),
  tutorialTitle: $("#tutorialTitle"),
  tutorialSubtitle: $("#tutorialSubtitle"),
  tutorialSteps: $("#tutorialSteps"),
  tutorialCloseBtn: $("#tutorialCloseBtn"),
  exportBtn: $("#exportBtn"),
  resetBtn: $("#resetBtn"),
  tabs: $$(".tab"),
  panels: $$(".panel"),
  menuGuideText: $("#menuGuideText"),
  sectionRail: $("#sectionRail"),
  navigatorTitle: $("#navigatorTitle"),
  navigatorBody: $("#navigatorBody"),
  navigatorScience: $("#navigatorScience"),
  navigatorActions: $("#navigatorActions"),
  workspaceGuideEyebrow: $("#workspaceGuideEyebrow"),
  workspaceGuideTitle: $("#workspaceGuideTitle"),
  workspaceGuideIntro: $("#workspaceGuideIntro"),
  workspaceGuideInputHeading: $("#workspaceGuideInputHeading"),
  workspaceGuideInput: $("#workspaceGuideInput"),
  workspaceGuideOutputHeading: $("#workspaceGuideOutputHeading"),
  workspaceGuideOutput: $("#workspaceGuideOutput"),
  workspaceGuideNextHeading: $("#workspaceGuideNextHeading"),
  workspaceGuideNext: $("#workspaceGuideNext"),
  reviewReturnShell: $("#reviewReturnShell"),
  reviewReturnTitle: $("#reviewReturnTitle"),
  reviewReturnText: $("#reviewReturnText"),
  reviewReturnBtn: $("#reviewReturnBtn"),
  loreEyebrow: $("#loreEyebrow"),
  loreTitle: $("#loreTitle"),
  loreSubtitle: $("#loreSubtitle"),
  loreSignal: $("#loreSignal"),
  guideEyebrow: $("#guideEyebrow"),
  guideSteps: $("#guideSteps"),
  inventoryTitle: $("#inventoryTitle"),
  inventoryCount: $("#inventoryCount"),
  inventoryList: $("#inventoryList"),
  profileEyebrow: $("#profileEyebrow"),
  profileGreeting: $("#profileGreeting"),
  profileSubtitle: $("#profileSubtitle"),
  profileForm: $("#profileForm"),
  usernameLabel: $("#usernameLabel"),
  usernameInput: $("#usernameInput"),
  journeyLabel: $("#journeyLabel"),
  journeyInput: $("#journeyInput"),
  saveProfileBtn: $("#saveProfileBtn"),
  planCount: $("#planCount"),
  dueMetricBtn: $("#dueMetricBtn"),
  dueCount: $("#dueCount"),
  totalMetricBtn: $("#totalMetricBtn"),
  totalCount: $("#totalCount"),
  masteryMetricBtn: $("#masteryMetricBtn"),
  masteryScore: $("#masteryScore"),
  dailyDock: $("#dailyDock"),
  dailyDockEyebrow: $("#dailyDockEyebrow"),
  dailyDockTitle: $("#dailyDockTitle"),
  dailyDockText: $("#dailyDockText"),
  dailyResumeBtn: $("#dailyResumeBtn"),
  dailyTodayBtn: $("#dailyTodayBtn"),
  dailyStudyBtn: $("#dailyStudyBtn"),
  dailyCaptureBtn: $("#dailyCaptureBtn"),
  dailyCalmBtn: $("#dailyCalmBtn"),
  eisenhowerForm: $("#eisenhowerForm"),
  eisenhowerTitleInput: $("#eisenhowerTitleInput"),
  eisenhowerImportanceInput: $("#eisenhowerImportanceInput"),
  eisenhowerUrgencyInput: $("#eisenhowerUrgencyInput"),
  eisenhowerNoteInput: $("#eisenhowerNoteInput"),
  eisenhowerAddBtn: $("#eisenhowerAddBtn"),
  eisenhowerStatus: $("#eisenhowerStatus"),
  eisenhowerSuggestion: $("#eisenhowerSuggestion"),
  eisenhowerGrid: $("#eisenhowerGrid"),
  eisenhowerUseTopBtn: $("#eisenhowerUseTopBtn"),
  planForm: $("#planForm"),
  topicInput: $("#topicInput"),
  goalInput: $("#goalInput"),
  minutesInput: $("#minutesInput"),
  daysInput: $("#daysInput"),
  totalHoursInput: $("#totalHoursInput"),
  volumeInput: $("#volumeInput"),
  domainInput: $("#domainInput"),
  planOutput: $("#planOutput"),
  planTitle: $("#planTitle"),
  seedCardsBtn: $("#seedCardsBtn"),
  dungeonEyebrow: $("#dungeonEyebrow"),
  dungeonTitle: $("#dungeonTitle"),
  dungeonSubtitle: $("#dungeonSubtitle"),
  dungeonStats: $("#dungeonStats"),
  dungeonMap: $("#dungeonMap"),
  monsterDeck: $("#monsterDeck"),
  finalBossBox: $("#finalBossBox"),
  topicReportHeading: $("#topicReportHeading"),
  topicReportBox: $("#topicReportBox"),
  macroSetHeading: $("#macroSetHeading"),
  macroSetList: $("#macroSetList"),
  evidencePyramid: $("#evidencePyramid"),
  sequenceList: $("#sequenceList"),
  deliverableList: $("#deliverableList"),
  hourPlanList: $("#hourPlanList"),
  dayPlanList: $("#dayPlanList"),
  recallAdviceBox: $("#recallAdviceBox"),
  scienceMethodBox: $("#scienceMethodBox"),
  memoryPalaceHeading: $("#memoryPalaceHeading"),
  memoryPalaceBox: $("#memoryPalaceBox"),
  qualityCheckList: $("#qualityCheckList"),
  savedTopicList: $("#savedTopicList"),
  boardHeading: $("#boardHeading"),
  boardSubtitle: $("#boardSubtitle"),
  boardStatus: $("#boardStatus"),
  seedBoardBtn: $("#seedBoardBtn"),
  noteBoardForm: $("#noteBoardForm"),
  boardNoteHeading: $("#boardNoteHeading"),
  noteTitleLabel: $("#noteTitleLabel"),
  noteTitleInput: $("#noteTitleInput"),
  noteBodyLabel: $("#noteBodyLabel"),
  noteBodyInput: $("#noteBodyInput"),
  noteTypeLabel: $("#noteTypeLabel"),
  noteTypeInput: $("#noteTypeInput"),
  addBoardNoteBtn: $("#addBoardNoteBtn"),
  connectionForm: $("#connectionForm"),
  boardLinkHeading: $("#boardLinkHeading"),
  connectionFromLabel: $("#connectionFromLabel"),
  connectionFromInput: $("#connectionFromInput"),
  connectionToLabel: $("#connectionToLabel"),
  connectionToInput: $("#connectionToInput"),
  connectionTypeLabel: $("#connectionTypeLabel"),
  connectionTypeInput: $("#connectionTypeInput"),
  addConnectionBtn: $("#addConnectionBtn"),
  boardScienceHeading: $("#boardScienceHeading"),
  boardScienceList: $("#boardScienceList"),
  boardMapHeading: $("#boardMapHeading"),
  boardMapSubtitle: $("#boardMapSubtitle"),
  boardSurface: $("#boardSurface"),
  boardConnectionsHeading: $("#boardConnectionsHeading"),
  boardConnections: $("#boardConnections"),
  reasoningHeading: $("#reasoningHeading"),
  reasoningSubtitle: $("#reasoningSubtitle"),
  reasoningEyebrow: $("#reasoningEyebrow"),
  reasoningTopicLabel: $("#reasoningTopicLabel"),
  reasoningTopicInput: $("#reasoningTopicInput"),
  reasoningSprintTitle: $("#reasoningSprintTitle"),
  reasoningSprintLead: $("#reasoningSprintLead"),
  reasoningPromptGrid: $("#reasoningPromptGrid"),
  reasoningOutputEyebrow: $("#reasoningOutputEyebrow"),
  reasoningOutputTitle: $("#reasoningOutputTitle"),
  reasoningOutputLead: $("#reasoningOutputLead"),
  reasoningNoteInput: $("#reasoningNoteInput"),
  reasoningQuestionsHeading: $("#reasoningQuestionsHeading"),
  reasoningQuestionsFlow: $("#reasoningQuestionsFlow"),
  reasoningEcologyHeading: $("#reasoningEcologyHeading"),
  reasoningEcologyFlow: $("#reasoningEcologyFlow"),
  reasoningEcologyStatus: $("#reasoningEcologyStatus"),
  reasoningEcologyCoach: $("#reasoningEcologyCoach"),
  newReasoningBtn: $("#newReasoningBtn"),
  saveReasoningBtn: $("#saveReasoningBtn"),
  reasoningStatus: $("#reasoningStatus"),
  reasoningSavedList: $("#reasoningSavedList"),
  diaryHeading: $("#diaryHeading"),
  diarySubtitle: $("#diarySubtitle"),
  diarySaveBtn: $("#diarySaveBtn"),
  diaryDateLabel: $("#diaryDateLabel"),
  diaryAdaptiveLabel: $("#diaryAdaptiveLabel"),
  diaryLead: $("#diaryLead"),
  diaryContextHeading: $("#diaryContextHeading"),
  diaryContextList: $("#diaryContextList"),
  diaryPromptIntro: $("#diaryPromptIntro"),
  diaryPromptList: $("#diaryPromptList"),
  diaryOutputEyebrow: $("#diaryOutputEyebrow"),
  diaryTitleLabel: $("#diaryTitleLabel"),
  diaryTitleInput: $("#diaryTitleInput"),
  diaryStatus: $("#diaryStatus"),
  diaryResetDraftBtn: $("#diaryResetDraftBtn"),
  diaryEntryList: $("#diaryEntryList"),
  cardForm: $("#cardForm"),
  questionInput: $("#questionInput"),
  answerInput: $("#answerInput"),
  contextInput: $("#contextInput"),
  tagInput: $("#tagInput"),
  typeInput: $("#typeInput"),
  difficultyInput: $("#difficultyInput"),
  cardCoachStatus: $("#cardCoachStatus"),
  cardCoachList: $("#cardCoachList"),
  submitCardBtn: $("#submitCardBtn"),
  reviewStatus: $("#reviewStatus"),
  reviewQuestion: $("#reviewQuestion"),
  timerEyebrow: $("#timerEyebrow"),
  timerDisplay: $("#timerDisplay"),
  timerMode: $("#timerMode"),
  timerPresetLabel: $("#timerPresetLabel"),
  timerPresetInput: $("#timerPresetInput"),
  timerStartBtn: $("#timerStartBtn"),
  timerPauseBtn: $("#timerPauseBtn"),
  timerResetBtn: $("#timerResetBtn"),
  studyGuideEyebrow: $("#studyGuideEyebrow"),
  studyGuideHeading: $("#studyGuideHeading"),
  studyGuideStatus: $("#studyGuideStatus"),
  studyGuideList: $("#studyGuideList"),
  studyFlowSections: $("#studyFlowSections"),
  confidenceLabel: $("#confidenceLabel"),
  confidenceInput: $("#confidenceInput"),
  recallInput: $("#recallInput"),
  revealBtn: $("#revealBtn"),
  answerBox: $("#answerBox"),
  reviewAnswer: $("#reviewAnswer"),
  reviewContext: $("#reviewContext"),
  ratingRow: $("#ratingRow"),
  reviewDebrief: $("#reviewDebrief"),
  reviewQuickLinks: $("#reviewQuickLinks"),
  reviewStrategyStatus: $("#reviewStrategyStatus"),
  reviewStrategyActions: $("#reviewStrategyActions"),
  startReviewBtn: $("#startReviewBtn"),
  generateDailyBtn: $("#generateDailyBtn"),
  dailyChallengeTitle: $("#dailyChallengeTitle"),
  dailyChallengeStatus: $("#dailyChallengeStatus"),
  dailyChallengeList: $("#dailyChallengeList"),
  anxietyHeading: $("#anxietyHeading"),
  anxietySubtitle: $("#anxietySubtitle"),
  anxietySafetyHeading: $("#anxietySafetyHeading"),
  anxietySafetyText: $("#anxietySafetyText"),
  anxietyNowEyebrow: $("#anxietyNowEyebrow"),
  anxietyNowTitle: $("#anxietyNowTitle"),
  anxietyNowLead: $("#anxietyNowLead"),
  anxietyModeButtons: $("#anxietyModeButtons"),
  anxietyDistressLabel: $("#anxietyDistressLabel"),
  anxietyDistressInput: $("#anxietyDistressInput"),
  anxietyFactsLabel: $("#anxietyFactsLabel"),
  anxietyFactsInput: $("#anxietyFactsInput"),
  groundingPlanBtn: $("#groundingPlanBtn"),
  groundingOutputHeading: $("#groundingOutputHeading"),
  groundingOutput: $("#groundingOutput"),
  thoughtRecordEyebrow: $("#thoughtRecordEyebrow"),
  thoughtRecordTitle: $("#thoughtRecordTitle"),
  thoughtRecordLead: $("#thoughtRecordLead"),
  anxietyTriggerLabel: $("#anxietyTriggerLabel"),
  anxietyTriggerInput: $("#anxietyTriggerInput"),
  anxietyThoughtLabel: $("#anxietyThoughtLabel"),
  anxietyThoughtInput: $("#anxietyThoughtInput"),
  anxietyEvidenceForLabel: $("#anxietyEvidenceForLabel"),
  anxietyEvidenceForInput: $("#anxietyEvidenceForInput"),
  anxietyEvidenceAgainstLabel: $("#anxietyEvidenceAgainstLabel"),
  anxietyEvidenceAgainstInput: $("#anxietyEvidenceAgainstInput"),
  anxietyBalancedLabel: $("#anxietyBalancedLabel"),
  anxietyBalancedInput: $("#anxietyBalancedInput"),
  anxietyNextActionLabel: $("#anxietyNextActionLabel"),
  anxietyNextActionInput: $("#anxietyNextActionInput"),
  ocdPlanHeading: $("#ocdPlanHeading"),
  ocdPlanLead: $("#ocdPlanLead"),
  ocdTriggerLabel: $("#ocdTriggerLabel"),
  ocdTriggerInput: $("#ocdTriggerInput"),
  ocdCompulsionLabel: $("#ocdCompulsionLabel"),
  ocdCompulsionInput: $("#ocdCompulsionInput"),
  ocdDelayLabel: $("#ocdDelayLabel"),
  ocdDelayValueLabel: $("#ocdDelayValueLabel"),
  ocdDelayValueInput: $("#ocdDelayValueInput"),
  ocdDelayUnitLabel: $("#ocdDelayUnitLabel"),
  ocdDelayUnitInput: $("#ocdDelayUnitInput"),
  ocdDelaySummary: $("#ocdDelaySummary"),
  ocdUncertaintyLabel: $("#ocdUncertaintyLabel"),
  ocdUncertaintyInput: $("#ocdUncertaintyInput"),
  ocdSafeActionLabel: $("#ocdSafeActionLabel"),
  ocdSafeActionInput: $("#ocdSafeActionInput"),
  ocdTimerEyebrow: $("#ocdTimerEyebrow"),
  ocdTimerDisplay: $("#ocdTimerDisplay"),
  ocdTimerLead: $("#ocdTimerLead"),
  ocdTimerStartBtn: $("#ocdTimerStartBtn"),
  ocdTimerPauseBtn: $("#ocdTimerPauseBtn"),
  ocdTimerResetBtn: $("#ocdTimerResetBtn"),
  ocdPlanBtn: $("#ocdPlanBtn"),
  ocdPlanOutputHeading: $("#ocdPlanOutputHeading"),
  ocdPlanOutput: $("#ocdPlanOutput"),
  anxietyAlternativeHeading: $("#anxietyAlternativeHeading"),
  anxietyAlternativeLead: $("#anxietyAlternativeLead"),
  anxietyAlternativeList: $("#anxietyAlternativeList"),
  anxietyNeuroHeading: $("#anxietyNeuroHeading"),
  anxietyNeuroList: $("#anxietyNeuroList"),
  anxietyCheckInShell: $("#anxietyCheckInShell"),
  anxietyAdaptiveShell: $("#anxietyAdaptiveShell"),
  anxietyAbcShell: $("#anxietyAbcShell"),
  anxietyDistortionShell: $("#anxietyDistortionShell"),
  anxietyDetectiveShell: $("#anxietyDetectiveShell"),
  anxietyResetShell: $("#anxietyResetShell"),
  anxietyMicroShell: $("#anxietyMicroShell"),
  anxietyHabitHeading: $("#anxietyHabitHeading"),
  anxietyHabitLead: $("#anxietyHabitLead"),
  anxietyHabitPrevBtn: $("#anxietyHabitPrevBtn"),
  anxietyHabitNextBtn: $("#anxietyHabitNextBtn"),
  anxietyHabitMonthLabel: $("#anxietyHabitMonthLabel"),
  anxietyHabitStreakLabel: $("#anxietyHabitStreakLabel"),
  anxietyHabitStreakValue: $("#anxietyHabitStreakValue"),
  anxietyHabitCalendar: $("#anxietyHabitCalendar"),
  anxietyHabitDateLabel: $("#anxietyHabitDateLabel"),
  anxietyHabitDateInput: $("#anxietyHabitDateInput"),
  anxietyHabitResultLabel: $("#anxietyHabitResultLabel"),
  anxietyHabitResultInput: $("#anxietyHabitResultInput"),
  anxietyHabitNoteLabel: $("#anxietyHabitNoteLabel"),
  anxietyHabitNoteInput: $("#anxietyHabitNoteInput"),
  anxietyHabitSaveBtn: $("#anxietyHabitSaveBtn"),
  anxietyHabitStatus: $("#anxietyHabitStatus"),
  anxietyLogHeading: $("#anxietyLogHeading"),
  anxietyLogLead: $("#anxietyLogLead"),
  anxietyLogDateLabel: $("#anxietyLogDateLabel"),
  anxietyLogDateInput: $("#anxietyLogDateInput"),
  anxietyLogPerceivedLabel: $("#anxietyLogPerceivedLabel"),
  anxietyLogPerceivedInput: $("#anxietyLogPerceivedInput"),
  anxietyLogSituationLabel: $("#anxietyLogSituationLabel"),
  anxietyLogSituationInput: $("#anxietyLogSituationInput"),
  anxietyLogDistortionLabel: $("#anxietyLogDistortionLabel"),
  anxietyLogDistortionInput: $("#anxietyLogDistortionInput"),
  anxietyLogPostLabel: $("#anxietyLogPostLabel"),
  anxietyLogPostInput: $("#anxietyLogPostInput"),
  anxietyLogRationalizationLabel: $("#anxietyLogRationalizationLabel"),
  anxietyLogRationalizationInput: $("#anxietyLogRationalizationInput"),
  anxietyLogSaveBtn: $("#anxietyLogSaveBtn"),
  anxietyLogStatus: $("#anxietyLogStatus"),
  anxietyLogList: $("#anxietyLogList"),
  anxietyIdentityShell: $("#anxietyIdentityShell"),
  anxietyGratitudeShell: $("#anxietyGratitudeShell"),
  anxietyProgressShell: $("#anxietyProgressShell"),
  anxietySettingsShell: $("#anxietySettingsShell"),
  challengeText: $("#challengeText"),
  applicationList: $("#applicationList"),
  applicationInput: $("#applicationInput"),
  applicationCoachStatus: $("#applicationCoachStatus"),
  applicationCoachList: $("#applicationCoachList"),
  applicationStatus: $("#applicationStatus"),
  saveApplicationBtn: $("#saveApplicationBtn"),
  analyticsSummary: $("#analyticsSummary"),
  analyticsGuideHeading: $("#analyticsGuideHeading"),
  analyticsGuideList: $("#analyticsGuideList"),
  analyticsActionHeading: $("#analyticsActionHeading"),
  analyticsActionList: $("#analyticsActionList"),
  analyticsTopicHeading: $("#analyticsTopicHeading"),
  analyticsTopicInsight: $("#analyticsTopicInsight"),
  stabilityChart: $("#stabilityChart"),
  reviewChart: $("#reviewChart"),
  loadChart: $("#loadChart"),
  coverageChart: $("#coverageChart"),
  storeHeading: $("#storeHeading"),
  storeSubtitle: $("#storeSubtitle"),
  ownerAccessBadge: $("#ownerAccessBadge"),
  titleEyebrow: $("#titleEyebrow"),
  storeTitleSuggestion: $("#storeTitleSuggestion"),
  storePitch: $("#storePitch"),
  marketHeading: $("#marketHeading"),
  marketInsightList: $("#marketInsightList"),
  freeHeading: $("#freeHeading"),
  freeTierList: $("#freeTierList"),
  premiumHeading: $("#premiumHeading"),
  premiumTierList: $("#premiumTierList"),
  quickHeading: $("#quickHeading"),
  quickUseList: $("#quickUseList"),
  widgetHeading: $("#widgetHeading"),
  widgetPreviewTopic: $("#widgetPreviewTopic"),
  widgetPreviewLevel: $("#widgetPreviewLevel"),
  widgetPreviewTrack: $("#widgetPreviewTrack"),
  widgetPreviewQuest: $("#widgetPreviewQuest"),
  widgetFeatureList: $("#widgetFeatureList"),
  domainArchiveHeading: $("#domainArchiveHeading"),
  domainArchiveSubtitle: $("#domainArchiveSubtitle"),
  domainList: $("#domainList"),
  cardArchiveHeading: $("#cardArchiveHeading"),
  cardArchiveSubtitle: $("#cardArchiveSubtitle"),
  searchInput: $("#searchInput"),
  cardList: $("#cardList")
};

const TEXT = {
  it: {
    appTitle: "Atlas Recall",
    eyebrow: "Sistema scientifico di apprendimento",
    exportData: "Esporta dati",
    importData: "Importa dati",
    resetAll: "Cancella tutto",
    exportShort: "Esporta",
    importShort: "Importa",
    resetShort: "Reset",
    tutorialShort: "Guida",
    language: "Lingua",
    tutorial: {
      eyebrow: "Guida rapida",
      title: "Come orientarti nell'app",
      subtitle: "Una guida rapida, sezione per sezione, per usare l'app come supporto reale per mente, memoria e studio.",
      close: "Inizia",
      steps: [
        ["Percorso", "Qui scrivi l'argomento, scegli obiettivo, tempo e quantità di studio. Il sistema lo classifica in un macro-argomento e costruisce piramide, piano, domande, applicazioni e supporti."],
        ["Mappa tema", "Qui raccogli note, evidenze, contrasti, applicazioni e domande sull'argomento attivo. Collegare le note migliora comprensione, organizzazione e richiamo."],
        ["Idee libere", "Qui alleni il ragionamento rapido: il sistema comprime un tema libero in domande brevi per generare idee, decisioni e sintesi utili in poco tempo."],
        ["Diario", "Qui salvi ogni giorno idee, pattern, intuizioni e prove reali. Le domande si adattano al percorso attivo e al tuo stato mentale."],
        ["Schede", "Qui crei o modifichi flashcard personali. Usa domande atomiche, risposte essenziali e un contesto reale per aumentare richiamo e trasferimento."],
        ["Ripasso", "Qui fai active recall. Prima recuperi dalla memoria, poi riveli la risposta, valuti la sicurezza e lasci che il sistema aggiorni l'intervallo."],
        ["Oggi", "Qui trovi le priorità giornaliere. Mescolano richiamo, applicazione e controllo finale in base alle scadenze e al piano attivo."],
        ["Uso reale", "Qui trasformi la memoria in competenza. Devi scrivere decisioni, casi studio ed esercizi pratici prima di salire davvero di livello."],
        ["Rientro", "Qui trovi supporti guidati per rientrare ai fatti, rallentare il loop ansioso e usare strumenti ispirati a CBT ed ERP senza trasformarli in rassicurazione ripetuta."],
        ["Progressi", "Qui controlli stabilità, carico futuro, andamento dei ripassi e copertura dei domini. Serve per capire dove il sistema sta reggendo e dove no."],
        ["Archivio", "Qui rivedi argomenti, domini e schede salvate. È l'archivio da cui riaprire il lavoro senza perdere il filo."],
        ["Metodo", "Segui sempre questa sequenza: orientamento, richiamo, controllo, palazzo della memoria, applicazione e correzione. L'app è pensata per accompagnarti, non per lasciarti solo."]
      ]
    },
    lore: {
      eyebrow: "Sistema guidato",
      title: "Un solo strumento per capire, memorizzare e applicare qualsiasi argomento.",
      subtitle: "Inserisci un tema di studio e il sistema costruisce un percorso chiaro: struttura, domande, ripassi, applicazioni e verifica finale.",
      signalEmpty: "Inizia scegliendo un nome utente e una modalità di studio.",
      signalNamed: "{name}, il tuo sistema di studio è attivo: genera un piano, studia, applica e verifica.",
      inventory: "Stato rapido",
      emptyInventory: "I dati di apprendimento compariranno qui appena crei il primo argomento.",
      items: "{n} attivi",
      guideEyebrow: "Come si usa",
      guideSteps: [
        "Scegli nome e modalità di studio.",
        "Scrivi un argomento e genera il piano.",
        "Crea schede, note e connessioni.",
        "Segui ripassi, applicazioni e verifica finale."
      ]
    },
    profile: {
      eyebrow: "Profilo",
      unnamed: "Scegli il tuo nome utente",
      named: "Bentornato, {name}",
      subtitle: "Personalizza l’esperienza: il sistema userà il tuo nome e la tua modalità di studio per adattare ritmo e profondità.",
      saved: "Profilo salvato.",
      username: "Nome utente",
      usernamePlaceholder: "Es. NovaRecall",
      journey: "Modalità di studio",
      save: "Salva profilo",
      journeys: {
        balanced: "Standard",
        speedrunner: "Intensiva",
        scholar: "Approfondita",
        warrior: "Pratica"
      },
      journeyDescriptions: {
        balanced: "ritmo stabile, richiamo e applicazione distribuiti",
        speedrunner: "sessioni brevi, selezione rapida dei contenuti essenziali",
        scholar: "più rigore su fonti, strutture e collegamenti",
        warrior: "più spazio per esercizi, casi e trasferimento pratico"
      }
    },
    dashboard: ["fase media", "ripassi urgenti", "flashcard totali", "stabilità memoria"],
    dailyDock: {
      eyebrow: "Uso quotidiano",
      title: "Rientra subito nel punto giusto",
      empty: "Crea il primo percorso, poi qui troverai il passo più utile da fare ogni giorno.",
      due: "Hai ripassi urgenti: conviene iniziare da lì per non perdere stabilità.",
      capture: "Hai poco materiale attivo: crea o rafforza alcune schede essenziali.",
      apply: "La memoria c'è: adesso conviene usarla in una prova pratica.",
      study: "Il sistema è in ordine: fai uno sprint breve di richiamo e mantieni il ritmo.",
      resume: "Riprendi tema",
      today: "Vai a Oggi",
      studyBtn: "Vai a Ripasso",
      captureBtn: "Nuova scheda",
      calmBtn: "Reset mente"
    },
    tabs: {
      planner: "Percorso",
      board: "Mappa tema",
      reasoning: "Idee libere",
      diary: "Diario",
      capture: "Schede",
      review: "Ripasso",
      repetitions: "Oggi",
      anxiety: "Rientro",
      apply: "Uso reale",
      analytics: "Progressi",
      store: "Struttura",
      library: "Archivio"
    },
    tabHints: {
      planner: "crea il piano",
      board: "mappa del tema",
      reasoning: "idee indipendenti",
      diary: "scrivi e chiarisci",
      capture: "scrivi domande",
      review: "richiama e valuta",
      repetitions: "priorità del giorno",
      anxiety: "torna ai fatti",
      apply: "applica davvero",
      analytics: "leggi andamento",
      store: "assetto app",
      library: "riapri materiali"
    },
    menuGuide: "Flusso principale: Percorso, Schede, Ripasso, Oggi, Uso reale. Supporti: Mappa tema, Idee libere, Diario, Rientro, Progressi, Archivio.",
    anxiety: {
      title: "Rientro a terra",
      subtitle: "Uno spazio guidato per razionalizzare, rallentare e scegliere una risposta utile nei picchi di ansia e nel loop dell'OCD.",
      safetyHeading: "Nota importante",
      safetyText: "Questa sezione si ispira a strumenti CBT ed ERP e serve come supporto pratico. Non sostituisce terapia, medico o emergenza. Se senti rischio immediato per te o per altri, o sintomi fisici acuti, cerca aiuto urgente.",
      nowEyebrow: "Stato adesso",
      nowTitle: "Riconosci cosa sta succedendo",
      nowLead: "Dare un nome al pattern riduce confusione e ti riporta al processo.",
      distress: "Intensità percepita",
      facts: "Fatti osservabili adesso",
      factsPlaceholder: "Cosa so con certezza adesso? Dove sono? Cosa vedo? Cosa sta davvero accadendo nel presente?",
      groundingButton: "Genera rientro a terra",
      groundingHeading: "Rientro a terra",
      groundingPlaceholder: "Compila i campi e genera una risposta sobria, concreta e utilizzabile nel momento.",
      thoughtEyebrow: "Pensiero e realtà",
      thoughtTitle: "Scheda cognitiva rapida",
      thoughtLead: "Separare trigger, previsione temuta, prove e risposta equilibrata aiuta a ridurre la fusione con il pensiero.",
      trigger: "Trigger o situazione",
      triggerPlaceholder: "Cosa ha acceso il loop o il crollo ansioso?",
      thought: "Pensiero automatico",
      thoughtPlaceholder: "Qual è il pensiero catastrofico o ossessivo che sta spingendo?",
      evidenceFor: "Cosa sembra confermarlo",
      evidenceForPlaceholder: "Quali segnali ti fanno pensare che sia vero?",
      evidenceAgainst: "Cosa lo ridimensiona",
      evidenceAgainstPlaceholder: "Quali fatti concreti lo mettono in dubbio o lo ridimensionano?",
      balanced: "Risposta più equilibrata",
      balancedPlaceholder: "Una risposta più realistica, sobria e non rassicuratoria.",
      nextAction: "Prossima azione utile",
      nextActionPlaceholder: "Qual è il prossimo passo concreto, sicuro e piccolo?",
      ocdHeading: "Piano OCD: non alimentare il rituale",
      ocdLead: "Riconosci ossessione, compulsione e risposta ERP minima senza trasformare l'app in una rassicurazione ripetuta.",
      ocdTrigger: "Ossessione o dubbio",
      ocdTriggerPlaceholder: "Qual è il dubbio, la paura o l'immagine che insiste?",
      ocdCompulsion: "Compulsione o ricerca di rassicurazione",
      ocdCompulsionPlaceholder: "Cosa senti l'urgenza di fare per abbassare subito l'ansia?",
      ocdDelay: "Finestra di resistenza",
      ocdUncertainty: "Frase di tolleranza all'incertezza",
      ocdUncertaintyPlaceholder: "Es. Posso non risolvere questo dubbio adesso e lasciare che l'ansia faccia il suo corso.",
      ocdSafeAction: "Azione sicura per i prossimi minuti",
      ocdSafeActionPlaceholder: "Es. resto seduto, respiro, continuo il compito, bevo acqua, riprendo il punto precedente.",
      ocdButton: "Aggiorna piano OCD",
      ocdOutputHeading: "Risposta consigliata del momento",
      ocdOutputPlaceholder: "Qui apparirà un piano breve per tollerare l'incertezza e non seguire subito il rituale.",
      alternativeHeading: "Attività alternative ai rituali",
      alternativeLead: "Una lista di azioni brevi, neutrali e non rassicuratorie per attraversare l'urgenza senza eseguire la compulsione.",
      neuroHeading: "Perché possono aiutare",
      neuroItems: [
        "Se non esegui il rituale e resti nel momento, dai al cervello una nuova esperienza: l'urgenza può salire e poi scendere senza compulsione.",
        "Azioni brevi e orientate al presente riducono il dirottamento attentivo verso il loop e riaprono controllo esecutivo e orientamento.",
        "Meglio attività neutrali o coerenti con il compito reale: se diventano una rassicurazione travestita, rischiano di alimentare il ciclo."
      ],
      timerEyebrow: "Dilazione della risposta",
      timerLead: "Usa il timer per rimandare il rituale e osservare il picco senza agire subito.",
      timerValue: "Durata",
      timerUnit: "Unità",
      timerSummary: "Dilazione attuale: {duration}.",
      timerStart: "Avvia timer",
      timerPause: "Pausa",
      timerReset: "Reset",
      timerUnits: {
        minutes: "Minuti",
        hours: "Ore",
        days: "Giorni",
        weeks: "Settimane"
      },
      habitHeading: "Calendario abitudini",
      habitLead: "Segna i giorni in cui non hai compulsato, annota come ti senti e osserva la continuità nel tempo.",
      habitStreak: "Serie attuale",
      habitDate: "Giorno selezionato",
      habitResult: "Esito del giorno",
      habitNote: "Nota su come mi sento e perché",
      habitPlaceholder: "Che giornata è stata? Cosa ha aiutato? Dove hai retto meglio o peggio?",
      habitSave: "Salva giornata",
      habitSaved: "Giornata aggiornata: {date}.",
      habitStatuses: {
        unset: "Non segnato",
        clear: "Nessuna compulsione",
        partial: "Compulsione ridotta / rimandata",
        compulsed: "Ho compulsato"
      },
      streakDays: "{n} giorni",
      logHeading: "Schema razionalizzante",
      logLead: "Registra l'episodio in modo sobrio: situazione, distorsione, risposta razionale e differenza prima/dopo.",
      logDate: "Data e ora",
      logPerceived: "Ansia percepita",
      logSituation: "Situazione",
      logSituationPlaceholder: "Cosa è successo, dove eri, cosa ha acceso il dubbio o il picco?",
      logDistortion: "Distorsione cognitiva",
      logRationalization: "Razionalizzazione",
      logRationalizationPlaceholder: "Qual è la lettura più sobria, concreta e meno fusa con il pensiero?",
      logPost: "Ansia post-razionalizzazione",
      logSave: "Salva schema",
      logSaved: "Schema salvato.",
      logEmpty: "Nessun episodio registrato. Salva il primo schema per creare uno storico utile.",
      distortions: {
        catastrophizing: "Catastrofizzazione",
        allOrNothing: "Pensiero tutto o nulla",
        overestimation: "Sovrastima del rischio",
        intoleranceUncertainty: "Intolleranza all'incertezza",
        emotionalReasoning: "Ragionamento emotivo",
        personalization: "Personalizzazione",
        mindReading: "Lettura della mente"
      },
      logMeta: "{date} · ansia {before}/10 -> {after}/10"
      ,
      modes: {
        spike: "Picco ansioso",
        obsession: "Ossessione",
        compulsion: "Urge di compulsione",
        reassurance: "Ricerca di rassicurazione",
        derealization: "Confusione / distacco"
      }
    },
    planner: {
      title: "Genera un piano di apprendimento",
      subtitle: "L'argomento viene classificato in un macro-insieme. Il sistema costruisce una piramide adattata, una progressione in 5 livelli e un percorso operativo chiaro.",
      topic: "Argomento",
      topicPlaceholder: "Es. anatomia funzionale, Python, diritto tributario, fotografia...",
      goal: "Obiettivo",
      minutes: "Tempo al giorno",
      horizon: "Orizzonte",
      totalHours: "Tempo totale",
      volume: "Quantità di materiale",
      domain: "Macro-insieme",
      create: "Genera piano",
      activePlan: "Piano attivo",
      seedCards: "Genera schede iniziali",
      sequence: "Sequenza operativa",
      deliverables: "Output da produrre",
      hourlyPlan: "Roadmap a ore",
      calendar: "Roadmap giornaliera",
      activeRecall: "Richiamo attivo consigliato",
      method: "Fondamento scientifico",
      memoryPalace: "Palazzo della memoria",
      quality: "Controlli di padronanza",
      reportHeading: "Resoconto dell'argomento",
      macroHeading: "Macro-insiemi e piramidi",
      noTopic: "Genera un piano per vedere il resoconto adattivo.",
      saved: "Domini e sotto-argomenti salvati",
      savedSubtitle: "Ogni dominio raccoglie argomenti, livelli, errori, scenari e storico."
    },
    board: {
      title: "Mappa del tema",
      subtitle: "Usa note e connessioni per trasformare l'argomento attivo in una rete mentale chiara, utile per capire, ricordare e applicare.",
      seed: "Genera ancore",
      noteHeading: "Nuova nota",
      noteTitle: "Titolo",
      noteTitlePlaceholder: "Es. Variabile chiave, tesi centrale, passaggio critico...",
      noteBody: "Contenuto",
      noteBodyPlaceholder: "Scrivi il concetto, il dubbio, il nesso o l'idea che vuoi fissare.",
      noteType: "Tipo di nota",
      addNote: "Aggiungi nota",
      linkHeading: "Crea connessione",
      linkFrom: "Da nota",
      linkTo: "A nota",
      linkType: "Tipo di collegamento",
      addConnection: "Collega",
      scienceHeading: "Perché funziona",
      scienceList: [
        "Le connessioni tra idee aumentano elaborazione profonda e recupero successivo.",
        "Le note esternalizzano il carico cognitivo e rendono visibili i nessi reali.",
        "I collegamenti causali, di contrasto e di applicazione generano comprensione più stabile."
      ],
      mapHeading: "Mappa del tema",
      mapSubtitle: "Le note vengono raggruppate sull'argomento attivo e collegate per creare una struttura riutilizzabile.",
      connectionsHeading: "Connessioni e spunti",
      noTopic: "Questa sezione lavora sull'argomento attivo. Crea o apri prima un percorso.",
      emptyNotes: "Non ci sono ancora note. Genera ancore o aggiungi la prima nota.",
      emptyConnections: "Nessuna connessione ancora. Collega due note per trasformare il tabellone in una rete di idee.",
      needTwoNotes: "Servono almeno due note diverse per creare una connessione.",
      sameNote: "Scegli due note diverse.",
      linkedCount: "collegamenti",
      ideaPrompt: "Spunto consigliato",
      connectionHint: "Collega queste note per rafforzare comprensione, richiamo e trasferimento.",
      noConnectionOption: "Aggiungi prima una nota",
      deleteNote: "Elimina nota",
      deleteConnection: "Rimuovi collegamento",
      activeTopic: "Argomento attivo",
      activeTopicEmpty: "Nessun argomento attivo",
      statusNoTopic: "Apri o crea un percorso e poi torna qui: la mappa si collegherà a quel tema.",
      statusSummary: "{topic} · {notes} note · {links} collegamenti",
      noteSaved: "Nota salvata nella mappa del tema.",
      noteDeleted: "Nota eliminata dalla mappa del tema.",
      linksSaved: "Collegamento creato.",
      linkDeleted: "Collegamento rimosso.",
      seedReady: "Ancore generate per iniziare più rapidamente.",
      focusPlanner: "Apri Percorso",
      focusNote: "Scrivi la prima nota",
      noteTypes: {
        concept: "Concetto",
        evidence: "Evidenza",
        contrast: "Contrasto",
        application: "Applicazione",
        question: "Domanda"
      },
      relationTypes: {
        cause: "Causa",
        contrast: "Contrasto",
        example: "Esempio",
        sequence: "Sequenza",
        application: "Applicazione"
      }
    },
    reasoning: {
      title: "Ragionamento rapido",
      subtitle: "Usa uno spazio libero per comprimere un tema, generare idee e costruire decisioni utili in poco tempo.",
      eyebrow: "Sprint cognitivo",
      topicLabel: "Tema libero dello sprint",
      topicPlaceholder: "Es. idea business, dubbio personale, decisione difficile, concetto da chiarire...",
      outputEyebrow: "Insight operativo",
      outputTitle: "Scrivi il tuo ragionamento",
      outputLead: "Sintetizza idea, decisione o intuizione in modo breve, chiaro e utilizzabile.",
      save: "Salva insight",
      regenerate: "Nuovo sprint",
      placeholder: "Tesi rapida, struttura minima, vincolo, decisione, verifica.",
      emptyTitle: "Scrivi un tema per iniziare",
      emptyLead: "Il sistema proporrà un set rapido di domande e angoli utili per pensare meglio in poco tempo, anche senza argomento attivo.",
      saved: "Insight salvato nello spazio Idee.",
      tipPrefix: "Uso consigliato",
      savedListTitle: "Insight recenti"
    },
    diary: {
      title: "Diario adattivo",
      subtitle: "Una pagina quotidiana per raccogliere idee, pattern mentali, collegamenti con il percorso attivo e prove reali da testare.",
      lead: "Scrivi poco ma bene: osserva, chiarisci, collega, sperimenta.",
      contextHeading: "Contesto letto oggi",
      promptIntro: "Le domande cambiano in base al tuo stato attuale e all'argomento che stai seguendo.",
      outputEyebrow: "Pagina del giorno",
      titleLabel: "Titolo della pagina",
      titlePlaceholder: "Es. Idea del giorno, punto di svolta, dubbio da chiarire...",
      save: "Salva giornata",
      reset: "Pulisci bozza",
      saved: "Pagina del giorno salvata.",
      empty: "Qui compariranno le pagine salvate, così le idee quotidiane non si perdono.",
      recent: "Pagine recenti",
      openPath: "Apri Percorso",
      openCalm: "Apri Rientro",
      todayTag: "Oggi",
      adaptiveTag: "Direzione adattiva"
    },
    review: {
      title: "Sessione di richiamo attivo",
      subtitle: "Ogni risposta aggiorna intervallo, stato della scheda e avanzamento del livello.",
      start: "Avvia sessione",
      timerEyebrow: "Pomodoro di studio",
      timerModeFocus: "Focus attivo",
      timerModeShort: "Pausa breve",
      timerModeLong: "Pausa lunga",
      timerPreset: "Durata focus",
      timerStart: "Avvia",
      timerPause: "Pausa",
      timerReset: "Reset",
      timerSkip: "Salta fase",
      timerAuto: "Il timer segue la sessione di studio e scandisce focus, recupero e pausa.",
      guideEyebrow: "Guida attiva",
      guideTitle: "Guida di studio",
      guideStatus: "L'app ti accompagna passo passo: focus, richiamo, controllo, applicazione, correzione.",
      idleStatus: "Nessuna sessione avviata.",
      idleQuestion: "Genera un piano o crea flashcard per iniziare.",
      noDueStatus: "Nessuna scheda urgente al momento.",
      noDueQuestion: "Puoi creare nuove schede o completare un'attività di applicazione.",
      emptyAllStatus: "Nessuna flashcard disponibile.",
      emptyAllQuestion: "Crea qualche scheda e poi torna qui per un ripasso completo.",
      emptyWeakStatus: "Nessuna scheda fragile da recuperare.",
      emptyWeakQuestion: "La memoria regge bene: puoi continuare con il ripasso normale o creare nuove schede.",
      doneStatus: "Sessione completata.",
      doneQuestion: "Il richiamo di oggi è chiuso.",
      modeTitles: {
        due: "Ripassi urgenti",
        all: "Ripasso completo",
        weak: "Rinforzo memoria"
      },
      reveal: "Rivela risposta",
      remaining: "schede rimanenti",
      confidence: "Sicurezza percepita",
      confidenceOptions: { 1: "Bassa", 2: "Media", 3: "Alta" },
      context: "Contesto",
      noContext: "Aggiungi un contesto reale per aumentare il trasferimento.",
      ratings: { again: "Di nuovo", hard: "Difficile", good: "Buona", easy: "Facile" },
      placeholder: "Scrivi qui la risposta dalla memoria prima di rivelare."
    },
    repetitions: {
      title: "Priorità quotidiane",
      subtitle: "Ogni giorno il sistema genera ripassi, applicazioni e controlli in base alle scadenze reali.",
      button: "Genera priorità",
      heading: "Priorità di oggi",
      empty: "Genera un piano per creare le priorità quotidiane.",
      noTopic: "Serve almeno un argomento attivo.",
      generated: "Priorità generate per {topic}.",
      reward: "Ricompensa",
      xp: "XP",
      notePlaceholder: "Nota operativa, errore, riflessione o decisione...",
      done: "attività completate"
    },
    apply: {
      title: "Applicazione reale",
      subtitle: "Ogni livello richiede scenari reali, un caso studio e un esercizio pratico.",
      newChallenge: "Scegli prova",
      scenario: "Scenario attivo",
      openAction: "Apri scenario",
      activeAction: "Attivo",
      empty: "Le prove applicative compaiono quando crei un argomento.",
      application: "La tua risposta",
      placeholder: "Scrivi decisione, ragionamento, vincoli e segnale di correzione.",
      save: "Valida applicazione",
      writeFirst: "Scrivi una risposta prima di validare.",
      saved: "Applicazione salvata e validata.",
      failed: "Risposta salvata, ma ancora fragile: aggiungi più vincoli reali o segnali di verifica.",
      notEnough: "Servono almeno tre schede o concetti per creare un caso realistico."
    },
    analytics: {
      title: "Dati di apprendimento",
      subtitle: "Controlla fase per dominio, stabilità della memoria, errori, velocità di risposta e copertura reale.",
      guideTitle: "Come leggere questi dati",
      actionTitle: "Cosa fare adesso",
      topicTitle: "Lettura del tema attivo",
      noTopicInsight: "Apri o crea un argomento: qui apparirà una lettura pratica del tema attivo e di ciò che conviene stabilizzare per primo.",
      refresh: "Aggiorna",
      domainLevels: "Livello per dominio",
      domainLevelsText: "Mostra il livello piramidale medio raggiunto in ciascun macro-insieme.",
      reviewHistory: "Richiami ultimi 14 giorni",
      reviewHistoryText: "Misura costanza e interleaving reale.",
      upcomingLoad: "Carico futuro",
      upcomingLoadText: "Revisioni previste a 24h, 72h, 7g, 14g, 30g.",
      coverage: "Copertura di padronanza",
      coverageText: "Confronta concetti, flashcard, applicazioni validate e livelli sbloccati."
    },
    store: {
      title: "Setup rapido",
      subtitle: "Strumenti utili per usare, salvare e installare la build personale.",
      owner: "Build pronta all'uso",
      titleEyebrow: "Titolo consigliato",
      productTitle: "Atlas Recall",
      pitch: "Trasforma qualunque argomento in un percorso di apprendimento adattivo, con richiamo attivo, ripassi intelligenti e applicazione reale.",
      marketTitle: "Direzione 2026",
      freeTitle: "Uso immediato",
      premiumTitle: "Installazione diretta",
      quickTitle: "Packaging Android",
      widgetTitle: "Widget rapido",
      widgetQuest: "Prossima priorità: completa il primo ripasso utile.",
      market: [
        "Pattern forte: note e flashcard nello stesso flusso, così non separi comprensione e ripasso.",
        "Pattern forte: scheduling adattivo con memoria stabile come obiettivo e carico leggibile giorno per giorno.",
        "Pattern forte: progresso chiaro, review programmate e richiami su casi reali invece di sola rilettura.",
        "Differenziazione: macro-insiemi specifici, piramide adattata, ragionamento rapido, note connesse e applicazione reale."
      ],
      free: [
        "Apri l'app, scegli l'argomento e genera subito il percorso.",
        "Usa timer, guida, ragionamento rapido, ripassi e applicazioni nello stesso flusso.",
        "Installa come web app o usa il wrapper Android già pronto."
      ],
      premium: [
        "Apri subito questa build personale dal file index.html.",
        "Installabile come web app dal browser supportato.",
        "Accesso pieno, senza blocchi a pagamento."
      ],
      quick: [
        "Wrapper Android già pronto nella cartella android-play-store-template.",
        "Manifest, widget e bridge WebView già collegati alla web app.",
        "Base adatta a test, installazione e pubblicazione futura."
      ],
      widget: [
        "Mostra livello, progresso del dominio e prossima priorità.",
        "Legge uno stato leggero della mappa, pronto per il bridge Android."
      ]
    },
    library: {
      title: "Domini e archivio",
      subtitle: "I macro-insiemi raccolgono argomenti, livelli e criticità.",
      domainTitle: "Domini e piani",
      domainSubtitle: "Ogni argomento viene salvato nel suo macro-insieme con fase, stabilità della memoria e avanzamento.",
      cardTitle: "Schede salvate",
      cardSubtitle: "Consulta domande, risposte e prossime revisioni da un unico archivio.",
      search: "Cerca per dominio o argomento...",
      empty: "Nessuna scheda trovata.",
      edit: "Modifica",
      delete: "Elimina"
    },
    finalBoss: {
      title: "Verifica finale",
      locked: "Sblocca la verifica finale completando almeno i primi 4 livelli e una prova applicativa valida.",
      ready: "Verifica finale pronta: unisci spiegazione, evidenza, errore e applicazione in una sola risposta.",
      defeated: "Verifica finale completata: l'argomento è stato consolidato.",
      prompt: "Sintetizza l'argomento in 10 righe, nomina la fonte più forte, correggi un errore tipico, applicalo a un caso reale e genera 3 domande future.",
      button: "Convalida sintesi",
      reward: "Esito: il dominio passa a padronanza avanzata."
    },
    misc: {
      today: "oggi",
      level: "Livello",
      retention: "Stabilità memoria",
      errors: "Errori",
      speed: "Velocità",
      open: "Apri",
      cards: "Flashcard",
      applications: "Applicazioni",
      noDomains: "Nessun dominio creato.",
      confirmDeleteCard: "Vuoi eliminare questa scheda?",
      confirmReset: "Vuoi cancellare tutti i dati dell'app?",
      invalidImport: "Archivio non valido.",
      unknown: "n/d"
      ,
      dashboardActions: {
        due: "Apri i ripassi urgenti",
        cards: "Apri un ripasso completo delle flashcard",
        retention: "Apri il rinforzo memoria"
      }
    }
  },
  en: {
    appTitle: "Atlas Recall",
    eyebrow: "Scientific learning system",
    exportData: "Export data",
    importData: "Import data",
    resetAll: "Delete everything",
    exportShort: "Export",
    importShort: "Import",
    resetShort: "Reset",
    tutorialShort: "Guide",
    language: "Language",
    tutorial: {
      eyebrow: "Quick guide",
      title: "How to navigate the app",
      subtitle: "A full section-by-section guide so the app acts as real support for the mind, memory, and study.",
      close: "Start",
      steps: [
        ["Path", "Write the topic, choose goal, time, and study load. The system classifies it into a macro-topic and builds pyramid, plan, questions, applications, and memory supports."],
        ["Map", "Collect notes, evidence, contrasts, applications, and questions here. Connecting notes improves understanding, organization, and idea generation."],
        ["Ideas", "Train fast reasoning here: the system compresses the topic into short prompts that help you generate ideas, decisions, and usable synthesis quickly."],
        ["Cards", "Create or edit personal flashcards here. Use atomic prompts, essential answers, and a real context to improve retrieval and transfer."],
        ["Study", "This is where active recall happens. Retrieve first, reveal second, rate your confidence, and let the system update the interval."],
        ["Today", "Here you find daily priorities. They mix retrieval, application, and final checking based on due work and the active plan."],
        ["Practice", "This is where memory becomes competence. You write decisions, case studies, and practical drills before truly moving up levels."],
        ["Calm", "Use guided support to return to facts, slow anxiety loops, and apply CBT- and ERP-inspired tools without turning them into repeated reassurance."],
        ["Data", "Track stability, upcoming load, review history, and domain coverage. It shows where the system is holding and where it is not."],
        ["Archive", "Review saved topics, domains, and cards. This is the archive that lets you reopen work without losing continuity."],
        ["Method", "Always follow this sequence: orientation, retrieval, check, memory palace, application, and correction. The app is designed to accompany you, not leave you alone."]
      ]
    },
    lore: {
      eyebrow: "Guided system",
      title: "One tool to understand, memorize, and apply any topic.",
      subtitle: "Enter a topic and the system builds a clear path: structure, questions, reviews, applications, and a final validation.",
      signalEmpty: "Start by choosing a username and a study mode.",
      signalNamed: "{name}, your study system is active: build a plan, study, apply, and validate.",
      inventory: "Quick status",
      emptyInventory: "Learning data will appear here as soon as you create the first topic.",
      items: "{n} active",
      guideEyebrow: "How to use it",
      guideSteps: [
        "Choose your name and study mode.",
        "Enter a topic and generate the plan.",
        "Create cards, notes, and connections.",
        "Follow reviews, applications, and the final validation."
      ]
    },
    profile: {
      eyebrow: "Profile",
      unnamed: "Choose your username",
      named: "Welcome back, {name}",
      subtitle: "Customize the experience: the system uses your name and study mode to adapt pace and depth.",
      saved: "Profile saved.",
      username: "Username",
      usernamePlaceholder: "E.g. NovaRecall",
      journey: "Study mode",
      save: "Save profile",
      journeys: {
        balanced: "Standard",
        speedrunner: "Intensive",
        scholar: "Deep",
        warrior: "Practical"
      },
      journeyDescriptions: {
        balanced: "stable rhythm, distributed recall and application",
        speedrunner: "short sessions, faster selection of the essential material",
        scholar: "more weight on evidence, structure, and logic",
        warrior: "more room for exercises, cases, and practical transfer"
      }
    },
    dashboard: ["average phase", "urgent reviews", "total cards", "memory stability"],
    dailyDock: {
      eyebrow: "Daily use",
      title: "Jump back into the right place",
      empty: "Create the first path, then this area will show the most useful next step each day.",
      due: "You have urgent reviews: start there to protect stability.",
      capture: "You still have little active material: create or strengthen a few essential cards.",
      apply: "The memory base is there: now use it in a practical task.",
      study: "The system is in good shape: run a short retrieval sprint and keep the rhythm.",
      resume: "Resume topic",
      today: "Open Today",
      studyBtn: "Open Study",
      captureBtn: "New card",
      calmBtn: "Reset mind"
    },
    tabs: {
      planner: "Path",
      board: "Map",
      reasoning: "Ideas",
      capture: "Cards",
      review: "Study",
      repetitions: "Today",
      anxiety: "Calm",
      apply: "Practice",
      analytics: "Data",
      store: "Setup",
      library: "Archive"
    },
    tabHints: {
      planner: "build the plan",
      board: "connect concepts",
      reasoning: "think fast",
      capture: "write questions",
      review: "retrieve and rate",
      repetitions: "what to do today",
      anxiety: "return to facts",
      apply: "use it for real",
      analytics: "read progress",
      store: "configure",
      library: "reopen materials"
    },
    menuGuide: "Main flow: Path, Cards, Study, Today, Practice. Support tools: Map, Ideas, Calm, Data, Archive.",
    anxiety: {
      title: "Grounding",
      subtitle: "A guided space to slow down, rationalize, and choose a useful response during anxiety spikes and OCD loops.",
      safetyHeading: "Important note",
      safetyText: "This section uses CBT- and ERP-inspired tools as practical support. It does not replace therapy, medical care, or emergency help. If you feel at immediate risk or have acute physical symptoms, seek urgent help.",
      nowEyebrow: "What is happening now",
      nowTitle: "Name the pattern",
      nowLead: "Naming the pattern reduces confusion and brings you back to process.",
      distress: "Perceived intensity",
      facts: "Observable facts right now",
      factsPlaceholder: "What do I know for certain right now? Where am I? What do I see? What is actually happening in the present?",
      groundingButton: "Generate grounding plan",
      groundingHeading: "Grounding plan",
      groundingPlaceholder: "Fill the fields and generate a sober, concrete response you can use right now.",
      thoughtEyebrow: "Thought and reality",
      thoughtTitle: "Quick cognitive record",
      thoughtLead: "Separating trigger, feared prediction, evidence, and a balanced response helps reduce fusion with the thought.",
      trigger: "Trigger or situation",
      triggerPlaceholder: "What triggered the loop or the anxiety collapse?",
      thought: "Automatic thought",
      thoughtPlaceholder: "What catastrophic or obsessive thought is pushing right now?",
      evidenceFor: "What seems to support it",
      evidenceForPlaceholder: "Which signs make it feel true?",
      evidenceAgainst: "What reduces it",
      evidenceAgainstPlaceholder: "Which concrete facts challenge or reduce it?",
      balanced: "More balanced response",
      balancedPlaceholder: "A more realistic, sober, non-reassuring response.",
      nextAction: "Next useful action",
      nextActionPlaceholder: "What is the next concrete, safe, small step?",
      ocdHeading: "OCD plan: do not feed the ritual",
      ocdLead: "Recognize obsession, compulsion, and a minimal ERP response without turning the app into repeated reassurance.",
      ocdTrigger: "Obsession or doubt",
      ocdTriggerPlaceholder: "What doubt, fear, or image is insisting?",
      ocdCompulsion: "Compulsion or reassurance-seeking",
      ocdCompulsionPlaceholder: "What do you feel the urge to do to reduce anxiety immediately?",
      ocdDelay: "Response delay window",
      ocdUncertainty: "Uncertainty-tolerance statement",
      ocdUncertaintyPlaceholder: "E.g. I do not need to solve this doubt right now, and I can let the anxiety run its course.",
      ocdSafeAction: "Safe action for the next minutes",
      ocdSafeActionPlaceholder: "E.g. stay seated, breathe, continue the task, drink water, return to the previous step.",
      ocdButton: "Update OCD plan",
      ocdOutputHeading: "Recommended response right now",
      ocdOutputPlaceholder: "A short plan will appear here to tolerate uncertainty without following the ritual immediately.",
      alternativeHeading: "Alternative actions to rituals",
      alternativeLead: "A list of brief, neutral, non-reassuring actions to move through the urge without performing the compulsion.",
      neuroHeading: "Why they may help",
      neuroItems: [
        "When you do not perform the ritual and stay in the moment, you give the brain a new experience: the urge can rise and fall without the compulsion.",
        "Brief present-focused actions can reduce attentional capture by the loop and reopen executive control and orientation.",
        "Neutral or task-consistent actions work better than disguised reassurance; if the action becomes a safety behavior, it can feed the cycle."
      ],
      timerEyebrow: "Response delay",
      timerLead: "Use the timer to postpone the ritual and observe the spike without acting immediately.",
      timerValue: "Duration",
      timerUnit: "Unit",
      timerSummary: "Current delay: {duration}.",
      timerStart: "Start timer",
      timerPause: "Pause",
      timerReset: "Reset",
      timerUnits: {
        minutes: "Minutes",
        hours: "Hours",
        days: "Days",
        weeks: "Weeks"
      },
      habitHeading: "Habit calendar",
      habitLead: "Mark the days with no compulsion, add a note on how you feel, and observe continuity over time.",
      habitStreak: "Current streak",
      habitDate: "Selected day",
      habitResult: "Day result",
      habitNote: "Note on how I feel and why",
      habitPlaceholder: "What kind of day was it? What helped? Where did you hold better or worse?",
      habitSave: "Save day",
      habitSaved: "Day updated: {date}.",
      habitStatuses: {
        unset: "Not marked",
        clear: "No compulsion",
        partial: "Reduced / delayed compulsion",
        compulsed: "I did compulse"
      },
      streakDays: "{n} days",
      logHeading: "Rationalization record",
      logLead: "Record the episode in a sober way: situation, distortion, rational response, and before/after difference.",
      logDate: "Date and time",
      logPerceived: "Perceived anxiety",
      logSituation: "Situation",
      logSituationPlaceholder: "What happened, where were you, and what triggered the doubt or spike?",
      logDistortion: "Cognitive distortion",
      logRationalization: "Rationalization",
      logRationalizationPlaceholder: "What is the more sober, concrete, less fused reading of this moment?",
      logPost: "Post-rationalization anxiety",
      logSave: "Save record",
      logSaved: "Record saved.",
      logEmpty: "No episodes saved yet. Save the first record to build a useful history.",
      distortions: {
        catastrophizing: "Catastrophizing",
        allOrNothing: "All-or-nothing thinking",
        overestimation: "Risk overestimation",
        intoleranceUncertainty: "Intolerance of uncertainty",
        emotionalReasoning: "Emotional reasoning",
        personalization: "Personalization",
        mindReading: "Mind reading"
      },
      logMeta: "{date} · anxiety {before}/10 -> {after}/10",
      modes: {
        spike: "Anxiety spike",
        obsession: "Obsession",
        compulsion: "Compulsion urge",
        reassurance: "Reassurance seeking",
        derealization: "Confusion / detachment"
      }
    },
    planner: {
      title: "Generate a learning plan",
      subtitle: "The topic is classified into a macro-set. The system builds an adapted pyramid, a 5-level progression, and a clear operational path.",
      topic: "Topic",
      topicPlaceholder: "E.g. functional anatomy, Python, tax law, photography...",
      goal: "Goal",
      minutes: "Time per day",
      horizon: "Horizon",
      totalHours: "Total time",
      volume: "Amount of material",
      domain: "Macro-set",
      create: "Generate plan",
      activePlan: "Active plan",
      seedCards: "Generate starter cards",
      sequence: "Operational sequence",
      deliverables: "Required outputs",
      hourlyPlan: "Hourly roadmap",
      calendar: "Daily roadmap",
      activeRecall: "Recommended active recall",
      method: "Scientific foundation",
      memoryPalace: "Memory palace",
      quality: "Mastery checks",
      reportHeading: "Topic report",
      macroHeading: "Macro-sets and pyramids",
      noTopic: "Generate a plan to see the adaptive report.",
      saved: "Saved domains and subtopics",
      savedSubtitle: "Each domain stores topics, levels, errors, scenarios, and history."
    },
    board: {
      title: "Idea board",
      subtitle: "Use notes and connections to turn a topic into a clear mental network that supports understanding, memory, and idea generation.",
      seed: "Generate anchors",
      noteHeading: "New note",
      noteTitle: "Title",
      noteTitlePlaceholder: "E.g. key variable, central thesis, critical step...",
      noteBody: "Content",
      noteBodyPlaceholder: "Write the concept, doubt, link, or idea you want to preserve.",
      noteType: "Note type",
      addNote: "Add note",
      linkHeading: "Create connection",
      linkFrom: "From note",
      linkTo: "To note",
      linkType: "Connection type",
      addConnection: "Connect",
      scienceHeading: "Why it works",
      scienceList: [
        "Connections between ideas increase deeper processing and later retrieval.",
        "Notes externalize cognitive load and make meaningful relationships visible.",
        "Causal, contrastive, and application links build more stable understanding."
      ],
      mapHeading: "Board map",
      mapSubtitle: "Notes are grouped by topic and linked to create a reusable structure.",
      connectionsHeading: "Connections and prompts",
      noTopic: "Generate a plan first, then the idea map will attach itself to the active topic.",
      emptyNotes: "No notes yet. Generate anchors or add the first note.",
      emptyConnections: "No connections yet. Link two notes to turn the board into an idea network.",
      needTwoNotes: "You need at least two different notes to create a connection.",
      sameNote: "Choose two different notes.",
      linkedCount: "links",
      ideaPrompt: "Suggested prompt",
      connectionHint: "Connect these notes to strengthen understanding, retrieval, and transfer.",
      noConnectionOption: "Add a note first",
      deleteNote: "Delete note",
      deleteConnection: "Remove connection",
      noteTypes: {
        concept: "Concept",
        evidence: "Evidence",
        contrast: "Contrast",
        application: "Application",
        question: "Question"
      },
      relationTypes: {
        cause: "Cause",
        contrast: "Contrast",
        example: "Example",
        sequence: "Sequence",
        application: "Application"
      }
    },
    reasoning: {
      title: "Fast reasoning",
      subtitle: "Use a free workspace to compress a theme, generate ideas, and build usable decisions in less time.",
      eyebrow: "Cognitive sprint",
      topicLabel: "Free sprint theme",
      topicPlaceholder: "E.g. business idea, personal doubt, difficult decision, concept to clarify...",
      outputEyebrow: "Operational insight",
      outputTitle: "Write your reasoning",
      outputLead: "Condense your idea, decision, or intuition into something brief, clear, and usable.",
      save: "Save insight",
      regenerate: "New sprint",
      placeholder: "Fast thesis, minimum structure, constraint, decision, verification.",
      emptyTitle: "Write a theme to begin",
      emptyLead: "The system will propose a quick set of prompts and angles to help you think better in less time, even without an active topic.",
      saved: "Insight saved in the Ideas workspace.",
      tipPrefix: "Recommended use",
      savedListTitle: "Recent insights"
    },
    review: {
      title: "Active recall session",
      subtitle: "Every answer updates interval, card state, and mastery progression.",
      start: "Start session",
      timerEyebrow: "Study pomodoro",
      timerModeFocus: "Active focus",
      timerModeShort: "Short break",
      timerModeLong: "Long break",
      timerPreset: "Focus length",
      timerStart: "Start",
      timerPause: "Pause",
      timerReset: "Reset",
      timerSkip: "Skip phase",
      timerAuto: "The timer follows the study session and paces focus, retrieval, and breaks.",
      guideEyebrow: "Active guide",
      guideTitle: "Study guide",
      guideStatus: "The app walks you step by step: focus, retrieval, check, application, correction.",
      idleStatus: "No session started.",
      idleQuestion: "Generate a plan or create flashcards to begin.",
      noDueStatus: "No urgent cards right now.",
      noDueQuestion: "You can create new cards or complete an application task.",
      emptyAllStatus: "No flashcards available.",
      emptyAllQuestion: "Create a few cards, then come back here for a full review.",
      emptyWeakStatus: "No fragile cards to recover.",
      emptyWeakQuestion: "Memory is holding well: you can continue with normal review or create new cards.",
      doneStatus: "Session completed.",
      doneQuestion: "Today's retrieval is done.",
      modeTitles: {
        due: "Urgent reviews",
        all: "Full review",
        weak: "Memory strengthening"
      },
      reveal: "Reveal answer",
      remaining: "cards remaining",
      confidence: "Perceived confidence",
      confidenceOptions: { 1: "Low", 2: "Medium", 3: "High" },
      context: "Context",
      noContext: "Add a real context to improve transfer.",
      ratings: { again: "Again", hard: "Hard", good: "Good", easy: "Easy" },
      placeholder: "Write the answer from memory before revealing."
    },
    repetitions: {
      title: "Daily priorities",
      subtitle: "Each day the system generates reviews, applications, and checks based on the real schedule.",
      button: "Generate priorities",
      heading: "Today's priorities",
      empty: "Generate a plan to create daily priorities.",
      noTopic: "At least one active topic is required.",
      generated: "Priorities generated for {topic}.",
      reward: "Reward",
      xp: "XP",
      notePlaceholder: "Operational note, error, reflection, or decision...",
      done: "tasks completed"
    },
    apply: {
      title: "Real-world application",
      subtitle: "Every level requires real scenarios, one case study, and one practical exercise.",
      newChallenge: "Choose task",
      scenario: "Active scenario",
      openAction: "Open scenario",
      activeAction: "Active",
      empty: "Application tasks appear when you create a topic.",
      application: "Your answer",
      placeholder: "Write decision, reasoning, constraints, and correction signal.",
      save: "Validate application",
      writeFirst: "Write an answer before validating.",
      saved: "Application saved and validated.",
      failed: "Application saved, but still fragile: add more constraints or verification signals.",
      notEnough: "At least three cards or concepts are needed for a realistic case."
    },
    analytics: {
      title: "Learning data",
      subtitle: "Track domain levels, retention, weak spots, response speed, and real coverage.",
      guideTitle: "How to read these data",
      actionTitle: "What to do now",
      topicTitle: "Active topic reading",
      noTopicInsight: "Open or create a topic: a practical reading of the active topic and what should be stabilized first will appear here.",
      refresh: "Refresh",
      domainLevels: "Level by domain",
      domainLevelsText: "Shows the average pyramid level reached in each macro-set.",
      reviewHistory: "Retrieval in the last 14 days",
      reviewHistoryText: "Measures consistency and real interleaving.",
      upcomingLoad: "Upcoming load",
      upcomingLoadText: "Scheduled reviews at 24h, 72h, 7d, 14d, 30d.",
      coverage: "Mastery coverage",
      coverageText: "Compares concepts, flashcards, validated applications, and unlocked levels."
    },
    store: {
      title: "Quick setup",
      subtitle: "Useful tools to use, save, and install the personal build.",
      owner: "Build ready to use",
      titleEyebrow: "Recommended title",
      productTitle: "Atlas Recall",
      pitch: "Turn any topic into an adaptive learning path with active recall, smart reviews, and real-world application.",
      marketTitle: "2026 direction",
      freeTitle: "Immediate use",
      premiumTitle: "Direct install",
      quickTitle: "Android packaging",
      widgetTitle: "Rapid widget",
      widgetQuest: "Next priority: complete the first useful review.",
      market: [
        "Strong pattern: notes and flashcards in one flow, so understanding and review are not split apart.",
        "Strong pattern: adaptive scheduling with retention targets and readable day-by-day workload.",
        "Strong pattern: clear progress, scheduled reviews, and practice on real cases instead of passive rereading.",
        "Differentiation: specific macro-sets, adapted pyramid, fast reasoning, connected notes, and real application."
      ],
      free: [
        "Open the app, choose the topic, and generate the path right away.",
        "Use timer, guide, fast reasoning, reviews, and applications in one flow.",
        "Install as a web app or use the ready Android wrapper."
      ],
      premium: [
        "Open this personal build directly from index.html.",
        "Installable as a web app in supported browsers.",
        "Full access, with no paid lock."
      ],
      quick: [
        "Android wrapper already prepared in android-play-store-template.",
        "Manifest, widget, and WebView bridge already connected to the web app.",
        "Base ready for testing, installation, and future publishing."
      ],
      widget: [
        "Shows level, domain progress, and next priority.",
        "Uses a lightweight map state, ready for the Android bridge."
      ]
    },
    library: {
      title: "Domains and archive",
      subtitle: "Macro-sets collect topics, levels, and weak points.",
      domainTitle: "Domains and plans",
      domainSubtitle: "Each topic is stored inside its macro-set with level, retention, and progress.",
      cardTitle: "Saved cards",
      cardSubtitle: "Browse prompts, answers, and next reviews from one archive.",
      search: "Search by domain or topic...",
      empty: "No cards found.",
      edit: "Edit",
      delete: "Delete"
    },
    finalBoss: {
      title: "Final validation",
      locked: "Unlock the final validation by completing at least the first 4 levels and one valid application task.",
      ready: "Final validation ready: combine explanation, evidence, error, and application in one answer.",
      defeated: "Final validation completed: the topic has been consolidated.",
      prompt: "Summarize the topic in 10 lines, name the strongest source, correct one common error, apply it to a real case, and generate 3 future questions.",
      button: "Validate summary",
      reward: "Outcome: the domain moves to advanced mastery."
    },
    misc: {
      today: "today",
      level: "Level",
      retention: "Memory stability",
      errors: "Errors",
      speed: "Speed",
      open: "Open",
      cards: "Cards",
      applications: "Applications",
      noDomains: "No domains created yet.",
      confirmDeleteCard: "Delete this card?",
      confirmReset: "Delete all app data?",
      invalidImport: "Invalid archive.",
      unknown: "n/a"
      ,
      dashboardActions: {
        due: "Open urgent reviews",
        cards: "Open a full flashcard review",
        retention: "Open memory strengthening"
      }
    }
  }
};

const MASTERY_LEVELS = [
  { value: 1, key: "foundation", title: { it: "Base", en: "Foundation" } },
  { value: 2, key: "structure", title: { it: "Struttura", en: "Structure" } },
  { value: 3, key: "mastery", title: { it: "Padronanza", en: "Mastery" } },
  { value: 4, key: "real-use", title: { it: "Uso reale", en: "Real use" } },
  { value: 5, key: "autonomy", title: { it: "Autonomia", en: "Autonomy" } }
];

const MACRO_SETS = {
  empirical: {
    label: { it: "Scienze empiriche", en: "Empirical sciences" },
    summary: {
      it: "Usa evidenze, meccanismi, dati osservabili e confronto tra ipotesi.",
      en: "Uses evidence, mechanisms, observable data, and hypothesis comparison."
    },
    families: {
      it: ["meccanismi", "evidenze", "misurazione", "variabili", "causalità"],
      en: ["mechanisms", "evidence", "measurement", "variables", "causality"]
    },
    pyramid: {
      it: [
        "Meta-analisi, linee guida, revisioni sistematiche",
        "Studi sperimentali controllati",
        "Studi osservazionali e dati longitudinali",
        "Casi, esempi tecnici, esperimenti locali",
        "Manuali, schemi, spiegazioni introduttive"
      ],
      en: [
        "Meta-analyses, guidelines, systematic reviews",
        "Controlled experimental studies",
        "Observational and longitudinal data",
        "Cases, technical examples, local experiments",
        "Textbooks, diagrams, introductory explanations"
      ]
    },
    keywords: ["biologia", "chimica", "fisica", "anatomia", "fisiologia", "nutrizione", "scienza", "sport science", "ecologia", "psicologia"],
    recallMode: "concept-grid"
  },
  procedural: {
    label: { it: "Procedure, codice e matematica", en: "Procedures, code, and math" },
    summary: {
      it: "Conta la sequenza corretta di passaggi, la verifica dell'output e la generalizzazione.",
      en: "Correct step order, output verification, and generalization matter most."
    },
    families: {
      it: ["algoritmi", "debug", "regole", "trasformazioni", "controlli"],
      en: ["algorithms", "debugging", "rules", "transformations", "checks"]
    },
    pyramid: {
      it: [
        "Specifiche formali, standard, test verificati",
        "Problemi svolti con spiegazione del metodo",
        "Esercizi guidati e variazioni",
        "Snippet, pattern, euristiche locali",
        "Sintesi, appunti rapidi, scorciatoie mnemoniche"
      ],
      en: [
        "Formal specifications, standards, verified tests",
        "Worked problems with method explanation",
        "Guided exercises and variations",
        "Snippets, patterns, local heuristics",
        "Summaries, quick notes, memory shortcuts"
      ]
    },
    keywords: ["python", "javascript", "java", "sql", "matematica", "algebra", "analisi", "coding", "programmazione", "excel", "statistica"],
    recallMode: "problem-first"
  },
  visual: {
    label: { it: "Visuale e spaziale", en: "Visual and spatial" },
    summary: {
      it: "La padronanza nasce da ricostruzione, orientamento, etichette e relazioni spaziali.",
      en: "Mastery comes from reconstruction, orientation, labels, and spatial relations."
    },
    families: {
      it: ["mappe", "forme", "relazioni", "parti", "orientamento"],
      en: ["maps", "shapes", "relations", "parts", "orientation"]
    },
    pyramid: {
      it: [
        "Mappe complete, tavole affidabili, modelli di riferimento",
        "Diagrammi etichettati e annotati",
        "Ricostruzioni guidate da memoria",
        "Confronto tra varianti e viste",
        "Bozze, schizzi, mnemoniche visive"
      ],
      en: [
        "Complete maps, reliable plates, reference models",
        "Labeled and annotated diagrams",
        "Guided reconstructions from memory",
        "Comparison across variants and views",
        "Drafts, sketches, visual mnemonics"
      ]
    },
    keywords: ["fotografia", "design", "geografia", "mappe", "architettura", "disegno", "spaziale", "visuale"],
    recallMode: "blank-map"
  },
  language: {
    label: { it: "Lingue e comunicazione", en: "Languages and communication" },
    summary: {
      it: "Si consolida producendo, trasformando e riusando la struttura in contesti vari.",
      en: "It consolidates through production, transformation, and reuse across contexts."
    },
    families: {
      it: ["lessico", "strutture", "uso", "errori", "produzione"],
      en: ["vocabulary", "structures", "usage", "errors", "production"]
    },
    pyramid: {
      it: [
        "Uso reale corretto, corpus, esempi autentici",
        "Dialoghi e frasi modello con feedback",
        "Cloze, trasformazioni, produzione guidata",
        "Liste e pattern di recupero",
        "Glossari e mnemoniche base"
      ],
      en: [
        "Correct real usage, corpora, authentic examples",
        "Dialogs and model sentences with feedback",
        "Cloze tasks, transformations, guided production",
        "Lists and recall patterns",
        "Glossaries and basic mnemonics"
      ]
    },
    keywords: ["inglese", "francese", "spagnolo", "tedesco", "lingua", "grammar", "vocabulary", "pronuncia"],
    recallMode: "production"
  },
  applied: {
    label: { it: "Decisione applicata", en: "Applied decision-making" },
    summary: {
      it: "Serve sapere quale regola usare, in quale contesto, con quale segnale di correzione.",
      en: "You must know which rule to use, in which context, and with which correction signal."
    },
    families: {
      it: ["casi", "regole", "vincoli", "decisioni", "feedback"],
      en: ["cases", "rules", "constraints", "decisions", "feedback"]
    },
    pyramid: {
      it: [
        "Linee guida, standard, precedenti forti",
        "Casi comparati con motivazione",
        "Simulazioni strutturate",
        "Checklist e alberi decisionali",
        "Riassunti operativi e promemoria"
      ],
      en: [
        "Guidelines, standards, strong precedents",
        "Compared cases with justification",
        "Structured simulations",
        "Checklists and decision trees",
        "Operational summaries and reminders"
      ]
    },
    keywords: ["diritto", "business", "medicina", "finanza", "management", "marketing", "clinica", "strategia"],
    recallMode: "case-decision"
  },
  humanities: {
    label: { it: "Scienze umane", en: "Humanities" },
    summary: {
      it: "La padronanza richiede tesi, nessi, confronto di interpretazioni e confutazione.",
      en: "Mastery requires thesis building, links, comparative interpretation, and refutation."
    },
    families: {
      it: ["tesi", "contesto", "contrasto", "fonti", "interpretazioni"],
      en: ["thesis", "context", "contrast", "sources", "interpretations"]
    },
    pyramid: {
      it: [
        "Fonti primarie e letture critiche",
        "Saggi e interpretazioni robuste",
        "Confronti e mappe causali",
        "Sintesi ragionate e lezioni",
        "Cronologie e appunti base"
      ],
      en: [
        "Primary sources and critical readings",
        "Strong essays and interpretations",
        "Comparisons and causal maps",
        "Reasoned summaries and lectures",
        "Timelines and base notes"
      ]
    },
    keywords: ["storia", "filosofia", "letteratura", "sociologia", "antropologia", "umanistiche"],
    recallMode: "argument-chain"
  },
  performance: {
    label: { it: "Performance e abilità", en: "Performance and skills" },
    summary: {
      it: "Conta collegare cue, esecuzione, feedback e correzione in condizioni realistiche.",
      en: "You must link cues, execution, feedback, and correction under realistic conditions."
    },
    families: {
      it: ["cue", "esecuzione", "feedback", "ritmo", "correzione"],
      en: ["cues", "execution", "feedback", "rhythm", "correction"]
    },
    pyramid: {
      it: [
        "Dati di performance, protocolli validati",
        "Drill con feedback misurabile",
        "Simulazioni sotto vincoli",
        "Sequenze guidate e cue singoli",
        "Promemoria e focus essenziali"
      ],
      en: [
        "Performance data, validated protocols",
        "Drills with measurable feedback",
        "Simulations under constraints",
        "Guided sequences and single cues",
        "Reminders and essential focus"
      ]
    },
    keywords: ["sport", "allenamento", "musica", "danza", "public speaking", "prestazione", "tecnica"],
    recallMode: "simulation-cue"
  }
};

const DEFAULT_STATE = {
  settings: {
    lang: "it",
    username: "",
    journey: "balanced",
    tutorialSeen: true
  },
  domains: [],
  topics: [],
  boardNotes: [],
  boardLinks: [],
  reasoningWorkspace: {
    topic: "",
    variantIndex: 0,
    note: "",
    structureDraft: {
      core: "",
      tension: "",
      options: "",
      decision: "",
      firstStep: ""
    },
    ecologyDraft: {
      context: "",
      constraint: "",
      proof: "",
      friction: "",
      applicability: ""
    },
    lastGeneratedAt: "",
    lastSavedAt: "",
    savedInsights: []
  },
  journal: {
    draft: {
      date: todayKey(),
      title: "",
      observation: "",
      mind: "",
      idea: "",
      link: "",
      experiment: "",
      close: ""
    },
    entries: []
  },
  eisenhower: {
    draft: {
      title: "",
      importance: 4,
      urgency: 3,
      note: ""
    },
    tasks: []
  },
  cards: [],
  applications: [],
  sessions: [],
  dailyMissions: [],
  inventory: [],
  studyTimer: {
    mode: "focus",
    running: false,
    focusMinutes: 25,
    remainingSeconds: 1500,
    cycleCount: 0,
    lastTickAt: null
  },
  anxietySupport: {
    mode: "spike",
    distress: 6,
    checkIn: {
      mood: 6,
      energy: 5,
      anxiety: 6,
      presence: 4,
      situation: "",
      lastUpdatedAt: ""
    },
    checkInHistory: [],
    facts: "",
    trigger: "",
    thought: "",
    evidenceFor: "",
    evidenceAgainst: "",
    balancedThought: "",
    nextAction: "",
    ocdTrigger: "",
    ocdCompulsion: "",
    ocdDelayMinutes: 5,
    ocdDelayValue: 5,
    ocdDelayUnit: "minutes",
    ocdUncertainty: "",
    ocdSafeAction: "",
    groundingOutput: "",
    ocdPlanOutput: "",
    delayRunning: false,
    delayRemainingSeconds: 300,
    delayLastTickAt: null,
    selectedAlternativeKey: "",
    abcDraft: {
      dateTime: localDateTimeValue(),
      event: "",
      place: "",
      people: "",
      timeContext: "",
      thought: "",
      bodyEmotion: "",
      alternative: "",
      action: "",
      distortion: "intoleranceUncertainty"
    },
    abcEntries: [],
    selectedDistortionKey: "intoleranceUncertainty",
    detectiveNote: "",
    resetTool: {
      protocolKey: "ars-movens",
      durationMinutes: 5,
      running: false,
      remainingSeconds: 300,
      lastTickAt: null,
      startIntensity: 6,
      endIntensity: 4
    },
    resetHistory: [],
    microActionHistory: [],
    identityLines: [
      "Io non devo vincere ogni pensiero. Devo allenare la risposta.",
      "La mia mente può proporre paura; io posso scegliere direzione.",
      "Sono una persona che torna al corpo, ai valori e all'azione.",
      "La mia missione è più grande del rumore mentale.",
      "Ogni reset è una ripetizione della nuova identità."
    ],
    gratitudeDraft: {
      grateful1: "",
      grateful2: "",
      grateful3: "",
      didWell: "",
      faced: "",
      compassion: "",
      tomorrow: ""
    },
    gratitudeEntries: [],
    personalSettings: {
      toolName: "Atlas Reset",
      triggers: "Pensieri serali, paura di stare male, bisogno di certezza assoluta",
      routines: "Routine serale protettiva, reset nel corpo, ABC breve",
      criticalWindow: "sera",
      sensitivePlaces: "casa, ambienti tranquilli",
      helpfulActivities: "allenamento, camminata, mobilità, musica, danza",
      theme: "ember",
      mode: "dark"
    },
    habitCalendarMonth: todayKey().slice(0, 7),
    selectedHabitDate: todayKey(),
    habitEntries: [],
    habitStatusMessage: "",
    rationalizationDraft: {
      dateTime: "",
      perceivedAnxiety: 6,
      situation: "",
      distortion: "catastrophizing",
      rationalization: "",
      postAnxiety: 4
    },
    rationalizationEntries: [],
    logStatusMessage: ""
  },
  activeTopicId: null,
  editingCardId: null
};

let state = structuredClone(DEFAULT_STATE);
let reviewQueue = [];
let reviewQueueMode = "due";
let activeReviewCardId = null;
let currentApplicationId = null;
let currentQuestionStartedAt = 0;
let dbHandle = null;
let timerIntervalId = null;
let reviewAnswerRevealed = false;
let lastReviewDebrief = "";
let boardFeedbackMessage = "";
let diaryFeedbackMessage = "";
let reviewReturnContext = null;
let activeWorkspaceTab = "planner";
let anxietyTimerIntervalId = null;
let anxietyResetTimerIntervalId = null;

void init();

async function init() {
  dbHandle = await openDatabase();
  state = await loadState();
  activeWorkspaceTab = chooseStartupTab();
  hydrateTimerState();
  hydrateAnxietyTimerState();
  hydrateAnxietyResetState();
  bindEvents();
  applyLanguage();
  ensureDailyMissions();
  renderAll();
}

function lang() {
  return "it";
}

function t() {
  return TEXT[lang()];
}

function chooseStartupTab() {
  if (!state.topics.length) return "planner";
  if (dueCards().length > 0) return "repetitions";
  if (state.cards.length > 0) return "review";
  return "planner";
}

function uid(prefix = "id") {
  if (window.crypto?.randomUUID) return `${prefix}-${window.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function todayKey() {
  return nowIso().slice(0, 10);
}

function localDateTimeValue(dateInput = new Date()) {
  const date = new Date(dateInput);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

function anxietyDelaySeconds(value, unit) {
  const amount = Math.max(1, Number(value || 1));
  const map = { minutes: 60, hours: 3600, days: 86400, weeks: 604800 };
  return amount * (map[unit] || 60);
}

function anxietyDelayLabel(value, unit) {
  const amount = Math.max(1, Number(value || 1));
  if (lang() === "en") {
    const units = {
      minutes: amount === 1 ? "minute" : "minutes",
      hours: amount === 1 ? "hour" : "hours",
      days: amount === 1 ? "day" : "days",
      weeks: amount === 1 ? "week" : "weeks"
    };
    return `${amount} ${units[unit] || units.minutes}`;
  }
  const units = {
    minutes: amount === 1 ? "minuto" : "minuti",
    hours: amount === 1 ? "ora" : "ore",
    days: amount === 1 ? "giorno" : "giorni",
    weeks: amount === 1 ? "settimana" : "settimane"
  };
  return `${amount} ${units[unit] || units.minutes}`;
}

function formatAnxietyTimer(seconds) {
  const total = Math.max(0, Number(seconds || 0));
  const weeks = Math.floor(total / 604800);
  const days = Math.floor((total % 604800) / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (weeks > 0) return lang() === "en" ? `${weeks}w ${days}d ${hours}h ${minutes}m` : `${weeks}sett ${days}g ${hours}h ${minutes}m`;
  if (days > 0) return `${days}${lang() === "en" ? "d" : "g"} ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
  return formatTimer(total);
}

function shiftMonthAnchor(monthAnchor, offset) {
  const [year, month] = String(monthAnchor || todayKey().slice(0, 7)).split("-").map(Number);
  const shifted = new Date(year, (month || 1) - 1 + offset, 1);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}`;
}

function formatHabitMonth(monthAnchor) {
  const [year, month] = String(monthAnchor || todayKey().slice(0, 7)).split("-").map(Number);
  const date = new Date(year, (month || 1) - 1, 1);
  return new Intl.DateTimeFormat(lang() === "en" ? "en-US" : "it-IT", { month: "long", year: "numeric" }).format(date);
}

function weekdayLabels() {
  return lang() === "en"
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
}

function timerDurationSeconds(mode = state.studyTimer?.mode || "focus") {
  if (mode === "longBreak") return 15 * 60;
  if (mode === "shortBreak") return 5 * 60;
  return Math.max(15, Number(state.studyTimer?.focusMinutes || currentTopic()?.dailyMinutes || 25)) * 60;
}

function hydrateTimerState() {
  state.studyTimer = normalizeStudyTimer(state.studyTimer, state.topics);
  if (state.studyTimer.running) {
    const drift = state.studyTimer.lastTickAt ? Math.floor((Date.now() - new Date(state.studyTimer.lastTickAt).getTime()) / 1000) : 0;
    if (drift > 0) {
      state.studyTimer.remainingSeconds = Math.max(1, state.studyTimer.remainingSeconds - drift);
      state.studyTimer.lastTickAt = nowIso();
    }
    startTimerLoop();
  }
}

function hydrateAnxietyTimerState() {
  state.anxietySupport = normalizeAnxietySupport(state.anxietySupport);
  if (!state.anxietySupport.delayRunning) return;
  const drift = state.anxietySupport.delayLastTickAt
    ? Math.floor((Date.now() - new Date(state.anxietySupport.delayLastTickAt).getTime()) / 1000)
    : 0;
  if (drift > 0) {
    state.anxietySupport.delayRemainingSeconds = Math.max(0, state.anxietySupport.delayRemainingSeconds - drift);
  }
  if (state.anxietySupport.delayRemainingSeconds <= 0) {
    state.anxietySupport.delayRunning = false;
    state.anxietySupport.delayRemainingSeconds = anxietyDelaySeconds(state.anxietySupport.ocdDelayValue, state.anxietySupport.ocdDelayUnit);
  } else {
    startAnxietyTimerLoop();
  }
  state.anxietySupport.delayLastTickAt = nowIso();
}

function hydrateAnxietyResetState() {
  state.anxietySupport = normalizeAnxietySupport(state.anxietySupport);
  if (!state.anxietySupport.resetTool.running) return;
  const drift = state.anxietySupport.resetTool.lastTickAt
    ? Math.floor((Date.now() - new Date(state.anxietySupport.resetTool.lastTickAt).getTime()) / 1000)
    : 0;
  if (drift > 0) {
    state.anxietySupport.resetTool.remainingSeconds = Math.max(0, state.anxietySupport.resetTool.remainingSeconds - drift);
  }
  if (state.anxietySupport.resetTool.remainingSeconds <= 0) {
    state.anxietySupport.resetTool.running = false;
    state.anxietySupport.resetTool.remainingSeconds = state.anxietySupport.resetTool.durationMinutes * 60;
  } else {
    startAnxietyResetLoop();
  }
  state.anxietySupport.resetTool.lastTickAt = nowIso();
}

function safeClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createEntity(overrides = {}) {
  return {
    id: uid("entity"),
    status: "nuovo",
    errorHistory: [],
    createdAt: nowIso(),
    updatedAt: nowIso(),
    ...overrides
  };
}

async function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readDbState() {
  return new Promise((resolve, reject) => {
    const tx = dbHandle.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get("root");
    request.onsuccess = () => resolve(request.result?.payload || null);
    request.onerror = () => reject(request.error);
  });
}

async function writeDbState(payload, options = {}) {
  return new Promise((resolve, reject) => {
    const tx = dbHandle.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const request = store.put({ id: "root", payload });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function loadState() {
  const dbState = await readDbState();
  if (dbState) return normalizeState(dbState);
  const legacy = loadLegacyState();
  const normalized = normalizeState(legacy || DEFAULT_STATE);
  await writeDbState(normalized, { stampCloud: false, scheduleCloud: false });
  return normalized;
}

function loadLegacyState() {
  for (const key of LEGACY_KEYS) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      if (parsed) return migrateLegacyState(parsed);
    } catch {
      return null;
    }
  }
  return null;
}

function migrateLegacyState(legacy) {
  const base = safeClone(DEFAULT_STATE);
  base.settings.lang = legacy.settings?.lang === "en" ? "en" : "it";
  base.settings.username = legacy.settings?.username || "";
  base.settings.journey = legacy.settings?.journey || "balanced";
  const importedTopics = [];
  const importedCards = [];
  if (Array.isArray(legacy.plans)) {
    legacy.plans.forEach((plan) => {
      const macroKey = detectMacroSet(plan.topic || "argomento", plan.domain || "auto");
      const topic = buildTopicFromInput({
        title: plan.topic || "Argomento",
        goal: normalizeLegacyGoal(plan.goal),
        minutes: Number(plan.minutes || 25),
        days: Number(plan.days || 14),
        totalHours: Number(plan.totalHours || 2),
        volume: normalizeLegacyVolume(plan.volume),
        selectedMacro: macroKey
      }, false);
      importedTopics.push(topic);
    });
  }
  if (Array.isArray(legacy.cards)) {
    legacy.cards.forEach((card) => {
      const topic = importedTopics.find((item) => item.slug === slugify(card.tag || item?.title || ""));
      importedCards.push(createCardEntity({
        topicId: topic?.id || null,
        domainId: topic?.domainId || null,
        prompt: card.question || "",
        answer: card.answer || "",
        context: card.context || "",
        type: normalizeLegacyType(card.type),
        difficulty: Number(card.difficulty || 2),
        dueAt: card.dueAt || nowIso(),
        intervalHours: Number(card.intervalHours || 0),
        intervalIndex: inferIntervalIndex(Number(card.intervalHours || 0)),
        confidence: 2,
        reviewCount: Number(card.reviews || 0),
        lapseCount: Number(card.lapses || 0),
        status: mapLegacyCardStatus(card)
      }));
    });
  }
  base.topics = importedTopics;
  base.cards = importedCards;
  base.domains = hydrateDomains(importedTopics, importedCards);
  base.activeTopicId = importedTopics[0]?.id || null;
  return base;
}

function normalizeState(raw) {
  const next = safeClone(DEFAULT_STATE);
  next.settings = {
    ...next.settings,
    ...raw.settings,
    lang: raw.settings?.lang === "en" ? "en" : "it",
    journey: raw.settings?.journey || "balanced",
    tutorialSeen: Boolean(raw.settings?.tutorialSeen)
  };
  next.domains = Array.isArray(raw.domains) ? raw.domains.map(normalizeDomain) : [];
  next.topics = Array.isArray(raw.topics) ? raw.topics.map(normalizeTopic) : [];
  next.boardNotes = Array.isArray(raw.boardNotes) ? raw.boardNotes.map(normalizeBoardNote) : [];
  next.boardLinks = Array.isArray(raw.boardLinks) ? raw.boardLinks.map(normalizeBoardLink) : [];
  next.reasoningWorkspace = normalizeReasoningWorkspace(raw.reasoningWorkspace);
  next.journal = normalizeJournal(raw.journal);
  next.eisenhower = normalizeEisenhowerMatrix(raw.eisenhower);
  next.cards = Array.isArray(raw.cards) ? raw.cards.map(normalizeCard) : [];
  next.applications = Array.isArray(raw.applications) ? raw.applications.map(normalizeApplication) : [];
  next.sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
  next.dailyMissions = Array.isArray(raw.dailyMissions) ? raw.dailyMissions.map(normalizeMission) : [];
  next.inventory = Array.isArray(raw.inventory) ? raw.inventory.map(normalizeInventory) : [];
  next.studyTimer = normalizeStudyTimer(raw.studyTimer, raw.topics);
  next.anxietySupport = normalizeAnxietySupport(raw.anxietySupport);
  next.activeTopicId = raw.activeTopicId || next.topics[0]?.id || null;
  next.editingCardId = raw.editingCardId || null;
  if (!next.domains.length && next.topics.length) next.domains = hydrateDomains(next.topics, next.cards);
  next.topics.forEach((topic) => syncTopicWithDomain(next, topic));
  next.domains.forEach((domain) => updateDomainMetrics(domain, next));
  next.topics.forEach((topic) => updateTopicProgress(topic));
  return next;
}

function normalizeAnxietyCheckIn(checkIn) {
  return {
    mood: Math.min(10, Math.max(1, Number(checkIn?.mood || 6))),
    energy: Math.min(10, Math.max(1, Number(checkIn?.energy || 5))),
    anxiety: Math.min(10, Math.max(1, Number(checkIn?.anxiety || 6))),
    presence: Math.min(10, Math.max(1, Number(checkIn?.presence || 4))),
    situation: checkIn?.situation || "",
    lastUpdatedAt: checkIn?.lastUpdatedAt || ""
  };
}

function normalizeAnxietyCheckInEntry(entry) {
  return {
    id: entry?.id || uid("checkin"),
    dateTime: entry?.dateTime || nowIso(),
    mood: Math.min(10, Math.max(1, Number(entry?.mood || 6))),
    energy: Math.min(10, Math.max(1, Number(entry?.energy || 5))),
    anxiety: Math.min(10, Math.max(1, Number(entry?.anxiety || 6))),
    presence: Math.min(10, Math.max(1, Number(entry?.presence || 4))),
    situation: entry?.situation || ""
  };
}

function normalizeAnxietyAbcDraft(draft) {
  return {
    dateTime: draft?.dateTime || localDateTimeValue(),
    event: draft?.event || "",
    place: draft?.place || "",
    people: draft?.people || "",
    timeContext: draft?.timeContext || "",
    thought: draft?.thought || "",
    bodyEmotion: draft?.bodyEmotion || "",
    alternative: draft?.alternative || "",
    action: draft?.action || "",
    distortion: draft?.distortion || "intoleranceUncertainty"
  };
}

function normalizeAnxietyAbcEntry(entry) {
  return {
    id: entry?.id || uid("abc"),
    dateTime: entry?.dateTime || localDateTimeValue(),
    event: entry?.event || "",
    place: entry?.place || "",
    people: entry?.people || "",
    timeContext: entry?.timeContext || "",
    thought: entry?.thought || "",
    bodyEmotion: entry?.bodyEmotion || "",
    alternative: entry?.alternative || "",
    action: entry?.action || "",
    distortion: entry?.distortion || "intoleranceUncertainty",
    updatedAt: entry?.updatedAt || nowIso()
  };
}

function normalizeAnxietyResetTool(tool) {
  const durationMinutes = [3, 5, 10].includes(Number(tool?.durationMinutes)) ? Number(tool.durationMinutes) : 5;
  return {
    protocolKey: tool?.protocolKey || "ars-movens",
    durationMinutes,
    running: Boolean(tool?.running),
    remainingSeconds: Math.max(0, Number(tool?.remainingSeconds ?? durationMinutes * 60)),
    lastTickAt: tool?.lastTickAt || null,
    startIntensity: Math.min(10, Math.max(1, Number(tool?.startIntensity || 6))),
    endIntensity: Math.min(10, Math.max(1, Number(tool?.endIntensity || 4)))
  };
}

function normalizeAnxietyResetRecord(entry) {
  return {
    id: entry?.id || uid("reset"),
    protocolKey: entry?.protocolKey || "ars-movens",
    durationMinutes: [3, 5, 10].includes(Number(entry?.durationMinutes)) ? Number(entry.durationMinutes) : 5,
    startIntensity: Math.min(10, Math.max(1, Number(entry?.startIntensity || 6))),
    endIntensity: Math.min(10, Math.max(1, Number(entry?.endIntensity || 4))),
    completedAt: entry?.completedAt || nowIso()
  };
}

function normalizeAnxietyMicroActionRecord(entry) {
  return {
    id: entry?.id || uid("micro-action"),
    key: entry?.key || "grounding",
    label: entry?.label || "",
    reason: entry?.reason || "",
    completedAt: entry?.completedAt || nowIso()
  };
}

function normalizeIdentityLines(lines) {
  const fallback = DEFAULT_STATE.anxietySupport.identityLines;
  return (Array.isArray(lines) && lines.length ? lines : fallback).slice(0, 7).map((line) => String(line || "").trim()).filter(Boolean);
}

function normalizeGratitudeDraft(draft) {
  return {
    grateful1: draft?.grateful1 || "",
    grateful2: draft?.grateful2 || "",
    grateful3: draft?.grateful3 || "",
    didWell: draft?.didWell || "",
    faced: draft?.faced || "",
    compassion: draft?.compassion || "",
    tomorrow: draft?.tomorrow || ""
  };
}

function normalizeGratitudeEntry(entry) {
  return {
    id: entry?.id || uid("gratitude"),
    dateTime: entry?.dateTime || localDateTimeValue(),
    grateful1: entry?.grateful1 || "",
    grateful2: entry?.grateful2 || "",
    grateful3: entry?.grateful3 || "",
    didWell: entry?.didWell || "",
    faced: entry?.faced || "",
    compassion: entry?.compassion || "",
    tomorrow: entry?.tomorrow || ""
  };
}

function normalizePersonalToolSettings(settings) {
  return {
    toolName: settings?.toolName || "Atlas Reset",
    triggers: settings?.triggers || "Pensieri serali, paura di stare male, bisogno di certezza assoluta",
    routines: settings?.routines || "Routine serale protettiva, reset nel corpo, ABC breve",
    criticalWindow: settings?.criticalWindow || "sera",
    sensitivePlaces: settings?.sensitivePlaces || "casa, ambienti tranquilli",
    helpfulActivities: settings?.helpfulActivities || "allenamento, camminata, mobilità, musica, danza",
    theme: settings?.theme || "ember",
    mode: settings?.mode === "light" ? "light" : "dark"
  };
}

function normalizeAnxietySupport(support) {
  const legacyDelayMinutes = Number(support?.ocdDelayMinutes || DEFAULT_STATE.anxietySupport.ocdDelayMinutes || 5);
  const delayUnit = ["minutes", "hours", "days", "weeks"].includes(support?.ocdDelayUnit) ? support.ocdDelayUnit : "minutes";
  const delayValue = Math.max(1, Number(support?.ocdDelayValue || (delayUnit === "minutes" ? legacyDelayMinutes : 1) || 1));
  const selectedHabitDate = /^\d{4}-\d{2}-\d{2}$/.test(support?.selectedHabitDate || "") ? support.selectedHabitDate : todayKey();
  const habitCalendarMonth = /^\d{4}-\d{2}$/.test(support?.habitCalendarMonth || "") ? support.habitCalendarMonth : selectedHabitDate.slice(0, 7);
  const defaultDraft = {
    dateTime: localDateTimeValue(),
    perceivedAnxiety: 6,
    situation: "",
    distortion: "catastrophizing",
    rationalization: "",
    postAnxiety: 4
  };
  const normalizedDraft = {
    ...defaultDraft,
    ...(support?.rationalizationDraft || {}),
    perceivedAnxiety: Number(support?.rationalizationDraft?.perceivedAnxiety || defaultDraft.perceivedAnxiety),
    postAnxiety: Number(support?.rationalizationDraft?.postAnxiety || defaultDraft.postAnxiety)
  };
  const fallbackDelaySeconds = anxietyDelaySeconds(delayValue, delayUnit);
  return {
    mode: ["spike", "obsession", "compulsion", "reassurance", "derealization"].includes(support?.mode) ? support.mode : "spike",
    distress: Number(support?.distress || 6),
    checkIn: normalizeAnxietyCheckIn(support?.checkIn),
    checkInHistory: Array.isArray(support?.checkInHistory) ? support.checkInHistory.map(normalizeAnxietyCheckInEntry) : [],
    facts: support?.facts || "",
    trigger: support?.trigger || "",
    thought: support?.thought || "",
    evidenceFor: support?.evidenceFor || "",
    evidenceAgainst: support?.evidenceAgainst || "",
    balancedThought: support?.balancedThought || "",
    nextAction: support?.nextAction || "",
    ocdTrigger: support?.ocdTrigger || "",
    ocdCompulsion: support?.ocdCompulsion || "",
    ocdDelayMinutes: delayUnit === "minutes" ? delayValue : legacyDelayMinutes,
    ocdDelayValue: delayValue,
    ocdDelayUnit: delayUnit,
    ocdUncertainty: support?.ocdUncertainty || "",
    ocdSafeAction: support?.ocdSafeAction || "",
    groundingOutput: support?.groundingOutput || "",
    ocdPlanOutput: support?.ocdPlanOutput || "",
    delayRunning: Boolean(support?.delayRunning),
    delayRemainingSeconds: Math.max(0, Number(support?.delayRemainingSeconds ?? fallbackDelaySeconds)),
    delayLastTickAt: support?.delayLastTickAt || null,
    selectedAlternativeKey: support?.selectedAlternativeKey || "",
    abcDraft: normalizeAnxietyAbcDraft(support?.abcDraft),
    abcEntries: Array.isArray(support?.abcEntries) ? support.abcEntries.map(normalizeAnxietyAbcEntry) : [],
    selectedDistortionKey: support?.selectedDistortionKey || "intoleranceUncertainty",
    detectiveNote: support?.detectiveNote || "",
    resetTool: normalizeAnxietyResetTool(support?.resetTool),
    resetHistory: Array.isArray(support?.resetHistory) ? support.resetHistory.map(normalizeAnxietyResetRecord) : [],
    microActionHistory: Array.isArray(support?.microActionHistory) ? support.microActionHistory.map(normalizeAnxietyMicroActionRecord) : [],
    identityLines: normalizeIdentityLines(support?.identityLines),
    gratitudeDraft: normalizeGratitudeDraft(support?.gratitudeDraft),
    gratitudeEntries: Array.isArray(support?.gratitudeEntries) ? support.gratitudeEntries.map(normalizeGratitudeEntry) : [],
    personalSettings: normalizePersonalToolSettings(support?.personalSettings),
    habitCalendarMonth,
    selectedHabitDate,
    habitEntries: Array.isArray(support?.habitEntries) ? support.habitEntries.map(normalizeAnxietyHabitEntry) : [],
    habitStatusMessage: support?.habitStatusMessage || "",
    rationalizationDraft: normalizedDraft,
    rationalizationEntries: Array.isArray(support?.rationalizationEntries) ? support.rationalizationEntries.map(normalizeAnxietyRationalizationEntry) : [],
    logStatusMessage: support?.logStatusMessage || ""
  };
}

function normalizeAnxietyHabitEntry(entry) {
  return {
    date: /^\d{4}-\d{2}-\d{2}$/.test(entry?.date || "") ? entry.date : todayKey(),
    status: ["unset", "clear", "partial", "compulsed"].includes(entry?.status) ? entry.status : "unset",
    note: entry?.note || "",
    updatedAt: entry?.updatedAt || nowIso()
  };
}

function normalizeAnxietyRationalizationEntry(entry) {
  return {
    id: entry?.id || uid("anxiety-log"),
    dateTime: entry?.dateTime || localDateTimeValue(),
    perceivedAnxiety: Number(entry?.perceivedAnxiety || 6),
    situation: entry?.situation || "",
    distortion: entry?.distortion || "catastrophizing",
    rationalization: entry?.rationalization || "",
    postAnxiety: Number(entry?.postAnxiety || 4),
    updatedAt: entry?.updatedAt || nowIso()
  };
}

function normalizeStudyTimer(timer, topics = []) {
  const fallbackFocus = Number(topics?.[0]?.dailyMinutes || DEFAULT_STATE.studyTimer.focusMinutes);
  const focusMinutes = Number(timer?.focusMinutes || fallbackFocus || 25);
  const safeMode = ["focus", "shortBreak", "longBreak"].includes(timer?.mode) ? timer.mode : "focus";
  const defaults = {
    focus: focusMinutes * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };
  const remainingSeconds = Number(timer?.remainingSeconds || defaults[safeMode]);
  return {
    mode: safeMode,
    running: Boolean(timer?.running),
    focusMinutes,
    remainingSeconds: Math.max(1, remainingSeconds),
    cycleCount: Number(timer?.cycleCount || 0),
    lastTickAt: timer?.lastTickAt || null
  };
}

function normalizeMemoryPalace(palace, title, domainKey, topic = {}) {
  const fallback = buildMemoryPalace(title || "Argomento", domainKey || "empirical", topic);
  const source = palace || fallback;
  const rooms = Array.isArray(source.rooms) && source.rooms.length ? source.rooms : fallback.rooms;
  const safeRooms = rooms.slice(0, 5).map((room, index) => ({
    id: room?.id || uid("locus"),
    locus: room?.locus || fallback.rooms[index]?.locus || (lang() === "en" ? `Room ${index + 1}` : `Stanza ${index + 1}`),
    family: room?.family || fallback.rooms[index]?.family || "",
    image: room?.image || fallback.rooms[index]?.image || "",
    action: room?.action || fallback.rooms[index]?.action || "",
    cue: room?.cue || fallback.rooms[index]?.cue || ""
  }));
  const activeRoomIndex = Math.min(
    safeRooms.length - 1,
    Math.max(0, Number.isFinite(Number(source.activeRoomIndex)) ? Number(source.activeRoomIndex) : 0)
  );
  const validRoomIds = new Set(safeRooms.map((room) => room.id));
  const visitedRoomIds = Array.isArray(source.visitedRoomIds)
    ? source.visitedRoomIds.filter((id) => validRoomIds.has(id))
    : [];
  return {
    intro: source.intro || fallback.intro,
    support: source.support || fallback.support,
    sensory: source.sensory || fallback.sensory,
    description: source.description || "",
    activeRoomIndex,
    visitedRoomIds,
    rooms: safeRooms
  };
}

function normalizeDomain(domain) {
  return createEntity({
    ...domain,
    id: domain.id || uid("domain"),
    domainKey: domain.domainKey || domain.key || "empirical",
    title: domain.title || labelForMacro(domain.domainKey || domain.key || "empirical"),
    topicIds: Array.isArray(domain.topicIds) ? domain.topicIds : [],
    masteryLevel: Number(domain.masteryLevel || 1),
    retentionRate: Number(domain.retentionRate || 0),
    avgResponseMs: Number(domain.avgResponseMs || 0)
  });
}

function normalizeTopic(topic) {
  const baseReport = buildTopicReportData(topic.title || "Argomento", topic.domainKey || "empirical", topic);
  return createEntity({
    ...topic,
    id: topic.id || uid("topic"),
    slug: topic.slug || slugify(topic.title || "argomento"),
    title: topic.title || "Argomento",
    domainKey: topic.domainKey || "empirical",
    domainId: topic.domainId || null,
    objective: topic.objective || "understand",
    timeBudgetHours: Number(topic.timeBudgetHours || 2),
    dailyMinutes: Number(topic.dailyMinutes || 25),
    days: Number(topic.days || 14),
    volume: topic.volume || "medium",
    families: Array.isArray(topic.families) ? topic.families : macroFamilies(topic.domainKey),
    pyramid: Array.isArray(topic.pyramid) ? topic.pyramid : macroPyramid(topic.domainKey),
    report: {
      ...baseReport,
      ...(topic.report || {}),
      inputs: Array.isArray(topic.report?.inputs) ? topic.report.inputs : baseReport.inputs,
      outputs: Array.isArray(topic.report?.outputs) ? topic.report.outputs : baseReport.outputs,
      adaptiveRule: topic.report?.adaptiveRule || baseReport.adaptiveRule,
      choiceFit: topic.report?.choiceFit || baseReport.choiceFit,
      pyramidUse: topic.report?.pyramidUse || baseReport.pyramidUse
    },
    memoryPalace: normalizeMemoryPalace(topic.memoryPalace, topic.title || "Argomento", topic.domainKey || "empirical", topic),
    sequence: normalizeTaskList(topic.sequence),
    deliverables: normalizeTaskList(topic.deliverables),
    hourPlan: normalizeTaskList(topic.hourPlan),
    dayPlan: normalizeTaskList(topic.dayPlan),
    concepts: Array.isArray(topic.concepts) ? topic.concepts.map(normalizeConcept) : [],
    quickReasoning: normalizeQuickReasoning(topic.quickReasoning),
    levelProgress: Array.isArray(topic.levelProgress) ? topic.levelProgress : buildLevelProgress(),
    guideTracking: normalizeGuideTracking(topic.guideTracking),
    studyState: {
      masteryLevel: Number(topic.studyState?.masteryLevel || topic.masteryLevel || 1),
      retentionRate: Number(topic.studyState?.retentionRate || 0),
      accuracy: Number(topic.studyState?.accuracy || 0),
      avgResponseMs: Number(topic.studyState?.avgResponseMs || 0),
      nextBossUnlocked: Boolean(topic.studyState?.nextBossUnlocked)
    },
    boss: normalizeBoss(topic.boss)
  });
}

function normalizeCard(card) {
  return createEntity({
    ...card,
    id: card.id || uid("card"),
    topicId: card.topicId || null,
    domainId: card.domainId || null,
    prompt: card.prompt || card.question || "",
    answer: card.answer || "",
    context: card.context || "",
    type: card.type || "direct",
    difficulty: Number(card.difficulty || 2),
    dueAt: card.dueAt || nowIso(),
    intervalHours: Number(card.intervalHours || 0),
    intervalIndex: Number.isFinite(card.intervalIndex) ? Number(card.intervalIndex) : inferIntervalIndex(Number(card.intervalHours || 0)),
    confidence: Number(card.confidence || 2),
    reviewCount: Number(card.reviewCount || card.reviews || 0),
    lapseCount: Number(card.lapseCount || card.lapses || 0),
    masteryLevel: Number(card.masteryLevel || 1),
    responseHistory: Array.isArray(card.responseHistory) ? card.responseHistory : [],
    sourceLevel: Number(card.sourceLevel || 1)
  });
}

function normalizeBoardNote(note) {
  return createEntity({
    ...note,
    id: note.id || uid("board-note"),
    topicId: note.topicId || null,
    domainId: note.domainId || null,
    title: note.title || "Nota",
    body: note.body || "",
    kind: note.kind || note.type || "concept"
  });
}

function normalizeBoardLink(link) {
  return createEntity({
    ...link,
    id: link.id || uid("board-link"),
    topicId: link.topicId || null,
    fromId: link.fromId || null,
    toId: link.toId || null,
    relation: link.relation || "cause"
  });
}

function normalizeApplication(application) {
  return createEntity({
    ...application,
    id: application.id || uid("application"),
    topicId: application.topicId || null,
    domainId: application.domainId || null,
    title: application.title || "Scenario",
    prompt: application.prompt || "",
    type: application.type || "scenario",
    expectedSignals: Array.isArray(application.expectedSignals) ? application.expectedSignals : [],
    userResponse: application.userResponse || "",
    validation: application.validation || { valid: false, score: 0, feedback: "" },
    masteryLevel: Number(application.masteryLevel || 1)
  });
}

function normalizeMission(mission) {
  return createEntity({
    ...mission,
    id: mission.id || uid("mission"),
    date: mission.date || todayKey(),
    items: Array.isArray(mission.items) ? mission.items.map((item) => ({ ...item })) : [],
    rewarded: Boolean(mission.rewarded)
  });
}

function normalizeInventory(item) {
  return {
    id: item.id || uid("loot"),
    rewardId: item.rewardId || "star-fragment",
    quantity: Number(item.quantity || 1),
    createdAt: item.createdAt || nowIso(),
    updatedAt: item.updatedAt || nowIso()
  };
}

function normalizeConcept(concept) {
  return createEntity({
    ...concept,
    id: concept.id || uid("concept"),
    title: concept.title || "Concetto",
    note: concept.note || "",
    masteryLevel: Number(concept.masteryLevel || 1)
  });
}

function normalizeBoss(boss) {
  return {
    unlocked: Boolean(boss?.unlocked),
    defeated: Boolean(boss?.defeated),
    answer: boss?.answer || "",
    defeatedAt: boss?.defeatedAt || "",
    status: boss?.status || ""
  };
}

function normalizeTaskList(list = []) {
  return list.map((item) => ({
    id: item.id || uid("task"),
    title: item.title || "Step",
    task: item.task || item.description || "",
    why: item.why || "",
    minutes: Number(item.minutes || 0),
    done: Boolean(item.done),
    note: item.note || ""
  }));
}

function normalizeGuideTracking(tracking) {
  return {
    focusLastAt: tracking?.focusLastAt || "",
    recallLastAt: tracking?.recallLastAt || "",
    palaceLastAt: tracking?.palaceLastAt || "",
    reviewLastAt: tracking?.reviewLastAt || "",
    applicationLastAt: tracking?.applicationLastAt || "",
    correctionLastAt: tracking?.correctionLastAt || ""
  };
}

function normalizeQuickReasoning(reasoning) {
  return {
    variantIndex: Number(reasoning?.variantIndex || 0),
    note: reasoning?.note || "",
    lastGeneratedAt: reasoning?.lastGeneratedAt || "",
    lastSavedAt: reasoning?.lastSavedAt || ""
  };
}

function normalizeReasoningWorkspace(workspace) {
  return {
    topic: workspace?.topic || "",
    variantIndex: Number(workspace?.variantIndex || 0),
    note: workspace?.note || "",
    structureDraft: {
      core: workspace?.structureDraft?.core || "",
      tension: workspace?.structureDraft?.tension || "",
      options: workspace?.structureDraft?.options || "",
      decision: workspace?.structureDraft?.decision || "",
      firstStep: workspace?.structureDraft?.firstStep || ""
    },
    ecologyDraft: {
      context: workspace?.ecologyDraft?.context || "",
      constraint: workspace?.ecologyDraft?.constraint || "",
      proof: workspace?.ecologyDraft?.proof || "",
      friction: workspace?.ecologyDraft?.friction || "",
      applicability: workspace?.ecologyDraft?.applicability || ""
    },
    lastGeneratedAt: workspace?.lastGeneratedAt || "",
    lastSavedAt: workspace?.lastSavedAt || "",
    savedInsights: Array.isArray(workspace?.savedInsights)
      ? workspace.savedInsights.map((item) => ({
          id: item?.id || uid("reasoning-insight"),
          topic: item?.topic || "",
          note: item?.note || "",
          structureDraft: {
            core: item?.structureDraft?.core || "",
            tension: item?.structureDraft?.tension || "",
            options: item?.structureDraft?.options || "",
            decision: item?.structureDraft?.decision || "",
            firstStep: item?.structureDraft?.firstStep || ""
          },
          ecologyDraft: {
            context: item?.ecologyDraft?.context || "",
            constraint: item?.ecologyDraft?.constraint || "",
            proof: item?.ecologyDraft?.proof || "",
            friction: item?.ecologyDraft?.friction || "",
            applicability: item?.ecologyDraft?.applicability || ""
          },
          savedAt: item?.savedAt || nowIso()
        }))
      : []
  };
}

function normalizeJournalDraft(draft) {
  return {
    date: /^\d{4}-\d{2}-\d{2}$/.test(draft?.date || "") ? draft.date : todayKey(),
    title: draft?.title || "",
    observation: draft?.observation || "",
    mind: draft?.mind || "",
    idea: draft?.idea || "",
    link: draft?.link || "",
    experiment: draft?.experiment || "",
    close: draft?.close || ""
  };
}

function normalizeJournalEntry(entry) {
  return {
    id: entry?.id || uid("journal"),
    savedAt: entry?.savedAt || nowIso(),
    date: /^\d{4}-\d{2}-\d{2}$/.test(entry?.date || "") ? entry.date : todayKey(),
    title: entry?.title || "",
    observation: entry?.observation || "",
    mind: entry?.mind || "",
    idea: entry?.idea || "",
    link: entry?.link || "",
    experiment: entry?.experiment || "",
    close: entry?.close || "",
    topicId: entry?.topicId || "",
    topicTitle: entry?.topicTitle || "",
    macroLabel: entry?.macroLabel || "",
    adaptivePathKey: entry?.adaptivePathKey || "",
    adaptivePathTitle: entry?.adaptivePathTitle || "",
    checkIn: {
      mood: Math.min(10, Math.max(1, Number(entry?.checkIn?.mood || 6))),
      energy: Math.min(10, Math.max(1, Number(entry?.checkIn?.energy || 5))),
      anxiety: Math.min(10, Math.max(1, Number(entry?.checkIn?.anxiety || 6))),
      presence: Math.min(10, Math.max(1, Number(entry?.checkIn?.presence || 4)))
    }
  };
}

function normalizeJournal(journal) {
  return {
    draft: normalizeJournalDraft(journal?.draft),
    entries: Array.isArray(journal?.entries) ? journal.entries.map(normalizeJournalEntry) : []
  };
}

function normalizeEisenhowerDraft(draft) {
  return {
    title: String(draft?.title || "").slice(0, 120),
    importance: Math.min(5, Math.max(1, Number(draft?.importance || 4))),
    urgency: Math.min(5, Math.max(1, Number(draft?.urgency || 3))),
    note: String(draft?.note || "").slice(0, 140)
  };
}

function normalizeEisenhowerTask(task) {
  return {
    id: task?.id || uid("matrix"),
    title: String(task?.title || "").slice(0, 120),
    importance: Math.min(5, Math.max(1, Number(task?.importance || 4))),
    urgency: Math.min(5, Math.max(1, Number(task?.urgency || 3))),
    note: String(task?.note || "").slice(0, 140),
    done: Boolean(task?.done),
    quadrant: task?.quadrant || "",
    createdAt: task?.createdAt || nowIso(),
    updatedAt: task?.updatedAt || nowIso()
  };
}

function normalizeEisenhowerMatrix(matrix) {
  return {
    draft: normalizeEisenhowerDraft(matrix?.draft),
    tasks: Array.isArray(matrix?.tasks) ? matrix.tasks.map(normalizeEisenhowerTask) : []
  };
}

function ensureGuideTracking(topic) {
  if (!topic) return normalizeGuideTracking();
  topic.guideTracking = normalizeGuideTracking(topic.guideTracking);
  return topic.guideTracking;
}

function touchGuideTracking(topic, key) {
  if (!topic) return;
  const tracking = ensureGuideTracking(topic);
  tracking[key] = nowIso();
  topic.updatedAt = nowIso();
}

function buildLevelProgress() {
  return MASTERY_LEVELS.map((level) => ({
    level: level.value,
    key: level.key,
    unlocked: level.value === 1,
    completed: false,
    threshold: levelThreshold(level.value)
  }));
}

function levelThreshold(level) {
  return {
    minCardsReviewed: [0, 3, 6, 9, 12][level],
    minAccuracy: [0, 0.55, 0.68, 0.8, 0.9][level],
    minValidatedApps: [0, 0, 1, 2, 3][level],
    minStableCards: [0, 1, 2, 3, 5][level]
  };
}

function labelForMacro(key) {
  return MACRO_SETS[key]?.label[lang()] || MACRO_SETS.empirical.label[lang()];
}

function macroSectionAdaptation(topic) {
  if (!topic) return null;
  const [a, b, c, d, e] = topic.families;
  if (lang() === "en") {
    return {
      board: `Map ${a}, ${b}, and ${c}: this board should expose the real links that make ${topic.title} understandable and memorable.`,
      reasoning: `Compress ${topic.title} into fast moves around ${a}, ${b}, and ${c}, so you can think clearly under time pressure.`,
      capture: `Build cards that isolate ${a}, ${b}, and ${c} instead of mixing too many ideas in one prompt.`,
      review: `During retrieval, prioritize ${a}, ${b}, and ${c}; the check phase should stabilize what is easiest to confuse.`,
      repetitions: `Daily priorities now alternate ${a}, ${c}, application, and correction on the weakest passages.`,
      apply: `Transfer ${topic.title} into real cases using ${a}, ${d}, and ${e} as the operating frame.`,
      analytics: `Check whether ${a}, ${b}, and ${d} are becoming stable, not merely familiar.`,
      store: `${topic.title} is currently handled inside ${labelForMacro(topic.domainKey)} with a path optimized for ${a}, ${b}, and ${c}.`,
      library: `Archive view: this topic belongs to ${labelForMacro(topic.domainKey)} and is being measured on retrieval, application, and stability.`
    };
  }
  return {
    board: `Mappa ${a}, ${b} e ${c}: questo tabellone deve rendere visibili i nessi reali che fanno capire e ricordare ${topic.title}.`,
    reasoning: `Comprimi ${topic.title} in mosse rapide attorno a ${a}, ${b} e ${c}, così ragioni bene anche sotto pressione di tempo.`,
    capture: `Crea schede che isolino ${a}, ${b} e ${c}, evitando di mescolare troppe idee nella stessa domanda.`,
    review: `Nel richiamo dai priorità a ${a}, ${b} e ${c}; il controllo serve a stabilizzare ciò che tende a confondersi.`,
    repetitions: `Le priorità quotidiane alternano ${a}, ${c}, applicazione e correzione sui passaggi più fragili.`,
    apply: `Trasferisci ${topic.title} in casi reali usando ${a}, ${d} ed ${e} come struttura operativa.`,
    analytics: `Controlla se ${a}, ${b} e ${d} stanno diventando davvero stabili, non solo familiari.`,
    store: `${topic.title} è gestito dentro ${labelForMacro(topic.domainKey)} con un percorso ottimizzato per ${a}, ${b} e ${c}.`,
    library: `Vista archivio: questo argomento appartiene a ${labelForMacro(topic.domainKey)} e viene misurato su richiamo, applicazione e stabilità.`
  };
}

function macroPyramid(key) {
  return MACRO_SETS[key]?.pyramid[lang()] || MACRO_SETS.empirical.pyramid[lang()];
}

function macroFamilies(key) {
  return MACRO_SETS[key]?.families[lang()] || MACRO_SETS.empirical.families[lang()];
}

function detectMacroSet(topic, selectedMacro) {
  if (selectedMacro && selectedMacro !== "auto") return selectedMacro;
  const normalized = slugify(topic);
  const matched = Object.entries(MACRO_SETS).find(([, macro]) =>
    macro.keywords.some((keyword) => normalized.includes(slugify(keyword)))
  );
  return matched?.[0] || "empirical";
}

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeLegacyGoal(value) {
  const map = { comprendere: "understand", esame: "exam", lavoro: "work", performance: "performance" };
  return map[value] || value || "understand";
}

function normalizeLegacyVolume(value) {
  const map = { breve: "brief", media: "medium", alta: "high" };
  return map[value] || value || "medium";
}

function normalizeLegacyType(value) {
  const map = { fatto: "direct", procedura: "procedure", decisione: "decision", principio: "principle" };
  return map[value] || "direct";
}

function inferIntervalIndex(hours) {
  const found = BASE_INTERVALS_HOURS.findIndex((interval) => hours <= interval);
  return found === -1 ? BASE_INTERVALS_HOURS.length - 1 : found;
}

function mapLegacyCardStatus(card) {
  if ((card.intervalHours || 0) >= 336) return "stabile";
  if ((card.reviews || 0) >= 2) return "fragile";
  return "nuovo";
}

function hydrateDomains(topics, cards) {
  const grouped = new Map();
  topics.forEach((topic) => {
    if (!grouped.has(topic.domainKey)) {
      grouped.set(topic.domainKey, createEntity({
        id: uid("domain"),
        domainKey: topic.domainKey,
        title: labelForMacro(topic.domainKey),
        topicIds: [],
        masteryLevel: 1,
        retentionRate: 0,
        avgResponseMs: 0
      }));
    }
    grouped.get(topic.domainKey).topicIds.push(topic.id);
  });
  const domains = [...grouped.values()];
  domains.forEach((domain) => updateDomainMetrics(domain, { topics, cards, applications: [] }));
  return domains;
}

function syncTopicWithDomain(currentState, topic) {
  let domain = currentState.domains.find((item) => item.domainKey === topic.domainKey);
  if (!domain) {
    domain = createEntity({
      id: uid("domain"),
      domainKey: topic.domainKey,
      title: labelForMacro(topic.domainKey),
      topicIds: [],
      masteryLevel: 1,
      retentionRate: 0,
      avgResponseMs: 0
    });
    currentState.domains.push(domain);
  }
  topic.domainId = domain.id;
  if (!domain.topicIds.includes(topic.id)) domain.topicIds.push(topic.id);
}

function buildTopicFromInput(input, attachToState = true) {
  const macroKey = detectMacroSet(input.title, input.selectedMacro);
  const report = buildTopicReportData(input.title, macroKey, input);
  const memoryPalace = buildMemoryPalace(input.title, macroKey, input);
  const sequence = buildSequence(input.title, macroKey);
  const deliverables = buildDeliverables(input.title, macroKey, input.totalHours, input.volume);
  const hourPlan = buildHourPlan(input.title, macroKey, input.totalHours, input.volume, input.goal);
  const dayPlan = buildDayPlan(input.title, input.days, input.minutes, macroKey);
  const concepts = buildConcepts(input.title, macroKey);
  const topic = createEntity({
    id: uid("topic"),
    title: input.title,
    slug: slugify(input.title),
    domainKey: macroKey,
    objective: input.goal,
    timeBudgetHours: input.totalHours,
    dailyMinutes: input.minutes,
    days: input.days,
    volume: input.volume,
    families: macroFamilies(macroKey),
    pyramid: macroPyramid(macroKey),
    report,
    memoryPalace,
    sequence,
    deliverables,
    hourPlan,
    dayPlan,
    concepts,
    quickReasoning: normalizeQuickReasoning({ lastGeneratedAt: nowIso() }),
    levelProgress: buildLevelProgress(),
    guideTracking: normalizeGuideTracking(),
    studyState: {
      masteryLevel: 1,
      retentionRate: 0,
      accuracy: 0,
      avgResponseMs: 0,
      nextBossUnlocked: false
    },
    boss: normalizeBoss()
  });
  if (!attachToState) return topic;
  syncTopicWithDomain(state, topic);
  state.topics.unshift(topic);
  state.activeTopicId = topic.id;
  const starterCards = buildStarterCards(topic);
  const applications = buildApplicationSet(topic);
  seedBoardAnchors(topic);
  state.cards.unshift(...starterCards);
  state.applications.unshift(...applications);
  return topic;
}

function buildTopicReportData(title, macroKey, options = {}) {
  const macro = MACRO_SETS[macroKey];
  const isEn = lang() === "en";
  const keywords = macro.keywords.slice(0, 4).join(", ");
  const topicIO = topicInputOutput(macroKey);
  const choiceFit = buildChoiceAdaptation(macroKey, options);
  return {
    macroLabel: macro.label[lang()],
    macroSummary: macro.summary[lang()],
    families: macro.families[lang()],
    inputs: topicIO.inputs[lang()],
    outputs: topicIO.outputs[lang()],
    adaptiveRule: topicIO.adaptiveRule[lang()],
    choiceFit: choiceFit.choiceFit,
    pyramidUse: choiceFit.pyramidUse,
    detection: isEn
      ? `Detected inside ${macro.label.en}. Useful clue-set: ${keywords}.`
      : `Rilevato dentro ${macro.label.it}. Insiemi guida: ${keywords}.`,
    summary: isEn
      ? `${title} is best learned by dividing it into ${macro.families.en.join(", ")} and prioritizing the associated pyramid.`
      : `${title} si apprende meglio dividendolo in ${macro.families.it.join(", ")} e priorizzando la piramide associata.`,
    realFocus: isEn
      ? "The target is usable performance, not passive recognition."
      : "Il target è prestazione utilizzabile, non riconoscimento passivo."
  };
}

function buildChoiceAdaptation(macroKey, options = {}) {
  const isEn = lang() === "en";
  const goal = options.goal || options.objective || "understand";
  const minutes = Number(options.minutes || options.dailyMinutes || 25);
  const volume = options.volume || "medium";
  const macro = MACRO_SETS[macroKey];
  const family = macro.families[lang()][0];
  const goalMap = {
    understand: isEn ? "fast structure and orientation" : "struttura rapida e orientamento",
    exam: isEn ? "retrieval under pressure and error exposure" : "richiamo sotto pressione ed esposizione degli errori",
    work: isEn ? "usable decisions and transfer" : "decisioni utilizzabili e trasferimento",
    performance: isEn ? "execution, correction, and repeatable output" : "esecuzione, correzione e output ripetibile"
  };
  const pace = minutes <= 20
    ? (isEn ? "The app compresses to high-yield prompts and short loops." : "L'app comprime su prompt ad alto rendimento e loop brevi.")
    : minutes >= 45
      ? (isEn ? "The app opens more application space and integrated recall." : "L'app apre più spazio per applicazione e richiamo integrato.")
      : (isEn ? "The app balances structure, recall, and application." : "L'app bilancia struttura, richiamo e applicazione.");
  const load = volume === "high"
    ? (isEn ? "Because the material is dense, the system groups content into macro-blocks before detail." : "Poiché il materiale è denso, il sistema raggruppa prima in macro-blocchi e poi nei dettagli.")
    : volume === "brief"
      ? (isEn ? "Because the material is compact, the system pushes retrieval earlier." : "Poiché il materiale è compatto, il sistema anticipa il richiamo.")
      : (isEn ? "The system alternates map, recall, and scenario work." : "Il sistema alterna mappa, richiamo e scenario.");
  const pyramidUse = {
    understand: isEn
      ? `Start from tier 1-2 to orient yourself, then climb toward stronger evidence around ${family}.`
      : `Parti dai livelli 1-2 per orientarti, poi sali verso evidenze più forti attorno a ${family}.`,
    exam: isEn
      ? `Prioritize tiers 2-4: enough structure to recall fast, enough evidence to avoid distortion.`
      : `Dai priorità ai livelli 2-4: abbastanza struttura per richiamare in fretta, abbastanza evidenza per non distorcere.`,
    work: isEn
      ? `Use tiers 2-3 first, then anchor decisions with the strongest tier available.`
      : `Usa prima i livelli 2-3, poi ancora le decisioni al livello più forte disponibile.`,
    performance: isEn
      ? `Move quickly from foundational tiers to the practice-supporting tiers that improve execution.`
      : `Passa rapidamente dai livelli fondativi a quelli che sostengono la pratica e migliorano l'esecuzione.`
  }[goal] || "";
  return {
    choiceFit: `${isEn ? "Current fit" : "Adattamento attuale"}: ${goalMap[goal] || goalMap.understand}. ${pace} ${load}`,
    pyramidUse
  };
}

function buildMemoryPalace(title, macroKey, options = {}) {
  const isEn = lang() === "en";
  const families = MACRO_SETS[macroKey].families[lang()];
  const defaultPath = isEn
    ? ["Entrance", "Hallway", "Archive room", "Generator room", "Observation deck"]
    : ["Ingresso", "Corridoio", "Sala archivio", "Sala generatore", "Belvedere"];
  const description = String(options.memoryPalaceDescription || options.memoryPalace?.description || "").trim();
  const describedPath = description
    .split(/\n+|;|,|->|→/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 5)
    .map((item, index) => {
      const trimmed = item.replace(/[.]+$/, "").trim();
      if (!trimmed) return defaultPath[index];
      return capitalize(trimmed.length > 38 ? `${trimmed.slice(0, 38).trim()}…` : trimmed);
    });
  const path = describedPath.length >= 3
    ? [...describedPath, ...defaultPath.slice(describedPath.length)].slice(0, 5)
    : defaultPath;
  const sensoryMap = {
    empirical: isEn ? "cold metal, glass, measured light" : "metallo freddo, vetro, luce misurata",
    procedural: isEn ? "typewriter clicks, chalk marks, ordered switches" : "click di macchina da scrivere, segni di gesso, interruttori ordinati",
    visual: isEn ? "maps, frames, shifting spotlights" : "mappe, cornici, faretti mobili",
    language: isEn ? "voices, pages, echoing phrases" : "voci, pagine, frasi che riecheggiano",
    applied: isEn ? "files, stamps, warning lights" : "fascicoli, timbri, luci d'allarme",
    humanities: isEn ? "old papers, portraits, layered whispers" : "carta antica, ritratti, sussurri stratificati",
    performance: isEn ? "breath, rhythm, footsteps, pressure" : "respiro, ritmo, passi, pressione"
  };
  const actionByGoal = {
    understand: isEn ? "place a clear image and name it" : "posa un'immagine chiara e nominala",
    exam: isEn ? "compress it into a retrieval trigger" : "comprimila in un trigger di richiamo",
    work: isEn ? "attach it to a real decision" : "agganciala a una decisione reale",
    performance: isEn ? "attach it to an execution cue" : "agganciala a un cue di esecuzione"
  };
  const goal = options.goal || options.objective || "understand";
  return {
    intro: isEn
      ? `Walk through ${title} using a five-locus route. Each room stores one family of the topic with a strong image, one action, and one retrieval cue.`
      : `Percorri ${title} con un tragitto di 5 loci. Ogni stanza custodisce una famiglia dell'argomento con immagine forte, un'azione e un cue di richiamo.`,
    support: isEn
      ? "Use the palace before free recall when the topic feels dense, abstract, or easy to confuse."
      : "Usa il palazzo prima del richiamo libero quando l'argomento è denso, astratto o facile da confondere.",
    sensory: description
      ? (isEn ? `${sensoryMap[macroKey] || sensoryMap.empirical}; plus the sensory details from your place description.` : `${sensoryMap[macroKey] || sensoryMap.empirical}; più i dettagli sensoriali del luogo che hai descritto.`)
      : (sensoryMap[macroKey] || sensoryMap.empirical),
    description,
    activeRoomIndex: 0,
    visitedRoomIds: [],
    rooms: families.slice(0, 5).map((family, index) => ({
      id: uid("locus"),
      locus: path[index] || path[path.length - 1],
      family,
      image: isEn
        ? `${capitalize(family)} appears as one exaggerated scene inside ${path[index]}. ${description ? `Keep it faithful to your described place.` : ""}`.trim()
        : `${capitalize(family)} appare come una scena esagerata dentro ${path[index]}. ${description ? "Tienila coerente con il luogo che hai descritto." : ""}`.trim(),
      action: isEn
        ? `In this locus, ${actionByGoal[goal] || actionByGoal.understand}.`
        : `In questo locus ${actionByGoal[goal] || actionByGoal.understand}.`,
      cue: isEn
        ? `When you enter, answer: what does ${family} do inside ${title}?`
        : `Quando entri rispondi: cosa fa ${family} dentro ${title}?`
    }))
  };
}

function boardAnchorTemplates(topic) {
  const isEn = lang() === "en";
  const firstFamily = capitalize(topic.families?.[0] || (isEn ? "Core" : "Nucleo"));
  const firstRoom = topic.memoryPalace?.rooms?.[0];
  return [
    {
      kind: "concept",
      title: isEn ? `${topic.title}: core map` : `${topic.title}: mappa centrale`,
      body: topic.report.summary
    },
    {
      kind: "concept",
      title: firstFamily,
      body: isEn
        ? `Use this family to organize the first pass of the topic and keep boundaries clear.`
        : "Usa questa famiglia per organizzare il primo passaggio dell'argomento e mantenerne chiari i confini."
    },
    {
      kind: "evidence",
      title: isEn ? "What to inspect first" : "Cosa osservare per primo",
      body: topic.report.inputs.slice(0, 3).join(" - ")
    },
    {
      kind: "application",
      title: isEn ? "Where it becomes usable" : "Dove diventa utilizzabile",
      body: topic.report.outputs.slice(0, 3).join(" - ")
    },
    {
      kind: "question",
      title: isEn ? "High-value retrieval cue" : "Cue di richiamo ad alto valore",
      body: firstRoom?.cue || topic.report.adaptiveRule
    }
  ];
}

function seedBoardAnchors(topic) {
  if (!topic) return { notes: 0, links: 0 };
  const templates = boardAnchorTemplates(topic);
  const existingNotes = topicBoardNotes(topic.id);
  const existingTitles = new Set(existingNotes.map((note) => slugify(note.title)));
  const createdNotes = templates
    .filter((template) => !existingTitles.has(slugify(template.title)))
    .map((template) => normalizeBoardNote({
      id: uid("board-note"),
      topicId: topic.id,
      domainId: topic.domainId,
      title: template.title,
      body: template.body,
      kind: template.kind
    }));

  if (createdNotes.length) state.boardNotes.unshift(...createdNotes);

  const allNotes = topicBoardNotes(topic.id);
  const byTitle = new Map(allNotes.map((note) => [slugify(note.title), note]));
  const existingLinks = new Set(topicBoardLinks(topic.id).map((link) => `${link.fromId}:${link.toId}:${link.relation}`));
  const pairs = [
    [templates[0].title, templates[1].title, "sequence"],
    [templates[1].title, templates[2].title, "cause"],
    [templates[2].title, templates[3].title, "application"],
    [templates[0].title, templates[4].title, "example"]
  ];

  const createdLinks = pairs.flatMap(([fromTitle, toTitle, relation]) => {
    const fromNote = byTitle.get(slugify(fromTitle));
    const toNote = byTitle.get(slugify(toTitle));
    if (!fromNote || !toNote) return [];
    const key = `${fromNote.id}:${toNote.id}:${relation}`;
    if (existingLinks.has(key)) return [];
    existingLinks.add(key);
    return [normalizeBoardLink({
      id: uid("board-link"),
      topicId: topic.id,
      fromId: fromNote.id,
      toId: toNote.id,
      relation
    })];
  });

  if (createdLinks.length) state.boardLinks.unshift(...createdLinks);
  return { notes: createdNotes.length, links: createdLinks.length };
}

function topicInputOutput(macroKey) {
  const ioMap = {
    empirical: {
      inputs: {
        it: ["definizioni operative", "meccanismi osservabili", "variabili e misure", "fonti sperimentali"],
        en: ["operational definitions", "observable mechanisms", "variables and measures", "experimental sources"]
      },
      outputs: {
        it: ["spiegazione causale semplice", "mappa meccanismo-evidenza", "flashcard su variabili", "scenario di verifica"],
        en: ["simple causal explanation", "mechanism-evidence map", "variable flashcards", "verification scenario"]
      },
      adaptiveRule: {
        it: "Se l'argomento è ricco di dati, aumenta richiami su cause, variabili e limiti delle evidenze.",
        en: "If the topic is data-heavy, increase recall on causes, variables, and evidence limits."
      }
    },
    procedural: {
      inputs: {
        it: ["passaggi ordinati", "regole operative", "input-output del processo", "errori tipici"],
        en: ["ordered steps", "operational rules", "process input-output", "typical errors"]
      },
      outputs: {
        it: ["procedura ricostruita", "mini debug report", "schede trigger-risposta", "esercizio risolto"],
        en: ["reconstructed procedure", "mini debug report", "trigger-response cards", "solved exercise"]
      },
      adaptiveRule: {
        it: "Se emergono errori di sequenza, comprimi teoria e aumenta esercizi a difficoltà crescente.",
        en: "If sequence errors emerge, compress theory and increase graded exercises."
      }
    },
    visual: {
      inputs: {
        it: ["mappe", "parti", "orientamento", "etichette visive"],
        en: ["maps", "parts", "orientation", "visual labels"]
      },
      outputs: {
        it: ["ricostruzione a memoria", "mappa bianca annotata", "confronto tra viste", "spiegazione spaziale"],
        en: ["memory reconstruction", "annotated blank map", "view comparison", "spatial explanation"]
      },
      adaptiveRule: {
        it: "Se confondi posizioni o parti, sposta il recall su ricostruzione visiva senza supporti.",
        en: "If positions or parts are confused, shift recall toward unsupported visual reconstruction."
      }
    },
    language: {
      inputs: {
        it: ["lessico utile", "strutture ricorrenti", "errori frequenti", "frasi autentiche"],
        en: ["high-value vocabulary", "recurring structures", "frequent errors", "authentic sentences"]
      },
      outputs: {
        it: ["produzione guidata", "trasformazione di frasi", "micro-dialogo", "richiamo libero parlato"],
        en: ["guided production", "sentence transformation", "micro-dialogue", "spoken free recall"]
      },
      adaptiveRule: {
        it: "Se l'errore è produttivo, riduci la lettura passiva e aumenta output parlati o scritti.",
        en: "If the weakness is productive, reduce passive reading and increase spoken or written output."
      }
    },
    applied: {
      inputs: {
        it: ["casi", "regole", "vincoli", "segnali decisionali"],
        en: ["cases", "rules", "constraints", "decision signals"]
      },
      outputs: {
        it: ["decisione motivata", "checklist operativa", "caso comparato", "applicazione con correzione"],
        en: ["justified decision", "operational checklist", "compared case", "application with correction"]
      },
      adaptiveRule: {
        it: "Se manca trasferimento, il sistema alza il peso di scenari, casi studio e scelte motivate.",
        en: "If transfer is weak, the system raises the weight of scenarios, case studies, and justified choices."
      }
    },
    humanities: {
      inputs: {
        it: ["tesi", "fonti", "contesto", "contrasti interpretativi"],
        en: ["theses", "sources", "context", "interpretive contrasts"]
      },
      outputs: {
        it: ["catena argomentativa", "confronto tra tesi", "sintesi critica", "domande di confutazione"],
        en: ["argument chain", "thesis comparison", "critical synthesis", "refutation questions"]
      },
      adaptiveRule: {
        it: "Se il ricordo è superficiale, sostituisci liste e date nude con relazioni, cause e controtesi.",
        en: "If recall stays shallow, replace bare lists and dates with relations, causes, and counter-theses."
      }
    },
    performance: {
      inputs: {
        it: ["routine", "feedback immediato", "errori motori o decisionali", "contesto reale"],
        en: ["routine", "immediate feedback", "motor or decision errors", "real context"]
      },
      outputs: {
        it: ["drill mirato", "scenario sotto pressione", "auto-correzione", "debrief operativo"],
        en: ["targeted drill", "pressure scenario", "self-correction", "operational debrief"]
      },
      adaptiveRule: {
        it: "Se la difficoltà è esecutiva, aumenta ripetizione pratica breve con feedback immediato.",
        en: "If the bottleneck is execution, increase short practical repetition with immediate feedback."
      }
    }
  };
  return ioMap[macroKey] || ioMap.empirical;
}

function buildSequence(title, macroKey) {
  const macro = MACRO_SETS[macroKey];
  const isEn = lang() === "en";
  const steps = isEn
    ? [
        ["Classify the domain", `Place ${title} in the macro-set ${macro.label.en} and identify its key families.`],
        ["Build the first map", `Write what ${title} is, what it is not, and where it is used.`],
        ["Create atomic recall", "Turn each family into direct questions, scenarios, and free recall prompts."],
        ["Apply under constraints", "Use the idea in a real case before trying to move to higher mastery."],
        ["Consolidate and unlock", "Review on adaptive intervals until the next level opens."]
      ]
    : [
        ["Classifica il dominio", `Colloca ${title} nel macro-insieme ${macro.label.it} e individua le sue famiglie chiave.`],
        ["Crea la prima mappa", `Scrivi cos'è ${title}, cosa non è, e dove si usa.`],
        ["Genera richiamo atomico", "Trasforma ogni famiglia in domande dirette, scenari e richiami liberi."],
        ["Applica sotto vincoli", "Usa l'idea in un caso reale prima di salire di livello."],
        ["Consolida e sblocca", "Ripassa su intervalli adattivi finché non si apre il livello successivo."]
      ];
  return steps.map(([titleText, task]) => ({ id: uid("task"), title: titleText, task, why: macro.summary[lang()], minutes: 0, done: false, note: "" }));
}

function buildDeliverables(title, macroKey, totalHours, volume) {
  const count = volume === "high" ? 18 : volume === "medium" ? 12 : 8;
  const isEn = lang() === "en";
  const items = isEn
    ? [
        ["Macro report", `One structured report for ${title} with domain, pyramid, families, and weak points.`],
        ["Starter deck", `${count} flashcards mixed across direct recall, free recall, scenarios, and integrated prompts.`],
        ["Application pack", "3 scenarios, 1 case study, and 1 practical exercise."],
        ["Mastery map", "5 clear phases from Foundation to Autonomy, supported by evidence and real use."]
      ]
    : [
        ["Resoconto macro", `Un report strutturato per ${title} con dominio, piramide, famiglie e punti fragili.`],
        ["Mazzo iniziale", `${count} flashcard miste tra richiamo diretto, richiamo libero, scenari e prompt integrati.`],
        ["Pacchetto applicativo", "3 scenari, 1 caso studio e 1 esercizio pratico."],
        ["Mappa di padronanza", "Progressione in 5 fasi, dalla base all'autonomia, con prove reali di uso."]
      ];
  return items.map(([titleText, task]) => ({ id: uid("deliverable"), title: titleText, task, why: "", minutes: Math.max(10, Math.round((totalHours * 60) / items.length)), done: false, note: "" }));
}

function buildHourPlan(title, macroKey, totalHours, volume, goal) {
  const isEn = lang() === "en";
  const travel = state.settings.journey || "balanced";
  const travelHint = {
    balanced: isEn ? "Keep the pace stable." : "Mantieni un ritmo stabile.",
    speedrunner: isEn ? "Select the essential material quickly." : "Seleziona rapidamente il materiale essenziale.",
    scholar: isEn ? "Check source strength before fixing answers." : "Controlla la forza delle fonti prima di fissare le risposte.",
    warrior: isEn ? "Move quickly toward exercises and real use." : "Sposta presto il lavoro verso esercizi e uso reale."
  }[travel];
  const blocks = Math.max(1, totalHours);
  const macros = MACRO_SETS[macroKey];
  return Array.from({ length: blocks }, (_, index) => {
    const titlesIt = ["Avvio", "Mappa", "Schede", "Controllo", "Applicazione", "Sintesi"];
    const titlesEn = ["Start", "Map", "Cards", "Check", "Application", "Synthesis"];
    const task = isEn
      ? `Hour ${index + 1}: work on ${title} through ${macros.families.en[index % macros.families.en.length]}. ${travelHint}`
      : `Ora ${index + 1}: lavora su ${title} tramite ${macros.families.it[index % macros.families.it.length]}. ${travelHint}`;
    return { id: uid("hour"), title: `${isEn ? titlesEn[index % titlesEn.length] : titlesIt[index % titlesIt.length]}`, task, why: goalHint(goal), minutes: Math.max(20, Math.round((totalHours * 60) / blocks)), done: false, note: "" };
  });
}

function buildDayPlan(title, days, minutes, macroKey) {
  const isEn = lang() === "en";
  const checkpoints = [1, 3, 7, 14, 30].filter((value) => value <= days);
  if (!checkpoints.includes(days)) checkpoints.push(days);
  return [...new Set(checkpoints)].sort((a, b) => a - b).map((day) => ({
    id: uid("day"),
    title: isEn ? `Day ${day}` : `Giorno ${day}`,
    task: isEn
      ? `Reopen ${title} with the ${MACRO_SETS[macroKey].families.en[(day - 1) % MACRO_SETS[macroKey].families.en.length]} family, then validate one scenario.`
      : `Riapri ${title} tramite la famiglia ${MACRO_SETS[macroKey].families.it[(day - 1) % MACRO_SETS[macroKey].families.it.length]}, poi valida uno scenario.`,
    why: isEn ? "Spacing and interleaving preserve long-term access." : "Dilazione e interleaving preservano l'accesso a lungo termine.",
    minutes,
    done: false,
    note: ""
  }));
}

function goalHint(goal) {
  const isEn = lang() === "en";
  const map = {
    understand: isEn ? "Prioritize fast structure." : "Priorità alla struttura veloce.",
    exam: isEn ? "Prioritize high-yield recall." : "Priorità al richiamo ad alto rendimento.",
    work: isEn ? "Prioritize decision and transfer." : "Priorità a decisione e trasferimento.",
    performance: isEn ? "Prioritize execution and feedback." : "Priorità a esecuzione e feedback."
  };
  return map[goal] || map.understand;
}

function buildConcepts(title, macroKey) {
  const families = MACRO_SETS[macroKey].families[lang()];
  const isEn = lang() === "en";
  return families.map((family, index) =>
    createEntity({
      id: uid("concept"),
      title: isEn ? `${title} - ${capitalize(family)}` : `${title} - ${capitalize(family)}`,
      note: isEn
        ? `Focus on the family "${family}" and connect it to one real use case.`
        : `Concentrati sulla famiglia "${family}" e collegala a un caso d'uso reale.`,
      masteryLevel: Math.min(5, index + 1)
    })
  );
}

function buildStarterCards(topic) {
  const prompts = buildRecallPrompts(topic);
  return prompts.map((prompt, index) =>
    createCardEntity({
      topicId: topic.id,
      domainId: topic.domainId,
      prompt: prompt.prompt,
      answer: prompt.answer,
      context: prompt.context,
      type: prompt.type,
      difficulty: (index % 3) + 1,
      dueAt: nowIso(),
      intervalHours: 0,
      intervalIndex: 0,
      confidence: 2,
      reviewCount: 0,
      lapseCount: 0,
      masteryLevel: Math.min(5, Math.floor(index / 2) + 1),
      sourceLevel: Math.min(5, index + 1)
    })
  );
}

function createCardEntity(data) {
  return createEntity({
    id: uid("card"),
    status: data.status || "nuovo",
    topicId: data.topicId,
    domainId: data.domainId,
    prompt: data.prompt,
    answer: data.answer,
    context: data.context,
    type: data.type,
    difficulty: data.difficulty,
    dueAt: data.dueAt,
    intervalHours: data.intervalHours,
    intervalIndex: data.intervalIndex,
    confidence: data.confidence,
    reviewCount: data.reviewCount,
    lapseCount: data.lapseCount,
    masteryLevel: data.masteryLevel,
    responseHistory: data.responseHistory || [],
    sourceLevel: data.sourceLevel
  });
}

function buildRecallPrompts(topic) {
  const macro = MACRO_SETS[topic.domainKey];
  const title = topic.title;
  const families = macro.families[lang()];
  const isEn = lang() === "en";
  const goal = topic.objective || "understand";
  const goalPrompt = goalQuestionFrame(goal, isEn);
  const templates = {
    empirical: [
      {
        type: "direct",
        prompt: isEn ? `Which mechanism explains ${title} most directly?` : `Quale meccanismo spiega più direttamente ${title}?`,
        answer: isEn ? "Name the mechanism, the variable it affects, and one observable consequence." : "Nomina il meccanismo, la variabile che modifica e una conseguenza osservabile.",
        context: isEn ? "Mechanism-first scientific recall." : "Richiamo scientifico centrato sul meccanismo."
      },
      {
        type: "direct",
        prompt: isEn ? `Which variable would you measure first to understand ${title}?` : `Quale variabile misureresti per prima per capire ${title}?`,
        answer: isEn ? "Choose one variable, define it operationally, and explain why it matters." : "Scegli una variabile, definiscila operativamente e spiega perché conta.",
        context: isEn ? "Measurement-oriented recall." : "Richiamo orientato alla misurazione."
      },
      {
        type: "scenario",
        prompt: isEn ? `A claim about ${title} sounds plausible but weak. Which evidence level would you ask for?` : `Un'affermazione su ${title} sembra plausibile ma debole. Quale livello di evidenza chiederesti?`,
        answer: isEn ? "State the evidence tier, the limit of weaker sources, and the reason." : "Indica il livello di evidenza, il limite delle fonti più deboli e il motivo.",
        context: isEn ? "Evidence quality check." : "Controllo della qualità dell'evidenza."
      },
      {
        type: "scenario",
        prompt: isEn ? `If two variables in ${title} move in opposite directions, what is your first hypothesis?` : `Se due variabili in ${title} si muovono in direzioni opposte, qual è la tua prima ipotesi?`,
        answer: isEn ? "Formulate one causal hypothesis and one alternative explanation." : "Formula un'ipotesi causale e una spiegazione alternativa.",
        context: isEn ? "Causal reasoning under uncertainty." : "Ragionamento causale sotto incertezza."
      },
      {
        type: "free",
        prompt: isEn ? `Explain ${title} as mechanism -> evidence -> limit -> use.` : `Spiega ${title} come meccanismo -> evidenza -> limite -> uso.`,
        answer: isEn ? "Use a four-step chain without notes." : "Usa una catena in quattro passaggi senza appunti.",
        context: isEn ? "Free recall for scientific structure." : "Richiamo libero per la struttura scientifica."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier should dominate ${title} for ${goalPrompt}?` : `Quale livello della piramide dovrebbe dominare ${title} per ${goalPrompt}?`,
        answer: isEn ? "Choose the tier and justify it against a weaker alternative." : "Scegli il livello e giustificalo contro un'alternativa più debole.",
        context: isEn ? "Macro-set pyramid alignment." : "Allineamento con la piramide del macro-insieme."
      }
    ],
    procedural: [
      {
        type: "direct",
        prompt: isEn ? `What is the minimal ordered sequence that makes ${title} work?` : `Qual è la sequenza minima ordinata che fa funzionare ${title}?`,
        answer: isEn ? "List the steps in order and state the output of each one." : "Elenca i passaggi in ordine e indica l'output di ciascuno.",
        context: isEn ? "Procedure-first recall." : "Richiamo centrato sulla procedura."
      },
      {
        type: "direct",
        prompt: isEn ? `Where does ${title} usually fail first?` : `Dove fallisce di solito per primo ${title}?`,
        answer: isEn ? "Name the fragile step, the symptom, and the corrective check." : "Nomina il passaggio fragile, il sintomo e il controllo correttivo.",
        context: isEn ? "Debug-oriented recall." : "Richiamo orientato al debug."
      },
      {
        type: "scenario",
        prompt: isEn ? `An output from ${title} is wrong. Which input or rule do you inspect first?` : `Un output di ${title} è sbagliato. Quale input o regola controlli per primo?`,
        answer: isEn ? "State the first check, the reason, and the expected correction." : "Indica il primo controllo, il motivo e la correzione attesa.",
        context: isEn ? "Procedural diagnosis." : "Diagnosi procedurale."
      },
      {
        type: "scenario",
        prompt: isEn ? `How would you transfer ${title} to a slightly different problem?` : `Come trasferiresti ${title} a un problema leggermente diverso?`,
        answer: isEn ? "Keep the invariant rule and change only what the new input requires." : "Mantieni la regola invariata e cambia solo ciò che il nuovo input richiede.",
        context: isEn ? "Transfer across variants." : "Trasferimento tra varianti."
      },
      {
        type: "free",
        prompt: isEn ? `Reconstruct ${title} from input -> rule -> transformation -> check.` : `Ricostruisci ${title} come input -> regola -> trasformazione -> controllo.`,
        answer: isEn ? "Say the chain without notes, then point to the fragile passage." : "Esponi la catena senza appunti, poi indica il passaggio fragile.",
        context: isEn ? "Free reconstruction." : "Ricostruzione libera."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier best protects ${title} from shortcut mistakes?` : `Quale livello della piramide protegge meglio ${title} dagli errori da scorciatoia?`,
        answer: isEn ? "Choose the tier and explain how it prevents false fluency." : "Scegli il livello e spiega come previene la falsa fluidità.",
        context: isEn ? "Evidence against procedural illusion." : "Evidenza contro l'illusione procedurale."
      }
    ],
    visual: [
      {
        type: "direct",
        prompt: isEn ? `Which part or zone anchors the whole map of ${title}?` : `Quale parte o zona ancora l'intera mappa di ${title}?`,
        answer: isEn ? "Name the anchor, then attach the nearest parts around it." : "Nomina l'ancora e poi collega le parti più vicine.",
        context: isEn ? "Spatial anchor recall." : "Richiamo con ancora spaziale."
      },
      {
        type: "direct",
        prompt: isEn ? `What label do people confuse most often in ${title}?` : `Quale etichetta si confonde più spesso in ${title}?`,
        answer: isEn ? "Name the label, the common confusion, and the visual cue that fixes it." : "Nomina l'etichetta, la confusione tipica e il cue visivo che la corregge.",
        context: isEn ? "Visual discrimination." : "Discriminazione visiva."
      },
      {
        type: "scenario",
        prompt: isEn ? `Rebuild ${title} from a blank map: where do you start and why?` : `Ricostruisci ${title} da una mappa bianca: da dove parti e perché?`,
        answer: isEn ? "Start from the anchor, then expand by relation and orientation." : "Parti dall'ancora, poi espandi per relazione e orientamento.",
        context: isEn ? "Blank-map retrieval." : "Richiamo da mappa bianca."
      },
      {
        type: "scenario",
        prompt: isEn ? `Two views of ${title} disagree. How do you reconcile them?` : `Due viste di ${title} sembrano in conflitto. Come le riconcili?`,
        answer: isEn ? "State the viewpoint change, the stable structure, and the differing surface cue." : "Indica il cambio di vista, la struttura stabile e il cue superficiale che cambia.",
        context: isEn ? "Cross-view comparison." : "Confronto tra viste."
      },
      {
        type: "free",
        prompt: isEn ? `Describe ${title} as anchor -> relation -> orientation -> label.` : `Descrivi ${title} come ancora -> relazione -> orientamento -> etichetta.`,
        answer: isEn ? "Use that order without looking at the diagram." : "Usa quest'ordine senza guardare il diagramma.",
        context: isEn ? "Structured free recall for spatial memory." : "Richiamo libero strutturato per la memoria spaziale."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier should you trust most when rebuilding ${title} from memory?` : `Quale livello della piramide dovresti fidarti di più quando ricostruisci ${title} da memoria?`,
        answer: isEn ? "Choose the tier that best preserves spatial reliability and explain why." : "Scegli il livello che preserva meglio l'affidabilità spaziale e spiegane il motivo.",
        context: isEn ? "Visual source selection." : "Selezione visiva della fonte."
      }
    ],
    language: [
      {
        type: "direct",
        prompt: isEn ? `Which structure lets you produce ${title} correctly in one sentence?` : `Quale struttura ti permette di produrre ${title} correttamente in una frase?`,
        answer: isEn ? "Name the structure and produce one clean example." : "Nomina la struttura e produci un esempio pulito.",
        context: isEn ? "Production-oriented recall." : "Richiamo orientato alla produzione."
      },
      {
        type: "direct",
        prompt: isEn ? `Which error pattern appears most often in ${title}?` : `Quale pattern di errore appare più spesso in ${title}?`,
        answer: isEn ? "State the error, the correction, and one cue to catch it early." : "Indica l'errore, la correzione e un cue per intercettarlo presto.",
        context: isEn ? "Error-focused language recall." : "Richiamo linguistico centrato sull'errore."
      },
      {
        type: "scenario",
        prompt: isEn ? `Turn ${title} into a short usable exchange.` : `Trasforma ${title} in un breve scambio utilizzabile.`,
        answer: isEn ? "Produce two lines that sound natural and grammatically stable." : "Produci due battute naturali e grammaticalmente stabili.",
        context: isEn ? "Contextual language transfer." : "Trasferimento linguistico contestuale."
      },
      {
        type: "scenario",
        prompt: isEn ? `Transform a wrong sentence about ${title} into a correct one.` : `Trasforma una frase sbagliata su ${title} in una corretta.`,
        answer: isEn ? "Keep meaning stable, change the faulty structure." : "Mantieni stabile il significato e correggi la struttura difettosa.",
        context: isEn ? "Correction through transformation." : "Correzione tramite trasformazione."
      },
      {
        type: "free",
        prompt: isEn ? `Produce ${title} as meaning -> structure -> example -> correction.` : `Produci ${title} come significato -> struttura -> esempio -> correzione.`,
        answer: isEn ? "Say it or write it without support." : "Dillo o scrivilo senza supporto.",
        context: isEn ? "Structured free production." : "Produzione libera strutturata."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier gives the best examples for stabilizing ${title}?` : `Quale livello della piramide dà gli esempi migliori per stabilizzare ${title}?`,
        answer: isEn ? "Choose the tier with authentic, reusable usage and justify it." : "Scegli il livello con uso autentico e riutilizzabile, poi giustificalo.",
        context: isEn ? "Authentic usage selection." : "Selezione dell'uso autentico."
      }
    ],
    applied: [
      {
        type: "direct",
        prompt: isEn ? `Which rule decides the first move in ${title}?` : `Quale regola decide la prima mossa in ${title}?`,
        answer: isEn ? "Name the rule, the trigger, and the first operational decision." : "Nomina la regola, il trigger e la prima decisione operativa.",
        context: isEn ? "Rule-to-decision recall." : "Richiamo regola-decisione."
      },
      {
        type: "direct",
        prompt: isEn ? `Which constraint changes the decision most in ${title}?` : `Quale vincolo cambia di più la decisione in ${title}?`,
        answer: isEn ? "State the constraint, its effect, and the correction signal." : "Indica il vincolo, il suo effetto e il segnale di correzione.",
        context: isEn ? "Constraint-based recall." : "Richiamo basato sui vincoli."
      },
      {
        type: "scenario",
        prompt: isEn ? `A real case in ${title} is ambiguous. What do you decide first?` : `Un caso reale in ${title} è ambiguo. Cosa decidi per prima cosa?`,
        answer: isEn ? "Choose one decision, justify it, and name the strongest supporting tier." : "Scegli una decisione, giustificala e nomina il livello di supporto più forte.",
        context: isEn ? "Decision under ambiguity." : "Decisione sotto ambiguità."
      },
      {
        type: "scenario",
        prompt: isEn ? `Compare two cases in ${title}: what stays stable and what changes?` : `Confronta due casi in ${title}: cosa resta stabile e cosa cambia?`,
        answer: isEn ? "Hold the governing rule stable and vary the context-sensitive constraint." : "Mantieni stabile la regola guida e varia il vincolo sensibile al contesto.",
        context: isEn ? "Case comparison for transfer." : "Confronto di casi per il trasferimento."
      },
      {
        type: "free",
        prompt: isEn ? `Summarize ${title} as case -> rule -> constraint -> decision -> signal.` : `Riassumi ${title} come caso -> regola -> vincolo -> decisione -> segnale.`,
        answer: isEn ? "Use the chain without notes." : "Usa la catena senza appunti.",
        context: isEn ? "Applied free recall." : "Richiamo libero applicato."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier should dominate when ${title} affects a real decision?` : `Quale livello della piramide deve dominare quando ${title} influenza una decisione reale?`,
        answer: isEn ? "Choose the tier with the best decision reliability and justify it." : "Scegli il livello con la miglior affidabilità decisionale e giustificalo.",
        context: isEn ? "Decision reliability through source quality." : "Affidabilità decisionale tramite qualità della fonte."
      }
    ],
    humanities: [
      {
        type: "direct",
        prompt: isEn ? `What is the central thesis inside ${title}?` : `Qual è la tesi centrale dentro ${title}?`,
        answer: isEn ? "State the thesis, its context, and one contrast." : "Esponi la tesi, il contesto e un contrasto.",
        context: isEn ? "Thesis-first recall." : "Richiamo centrato sulla tesi."
      },
      {
        type: "direct",
        prompt: isEn ? `Which contrast helps you not flatten ${title}?` : `Quale contrasto ti aiuta a non appiattire ${title}?`,
        answer: isEn ? "Name the opposing interpretation and the key difference." : "Nomina l'interpretazione opposta e la differenza chiave.",
        context: isEn ? "Interpretive contrast recall." : "Richiamo del contrasto interpretativo."
      },
      {
        type: "scenario",
        prompt: isEn ? `A reader oversimplifies ${title}. What counterpoint do you add first?` : `Un lettore semplifica troppo ${title}. Quale controtesi aggiungi per prima?`,
        answer: isEn ? "Add one source-based correction and one contextual nuance." : "Aggiungi una correzione basata su fonte e una sfumatura di contesto.",
        context: isEn ? "Refutation and nuance." : "Confutazione e sfumatura."
      },
      {
        type: "scenario",
        prompt: isEn ? `Compare two interpretations of ${title}. Which one holds better and why?` : `Confronta due interpretazioni di ${title}. Quale regge meglio e perché?`,
        answer: isEn ? "Choose one, justify it, and acknowledge the strongest objection." : "Scegline una, giustificala e riconosci l'obiezione più forte.",
        context: isEn ? "Argument comparison." : "Confronto argomentativo."
      },
      {
        type: "free",
        prompt: isEn ? `Explain ${title} as thesis -> context -> contrast -> source -> implication.` : `Spiega ${title} come tesi -> contesto -> contrasto -> fonte -> implicazione.`,
        answer: isEn ? "Use the chain without flattening differences." : "Usa la catena senza appiattire le differenze.",
        context: isEn ? "Humanities free recall." : "Richiamo libero umanistico."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier should lead when you defend ${title} in an argument?` : `Quale livello della piramide dovrebbe guidare quando difendi ${title} in un'argomentazione?`,
        answer: isEn ? "Choose the tier with the strongest interpretive support and explain why." : "Scegli il livello con il sostegno interpretativo più forte e spiegane il motivo.",
        context: isEn ? "Argument support by source tier." : "Sostegno argomentativo per livello di fonte."
      }
    ],
    performance: [
      {
        type: "direct",
        prompt: isEn ? `Which cue triggers the correct execution in ${title}?` : `Quale cue innesca l'esecuzione corretta in ${title}?`,
        answer: isEn ? "Name the cue, the action, and the immediate feedback sign." : "Nomina il cue, l'azione e il segnale di feedback immediato.",
        context: isEn ? "Execution cue recall." : "Richiamo del cue esecutivo."
      },
      {
        type: "direct",
        prompt: isEn ? `What error appears first when ${title} breaks down under pressure?` : `Quale errore appare per primo quando ${title} cede sotto pressione?`,
        answer: isEn ? "Name the error, the correction, and the next drill." : "Nomina l'errore, la correzione e il drill successivo.",
        context: isEn ? "Pressure error recall." : "Richiamo dell'errore sotto pressione."
      },
      {
        type: "scenario",
        prompt: isEn ? `You must perform ${title} in real time. What do you simplify first?` : `Devi eseguire ${title} in tempo reale. Cosa semplifichi per prima cosa?`,
        answer: isEn ? "Keep the key cue stable, trim noise, and protect the feedback loop." : "Mantieni stabile il cue chiave, riduci il rumore e proteggi il loop di feedback.",
        context: isEn ? "Real-time performance transfer." : "Trasferimento prestativo in tempo reale."
      },
      {
        type: "scenario",
        prompt: isEn ? `A repetition of ${title} is inconsistent. What do you check?` : `Una ripetizione di ${title} è incoerente. Cosa controlli?`,
        answer: isEn ? "Check cue consistency, rhythm, and correction timing." : "Controlla coerenza del cue, ritmo e timing della correzione.",
        context: isEn ? "Consistency diagnosis." : "Diagnosi di coerenza."
      },
      {
        type: "free",
        prompt: isEn ? `Describe ${title} as cue -> execution -> feedback -> correction -> repeat.` : `Descrivi ${title} come cue -> esecuzione -> feedback -> correzione -> ripetizione.`,
        answer: isEn ? "State the chain without losing the timing." : "Esponi la catena senza perdere il timing.",
        context: isEn ? "Performance free recall." : "Richiamo libero della performance."
      },
      {
        type: "integrated",
        prompt: isEn ? `Which pyramid tier improves real execution of ${title} most reliably?` : `Quale livello della piramide migliora in modo più affidabile l'esecuzione reale di ${title}?`,
        answer: isEn ? "Choose the tier that best improves repeatable execution and explain why." : "Scegli il livello che migliora meglio l'esecuzione ripetibile e spiegane il motivo.",
        context: isEn ? "Performance support by source tier." : "Supporto alla performance per livello di fonte."
      }
    ]
  };
  return (templates[topic.domainKey] || templates.empirical).map((item) => ({
    ...item,
    prompt: `${item.prompt} ${goalPrompt}`
  }));
}

function buildApplicationSet(topic) {
  const isEn = lang() === "en";
  const families = MACRO_SETS[topic.domainKey].families[lang()];
  const title = topic.title;
  const itemsByMacro = {
    empirical: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Interpret a real claim about ${title} using mechanism, variable, and evidence tier.` : `Interpreta un'affermazione reale su ${title} usando meccanismo, variabile e livello di evidenza.`, expectedSignals: [families[0], families[2], isEn ? "evidence" : "evidenza"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Choose the first measurable signal you would track in ${title} and justify it.` : `Scegli il primo segnale misurabile che tracceresti in ${title} e giustificalo.`, expectedSignals: [families[2], isEn ? "measure" : "misura", isEn ? "why" : "perché"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Face a conflicting result in ${title}: explain the main hypothesis and one alternative.` : `Affronta un risultato in conflitto in ${title}: spiega l'ipotesi principale e un'alternativa.`, expectedSignals: [families[4], isEn ? "alternative" : "alternativa", isEn ? "cause" : "causa"], masteryLevel: 3 }
    ],
    procedural: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Reconstruct ${title} step by step for a beginner and highlight the first failure point.` : `Ricostruisci ${title} passo per passo per un principiante e segnala il primo punto di fallimento.`, expectedSignals: [families[0], families[1], isEn ? "output" : "output"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Debug a wrong result in ${title}: where do you inspect first and why?` : `Fai debug di un risultato sbagliato in ${title}: dove controlli per primo e perché?`, expectedSignals: [families[1], isEn ? "check" : "controllo", isEn ? "reason" : "motivo"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Adapt ${title} to a variant case with a changed input.` : `Adatta ${title} a un caso variante con input modificato.`, expectedSignals: [families[3], families[4], isEn ? "rule" : "regola"], masteryLevel: 3 }
    ],
    visual: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Rebuild the main map of ${title} from memory and explain your starting anchor.` : `Ricostruisci da memoria la mappa principale di ${title} e spiega la tua ancora iniziale.`, expectedSignals: [families[0], families[4], isEn ? "anchor" : "ancora"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Correct a common visual confusion inside ${title}.` : `Correggi una confusione visiva comune dentro ${title}.`, expectedSignals: [families[3], isEn ? "cue" : "cue", isEn ? "difference" : "differenza"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Compare two views of ${title} and reconcile them.` : `Confronta due viste di ${title} e riconciliale.`, expectedSignals: [families[2], families[4], isEn ? "orientation" : "orientamento"], masteryLevel: 3 }
    ],
    language: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Produce ${title} in a short real exchange.` : `Produci ${title} in un breve scambio reale.`, expectedSignals: [families[0], families[1], isEn ? "example" : "esempio"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Transform an incorrect use of ${title} into a correct one.` : `Trasforma un uso scorretto di ${title} in uno corretto.`, expectedSignals: [families[3], isEn ? "correction" : "correzione", isEn ? "structure" : "struttura"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Use ${title} in a new context without losing naturalness.` : `Usa ${title} in un contesto nuovo senza perdere naturalezza.`, expectedSignals: [families[2], families[4], isEn ? "context" : "contesto"], masteryLevel: 3 }
    ],
    applied: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Choose the first decision in a real case about ${title} and justify it.` : `Scegli la prima decisione in un caso reale su ${title} e giustificala.`, expectedSignals: [families[1], families[3], isEn ? "decision" : "decisione"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Explain which constraint changes your decision most in ${title}.` : `Spiega quale vincolo cambia di più la tua decisione in ${title}.`, expectedSignals: [families[2], isEn ? "constraint" : "vincolo", isEn ? "signal" : "segnale"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Compare two cases in ${title} and say what remains stable.` : `Confronta due casi in ${title} e indica cosa resta stabile.`, expectedSignals: [families[0], families[1], isEn ? "stable" : "stabile"], masteryLevel: 3 }
    ],
    humanities: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Defend the main thesis of ${title} with context and one contrast.` : `Difendi la tesi principale di ${title} con contesto e un contrasto.`, expectedSignals: [families[0], families[1], families[2]], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Refute an oversimplified reading of ${title}.` : `Confuta una lettura troppo semplificata di ${title}.`, expectedSignals: [families[4], isEn ? "source" : "fonte", isEn ? "difference" : "differenza"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Compare two interpretations of ${title} and decide which is stronger.` : `Confronta due interpretazioni di ${title} e decidi quale è più forte.`, expectedSignals: [families[3], isEn ? "argument" : "argomento", isEn ? "objection" : "obiezione"], masteryLevel: 3 }
    ],
    performance: [
      { type: "scenario", title: isEn ? "Scenario 1" : "Scenario 1", prompt: isEn ? `Describe the cue that starts the correct execution of ${title}.` : `Descrivi il cue che avvia l'esecuzione corretta di ${title}.`, expectedSignals: [families[0], families[1], isEn ? "feedback" : "feedback"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 2" : "Scenario 2", prompt: isEn ? `Correct the first recurring error in ${title}.` : `Correggi il primo errore ricorrente in ${title}.`, expectedSignals: [families[4], isEn ? "error" : "errore", isEn ? "drill" : "drill"], masteryLevel: 2 },
      { type: "scenario", title: isEn ? "Scenario 3" : "Scenario 3", prompt: isEn ? `Apply ${title} under pressure without losing the feedback loop.` : `Applica ${title} sotto pressione senza perdere il loop di feedback.`, expectedSignals: [families[2], families[3], isEn ? "repeat" : "ripetizione"], masteryLevel: 3 }
    ]
  };
  const items = (itemsByMacro[topic.domainKey] || itemsByMacro.empirical).map((item, index) => ({
    ...item,
    title: item.type === "scenario"
      ? `${isEn ? "Scenario" : "Scenario"} · ${capitalize(families[index % families.length] || title)}`
      : item.title
  }));
  items.push(
    {
      type: "case-study",
      title: isEn ? "Case study" : "Caso studio",
      prompt: isEn ? `Write a case study for ${title}: context, problem, action, result, correction signal.` : `Scrivi un caso studio per ${title}: contesto, problema, azione, risultato, segnale di correzione.`,
      expectedSignals: [isEn ? "context" : "contesto", isEn ? "result" : "risultato", isEn ? "signal" : "segnale"],
      masteryLevel: 4
    },
    {
      type: "exercise",
      title: isEn ? "Practical exercise" : "Esercizio pratico",
      prompt: isEn ? `Design one practical exercise that tests ${title} under real constraints.` : `Progetta un esercizio pratico che testi ${title} sotto vincoli reali.`,
      expectedSignals: [isEn ? "constraint" : "vincolo", isEn ? "metric" : "metrica", isEn ? "error" : "errore"],
      masteryLevel: 4
    }
  );
  return items.map((item) => normalizeApplication({ ...item, topicId: topic.id, domainId: topic.domainId }));
}

function goalQuestionFrame(goal, isEn) {
  const map = {
    understand: isEn ? "Keep it simple and structural." : "Mantienila semplice e strutturale.",
    exam: isEn ? "Answer as if you had to retrieve it under exam pressure." : "Rispondi come se dovessi richiamarlo sotto pressione d'esame.",
    work: isEn ? "Anchor the answer to a usable real decision." : "Ancora la risposta a una decisione reale utilizzabile.",
    performance: isEn ? "Think in terms of execution, correction, and repeatability." : "Pensa in termini di esecuzione, correzione e ripetibilità."
  };
  return map[goal] || map.understand;
}

function rewardCatalog() {
  return [
    { id: "star-fragment", name: { it: "Frammento di stella", en: "Star Fragment" }, description: { it: "Rinforza la memoria a breve termine.", en: "Strengthens short-term memory." } },
    { id: "mnemo-key", name: { it: "Chiave mnemo", en: "Mnemo Key" }, description: { it: "Apre una stanza successiva del livello.", en: "Opens a later level room." } },
    { id: "focus-core", name: { it: "Nucleo focus", en: "Focus Core" }, description: { it: "Premia applicazione e correzione.", en: "Rewards application and correction." } },
    { id: "cosmic-map", name: { it: "Mappa cosmica", en: "Cosmic Map" }, description: { it: "Segna il dominio come conosciuto.", en: "Marks the domain as known." } },
    { id: "cosmic-crown", name: { it: "Corona di Mnemosyne", en: "Crown of Mnemosyne" }, description: { it: "Premio per il boss finale.", en: "Reward for the final boss." } }
  ];
}

function rewardById(id) {
  return rewardCatalog().find((reward) => reward.id === id) || rewardCatalog()[0];
}

function addReward(rewardId, quantity = 1) {
  let reward = state.inventory.find((item) => item.rewardId === rewardId);
  if (!reward) {
    reward = normalizeInventory({ rewardId, quantity, createdAt: nowIso(), updatedAt: nowIso() });
    state.inventory.unshift(reward);
  } else {
    reward.quantity += quantity;
    reward.updatedAt = nowIso();
  }
}

function currentTopic() {
  return state.topics.find((topic) => topic.id === state.activeTopicId) || state.topics[0] || null;
}

function topicBoardNotes(topicId) {
  return state.boardNotes
    .filter((note) => note.topicId === topicId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

function topicBoardLinks(topicId) {
  return state.boardLinks
    .filter((link) => link.topicId === topicId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

function topicCards(topicId) {
  return state.cards.filter((card) => card.topicId === topicId);
}

function topicApplications(topicId) {
  return state.applications.filter((application) => application.topicId === topicId);
}

function topicReviews(topicId) {
  const ids = new Set(topicCards(topicId).map((card) => card.id));
  return state.sessions.flatMap((session) => session.events || []).filter((event) => ids.has(event.cardId));
}

function levelName(level) {
  return MASTERY_LEVELS.find((item) => item.value === level)?.title[lang()] || `L${level}`;
}

function applyLanguage() {
  const copy = t();
  document.documentElement.lang = "it";
  document.title = copy.appTitle;
  $("h1").textContent = copy.appTitle;
  $(".topbar .eyebrow").textContent = copy.eyebrow;
  refs.tutorialBtn.title = copy.tutorial.title;
  refs.tutorialBtn.setAttribute("aria-label", copy.tutorial.title);
  refs.tutorialBtn.querySelector("span").textContent = copy.tutorialShort;
  refs.exportBtn.title = copy.exportData;
  refs.exportBtn.setAttribute("aria-label", copy.exportData);
  refs.exportBtn.querySelector("span").textContent = copy.exportShort;
  refs.resetBtn.title = copy.resetAll;
  refs.resetBtn.setAttribute("aria-label", copy.resetAll);
  refs.resetBtn.querySelector("span").textContent = copy.resetShort;
  $$(".metric p").forEach((node, index) => { node.textContent = copy.dashboard[index]; });
  refs.dueMetricBtn.title = copy.misc.dashboardActions.due;
  refs.dueMetricBtn.setAttribute("aria-label", copy.misc.dashboardActions.due);
  refs.totalMetricBtn.title = copy.misc.dashboardActions.cards;
  refs.totalMetricBtn.setAttribute("aria-label", copy.misc.dashboardActions.cards);
  refs.masteryMetricBtn.title = copy.misc.dashboardActions.retention;
  refs.masteryMetricBtn.setAttribute("aria-label", copy.misc.dashboardActions.retention);
  refs.tabs.forEach((tab) => {
    tab.innerHTML = `
      <span class="tab-label">${escapeHtml(copy.tabs[tab.dataset.tab])}</span>
      <span class="tab-hint">${escapeHtml(copy.tabHints[tab.dataset.tab])}</span>
    `;
    const guide = workspaceGuideCopy(tab.dataset.tab);
    tab.title = guide.intro;
    tab.setAttribute("aria-label", `${copy.tabs[tab.dataset.tab]} - ${guide.intro}`);
  });
  refs.menuGuideText.textContent = copy.menuGuide;

  refs.loreEyebrow.textContent = copy.lore.eyebrow;
  refs.loreTitle.textContent = copy.lore.title;
  refs.loreSubtitle.textContent = copy.lore.subtitle;
  refs.loreSignal.textContent = state.settings.username ? copy.lore.signalNamed.replace("{name}", state.settings.username) : copy.lore.signalEmpty;
  refs.guideEyebrow.textContent = copy.lore.guideEyebrow;
  refs.guideSteps.innerHTML = copy.lore.guideSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  refs.inventoryTitle.textContent = copy.lore.inventory;

  refs.profileEyebrow.textContent = copy.profile.eyebrow;
  refs.profileGreeting.textContent = state.settings.username ? copy.profile.named.replace("{name}", state.settings.username) : copy.profile.unnamed;
  refs.profileSubtitle.textContent = `${copy.profile.subtitle} ${lang() === "en" ? "Active mode" : "Modalità attiva"}: ${capitalize(copy.profile.journeyDescriptions[state.settings.journey])}.`;
  refs.usernameLabel.textContent = copy.profile.username;
  refs.usernameInput.placeholder = copy.profile.usernamePlaceholder;
  refs.usernameInput.value = state.settings.username || "";
  refs.journeyLabel.textContent = copy.profile.journey;
  setSelectOptions(refs.journeyInput, copy.profile.journeys, state.settings.journey);
  refs.saveProfileBtn.textContent = copy.profile.save;

  $("#planner .section-heading h2").textContent = copy.planner.title;
  $("#planner .section-heading p").textContent = copy.planner.subtitle;
  setLabel(refs.topicInput, copy.planner.topic);
  refs.topicInput.placeholder = copy.planner.topicPlaceholder;
  setLabel(refs.goalInput, copy.planner.goal);
  setLabel(refs.minutesInput, copy.planner.minutes);
  setLabel(refs.daysInput, copy.planner.horizon);
  setLabel(refs.totalHoursInput, copy.planner.totalHours);
  setLabel(refs.volumeInput, copy.planner.volume);
  setLabel(refs.domainInput, copy.planner.domain);
  refs.planForm.querySelector("button[type='submit']").textContent = copy.planner.create;
  $(".plan-header .eyebrow").textContent = copy.planner.activePlan;
  refs.seedCardsBtn.textContent = copy.planner.seedCards;
  refs.topicReportHeading.textContent = copy.planner.reportHeading;
  refs.macroSetHeading.textContent = copy.planner.macroHeading;
  $(".plan-grid article:nth-child(1) h3").textContent = copy.planner.sequence;
  $(".plan-grid article:nth-child(2) h3").textContent = copy.planner.deliverables;
  refs.hourPlanList.closest("article").querySelector("h3").textContent = copy.planner.hourlyPlan;
  refs.dayPlanList.closest("article").querySelector("h3").textContent = copy.planner.calendar;
  refs.recallAdviceBox.closest("article").querySelector("h3").textContent = copy.planner.activeRecall;
  refs.scienceMethodBox.closest("article").querySelector("h3").textContent = copy.planner.method;
  refs.memoryPalaceHeading.textContent = copy.planner.memoryPalace;
  refs.qualityCheckList.closest("article").querySelector("h3").textContent = copy.planner.quality;
  $(".saved-research h2").textContent = copy.planner.saved;
  $(".saved-research p").textContent = copy.planner.savedSubtitle;

  refs.dungeonEyebrow.textContent = lang() === "en" ? "Mastery path" : "Percorso di padronanza";
  refs.dungeonTitle.textContent = lang() === "en" ? "5-level progression" : "Progressione in 5 livelli";

  refs.boardHeading.textContent = copy.board.title;
  refs.boardSubtitle.textContent = copy.board.subtitle;
  refs.seedBoardBtn.textContent = copy.board.seed;
  refs.boardNoteHeading.textContent = copy.board.noteHeading;
  refs.noteTitleLabel.textContent = copy.board.noteTitle;
  refs.noteTitleInput.placeholder = copy.board.noteTitlePlaceholder;
  refs.noteBodyLabel.textContent = copy.board.noteBody;
  refs.noteBodyInput.placeholder = copy.board.noteBodyPlaceholder;
  refs.noteTypeLabel.textContent = copy.board.noteType;
  refs.addBoardNoteBtn.textContent = copy.board.addNote;
  refs.boardLinkHeading.textContent = copy.board.linkHeading;
  refs.connectionFromLabel.textContent = copy.board.linkFrom;
  refs.connectionToLabel.textContent = copy.board.linkTo;
  refs.connectionTypeLabel.textContent = copy.board.linkType;
  refs.addConnectionBtn.textContent = copy.board.addConnection;
  refs.boardScienceHeading.textContent = copy.board.scienceHeading;
  refs.boardMapHeading.textContent = copy.board.mapHeading;
  refs.boardMapSubtitle.textContent = copy.board.mapSubtitle;
  refs.boardConnectionsHeading.textContent = copy.board.connectionsHeading;

  refs.reasoningHeading.textContent = copy.reasoning.title;
  refs.reasoningSubtitle.textContent = copy.reasoning.subtitle;
  refs.reasoningEyebrow.textContent = copy.reasoning.eyebrow;
  refs.reasoningTopicLabel.textContent = copy.reasoning.topicLabel;
  refs.reasoningTopicInput.placeholder = copy.reasoning.topicPlaceholder;
  refs.reasoningOutputEyebrow.textContent = copy.reasoning.outputEyebrow;
  refs.reasoningOutputTitle.textContent = copy.reasoning.outputTitle;
  refs.reasoningOutputLead.textContent = copy.reasoning.outputLead;
  refs.newReasoningBtn.textContent = copy.reasoning.regenerate;
  refs.saveReasoningBtn.textContent = copy.reasoning.save;
  setLabel(refs.reasoningNoteInput, lang() === "en" ? "Fast synthesis" : "Sintesi veloce");
  refs.reasoningNoteInput.placeholder = copy.reasoning.placeholder;

  $("#capture .section-heading h2").textContent = lang() === "en" ? "Create effective cards" : "Crea schede efficaci";
  $("#capture .section-heading p").textContent = lang() === "en"
    ? "Build direct prompts, scenarios, and free recall cards from real use."
    : "Costruisci prompt diretti, scenari e richiami liberi a partire dall'uso reale.";
  setLabel(refs.questionInput, lang() === "en" ? "What do you want to remember?" : "Cosa vuoi ricordare?");
  setLabel(refs.answerInput, lang() === "en" ? "Essential answer" : "Risposta essenziale");
  setLabel(refs.contextInput, lang() === "en" ? "Real context" : "Contesto reale");
  setLabel(refs.tagInput, lang() === "en" ? "Topic tag" : "Tag argomento");
  setLabel(refs.typeInput, lang() === "en" ? "Card type" : "Tipo di scheda");
  setLabel(refs.difficultyInput, lang() === "en" ? "Initial difficulty" : "Difficoltà iniziale");
  refs.submitCardBtn.textContent = state.editingCardId ? (lang() === "en" ? "Save edit" : "Salva modifica") : (lang() === "en" ? "Add to memory" : "Aggiungi alla memoria");

  $("#review .section-heading h2").textContent = copy.review.title;
  $("#review .section-heading p").textContent = copy.review.subtitle;
  refs.startReviewBtn.textContent = copy.review.start;
  refs.timerEyebrow.textContent = copy.review.timerEyebrow;
  refs.timerPresetLabel.textContent = copy.review.timerPreset;
  refs.timerStartBtn.textContent = copy.review.timerStart;
  refs.timerPauseBtn.textContent = copy.review.timerPause;
  refs.timerResetBtn.textContent = copy.review.timerReset;
  refs.studyGuideEyebrow.textContent = copy.review.guideEyebrow;
  refs.studyGuideHeading.textContent = copy.review.guideTitle;
  refs.studyGuideStatus.textContent = copy.review.guideStatus;
  refs.confidenceLabel.textContent = copy.review.confidence;
  setSelectOptions(refs.confidenceInput, copy.review.confidenceOptions, refs.confidenceInput.value || "2");
  refs.recallInput.placeholder = copy.review.placeholder;
  refs.revealBtn.textContent = copy.review.reveal;
  Object.entries(copy.review.ratings).forEach(([key, label]) => {
    const button = refs.ratingRow.querySelector(`[data-rating="${key}"]`);
    if (button) button.textContent = label;
  });

  $("#repetitions .section-heading h2").textContent = copy.repetitions.title;
  $("#repetitions .section-heading p").textContent = copy.repetitions.subtitle;
  refs.generateDailyBtn.textContent = copy.repetitions.button;
  refs.dailyChallengeTitle.textContent = copy.repetitions.heading;

  refs.anxietyHeading.textContent = copy.anxiety.title;
  refs.anxietySubtitle.textContent = copy.anxiety.subtitle;
  refs.anxietySafetyHeading.textContent = copy.anxiety.safetyHeading;
  refs.anxietySafetyText.textContent = copy.anxiety.safetyText;
  refs.anxietyNowEyebrow.textContent = copy.anxiety.nowEyebrow;
  refs.anxietyNowTitle.textContent = copy.anxiety.nowTitle;
  refs.anxietyNowLead.textContent = copy.anxiety.nowLead;
  refs.anxietyDistressLabel.textContent = copy.anxiety.distress;
  refs.anxietyFactsLabel.textContent = copy.anxiety.facts;
  refs.anxietyFactsInput.placeholder = copy.anxiety.factsPlaceholder;
  refs.groundingPlanBtn.textContent = copy.anxiety.groundingButton;
  refs.groundingOutputHeading.textContent = copy.anxiety.groundingHeading;
  refs.thoughtRecordEyebrow.textContent = copy.anxiety.thoughtEyebrow;
  refs.thoughtRecordTitle.textContent = copy.anxiety.thoughtTitle;
  refs.thoughtRecordLead.textContent = copy.anxiety.thoughtLead;
  refs.anxietyTriggerLabel.textContent = copy.anxiety.trigger;
  refs.anxietyTriggerInput.placeholder = copy.anxiety.triggerPlaceholder;
  refs.anxietyThoughtLabel.textContent = copy.anxiety.thought;
  refs.anxietyThoughtInput.placeholder = copy.anxiety.thoughtPlaceholder;
  refs.anxietyEvidenceForLabel.textContent = copy.anxiety.evidenceFor;
  refs.anxietyEvidenceForInput.placeholder = copy.anxiety.evidenceForPlaceholder;
  refs.anxietyEvidenceAgainstLabel.textContent = copy.anxiety.evidenceAgainst;
  refs.anxietyEvidenceAgainstInput.placeholder = copy.anxiety.evidenceAgainstPlaceholder;
  refs.anxietyBalancedLabel.textContent = copy.anxiety.balanced;
  refs.anxietyBalancedInput.placeholder = copy.anxiety.balancedPlaceholder;
  refs.anxietyNextActionLabel.textContent = copy.anxiety.nextAction;
  refs.anxietyNextActionInput.placeholder = copy.anxiety.nextActionPlaceholder;
  refs.ocdPlanHeading.textContent = copy.anxiety.ocdHeading;
  refs.ocdPlanLead.textContent = copy.anxiety.ocdLead;
  refs.ocdTriggerLabel.textContent = copy.anxiety.ocdTrigger;
  refs.ocdTriggerInput.placeholder = copy.anxiety.ocdTriggerPlaceholder;
  refs.ocdCompulsionLabel.textContent = copy.anxiety.ocdCompulsion;
  refs.ocdCompulsionInput.placeholder = copy.anxiety.ocdCompulsionPlaceholder;
  refs.ocdDelayLabel.textContent = copy.anxiety.ocdDelay;
  refs.ocdDelayValueLabel.textContent = copy.anxiety.timerValue;
  refs.ocdDelayUnitLabel.textContent = copy.anxiety.timerUnit;
  setSelectOptions(refs.ocdDelayUnitInput, copy.anxiety.timerUnits, state.anxietySupport.ocdDelayUnit || "minutes");
  refs.ocdUncertaintyLabel.textContent = copy.anxiety.ocdUncertainty;
  refs.ocdUncertaintyInput.placeholder = copy.anxiety.ocdUncertaintyPlaceholder;
  refs.ocdSafeActionLabel.textContent = copy.anxiety.ocdSafeAction;
  refs.ocdSafeActionInput.placeholder = copy.anxiety.ocdSafeActionPlaceholder;
  refs.ocdTimerEyebrow.textContent = copy.anxiety.timerEyebrow;
  refs.ocdTimerLead.textContent = copy.anxiety.timerLead;
  refs.ocdTimerStartBtn.textContent = copy.anxiety.timerStart;
  refs.ocdTimerPauseBtn.textContent = copy.anxiety.timerPause;
  refs.ocdTimerResetBtn.textContent = copy.anxiety.timerReset;
  refs.ocdPlanBtn.textContent = copy.anxiety.ocdButton;
  refs.ocdPlanOutputHeading.textContent = copy.anxiety.ocdOutputHeading;
  refs.anxietyModeButtons.querySelectorAll("[data-anxiety-mode]").forEach((button) => {
    button.textContent = copy.anxiety.modes[button.dataset.anxietyMode];
  });
  refs.anxietyHabitHeading.textContent = copy.anxiety.habitHeading;
  refs.anxietyHabitLead.textContent = copy.anxiety.habitLead;
  refs.anxietyHabitStreakLabel.textContent = copy.anxiety.habitStreak;
  refs.anxietyHabitDateLabel.textContent = copy.anxiety.habitDate;
  refs.anxietyHabitResultLabel.textContent = copy.anxiety.habitResult;
  refs.anxietyHabitNoteLabel.textContent = copy.anxiety.habitNote;
  refs.anxietyHabitNoteInput.placeholder = copy.anxiety.habitPlaceholder;
  refs.anxietyHabitSaveBtn.textContent = copy.anxiety.habitSave;
  setSelectOptions(
    refs.anxietyHabitResultInput,
    copy.anxiety.habitStatuses,
    anxietyHabitEntryByDate(state.anxietySupport.selectedHabitDate)?.status || "unset"
  );
  refs.anxietyAlternativeHeading.textContent = copy.anxiety.alternativeHeading;
  refs.anxietyAlternativeLead.textContent = copy.anxiety.alternativeLead;
  refs.anxietyNeuroHeading.textContent = copy.anxiety.neuroHeading;
  refs.anxietyLogHeading.textContent = copy.anxiety.logHeading;
  refs.anxietyLogLead.textContent = copy.anxiety.logLead;
  refs.anxietyLogDateLabel.textContent = copy.anxiety.logDate;
  refs.anxietyLogPerceivedLabel.textContent = copy.anxiety.logPerceived;
  refs.anxietyLogSituationLabel.textContent = copy.anxiety.logSituation;
  refs.anxietyLogSituationInput.placeholder = copy.anxiety.logSituationPlaceholder;
  refs.anxietyLogDistortionLabel.textContent = copy.anxiety.logDistortion;
  setSelectOptions(refs.anxietyLogDistortionInput, copy.anxiety.distortions, state.anxietySupport.rationalizationDraft?.distortion || "catastrophizing");
  refs.anxietyLogPostLabel.textContent = copy.anxiety.logPost;
  refs.anxietyLogRationalizationLabel.textContent = copy.anxiety.logRationalization;
  refs.anxietyLogRationalizationInput.placeholder = copy.anxiety.logRationalizationPlaceholder;
  refs.anxietyLogSaveBtn.textContent = copy.anxiety.logSave;

  $("#apply .section-heading h2").textContent = copy.apply.title;
  $("#apply .section-heading p").textContent = copy.apply.subtitle;
  $("#apply .challenge-board h3").textContent = copy.apply.scenario;
  setLabel(refs.applicationInput, copy.apply.application);
  refs.applicationInput.placeholder = copy.apply.placeholder;
  refs.saveApplicationBtn.textContent = copy.apply.save;

  $("#analytics .section-heading h2").textContent = copy.analytics.title;
  $("#analytics .section-heading p").textContent = copy.analytics.subtitle;
  refs.analyticsGuideHeading.textContent = copy.analytics.guideTitle;
  refs.analyticsActionHeading.textContent = copy.analytics.actionTitle;
  refs.analyticsTopicHeading.textContent = copy.analytics.topicTitle;
  const chartCards = $$(".chart-card");
  chartCards[0].querySelector("h3").textContent = copy.analytics.domainLevels;
  chartCards[0].querySelector("p").textContent = copy.analytics.domainLevelsText;
  chartCards[1].querySelector("h3").textContent = copy.analytics.reviewHistory;
  chartCards[1].querySelector("p").textContent = copy.analytics.reviewHistoryText;
  chartCards[2].querySelector("h3").textContent = copy.analytics.upcomingLoad;
  chartCards[2].querySelector("p").textContent = copy.analytics.upcomingLoadText;
  chartCards[3].querySelector("h3").textContent = copy.analytics.coverage;
  chartCards[3].querySelector("p").textContent = copy.analytics.coverageText;

  refs.storeHeading.textContent = copy.store.title;
  refs.storeSubtitle.textContent = copy.store.subtitle;
  refs.ownerAccessBadge.textContent = copy.store.owner;
  refs.titleEyebrow.textContent = copy.store.titleEyebrow;
  refs.storeTitleSuggestion.textContent = copy.store.productTitle;
  refs.storePitch.textContent = copy.store.pitch;
  refs.marketHeading.textContent = copy.store.marketTitle;
  refs.freeHeading.textContent = copy.store.freeTitle;
  refs.premiumHeading.textContent = copy.store.premiumTitle;
  refs.quickHeading.textContent = copy.store.quickTitle;
  refs.widgetHeading.textContent = copy.store.widgetTitle;
  refs.widgetPreviewQuest.textContent = copy.store.widgetQuest;

  $("#library .section-heading h2").textContent = copy.library.title;
  $("#library .section-heading p").textContent = copy.library.subtitle;
  refs.domainArchiveHeading.textContent = copy.library.domainTitle;
  refs.domainArchiveSubtitle.textContent = copy.library.domainSubtitle;
  refs.cardArchiveHeading.textContent = copy.library.cardTitle;
  refs.cardArchiveSubtitle.textContent = copy.library.cardSubtitle;
  refs.searchInput.placeholder = copy.library.search;
  refs.tutorialEyebrow.textContent = copy.tutorial.eyebrow;
  refs.tutorialTitle.textContent = copy.tutorial.title;
  refs.tutorialSubtitle.textContent = copy.tutorial.subtitle;
  refs.tutorialCloseBtn.textContent = copy.tutorial.close;

  setSelectOptions(refs.goalInput, goalOptions(), refs.goalInput.value || "understand");
  setSelectOptions(refs.minutesInput, minutesOptions(), refs.minutesInput.value || "25");
  setSelectOptions(refs.daysInput, dayOptions(), refs.daysInput.value || "14");
  setSelectOptions(refs.totalHoursInput, hourOptions(), refs.totalHoursInput.value || "2");
  setSelectOptions(refs.volumeInput, volumeOptions(), refs.volumeInput.value || "medium");
  setSelectOptions(refs.domainInput, domainOptions(), refs.domainInput.value || "auto");
  setSelectOptions(refs.noteTypeInput, boardNoteTypeOptions(), refs.noteTypeInput.value || "concept");
  setSelectOptions(refs.connectionTypeInput, boardConnectionOptions(), refs.connectionTypeInput.value || "cause");
  setSelectOptions(refs.typeInput, cardTypeOptions(), refs.typeInput.value || "direct");
  setSelectOptions(refs.difficultyInput, difficultyOptions(), refs.difficultyInput.value || "2");
  setSelectOptions(refs.timerPresetInput, minutesOptions(), String(state.studyTimer?.focusMinutes || currentTopic()?.dailyMinutes || 25));
}

function goalOptions() {
  return lang() === "en"
    ? { understand: "Understand quickly", exam: "Prepare for an exam", work: "Apply at work", performance: "Improve performance" }
    : { understand: "Comprendere rapidamente", exam: "Preparare un esame", work: "Applicare al lavoro", performance: "Migliorare una performance" };
}

function minutesOptions() {
  return { 15: "15 min", 25: "25 min", 45: "45 min", 60: "60 min" };
}

function dayOptions() {
  return lang() === "en" ? { 7: "7 days", 14: "14 days", 30: "30 days" } : { 7: "7 giorni", 14: "14 giorni", 30: "30 giorni" };
}

function hourOptions() {
  return lang() === "en"
    ? { 1: "1 hour", 2: "2 hours", 4: "4 hours", 8: "8 hours", 16: "16 hours", 30: "30 hours" }
    : { 1: "1 ora", 2: "2 ore", 4: "4 ore", 8: "8 ore", 16: "16 ore", 30: "30 ore" };
}

function volumeOptions() {
  return lang() === "en"
    ? { brief: "Brief", medium: "Medium", high: "High" }
    : { brief: "Breve", medium: "Media", high: "Alta" };
}

function domainOptions() {
  return {
    auto: lang() === "en" ? "Automatic" : "Automatico",
    empirical: labelForMacro("empirical"),
    procedural: labelForMacro("procedural"),
    visual: labelForMacro("visual"),
    language: labelForMacro("language"),
    applied: labelForMacro("applied"),
    humanities: labelForMacro("humanities"),
    performance: labelForMacro("performance")
  };
}

function cardTypeOptions() {
  return lang() === "en"
    ? { direct: "Direct", scenario: "Scenario", free: "Free recall", integrated: "Integrated" }
    : { direct: "Diretta", scenario: "Scenario", free: "Richiamo libero", integrated: "Integrata" };
}

function difficultyOptions() {
  return lang() === "en" ? { 1: "Easy", 2: "Medium", 3: "Hard" } : { 1: "Facile", 2: "Media", 3: "Difficile" };
}

function evaluateCardDraft() {
  const prompt = refs.questionInput?.value.trim() || "";
  const answer = refs.answerInput?.value.trim() || "";
  const context = refs.contextInput?.value.trim() || "";
  const normalizedPrompt = prompt.toLowerCase();
  const normalizedAnswer = answer.toLowerCase();
  const overloadedPrompt = (prompt.match(/,| e | oppure |\/|;/gi) || []).length >= 3;
  const duplicate = prompt && answer && (normalizedPrompt.includes(normalizedAnswer.slice(0, 28)) || normalizedAnswer.includes(normalizedPrompt.slice(0, 28)));
  const checks = [
    {
      ok: Boolean(prompt) && prompt.length >= 18 && prompt.length <= 140 && !overloadedPrompt,
      title: "Domanda atomica",
      body: "Una buona scheda chiede una sola cosa. Se la domanda contiene troppe parti, conviene dividerla."
    },
    {
      ok: Boolean(answer) && answer.length >= 18 && answer.length <= 220,
      title: "Risposta essenziale",
      body: "La risposta deve essere breve, precisa e abbastanza piccola da poter essere richiamata senza rilettura."
    },
    {
      ok: Boolean(context) && context.length >= 12,
      title: "Aggancio reale",
      body: "Un contesto o esempio pratico aumenta trasferimento e recupero, soprattutto quando l'argomento è astratto."
    },
    {
      ok: !duplicate,
      title: "No copia della domanda",
      body: "Se domanda e risposta si somigliano troppo, la scheda allena familiarità più che richiamo."
    }
  ];
  const passed = checks.filter((item) => item.ok).length;
  const score = Math.round((passed / checks.length) * 100);
  const message = !prompt && !answer
    ? "Inserisci domanda e risposta: qui vedrai se la scheda è davvero forte."
    : score >= 100
      ? "Scheda forte: è abbastanza atomica, richiamabile e agganciata a un uso reale."
      : score >= 75
        ? "Scheda buona ma migliorabile: con un piccolo taglio può diventare più stabile."
        : "Scheda ancora debole: semplifica la domanda, accorcia la risposta o aggiungi un contesto reale.";
  return { checks, score, message };
}

function renderCardCoach() {
  if (!refs.cardCoachList || !refs.cardCoachStatus) return;
  const report = evaluateCardDraft();
  refs.cardCoachStatus.textContent = `${report.score}% · ${report.message}`;
  refs.cardCoachList.innerHTML = report.checks.map((check, index) => `
    <div class="quality-row ${check.ok ? "pass" : "warn"}">
      <span>${check.ok ? "OK" : index + 1}</span>
      <div>
        <strong>${escapeHtml(check.title)}</strong>
        <p>${escapeHtml(check.body)}</p>
      </div>
    </div>
  `).join("");
}

function applicationValidationBreakdown(application, response) {
  const normalized = String(response || "").toLowerCase();
  const matchedSignals = (application?.expectedSignals || []).filter((signal) => normalized.includes(String(signal).toLowerCase()));
  const checks = [
    {
      ok: String(response || "").trim().length >= 120,
      title: "Risposta sviluppata",
      body: "Una risposta troppo corta tende a restare generica. Serve abbastanza spazio per decisione, vincolo e verifica."
    },
    {
      ok: /decid|scegl|farei|faremo|prima mossa|intervento|azione/i.test(normalized),
      title: "Decisione esplicita",
      body: "Una buona applicazione dichiara che cosa faresti davvero, non solo il concetto generale."
    },
    {
      ok: /vincol|tempo|risors|limite|risch|contest|priorit/i.test(normalized),
      title: "Vincolo reale",
      body: "La risposta deve mostrare almeno un vincolo reale: tempo, rischio, risorse, priorità o contesto."
    },
    {
      ok: /segnal|misur|controll|verific|feedback|indicatore/i.test(normalized),
      title: "Segnale di verifica",
      body: "Senza un segnale osservabile, l'applicazione resta opinione. Serve dire come controlleresti se sta funzionando."
    },
    {
      ok: matchedSignals.length >= Math.min(2, (application?.expectedSignals || []).length || 2),
      title: "Aderenza allo scenario",
      body: matchedSignals.length
        ? `Segnali riconosciuti: ${matchedSignals.join(" · ")}`
        : "La risposta deve agganciarsi ai segnali specifici dello scenario attivo."
    }
  ];
  const passed = checks.filter((item) => item.ok).length;
  const score = passed;
  const valid = score >= 4;
  const feedback = valid
    ? "Validata: la risposta contiene decisione, vincoli, verifica e un buon trasferimento sul caso."
    : "Ancora fragile: aggiungi una decisione esplicita, un vincolo reale e il modo in cui controlleresti l'esito.";
  return { checks, matchedSignals, score, valid, feedback };
}

function renderApplicationCoach(application, response = refs.applicationInput?.value || "") {
  if (!refs.applicationCoachList || !refs.applicationCoachStatus) return;
  if (!application) {
    refs.applicationCoachStatus.textContent = "Scegli uno scenario: qui vedrai se la risposta è davvero applicabile.";
    refs.applicationCoachList.innerHTML = "";
    return;
  }
  const report = applicationValidationBreakdown(application, response);
  refs.applicationCoachStatus.textContent = `${report.score}/5 · ${report.feedback}`;
  refs.applicationCoachList.innerHTML = report.checks.map((check, index) => `
    <div class="quality-row ${check.ok ? "pass" : "warn"}">
      <span>${check.ok ? "OK" : index + 1}</span>
      <div>
        <strong>${escapeHtml(check.title)}</strong>
        <p>${escapeHtml(check.body)}</p>
      </div>
    </div>
  `).join("");
}

function reviewDebriefMessage({ rating, confidence, responseMs, next }) {
  const tempo = responseMs > 25000
    ? "richiamo lento"
    : responseMs < 9000
      ? "richiamo rapido"
      : "richiamo medio";
  const fiducia = confidence === 3 ? "alta sicurezza" : confidence === 1 ? "bassa sicurezza" : "sicurezza media";
  const etichetta = {
    again: "da rifare",
    hard: "difficile",
    good: "buona",
    easy: "facile"
  }[rating] || rating;
  return `Ultima valutazione: ${etichetta}, ${fiducia}, ${tempo}. Prossimo ripasso tra ${formatIntervalHours(next.intervalHours)}.`;
}

function formatIntervalHours(hours) {
  if (hours < 24) return `${hours} ore`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} giorni`;
  if (days < 30) return `${Math.round(days / 7)} settimane`;
  return `${Math.round(days / 30)} mesi`;
}

function boardNoteTypeOptions() {
  return t().board.noteTypes;
}

function boardConnectionOptions() {
  return t().board.relationTypes;
}

function boardNoteTypeLabel(kind) {
  return boardNoteTypeOptions()[kind] || kind;
}

function boardConnectionLabel(kind) {
  return boardConnectionOptions()[kind] || kind;
}

function setSelectOptions(select, options, currentValue) {
  select.innerHTML = Object.entries(options).map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`).join("");
  select.value = currentValue;
}

function setLabel(input, textValue) {
  const label = input.closest("label");
  if (!label) return;
  const textNode = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (textNode) textNode.textContent = `\n                ${textValue}\n                `;
}

function applyMacroTheme() {
  document.body.dataset.macro = currentTopic()?.domainKey || "default";
}

function renderAdaptiveSectionCopy() {
  const topic = currentTopic();
  const adapted = macroSectionAdaptation(topic);
  $("#planner .section-heading p").textContent = topic ? topic.report.summary : t().planner.subtitle;
  refs.boardSubtitle.textContent = adapted?.board || t().board.subtitle;
  refs.reasoningSubtitle.textContent = adapted?.reasoning || t().reasoning.subtitle;
  $("#capture .section-heading p").textContent = adapted?.capture || (lang() === "en"
    ? "Build direct prompts, scenarios, and free recall cards from real use."
    : "Trasforma uso reale, relazioni e procedure in domande recuperabili.");
  $("#review .section-heading p").textContent = adapted?.review || (lang() === "en"
    ? "Retrieve first, check second. Your rating determines when the card will come back."
    : "Prima recuperi dalla memoria, poi controlli. La valutazione decide quando rivedrai la scheda.");
  $("#repetitions .section-heading p").textContent = adapted?.repetitions || t().repetitions.subtitle;
  $("#apply .section-heading p").textContent = adapted?.apply || t().apply.subtitle;
  $("#analytics .section-heading p").textContent = adapted?.analytics || t().analytics.subtitle;
  $("#store .section-heading p").textContent = adapted?.store || t().store.subtitle;
  $("#library .section-heading p").textContent = adapted?.library || t().library.subtitle;
}

function renderAll() {
  applyLanguage();
  applyMacroTheme();
  renderAdaptiveSectionCopy();
  renderScientificNavigator();
  renderWorkspaceGuide();
  renderReviewReturnBar();
  renderSectionRail();
  renderTutorial();
  renderInventory();
  renderDashboard();
  renderDailyDock();
  renderPlanner();
  renderBoard();
  renderReasoning();
  renderDiary();
  renderCardCoach();
  renderReview();
  renderDailyMissions();
  renderAnxietySupport();
  renderApplications();
  renderAnalytics();
  renderStore();
  renderDomains();
  renderLibrary();
  applyScrollWindows();
  updateWidgetState();
}

function renderDailyDock() {
  if (!refs.dailyDock) return;
  const copy = t().dailyDock;
  const topic = currentTopic();
  const due = dueCards().length;
  const cards = topic ? topicCards(topic.id).length : 0;
  const validApps = topic ? topicApplications(topic.id).filter((app) => app.validation.valid).length : 0;
  const hasLearningData = state.topics.length > 0 || state.cards.length > 0;

  refs.dailyDock.classList.toggle("hidden", !hasLearningData);
  refs.dailyDockEyebrow.textContent = copy.eyebrow;
  refs.dailyDockTitle.textContent = topic ? `${copy.title}: ${topic.title}` : copy.title;

  let text = copy.empty;
  if (topic) {
    if (due > 0) text = copy.due;
    else if (cards < 3) text = copy.capture;
    else if (validApps < 1) text = copy.apply;
    else text = copy.study;
  }
  refs.dailyDockText.textContent = text;
  refs.dailyResumeBtn.textContent = copy.resume;
  refs.dailyTodayBtn.textContent = copy.today;
  refs.dailyStudyBtn.textContent = copy.studyBtn;
  refs.dailyCaptureBtn.textContent = copy.captureBtn;
  refs.dailyCalmBtn.textContent = copy.calmBtn;

  refs.dailyResumeBtn.disabled = !topic;
  refs.dailyTodayBtn.disabled = !topic;
  refs.dailyStudyBtn.disabled = state.cards.length === 0;
  refs.dailyCaptureBtn.disabled = !topic;
}

function ecologyDraftScore(draft = normalizeReasoningWorkspace(state.reasoningWorkspace).ecologyDraft) {
  const pairs = reasoningEcologyQuestions();
  return pairs.reduce((sum, [key]) => sum + (String(draft?.[key] || "").trim() ? 1 : 0), 0);
}

function buildScientificNavigator() {
  const topic = currentTopic();
  const checkIn = currentCheckIn();
  const due = dueCards().length;
  const cards = topic ? topicCards(topic.id) : [];
  const apps = topic ? topicApplications(topic.id) : [];
  const validApps = apps.filter((item) => item.validation.valid).length;
  const weakCards = state.cards.filter((card) =>
    ["nuovo", "fragile"].includes(card.status) ||
    (card.lapseCount || 0) > 0 ||
    (card.confidence || 2) === 1
  ).length;
  const ecologyScore = ecologyDraftScore();
  const retention = averageRetention();

  if (checkIn.anxiety >= 8) {
    return {
      title: "Prima regola il carico, poi chiedi performance",
      body: "Quando l'ansia percepita è alta, la mossa più utile è ridurre rumore fisiologico e cognitivo prima di pretendere studio efficace.",
      science: "La regolazione del corpo e l'orientamento ai fatti proteggono attenzione, decisione e apprendimento nei momenti di sovraccarico.",
      actions: [
        { label: "Apri Rientro", tab: "anxiety", selector: "#anxietyAdaptiveShell" },
        { label: "Vai al Reset", tab: "anxiety", selector: "#anxiety-reset-module" }
      ]
    };
  }
  if (!topic) {
    return {
      title: "Decidi il focus prima di studiare",
      body: "Scegli una priorità nella matrice e poi trasformala in percorso: riduce dispersione e rende più stabile il follow-through.",
      science: "Obiettivi chiari e compiti definiti riducono il costo esecutivo e migliorano l'uso delle tecniche di richiamo e ripetizione.",
      actions: [
        { label: "Apri matrice", tab: "planner", selector: "#eisenhowerForm" },
        { label: "Crea percorso", tab: "planner", selector: "#planForm" }
      ]
    };
  }
  if (due > 0) {
    return {
      title: "Proteggi gli intervalli già aperti",
      body: `${due} ripassi sono già in scadenza: chiuderli prima di aggiungere altro è la mossa più efficiente per non perdere stabilità memoria.`,
      science: "La distributed practice funziona meglio quando gli intervalli previsti vengono rispettati: recuperare le schede dovute prima evita nuovo carico fragile.",
      actions: [
        { label: "Ripassi urgenti", reviewMode: "due", selector: "#reviewCard" },
        { label: "Vai a Oggi", tab: "repetitions", selector: "#dailyChallengeList" }
      ]
    };
  }
  if (cards.length < 3) {
    return {
      title: "Costruisci prima una base minima di richiamo",
      body: `${topic.title} ha ancora poco materiale attivo: crea almeno 3 schede atomiche prima di aspettarti un ripasso davvero utile.`,
      science: "Il testing effect richiede prompt chiari e recuperabili: poche buone schede battono materiale troppo largo o passivo.",
      actions: [
        { label: "Apri Schede", tab: "capture", selector: "#cardForm" },
        { label: "Vedi Percorso", tab: "planner", selector: "#planOutput" }
      ]
    };
  }
  if (weakCards > 0 || retention < 55) {
    return {
      title: "Rinforza i punti fragili prima di espandere",
      body: `Hai ancora ${weakCards} schede fragili e una stabilità media di ${retention}%. Conviene fare richiamo mirato, non accumulare nuovo contenuto.`,
      science: "Il recupero ripetuto con feedback è più efficace quando si lavora sui punti deboli, non quando si rilegge ciò che sembra già familiare.",
      actions: [
        { label: "Rinforza memoria", reviewMode: "weak", selector: "#reviewCard" },
        { label: "Apri Progressi", tab: "analytics", selector: "#analyticsActionList" }
      ]
    };
  }
  if (ecologyScore < 4) {
    return {
      title: "Rendi l'idea trasferibile nel mondo reale",
      body: `La validità ecologica è ancora incompleta (${ecologyScore}/5). Prima di fidarti della comprensione, chiarisci contesto, vincolo, prova e applicazione entro 24 ore.`,
      science: "La conoscenza regge meglio quando è codificata con vincoli, segnali osservabili e contesti reali: migliora il transfer, non solo la familiarità.",
      actions: [
        { label: "Apri Ecologia", tab: "reasoning", selector: "#reasoningEcologyFlow" },
        { label: "Apri Diario", tab: "diary", selector: "#diaryPromptList" }
      ]
    };
  }
  if (validApps < 1) {
    return {
      title: "Chiudi il cerchio con una prova applicativa",
      body: `Le basi ci sono, ma ${topic.title} non è ancora stato validato in un caso reale. Ora la mossa più utile è l'uso concreto.`,
      science: "Il trasferimento applicativo distingue la memoria utile dalla sola sensazione di sapere: senza caso reale, la padronanza resta incompleta.",
      actions: [
        { label: "Apri Pratica", tab: "apply", selector: "#applicationList" },
        { label: "Apri Ripasso completo", reviewMode: "all", selector: "#reviewCard" }
      ]
    };
  }
  return {
    title: "Passa a consolidamento e variazione",
    body: "Il sistema è in ordine: alterna ripasso completo, scenario applicativo e controllo dei dati per mantenere stabilità senza irrigidire il sapere.",
    science: "Quando base, richiamo e applicazione sono attivi, l'alternanza tra review, pratica e controllo del carico sostiene retention e flessibilità.",
    actions: [
      { label: "Ripasso completo", reviewMode: "all", selector: "#reviewCard" },
      { label: "Apri Progressi", tab: "analytics", selector: "#analyticsSummary" }
    ]
  };
}

function renderScientificNavigator() {
  if (!refs.navigatorTitle || !refs.navigatorActions) return;
  const guide = buildScientificNavigator();
  refs.navigatorTitle.textContent = guide.title;
  refs.navigatorBody.textContent = guide.body;
  refs.navigatorScience.textContent = guide.science;
  refs.navigatorActions.innerHTML = guide.actions.map((action) => {
    if (action.reviewMode) {
      return `<button class="mini-button" type="button" data-navigator-review="${escapeHtml(action.reviewMode)}" data-topic-selector="${escapeHtml(action.selector || "#reviewCard")}">${escapeHtml(action.label)}</button>`;
    }
    return `<button class="mini-button" type="button" data-navigator-tab="${escapeHtml(action.tab)}" data-topic-selector="${escapeHtml(action.selector)}">${escapeHtml(action.label)}</button>`;
  }).join("");
}

function ecologyCoachReport() {
  const draft = normalizeReasoningWorkspace(state.reasoningWorkspace).ecologyDraft;
  const checks = reasoningEcologyQuestions().map(([key, label, hint]) => {
    const value = String(draft[key] || "").trim();
    return {
      key,
      title: label,
      ok: value.length >= 12,
      body: value.length >= 12 ? value : hint
    };
  });
  const score = checks.filter((item) => item.ok).length;
  const summary = score === 5
    ? "Idea pronta per un test reale: ha contesto, vincoli, prova osservabile e una prima applicazione concreta."
    : score >= 3
      ? "Idea quasi trasferibile: manca ancora qualche elemento per evitare una comprensione troppo astratta."
      : "Idea ancora teorica: prima di fidarti, rendila più concreta con vincoli, prova e uso entro 24 ore.";
  return { score, checks, summary };
}

function renderReasoningEcologyCoach() {
  if (!refs.reasoningEcologyStatus || !refs.reasoningEcologyCoach) return;
  const report = ecologyCoachReport();
  refs.reasoningEcologyStatus.textContent = `${report.score}/5 · ${report.summary}`;
  refs.reasoningEcologyCoach.innerHTML = report.checks.map((check, index) => `
    <div class="quality-row ${check.ok ? "pass" : "warn"}">
      <span>${check.ok ? "OK" : index + 1}</span>
      <div>
        <strong>${escapeHtml(check.title)}</strong>
        <p>${escapeHtml(check.body)}</p>
      </div>
    </div>
  `).join("");
}

function reviewStrategyRecommendation() {
  const due = dueCards().length;
  const retention = averageRetention();
  const weakCards = state.cards.filter((card) =>
    ["nuovo", "fragile"].includes(card.status) ||
    (card.lapseCount || 0) > 0 ||
    (card.confidence || 2) === 1
  ).length;
  if (!state.cards.length) {
    return {
      status: "Non ci sono ancora schede attive: crea prima una base minima di richiamo.",
      actions: [{ label: "Apri Schede", tab: "capture", selector: "#cardForm" }]
    };
  }
  if (due > 0) {
    return {
      status: `${due} schede sono già dovute: il ripasso urgente ha la priorità più alta.`,
      actions: [
        { label: "Ripassi urgenti", reviewMode: "due", selector: "#reviewCard" },
        { label: "Rinforza fragili", reviewMode: "weak", selector: "#reviewCard" }
      ]
    };
  }
  if (weakCards > 0 || retention < 60) {
    return {
      status: `La stabilità media è ${retention}% e restano ${weakCards} punti fragili: adesso conviene un richiamo mirato.`,
      actions: [
        { label: "Rinforza memoria", reviewMode: "weak", selector: "#reviewCard" },
        { label: "Ripasso completo", reviewMode: "all", selector: "#reviewCard" }
      ]
    };
  }
  return {
    status: "Il carico urgente è sotto controllo: puoi usare un ripasso completo e poi passare a pratica o dati.",
    actions: [
      { label: "Ripasso completo", reviewMode: "all", selector: "#reviewCard" },
      { label: "Apri Pratica", tab: "apply", selector: "#applicationList" }
    ]
  };
}

function renderReviewStrategy() {
  if (!refs.reviewStrategyStatus || !refs.reviewStrategyActions) return;
  const strategy = reviewStrategyRecommendation();
  refs.reviewStrategyStatus.textContent = strategy.status;
  refs.reviewStrategyActions.innerHTML = strategy.actions.map((action) => {
    if (action.reviewMode) {
      return `<button class="mini-button" type="button" data-navigator-review="${escapeHtml(action.reviewMode)}" data-topic-selector="${escapeHtml(action.selector || "#reviewCard")}">${escapeHtml(action.label)}</button>`;
    }
    return `<button class="mini-button" type="button" data-navigator-tab="${escapeHtml(action.tab)}" data-topic-selector="${escapeHtml(action.selector)}">${escapeHtml(action.label)}</button>`;
  }).join("");
}

function renderWorkspaceGuide() {
  const guide = workspaceGuideCopy(activeWorkspaceTab);
  const workspaceGuide = document.querySelector(".workspace-guide");
  const shouldCompact = activeWorkspaceTab === "planner" && !currentTopic();
  workspaceGuide?.classList.toggle("workspace-guide-minimal", shouldCompact);
  refs.workspaceGuideEyebrow.textContent = guide.eyebrow;
  refs.workspaceGuideTitle.textContent = guide.title;
  refs.workspaceGuideIntro.textContent = guide.intro;
  refs.workspaceGuideInputHeading.textContent = guide.inputHeading;
  refs.workspaceGuideInput.textContent = guide.input;
  refs.workspaceGuideOutputHeading.textContent = guide.outputHeading;
  refs.workspaceGuideOutput.textContent = guide.output;
  refs.workspaceGuideNextHeading.textContent = guide.nextHeading;
  refs.workspaceGuideNext.textContent = guide.next;
}

function sectionRailEntries(tabName = activeWorkspaceTab) {
  const isEn = lang() === "en";
  const hasTopic = Boolean(currentTopic());
  const reviewReturn = { label: isEn ? "Back to review" : "Torna a Ripasso", hint: isEn ? "Resume active recall" : "Riprendi il richiamo", tab: "review", selector: "#reviewCard" };
  const items = {
    planner: [
      reviewReturn,
      { label: isEn ? "Priority" : "Priorità", hint: isEn ? "Decide first" : "Decidi prima", selector: "#eisenhowerForm" },
      { label: isEn ? "Setup" : "Setup", hint: isEn ? "Topic and time" : "Argomento e tempi", selector: "#planForm" },
      { label: isEn ? "Path" : "Percorso", hint: isEn ? "Generated structure" : "Struttura generata", selector: "#planOutput", disabled: !hasTopic },
      { label: isEn ? "Pyramid" : "Piramide", hint: isEn ? "Evidence tiers" : "Livelli di evidenza", selector: "#evidencePyramid", disabled: !hasTopic },
      { label: isEn ? "Memory palace" : "Palazzo", hint: isEn ? "Spatial route" : "Percorso spaziale", selector: "#memoryPalaceBox", disabled: !hasTopic },
      { label: isEn ? "Archive" : "Archivio", hint: isEn ? "Saved topics" : "Argomenti salvati", selector: "#savedTopicList" }
    ],
    capture: [
      reviewReturn,
      { label: isEn ? "New card" : "Nuova scheda", hint: isEn ? "Create recall" : "Crea richiamo", selector: "#cardForm" }
    ],
    review: [
      { label: isEn ? "Timer" : "Timer", hint: isEn ? "Focus block" : "Blocco focus", selector: "#timerDisplay" },
      { label: isEn ? "Guide" : "Guida", hint: isEn ? "Tracked steps" : "Passi tracciati", selector: "#studyGuideList" },
      { label: isEn ? "Session" : "Sessione", hint: isEn ? "Question and rating" : "Domanda e valutazione", selector: "#reviewCard" }
    ],
    repetitions: [
      reviewReturn,
      { label: isEn ? "Today" : "Oggi", hint: isEn ? "Daily priorities" : "Priorità giornaliere", selector: "#dailyChallengeList" }
    ],
    apply: [
      reviewReturn,
      { label: isEn ? "Scenarios" : "Scenari", hint: isEn ? "Choose a case" : "Scegli un caso", selector: "#applicationList" },
      { label: isEn ? "Answer" : "Risposta", hint: isEn ? "Write and validate" : "Scrivi e valida", selector: "#applicationInput" }
    ],
    board: [
      reviewReturn,
      { label: isEn ? "Notes" : "Note", hint: isEn ? "Add an anchor" : "Aggiungi un'ancora", selector: "#noteBoardForm" },
      { label: isEn ? "Links" : "Collegamenti", hint: isEn ? "Connect ideas" : "Collega idee", selector: "#connectionForm" },
      { label: isEn ? "Map" : "Mappa tema", hint: isEn ? "See the network" : "Vedi la rete", selector: "#boardSurface" },
      { label: isEn ? "Output" : "Output", hint: isEn ? "Generated links" : "Collegamenti generati", selector: "#boardConnections" }
    ],
    reasoning: [
      reviewReturn,
      { label: isEn ? "Sprint" : "Sprint", hint: isEn ? "Set the theme" : "Imposta il tema", selector: "#reasoningTopicInput" },
      { label: isEn ? "Questions" : "Domande", hint: isEn ? "Structure the idea" : "Struttura l'idea", selector: "#reasoningQuestionsFlow" },
      { label: isEn ? "Ecology" : "Ecologia", hint: isEn ? "Real applicability" : "Applicabilità reale", selector: "#reasoningEcologyFlow" },
      { label: isEn ? "Recent" : "Recenti", hint: isEn ? "Saved insights" : "Insight salvati", selector: "#reasoningSavedList" }
    ],
    diary: [
      reviewReturn,
      { label: isEn ? "Today" : "Oggi", hint: isEn ? "Daily page" : "Pagina del giorno", selector: "#diaryTitleInput" },
      { label: isEn ? "Context" : "Contesto", hint: isEn ? "Read by the app" : "Letto dall'app", selector: "#diaryContextList" },
      { label: isEn ? "Questions" : "Domande", hint: isEn ? "Guided writing" : "Scrittura guidata", selector: "#diaryPromptList" },
      { label: isEn ? "Recent" : "Recenti", hint: isEn ? "Saved pages" : "Pagine salvate", selector: "#diaryEntryList" }
    ],
    anxiety: [
      reviewReturn,
      { label: isEn ? "Path" : "Percorso", hint: isEn ? "What to do now" : "Cosa fare ora", selector: "#anxietyAdaptiveShell" },
      { label: isEn ? "Check-in" : "Check-in", hint: isEn ? "Current state" : "Stato attuale", selector: "#anxietyCheckInShell" },
      { label: isEn ? "Grounding" : "Grounding", hint: isEn ? "Back to facts" : "Ritorno ai fatti", selector: "#anxiety-ground-module" },
      { label: "ABC", hint: isEn ? "Structured journal" : "Diario strutturato", selector: "#anxiety-abc-module" },
      { label: isEn ? "Reset" : "Reset", hint: isEn ? "Back to body" : "Torna al corpo", selector: "#anxiety-reset-module" },
      { label: "OCD", hint: isEn ? "Delay and ERP" : "Dilazione ed ERP", selector: "#anxiety-ocd-module" },
      { label: isEn ? "Habits" : "Abitudini", hint: isEn ? "Calendar" : "Calendario", selector: "#anxiety-habits-module" },
      { label: isEn ? "Progress" : "Progressi", hint: isEn ? "Patterns and trends" : "Pattern e trend", selector: "#anxietyProgressShell" }
    ],
    analytics: [
      reviewReturn,
      { label: isEn ? "Read data" : "Lettura dati", hint: isEn ? "How to use them" : "Come usarli", selector: "#analytics .analytics-guide-grid" },
      { label: isEn ? "Summary" : "Sintesi", hint: isEn ? "Core metrics" : "Metriche chiave", selector: "#analyticsSummary" },
      { label: isEn ? "Stability" : "Stabilità", hint: isEn ? "By topic" : "Per argomento", selector: "#stabilityChart" },
      { label: isEn ? "Coverage" : "Copertura", hint: isEn ? "Real mastery" : "Padronanza reale", selector: "#coverageChart" }
    ],
    library: [
      reviewReturn,
      { label: isEn ? "Domains" : "Domini", hint: isEn ? "Open paths" : "Percorsi aperti", selector: "#domainList" },
      { label: isEn ? "Cards" : "Schede", hint: isEn ? "Saved archive" : "Archivio salvato", selector: "#cardList" }
    ]
  };
  return items[tabName] || [];
}

function renderSectionRail() {
  if (!refs.sectionRail) return;
  const entries = sectionRailEntries(activeWorkspaceTab);
  const railShell = refs.sectionRail.closest(".section-rail-shell");
  const shouldHideRail = activeWorkspaceTab === "planner" && !currentTopic();
  railShell?.classList.toggle("hidden", shouldHideRail);
  refs.sectionRail.innerHTML = entries.map((item) => {
    const actionAttrs = item.tab
      ? `data-topic-jump="${escapeHtml(item.tab)}" data-topic-selector="${escapeHtml(item.selector)}"`
      : `data-section-jump="${escapeHtml(item.selector)}"`;
    return `
      <button class="section-chip" type="button" ${actionAttrs} ${item.disabled ? "disabled" : ""}>
        <strong>${escapeHtml(item.label)}</strong>
        <span>${escapeHtml(item.hint)}</span>
      </button>
    `;
  }).join("");
}

function renderReviewReturnBar() {
  if (!refs.reviewReturnShell || !refs.reviewReturnTitle || !refs.reviewReturnText || !refs.reviewReturnBtn) return;
  const active = Boolean(reviewReturnContext) && activeWorkspaceTab !== "review";
  refs.reviewReturnShell.classList.toggle("hidden", !active);
  if (!active) return;
  const hasLiveReview = Boolean(activeReviewCardId || reviewQueue.length);
  const destination = t().tabs[activeWorkspaceTab] || activeWorkspaceTab;
  refs.reviewReturnTitle.textContent = hasLiveReview
    ? "Sei uscito da Ripasso"
    : "Hai aperto una sezione dal flusso di Ripasso";
  refs.reviewReturnText.textContent = hasLiveReview
    ? `Stai consultando ${destination}. Quando hai finito, torna subito alla sessione di richiamo attivo.`
    : `Stai consultando ${destination}. Puoi tornare in Ripasso in qualsiasi momento per riprendere il flusso.`;
  refs.reviewReturnBtn.textContent = hasLiveReview ? "Torna alla sessione di Ripasso" : "Apri Ripasso";
}

function scrollToSelector(selector) {
  const target = $(selector);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  if ("focus" in target) {
    window.setTimeout(() => {
      try {
        target.focus({ preventScroll: true });
      } catch {}
    }, 120);
  }
}

function openTutorial() {
  state.settings.tutorialSeen = false;
  renderTutorial();
  void writeDbState(state);
  window.setTimeout(() => refs.tutorialCloseBtn?.focus(), 120);
}

function closeTutorial() {
  state.settings.tutorialSeen = true;
  renderTutorial();
  void writeDbState(state);
  window.setTimeout(() => refs.tutorialBtn?.focus(), 120);
}

window.__atlasOpenGuide = openTutorial;
window.__atlasCloseGuide = closeTutorial;

function openTabSection(tabName, selector, options = {}) {
  if (options.reviewMode) {
    openReviewShortcut(options.reviewMode);
    if (selector) window.setTimeout(() => scrollToSelector(selector), 140);
    return;
  }
  showTab(tabName);
  if (selector) window.setTimeout(() => scrollToSelector(selector), 140);
}

function applyScrollWindow(node, threshold = 5) {
  if (!node) return;
  node.classList.toggle("scroll-window", node.children.length > threshold);
}

function applyScrollWindows() {
  applyScrollWindow(refs.savedTopicList, 4);
  applyScrollWindow(refs.reasoningSavedList, 4);
  applyScrollWindow(refs.diaryEntryList, 4);
  applyScrollWindow(refs.reasoningQuestionsFlow, 4);
  applyScrollWindow(refs.reasoningEcologyFlow, 4);
  applyScrollWindow(refs.dailyChallengeList, 4);
  applyScrollWindow(refs.applicationList, 3);
  applyScrollWindow(refs.anxietyAlternativeList, 4);
  applyScrollWindow(refs.anxietyLogList, 4);
  applyScrollWindow(refs.analyticsGuideList, 4);
  applyScrollWindow(refs.analyticsActionList, 4);
  applyScrollWindow(refs.boardConnections, 4);
  applyScrollWindow(refs.domainList, 5);
  applyScrollWindow(refs.cardList, 6);

  [
    "#anxietyCheckInShell .anxiety-tool-card",
    "#anxietyAbcShell .anxiety-tool-card",
    "#anxietyDistortionShell .anxiety-tool-card",
    "#anxietyDetectiveShell .anxiety-tool-card",
    "#anxietyResetShell .anxiety-tool-card",
    "#anxietyMicroShell .anxiety-tool-card",
    "#anxietyIdentityShell .anxiety-tool-card",
    "#anxietyGratitudeShell .anxiety-tool-card",
    "#anxietyProgressShell .anxiety-tool-card",
    "#anxietySettingsShell .anxiety-tool-card",
    "#anxiety-ground-module",
    "#anxiety-thought-module",
    "#anxiety-ocd-module",
    "#anxiety-alternatives-module",
    "#anxiety-habits-module",
    "#anxiety-rationalization-module"
  ].forEach((selector) => applyScrollWindow($(selector), 5));
}

function workspaceGuideCopy(tabName = "planner") {
  const isEn = lang() === "en";
  const topic = currentTopic();
  const topicName = topic?.title || (isEn ? "the active topic" : "l'argomento attivo");
  const common = {
    eyebrow: isEn ? "Active section" : "Settore attivo",
    inputHeading: isEn ? "What you put here" : "Qui inserisci",
    outputHeading: isEn ? "What you get" : "Qui ottieni",
    nextHeading: isEn ? "Next move" : "Prossima mossa"
  };
  const map = {
    planner: {
      title: isEn ? "Path" : "Percorso",
      intro: isEn
        ? "Start from the priority matrix, then define the topic and let the system build the study path."
        : "Qui parti dalla matrice delle priorità, poi definisci l'argomento e lasci che il sistema costruisca il percorso completo di studio.",
      input: isEn
        ? "Priority choice, topic, goal, time per day, total time, material volume, and macro-set."
        : "Scelta della priorità, argomento, obiettivo, tempo al giorno, tempo totale, quantità di materiale e macro-insieme.",
      output: isEn
        ? "Plan, adapted pyramid, starter cards, spaced roadmap, memory palace, and checks."
        : "Piano, piramide adattata, schede iniziali, roadmap di ripasso, palazzo della memoria e controlli.",
      next: isEn
        ? "Choose the focus in the matrix, generate the path, then move to Cards or Idea Map."
        : "Scegli il focus nella matrice, genera il percorso e poi passa a Schede o Mappa idee."
    },
    board: {
      title: isEn ? "Topic map" : "Mappa tema",
      intro: isEn
        ? "Use this space to make the topic visible as a network instead of a loose list of notes."
        : "Usa questo spazio per rendere il tema visibile come rete, non come semplice lista di appunti.",
      input: isEn
        ? "Short notes, evidence, contrasts, questions, and links between notes."
        : "Note brevi, evidenze, contrasti, domande e collegamenti tra note.",
      output: isEn
        ? "A reusable mental map that makes understanding and later recall easier."
        : "Una mappa mentale riutilizzabile che rende più facile capire e richiamare dopo.",
      next: isEn
        ? "Add 3 to 5 anchor notes, then connect them with cause, example, or application."
        : "Aggiungi 3-5 note ancora, poi collegale con causa, esempio o applicazione."
    },
    reasoning: {
      title: isEn ? "Free ideas" : "Idee libere",
      intro: isEn
        ? "This section compresses the topic into fast prompts so you can reason clearly in little time."
        : "Questa sezione comprime il tema in prompt rapidi, così puoi ragionare con chiarezza in poco tempo.",
      input: isEn
        ? "Your quick synthesis, decision, constraint, or working hypothesis."
        : "La tua sintesi rapida, decisione, vincolo o ipotesi di lavoro.",
      output: isEn
        ? "Usable insight: a shorter, sharper version of the topic."
        : "Un insight utilizzabile: una versione più corta e più nitida del tema.",
      next: isEn
        ? "Run one sprint, save the insight, then turn it into cards or practice."
        : "Fai uno sprint, salva l'insight e poi trasformalo in schede o pratica."
    },
    diary: {
      title: isEn ? "Diary" : "Diario",
      intro: isEn
        ? "Use this daily page to collect ideas, mental patterns, and real experiments without losing the link to the current path."
        : "Usa questa pagina quotidiana per raccogliere idee, pattern mentali e prove reali senza perdere il legame con il percorso attivo.",
      input: isEn
        ? "Short observations, guided answers, and one experiment for the next 24 hours."
        : "Osservazioni brevi, risposte guidate e una prova da fare entro 24 ore.",
      output: isEn
        ? "A reusable daily page connected to both your mental state and your study path."
        : "Una pagina quotidiana riutilizzabile, collegata sia allo stato mentale sia al percorso di studio.",
      next: isEn
        ? "Write one page, save it, then open the Path or Calm section if the page suggests it."
        : "Scrivi una pagina, salvala, poi apri Percorso o Rientro se la pagina te lo suggerisce."
    },
    capture: {
      title: isEn ? "Cards" : "Schede",
      intro: isEn
        ? "This is the memory engine: one card should test one idea in a direct and reusable way."
        : "Qui c'è il motore della memoria: una scheda deve testare una sola idea in modo diretto e riutilizzabile.",
      input: isEn
        ? "Atomic question, essential answer, real context, card type, and difficulty."
        : "Domanda atomica, risposta essenziale, contesto reale, tipo di scheda e difficoltà.",
      output: isEn
        ? "Flashcards ready for active recall and adaptive repetition."
        : "Flashcard pronte per richiamo attivo e ripetizione adattiva.",
      next: isEn
        ? "Create a small deck first, then move into Study."
        : "Crea prima un piccolo mazzo, poi passa a Studio."
    },
    review: {
      title: isEn ? "Review" : "Ripasso",
      intro: isEn
        ? "This is where memory is tested for real: retrieve first, reveal second, rate after effort."
        : "Qui la memoria viene testata davvero: prima richiami, poi riveli, poi valuti dopo lo sforzo.",
      input: isEn
        ? "Your recalled answer, confidence, and the time it takes you to retrieve."
        : "La tua risposta richiamata, la sicurezza percepita e il tempo che impieghi a recuperarla.",
      output: isEn
        ? "Updated intervals, card stability, and a clearer picture of what is fragile."
        : "Intervalli aggiornati, stabilità delle schede e una visione più chiara di ciò che è fragile.",
      next: isEn
        ? "Finish urgent reviews first, then use Practice to transfer knowledge."
        : "Chiudi prima i ripassi urgenti, poi usa Pratica per trasferire la conoscenza."
    },
    repetitions: {
      title: isEn ? "Today" : "Oggi",
      intro: isEn
        ? "This section turns the plan into today's concrete priorities."
        : "Questa sezione trasforma il piano nelle priorità concrete di oggi.",
      input: isEn
        ? "You mainly check off tasks and add short operational notes."
        : "Qui soprattutto completi attività e aggiungi note operative brevi.",
      output: isEn
        ? "A daily list of reviews, applications, and structural checks."
        : "Una lista giornaliera di ripassi, applicazioni e controlli di struttura.",
      next: isEn
        ? "Generate priorities, complete what is due, and leave one correction note."
        : "Genera le priorità, completa ciò che è in scadenza e lascia almeno una nota di correzione."
    },
    anxiety: {
      title: isEn ? "Grounding" : "Rientro",
      intro: isEn
        ? "This sector helps you label the anxiety or OCD pattern, return to facts, and choose a useful response."
        : "Questo settore ti aiuta a riconoscere il pattern di ansia o OCD, tornare ai fatti e scegliere una risposta utile.",
      input: isEn
        ? "Current intensity, trigger, automatic thought, obsession, compulsion urge, habit notes, and next safe action."
        : "Intensità attuale, trigger, pensiero automatico, ossessione, impulso alla compulsione, note abitudini e prossima azione sicura.",
      output: isEn
        ? "Grounding text, cognitive restructuring, ERP micro-plan, scalable delay timer, habit calendar, and rationalization records."
        : "Testo di grounding, ristrutturazione cognitiva, micro-piano ERP, timer scalabile, calendario abitudini e schemi razionalizzanti.",
      next: isEn
        ? "Name the pattern, generate the grounding script, then use the OCD plan without turning it into repeated reassurance."
        : "Dai un nome al pattern, genera il rientro a terra e poi usa il piano OCD senza trasformarlo in una rassicurazione ripetuta."
    },
    apply: {
      title: isEn ? "Real use" : "Uso reale",
      intro: isEn
        ? `Here ${topicName} stops being only familiar and starts being usable in real cases.`
        : `Qui ${topicName} smette di essere solo familiare e inizia a diventare utilizzabile in casi reali.`,
      input: isEn
        ? "Decision, reasoning, constraints, expected result, and correction signal."
        : "Decisione, ragionamento, vincoli, risultato atteso e segnale di correzione.",
      output: isEn
        ? "Validated scenarios, case studies, and practical transfer."
        : "Scenari validati, casi studio e trasferimento pratico.",
      next: isEn
        ? "Open one scenario, answer it concretely, then validate the application."
        : "Apri uno scenario, rispondi in modo concreto e poi valida l'applicazione."
    },
    analytics: {
      title: isEn ? "Progress" : "Progressi",
      intro: isEn
        ? "This section explains the state of your learning so you know where to intervene next."
        : "Questa sezione spiega lo stato reale del tuo apprendimento, così sai dove intervenire dopo.",
      input: isEn
        ? "No manual input: these data are generated from cards, reviews, applications, and timing."
        : "Nessun inserimento manuale: questi dati nascono da schede, ripassi, applicazioni e tempi di studio.",
      output: isEn
        ? "Memory stability, review load, coverage, and practical recommendations."
        : "Stabilità della memoria, carico di ripasso, copertura e raccomandazioni pratiche.",
      next: isEn
        ? "Read the action block first, then move to Study or Practice."
        : "Leggi prima il blocco delle azioni, poi passa a Studio o Pratica."
    },
    library: {
      title: isEn ? "Archive" : "Archivio",
      intro: isEn
        ? "This is the recovery space: reopen topics, cards, and domains without losing continuity."
        : "Questo è lo spazio di recupero: riapri temi, schede e domini senza perdere continuità.",
      input: isEn
        ? "Search by topic or domain, then open the item you want to resume."
        : "Cerca per argomento o dominio, poi apri l'elemento che vuoi riprendere.",
      output: isEn
        ? "A full archive of saved cards and domain progress."
        : "Un archivio completo delle schede salvate e dell'avanzamento per dominio.",
      next: isEn
        ? "Use Archive when you want to reopen an old topic or inspect weak spots."
        : "Usa Archivio quando vuoi riaprire un tema vecchio o ispezionare i punti deboli."
    },
    store: {
      title: isEn ? "Setup" : "Setup",
      intro: isEn
        ? "This area gathers install and packaging information for the current build."
        : "Quest'area raccoglie informazioni di installazione e packaging della build attuale.",
      input: isEn
        ? "Usually none: it is mostly a reference section."
        : "Di solito nessuno: è soprattutto una sezione di riferimento.",
      output: isEn
        ? "Widget, installation, and Android packaging details."
        : "Dettagli su widget, installazione e packaging Android.",
      next: isEn
        ? "Use it when you need deployment or installation references."
        : "Usala quando ti servono riferimenti di installazione o deployment."
    }
  };
  return { ...common, ...(map[tabName] || map.planner) };
}

function renderTutorial() {
  const copy = t().tutorial;
  refs.tutorialOverlay.classList.toggle("hidden", state.settings.tutorialSeen);
  refs.tutorialSteps.innerHTML = copy.steps.map(([section, body], index) => `
    <article class="tutorial-card">
      <span>${index + 1}</span>
      <div>
        <h3>${escapeHtml(section)}</h3>
        <p>${escapeHtml(body)}</p>
      </div>
    </article>
  `).join("");
}

function renderInventory() {
  const topicCount = state.topics.length;
  const stableCards = state.cards.filter((card) => card.status === "stabile" || card.status === "automatizzato").length;
  const validatedApplications = state.applications.filter((application) => application.validation?.valid).length;
  const urgentReviews = dueCards().length;
  const inventoryPanel = document.querySelector(".inventory-panel");
  const loreGate = document.querySelector(".lore-gate");
  const heroProfile = document.querySelector(".hero-profile");
  const returningUser = Boolean(state.settings.username || topicCount || state.cards.length);
  const shouldHideInventory = state.inventory.length === 0;
  inventoryPanel?.classList.toggle("hidden", shouldHideInventory);
  loreGate?.classList.toggle("compact", shouldHideInventory);
  loreGate?.classList.toggle("returning-user", returningUser);
  heroProfile?.classList.toggle("compact-profile", returningUser);
  refs.inventoryCount.textContent = lang() === "en" ? `${topicCount} active` : `${topicCount} attivi`;
  const rows = lang() === "en"
    ? [
        { title: "Topics", body: `${topicCount} active learning paths.` },
        { title: "Stable cards", body: `${stableCards} cards are already in stable memory.` },
        { title: "Validated applications", body: `${validatedApplications} applied responses have been validated.` },
        { title: "Urgent reviews", body: `${urgentReviews} cards require attention today.` }
      ]
    : [
        { title: "Argomenti", body: `${topicCount} percorsi di studio attivi.` },
        { title: "Schede stabili", body: `${stableCards} schede sono già in memoria stabile.` },
        { title: "Applicazioni validate", body: `${validatedApplications} risposte applicative sono state validate.` },
        { title: "Ripassi urgenti", body: `${urgentReviews} schede richiedono attenzione oggi.` }
      ];
  refs.inventoryList.innerHTML = rows.map((row) => `
    <div class="inventory-item">
      <strong>${escapeHtml(row.title)}</strong>
      <span>${escapeHtml(row.body)}</span>
    </div>
  `).join("");
}

function renderDashboard() {
  const level = overallLevel();
  const due = dueCards().length;
  const total = state.cards.length;
  const retention = averageRetention();
  const dashboard = document.querySelector(".dashboard");
  const hasLearningData = state.topics.length > 0 || total > 0 || state.applications.length > 0;
  dashboard?.classList.toggle("hidden", !hasLearningData);
  refs.planCount.textContent = state.topics.length ? `${level}/5` : "0/5";
  refs.dueCount.textContent = due;
  refs.totalCount.textContent = total;
  refs.masteryScore.textContent = `${retention}%`;
}

function overallLevel() {
  if (!state.topics.length) return 1;
  const avg = state.topics.reduce((sum, topic) => sum + topic.studyState.masteryLevel, 0) / state.topics.length;
  return Math.max(1, Math.round(avg));
}

function averageRetention() {
  if (!state.topics.length) return 0;
  const avg = state.topics.reduce((sum, topic) => sum + topic.studyState.retentionRate, 0) / state.topics.length;
  return Math.round(avg);
}

function eisenhowerQuadrant(task) {
  const important = Number(task?.importance || 0) >= 4;
  const urgent = Number(task?.urgency || 0) >= 4;
  if (important && urgent) return "do";
  if (important) return "schedule";
  if (urgent) return "delegate";
  return "reduce";
}

function eisenhowerMeta(key) {
  const map = {
    do: {
      title: "Fai adesso",
      rule: "Importante e urgente",
      action: "Agisci oggi o nelle prossime ore."
    },
    schedule: {
      title: "Pianifica",
      rule: "Importante ma non urgente",
      action: "Trasformalo in percorso, blocco di calendario o sessione."
    },
    delegate: {
      title: "Riduci o delega",
      rule: "Urgente ma poco importante",
      action: "Snellisci, automatizza o limita il tempo investito."
    },
    reduce: {
      title: "Elimina o rinvia",
      rule: "Né urgente né importante",
      action: "Toglilo dal centro o rimandalo senza colpa."
    }
  };
  return map[key] || map.schedule;
}

function eisenhowerGroups() {
  const tasks = normalizeEisenhowerMatrix(state.eisenhower).tasks
    .map((task) => ({ ...task, quadrant: eisenhowerQuadrant(task) }))
    .sort((a, b) => {
      if (Number(a.done) !== Number(b.done)) return Number(a.done) - Number(b.done);
      const scoreA = a.importance * 10 + a.urgency;
      const scoreB = b.importance * 10 + b.urgency;
      return scoreB - scoreA || new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  return {
    do: tasks.filter((task) => task.quadrant === "do"),
    schedule: tasks.filter((task) => task.quadrant === "schedule"),
    delegate: tasks.filter((task) => task.quadrant === "delegate"),
    reduce: tasks.filter((task) => task.quadrant === "reduce")
  };
}

function topEisenhowerTask() {
  const groups = eisenhowerGroups();
  return groups.do[0] || groups.schedule[0] || groups.delegate[0] || groups.reduce[0] || null;
}

function renderEisenhowerMatrix() {
  if (!refs.eisenhowerGrid || !refs.eisenhowerSuggestion || !refs.eisenhowerStatus) return;
  state.eisenhower = normalizeEisenhowerMatrix(state.eisenhower);
  const groups = eisenhowerGroups();
  const topTask = topEisenhowerTask();
  const total = state.eisenhower.tasks.length;

  refs.eisenhowerStatus.textContent = total
    ? `${total} priorità in matrice. Focus consigliato: ${topTask ? topTask.title : "nessuno"}.`
    : "La matrice ti aiuta a scegliere la priorità prima di costruire il percorso.";

  refs.eisenhowerSuggestion.innerHTML = topTask
    ? `
      <div class="method-item">
        <strong>${escapeHtml(eisenhowerMeta(topTask.quadrant).title)}: ${escapeHtml(topTask.title)}</strong>
        <p>${escapeHtml(eisenhowerMeta(topTask.quadrant).action)}</p>
        <p><strong>Perché adesso:</strong> importanza ${topTask.importance}/5 · urgenza ${topTask.urgency}/5${topTask.note ? ` · ${escapeHtml(topTask.note)}` : ""}</p>
        <div class="inline-actions">
          <button class="mini-button" type="button" data-eisenhower-use="${escapeHtml(topTask.id)}">Usa in Percorso</button>
        </div>
      </div>
    `
    : `
      <div class="method-item">
        <strong>Nessuna priorità ancora inserita</strong>
        <p>Scrivi un task o una decisione concreta: la matrice ti dirà se agire subito, pianificare o ridurre il peso cognitivo.</p>
      </div>
    `;

  refs.eisenhowerGrid.innerHTML = ["do", "schedule", "delegate", "reduce"].map((key) => {
    const meta = eisenhowerMeta(key);
    const rows = groups[key];
    return `
      <article class="decision-quadrant ${key}">
        <div class="decision-quadrant-head">
          <div>
            <strong>${escapeHtml(meta.title)}</strong>
            <p>${escapeHtml(meta.rule)}</p>
          </div>
          <span class="decision-count">${rows.length}</span>
        </div>
        <p class="decision-rule">${escapeHtml(meta.action)}</p>
        <div class="decision-task-list ${rows.length > 3 ? "scroll-window" : ""}">
          ${rows.length ? rows.map((task) => `
            <article class="decision-task ${task.done ? "done" : ""}">
              <div>
                <h4>${escapeHtml(task.title)}</h4>
                <p>Importanza ${task.importance}/5 · Urgenza ${task.urgency}/5</p>
                ${task.note ? `<small>${escapeHtml(task.note)}</small>` : ""}
              </div>
              <div class="item-actions">
                <button class="mini-button" type="button" data-eisenhower-use="${escapeHtml(task.id)}">Usa in Percorso</button>
                <button class="mini-button edit" type="button" data-eisenhower-done="${escapeHtml(task.id)}">${task.done ? "Riapri" : "Fatto"}</button>
                <button class="mini-button delete" type="button" data-eisenhower-delete="${escapeHtml(task.id)}">Togli</button>
              </div>
            </article>
          `).join("") : `<p class="status-line">Nessun elemento in questo quadrante.</p>`}
        </div>
      </article>
    `;
  }).join("");
}

function useEisenhowerTask(taskId) {
  const task = state.eisenhower.tasks.find((item) => item.id === taskId) || topEisenhowerTask();
  if (!task) return;
  refs.topicInput.value = task.title;
  refs.topicInput.focus();
  refs.topicInput.scrollIntoView({ behavior: "smooth", block: "center" });
  refs.eisenhowerStatus.textContent = `Argomento caricato nel Percorso: ${task.title}`;
}

function saveEisenhowerTask() {
  state.eisenhower = normalizeEisenhowerMatrix(state.eisenhower);
  const draft = normalizeEisenhowerDraft({
    title: refs.eisenhowerTitleInput.value,
    importance: refs.eisenhowerImportanceInput.value,
    urgency: refs.eisenhowerUrgencyInput.value,
    note: refs.eisenhowerNoteInput.value
  });
  if (!draft.title.trim()) return;
  state.eisenhower.tasks.unshift(normalizeEisenhowerTask({
    id: uid("matrix"),
    title: draft.title.trim(),
    importance: draft.importance,
    urgency: draft.urgency,
    note: draft.note.trim(),
    quadrant: eisenhowerQuadrant(draft),
    done: false,
    createdAt: nowIso(),
    updatedAt: nowIso()
  }));
  state.eisenhower.draft = normalizeEisenhowerDraft({});
  refs.eisenhowerForm.reset();
  refs.eisenhowerImportanceInput.value = "4";
  refs.eisenhowerUrgencyInput.value = "3";
}

function toggleEisenhowerTask(taskId) {
  const task = state.eisenhower.tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.done = !task.done;
  task.updatedAt = nowIso();
}

function deleteEisenhowerTask(taskId) {
  state.eisenhower.tasks = state.eisenhower.tasks.filter((item) => item.id !== taskId);
}

function renderPlanner() {
  const topic = currentTopic();
  renderEisenhowerMatrix();
  if (!topic) {
    refs.planOutput.classList.add("hidden");
    refs.savedTopicList.innerHTML = `<p class="status-line">${t().planner.noTopic}</p>`;
    return;
  }
  refs.planOutput.classList.remove("hidden");
  refs.planTitle.textContent = `${topic.title} - ${labelForMacro(topic.domainKey)}`;
  refs.dungeonEyebrow.textContent = lang() === "en" ? "Mastery path" : "Percorso di padronanza";
  refs.dungeonTitle.textContent = lang() === "en" ? `${topic.title} - 5-level progression` : `${topic.title} - progressione in 5 livelli`;
  refs.dungeonSubtitle.textContent = topic.report.summary;
  refs.dungeonStats.textContent = lang() === "en"
    ? `${levelName(topic.studyState.masteryLevel)} · ${topic.studyState.retentionRate}% memory stability`
    : `${levelName(topic.studyState.masteryLevel)} · ${topic.studyState.retentionRate}% stabilità memoria`;
  renderTaskList(refs.sequenceList, topic.sequence);
  renderTaskList(refs.deliverableList, topic.deliverables);
  renderCheckCards(refs.hourPlanList, topic.hourPlan, "hour");
  renderCheckCards(refs.dayPlanList, topic.dayPlan, "day");
  renderEvidencePyramid(topic);
  renderRecallAdvice(topic);
  renderScienceEngine(topic);
  renderMemoryPalace(topic);
  renderQualityChecks(topic);
  renderDungeon(topic);
  renderTopicReport(topic);
  renderSavedTopics();
}

function renderTaskList(container, items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.task)}`;
    container.append(li);
  });
}

function renderCheckCards(container, items, group) {
  container.innerHTML = "";
  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = `day-card ${item.done ? "done" : ""}`;
    article.innerHTML = `
      <label class="check-row">
        <input type="checkbox" data-group="${group}" data-item-id="${item.id}" ${item.done ? "checked" : ""}>
        <span>
          <h4>${escapeHtml(item.title)} ${item.minutes ? `<em>${item.minutes} min</em>` : ""}</h4>
          <p>${escapeHtml(item.task)}</p>
          ${item.why ? `<small>${escapeHtml(item.why)}</small>` : ""}
        </span>
      </label>
      <textarea class="day-note" data-group-note="${group}" data-item-id="${item.id}" placeholder="${escapeHtml(t().repetitions.notePlaceholder)}">${escapeHtml(item.note || "")}</textarea>
    `;
    container.append(article);
  });
}

function renderEvidencePyramid(topic) {
  refs.evidencePyramid.innerHTML = topic.pyramid.map((level, index) => `
    <div class="pyramid-level ${index === 0 ? "top" : ""} ${index === topic.pyramid.length - 1 ? "base" : ""}">
      <strong>${topic.pyramid.length - index}</strong>
      <span>${escapeHtml(level)}</span>
    </div>
  `).join("");
}

function renderRecallAdvice(topic) {
  const macro = MACRO_SETS[topic.domainKey];
  const adviceMap = {
    "concept-grid": lang() === "en"
      ? ["Concept grid recall", "Use definition, mechanism, contrast, evidence, and application in one pass."]
      : ["Richiamo a griglia concettuale", "Usa definizione, meccanismo, contrasto, evidenza e applicazione nello stesso passaggio."],
    "problem-first": lang() === "en"
      ? ["Problem-first recall", "Start from output and recover the procedure before seeing the solution."]
      : ["Richiamo problema-prima", "Parti dall'output e recupera la procedura prima di vedere la soluzione."],
    "blank-map": lang() === "en"
      ? ["Blank-map recall", "Rebuild the structure from memory before comparing the model."]
      : ["Richiamo su mappa vuota", "Ricostruisci la struttura da memoria prima di confrontarla con il modello."],
    production: lang() === "en"
      ? ["Production recall", "Produce complete sentences or structures before checking form."]
      : ["Richiamo per produzione", "Produci frasi o strutture complete prima di controllare la forma."],
    "case-decision": lang() === "en"
      ? ["Case-decision recall", "Recall the relevant rule only inside a realistic case."]
      : ["Richiamo per caso decisionale", "Richiama la regola rilevante solo dentro un caso realistico."],
    "argument-chain": lang() === "en"
      ? ["Argument-chain recall", "Retrieve thesis, evidence, contrast, and objection as one chain."]
      : ["Richiamo a catena argomentativa", "Recupera tesi, evidenza, contrasto e obiezione come una catena."],
    "simulation-cue": lang() === "en"
      ? ["Simulation-cue recall", "Use cues, feedback, and correction under realistic execution."]
      : ["Richiamo simulazione-cue", "Usa cue, feedback e correzione sotto esecuzione realistica."]
  };
  const [title, body] = adviceMap[macro.recallMode];
  refs.recallAdviceBox.innerHTML = `
    <div class="method-item">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(body)}</p>
      <p>${escapeHtml(macro.summary[lang()])}</p>
      <p>${escapeHtml(topic.memoryPalace.support)}</p>
    </div>
  `;
}

function renderScienceEngine(topic) {
  const lines = lang() === "en"
    ? [
        "Active recall: every card forces retrieval before feedback.",
        "Adaptive spacing: errors, response time, and confidence change the next interval.",
        "Interleaving: daily missions mix cards, cases, and free recall.",
        "Memory palace: spatial encoding supports dense or interference-prone material.",
        "Transfer: no level progression without validated application.",
        "Mastery path: Foundation, Structure, Mastery, Real use, Autonomy."
      ]
    : [
        "Active recall: ogni scheda forza il recupero prima del feedback.",
        "Spaced repetition adattiva: errori, tempo risposta e sicurezza cambiano il prossimo intervallo.",
        "Interleaving: le missioni giornaliere mescolano schede, casi e richiamo libero.",
        "Palazzo della memoria: la codifica spaziale sostiene materiali densi o facili da confondere.",
        "Trasferimento: nessuna progressione di livello senza applicazione validata.",
        "Percorso di padronanza: Base, Struttura, Padronanza, Uso reale, Autonomia."
      ];
  refs.scienceMethodBox.innerHTML = lines.map((line) => `<div class="method-item"><p>${escapeHtml(line)}</p></div>`).join("");
}

function renderMemoryPalace(topic) {
  const palaceTracked = Boolean(ensureGuideTracking(topic).palaceLastAt);
  topic.memoryPalace = normalizeMemoryPalace(topic.memoryPalace, topic.title, topic.domainKey, topic);
  const activeIndex = topic.memoryPalace.activeRoomIndex || 0;
  const activeRoom = topic.memoryPalace.rooms[activeIndex] || topic.memoryPalace.rooms[0];
  refs.memoryPalaceBox.innerHTML = `
    <label class="palace-builder">
      <span>${escapeHtml(lang() === "en" ? "Describe your place in 3 to 5 steps" : "Descrivi il tuo luogo in 3-5 tappe")}</span>
      <textarea rows="3" data-palace-description placeholder="${escapeHtml(lang() === "en" ? "Example: red entrance, narrow hallway, archive room, rooftop, observatory..." : "Esempio: ingresso rosso, corridoio stretto, sala archivio, tetto, osservatorio...")}">${escapeHtml(topic.memoryPalace.description || "")}</textarea>
      <div class="inline-actions">
        <button class="secondary-button" type="button" data-palace-build>${escapeHtml(lang() === "en" ? "Build from description" : "Crea dal testo")}</button>
      </div>
    </label>
    <div class="method-item palace-intro">
      <strong>${escapeHtml(topic.memoryPalace.intro)}</strong>
      <p>${escapeHtml(topic.memoryPalace.support)}</p>
      <p><strong>${escapeHtml(lang() === "en" ? "Sensory tone" : "Tono sensoriale")}:</strong> ${escapeHtml(topic.memoryPalace.sensory)}</p>
      <small>${escapeHtml(lang() === "en" ? "Tap one room after mentally walking the route to mark this step as completed in the guide." : "Tocca una stanza dopo aver percorso mentalmente il tragitto per segnare questo passaggio come completato nella guida.")}</small>
    </div>
    <article class="science-box palace-focus-card">
      <h4>${escapeHtml(lang() === "en" ? "Active room" : "Stanza attiva")}</h4>
      <p><strong>${escapeHtml(activeRoom.locus)}</strong> · ${escapeHtml(capitalize(activeRoom.family))}</p>
      <p>${escapeHtml(activeRoom.cue)}</p>
    </article>
    <div class="palace-grid">
      ${topic.memoryPalace.rooms.map((room, index) => `
        <article class="palace-room ${palaceTracked ? "tracked" : ""} ${topic.memoryPalace.visitedRoomIds.includes(room.id) ? "visited" : ""} ${activeIndex === index ? "active" : ""}" data-palace-room="${index}" tabindex="0">
          <span>${index + 1}</span>
          <div>
            <h4>${escapeHtml(room.locus)} - ${escapeHtml(capitalize(room.family))}</h4>
            <p>${escapeHtml(room.image)}</p>
            <p>${escapeHtml(room.action)}</p>
            <small>${escapeHtml(room.cue)}</small>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderQualityChecks(topic) {
  const cards = topicCards(topic.id);
  const apps = topicApplications(topic.id);
  const rows = [
    {
      ok: cards.length >= 6,
      title: lang() === "en" ? "Starter deck built" : "Mazzo iniziale costruito",
      body: lang() === "en" ? `${cards.length} cards linked to the topic.` : `${cards.length} schede collegate all'argomento.`
    },
    {
      ok: apps.length >= 5,
      title: lang() === "en" ? "Application set ready" : "Pacchetto applicativo pronto",
      body: lang() === "en" ? `${apps.length} application tasks generated.` : `${apps.length} prove applicative generate.`
    },
    {
      ok: topic.studyState.masteryLevel >= 2,
      title: lang() === "en" ? "Level progression active" : "Progressione di livello attiva",
      body: `${levelName(topic.studyState.masteryLevel)}`
    },
    {
      ok: topic.studyState.retentionRate >= 40,
      title: lang() === "en" ? "Memory stability above floor" : "Stabilità memoria sopra soglia",
      body: `${topic.studyState.retentionRate}%`
    }
  ];
  refs.qualityCheckList.innerHTML = rows.map((row) => `
    <div class="quality-row ${row.ok ? "pass" : "fail"}">
      <span>${row.ok ? "OK" : "!"}</span>
      <div><strong>${escapeHtml(row.title)}</strong><p>${escapeHtml(row.body)}</p></div>
    </div>
  `).join("");
}

function masteryStepRoute(topic, level) {
  const isEn = lang() === "en";
  const cards = topicCards(topic.id);
  const reviews = topicReviews(topic.id);
  const apps = topicApplications(topic.id);
  const validApps = apps.filter((app) => app.validation.valid).length;
  const notes = topicBoardNotes(topic.id);
  const weakCards = cards.filter((card) =>
    ["nuovo", "fragile"].includes(card.status) ||
    (card.lapseCount || 0) > 0 ||
    (card.confidence || 2) <= 2
  ).length;

  if (level === 1) {
    return {
      tab: "capture",
      selector: "#cardForm",
      label: isEn ? "Open Cards" : "Apri Schede",
      detail: cards.length < 2
        ? (isEn ? `You still need ${2 - cards.length} core cards.` : `Ti servono ancora ${2 - cards.length} schede base.`)
        : (isEn ? "The base is present: reinforce or refine the prompts." : "La base c'e: rinforza o rifinisci le domande.")
    };
  }
  if (level === 2) {
    const useBoard = notes.length < 3;
    return {
      tab: useBoard ? "board" : "review",
      selector: useBoard ? "#boardSurface" : "#studyGuideList",
      label: useBoard
        ? (isEn ? "Open Idea Map" : "Apri Mappa idee")
        : (isEn ? "Open Study" : "Apri Studio"),
      detail: useBoard
        ? (isEn ? "Make the internal links visible before pushing recall harder." : "Rendi visibili i nessi interni prima di spingere di piu il richiamo.")
        : (isEn ? `${reviews.length} retrieval steps tracked so far.` : `${reviews.length} passaggi di richiamo tracciati finora.`)
    };
  }
  if (level === 3) {
    const reviewMode = weakCards > 0 || topic.studyState.retentionRate < 60 ? "weak" : "all";
    return {
      tab: "review",
      selector: "#reviewCard",
      reviewMode,
      label: isEn ? "Correct weak points" : "Correggi punti fragili",
      detail: weakCards > 0
        ? (isEn ? `${weakCards} cards are still weak or error-prone.` : `${weakCards} schede sono ancora fragili o esposte all'errore.`)
        : (isEn ? "Stability is decent: keep the review active and precise." : "La stabilita e discreta: mantieni il ripasso attivo e preciso.")
    };
  }
  if (level === 4) {
    return {
      tab: "apply",
      selector: "#applicationList",
      label: isEn ? "Open Practice" : "Apri Pratica",
      detail: isEn
        ? `${validApps}/${apps.length} application tasks are validated.`
        : `${validApps}/${apps.length} prove applicative sono validate.`
    };
  }
  return {
    tab: "planner",
    selector: "#finalBossBox",
    label: isEn ? "Open final validation" : "Apri verifica finale",
    detail: topic.boss.defeated
      ? (isEn ? "Final validation already completed." : "Verifica finale gia completata.")
      : bossUnlocked(topic)
        ? (isEn ? "The final validation is ready." : "La verifica finale e pronta.")
        : (isEn ? "Complete the previous steps to unlock the final validation." : "Completa i passaggi precedenti per sbloccare la verifica finale.")
  };
}

function renderDungeon(topic) {
  const signals = roomSignals(topic);
  const currentIndex = Math.max(0, Math.min(signals.findIndex((room) => !room.done), signals.length - 1));
  refs.dungeonMap.innerHTML = signals.map((room, index) => {
    const status = room.done ? "clear" : index === currentIndex ? "current" : "locked";
    const route = masteryStepRoute(topic, room.level);
    return `
      <button class="dungeon-node ${status}" type="button" data-mastery-step="${room.level}">
        <div class="room-orb">${index + 1}</div>
        <small>${escapeHtml(levelName(room.level))}</small>
        <h4>${escapeHtml(room.title)}</h4>
        <p>${escapeHtml(room.condition)}</p>
        <p class="dungeon-node-target">${escapeHtml(route.detail)}</p>
        <span class="dungeon-node-action">${escapeHtml(route.label)}</span>
      </button>
    `;
  }).join("");
  renderMonsterDeck(topic);
  renderFinalBoss(topic);
}

function roomSignals(topic) {
  const cards = topicCards(topic.id);
  const apps = topicApplications(topic.id);
  const reviews = topicReviews(topic.id);
  return [
    { level: 1, title: levelName(1), condition: lang() === "en" ? "Build the base and define the topic boundary." : "Costruisci la base e definisci il confine dell'argomento.", done: cards.length >= 2 },
    { level: 2, title: levelName(2), condition: lang() === "en" ? "Expose the internal structure and the main links." : "Rendi visibile la struttura interna e i nessi principali.", done: cards.length >= 4 && reviews.length >= 2 },
    { level: 3, title: levelName(3), condition: lang() === "en" ? "Correct weak points and stabilize recall." : "Correggi i punti fragili e stabilizza il richiamo.", done: topic.studyState.masteryLevel >= 3 },
    { level: 4, title: levelName(4), condition: lang() === "en" ? "Apply the topic under real constraints." : "Applica l'argomento dentro vincoli reali.", done: apps.filter((app) => app.validation.valid).length >= 2 },
    { level: 5, title: levelName(5), condition: lang() === "en" ? "Close with an integrated final validation." : "Chiudi con una verifica finale integrata.", done: topic.boss.defeated }
  ];
}

function renderMonsterDeck(topic) {
  const cards = topicCards(topic.id).slice(0, 6);
  refs.monsterDeck.innerHTML = `<h3>${lang() === "en" ? "Key questions" : "Domande chiave"}</h3>`;
  if (!cards.length) {
    refs.monsterDeck.innerHTML += `<p class="status-line">${escapeHtml(lang() === "en" ? "Generate starter cards or add your first card to see the key questions." : "Genera schede iniziali o aggiungi la prima scheda per vedere le domande chiave.")}</p>`;
    return;
  }
  cards.forEach((card) => {
    const article = document.createElement("article");
    article.className = `monster-card ${card.status === "stabile" || card.status === "automatizzato" ? "done" : ""}`;
    article.innerHTML = `<h4>${escapeHtml(card.prompt)}</h4><p>${escapeHtml(card.answer)}</p><small>${escapeHtml(card.context || "")}</small>`;
    refs.monsterDeck.append(article);
  });
}

function bossUnlocked(topic) {
  return topic.levelProgress.filter((level) => level.completed).length >= 4 && topicApplications(topic.id).some((app) => app.validation.valid);
}

function validateBossAnswer(answer) {
  const text = String(answer || "").trim();
  const isEn = lang() === "en";
  const checks = [
    {
      ok: text.length >= 220,
      label: isEn ? "A clear integrated summary" : "Una sintesi integrata chiara"
    },
    {
      ok: /fonte|source|studio|review|guideline|linea guida|meta-anal|eviden/i.test(text),
      label: isEn ? "The strongest source or evidence level" : "La fonte piu forte o il livello di evidenza"
    },
    {
      ok: /errore|error|mistake|equivoc|corregg|bias/i.test(text),
      label: isEn ? "One common error and its correction" : "Un errore tipico con relativa correzione"
    },
    {
      ok: /caso|case|scenario|applic|decision/i.test(text),
      label: isEn ? "One real case or practical application" : "Un caso reale o un'applicazione pratica"
    },
    {
      ok: (text.match(/\?/g) || []).length >= 3 || /domande future|future questions/i.test(text),
      label: isEn ? "Three future questions" : "Tre domande future"
    }
  ];
  const passed = checks.filter((item) => item.ok).length;
  const valid = passed >= 4 && text.length >= 220;
  const missing = checks.filter((item) => !item.ok).map((item) => item.label.toLowerCase());
  return {
    valid,
    checks,
    message: valid
      ? (isEn
        ? "Validated: the synthesis is integrated, usable, and ready to close the path."
        : "Validata: la sintesi e integrata, utilizzabile e pronta a chiudere il percorso.")
      : (isEn
        ? `Still incomplete: add ${missing.join(" · ")}.`
        : `Ancora incompleta: aggiungi ${missing.join(" · ")}.`)
  };
}

function renderFinalBoss(topic) {
  const copy = t().finalBoss;
  const validation = validateBossAnswer(topic.boss.answer || "");
  topic.boss.unlocked = bossUnlocked(topic);
  topic.studyState.nextBossUnlocked = topic.boss.unlocked;
  const statusMessage = topic.boss.defeated
    ? copy.defeated
    : topic.boss.status || (topic.boss.unlocked ? validation.message : copy.locked);
  refs.finalBossBox.className = `final-boss-box ${topic.boss.unlocked ? "ready" : "locked"} ${topic.boss.defeated ? "defeated" : ""}`;
  refs.finalBossBox.innerHTML = `
    <div>
      <p class="eyebrow">${escapeHtml(topic.boss.defeated ? copy.defeated : topic.boss.unlocked ? copy.ready : copy.locked)}</p>
      <h3>${escapeHtml(copy.title)}</h3>
      <p>${escapeHtml(copy.prompt)}</p>
      <small>${escapeHtml(copy.reward)}</small>
    </div>
    <textarea class="day-note" data-boss-answer="${topic.id}" placeholder="${escapeHtml(copy.prompt)}">${escapeHtml(topic.boss.answer || "")}</textarea>
    <div class="quality-check-list boss-criteria-list">
      ${validation.checks.map((check, index) => `
        <div class="quality-row ${check.ok ? "pass" : "warn"}">
          <span>${check.ok ? "OK" : index + 1}</span>
          <div><p>${escapeHtml(check.label)}</p></div>
        </div>
      `).join("")}
    </div>
    <p class="status-line">${escapeHtml(statusMessage)}</p>
    <button class="primary-button compact" type="button" data-boss-defeat="${topic.id}" ${topic.boss.unlocked && !topic.boss.defeated ? "" : "disabled"}>${escapeHtml(copy.button)}</button>
  `;
}

function renderTopicReport(topic) {
  const quickLinks = [
    { label: lang() === "en" ? "Open Guide" : "Apri guida pratica", tab: null, selector: null, kind: "guide" },
    { label: lang() === "en" ? "Go to Cards" : "Vai a Schede", tab: "capture", selector: "#cardForm" },
    { label: lang() === "en" ? "Go to Study" : "Vai a Studio", tab: "review", selector: "#studyGuideList" },
    { label: lang() === "en" ? "Go to Practice" : "Vai a Pratica", tab: "apply", selector: "#applicationList" },
    { label: lang() === "en" ? "Go to Data" : "Vai a Dati", tab: "analytics", selector: "#analyticsSummary" }
  ];
  refs.topicReportBox.innerHTML = `
    <div class="method-item">
      <strong>${escapeHtml(topic.report.macroLabel)}</strong>
      <p>${escapeHtml(topic.report.summary)}</p>
      <p>${escapeHtml(topic.report.detection)}</p>
      <p>${escapeHtml(topic.report.realFocus)}</p>
      <p><strong>${escapeHtml(lang() === "en" ? "Choice fit" : "Adattamento alle scelte")}:</strong> ${escapeHtml(topic.report.choiceFit)}</p>
      <p><strong>${escapeHtml(lang() === "en" ? "How to use the pyramid" : "Come usare la piramide")}:</strong> ${escapeHtml(topic.report.pyramidUse)}</p>
      <div class="report-split">
        <div class="report-column">
          <h4>${escapeHtml(lang() === "en" ? "Input format" : "Formato input")}</h4>
          <ul class="report-list">${topic.report.inputs.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div class="report-column">
          <h4>${escapeHtml(lang() === "en" ? "Expected output" : "Output atteso")}</h4>
          <ul class="report-list">${topic.report.outputs.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>${escapeHtml(lang() === "en" ? "Adaptive rule" : "Regola adattiva")}:</strong> ${escapeHtml(topic.report.adaptiveRule)}</p>
      <p><strong>${lang() === "en" ? "Families" : "Famiglie"}:</strong> ${escapeHtml(topic.report.families.join(", "))}</p>
      <div class="inline-actions">
        ${quickLinks.map((link) => link.kind === "guide"
          ? `<button class="mini-button" type="button" data-open-guide>${escapeHtml(link.label)}</button>`
          : `<button class="mini-button" type="button" data-topic-jump="${escapeHtml(link.tab)}" data-topic-selector="${escapeHtml(link.selector)}">${escapeHtml(link.label)}</button>`).join("")}
      </div>
    </div>
  `;
  refs.macroSetList.innerHTML = Object.entries(MACRO_SETS).map(([key, macro]) => {
    const active = key === topic.domainKey;
    const candidate = buildTopicReportData(topic.title, key, topic);
    return `
      <article class="quest-item interactive-card ${active ? "active" : ""}">
        <div class="log-meta-row">
          <strong>${escapeHtml(macro.label[lang()])}</strong>
          <span>${escapeHtml(active ? (lang() === "en" ? "Attivo ora" : "Attivo ora") : (lang() === "en" ? "Alternativa" : "Alternativa"))}</span>
        </div>
        <p>${escapeHtml(candidate.summary)}</p>
        <p><strong>${escapeHtml(lang() === "en" ? "When it fits" : "Quando e il fit giusto")}:</strong> ${escapeHtml(candidate.choiceFit)}</p>
        <p><strong>${escapeHtml(lang() === "en" ? "Input -> Output" : "Input -> Output")}:</strong> ${escapeHtml(candidate.inputs.slice(0, 2).join(" · "))} -> ${escapeHtml(candidate.outputs.slice(0, 2).join(" · "))}</p>
        <p><strong>${escapeHtml(lang() === "en" ? "Pyramid use" : "Uso della piramide")}:</strong> ${escapeHtml(candidate.pyramidUse)}</p>
      </article>
    `;
  }).join("");
}

function openMasteryStep(level) {
  const topic = currentTopic();
  if (!topic) return;
  const route = masteryStepRoute(topic, Number(level));
  openTabSection(route.tab, route.selector, { reviewMode: route.reviewMode });
}

function renderSavedTopics() {
  if (!state.topics.length) {
    refs.savedTopicList.innerHTML = `<p class="status-line">${t().misc.noDomains}</p>`;
    return;
  }
  refs.savedTopicList.innerHTML = state.topics.map((topic) => `
    <article class="topic-item dungeon-room">
      <div>
        <span class="tag">${escapeHtml(labelForMacro(topic.domainKey))}</span>
        <h3>${escapeHtml(topic.title)}</h3>
        <p>${escapeHtml(levelName(topic.studyState.masteryLevel))} - ${topicCards(topic.id).length} ${escapeHtml(t().misc.cards.toLowerCase())} - ${topicApplications(topic.id).filter((app) => app.validation.valid).length} ${escapeHtml(t().misc.applications.toLowerCase())}</p>
      </div>
      <button class="mini-button" data-open-topic="${topic.id}">${escapeHtml(t().misc.open)}</button>
    </article>
  `).join("");
}

function renderBoard() {
  const copy = t().board;
  const topic = currentTopic();
  refs.boardHeading.textContent = copy.title;
  refs.boardScienceList.innerHTML = copy.scienceList.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  refs.boardSubtitle.textContent = topic
    ? `${copy.subtitle} ${copy.activeTopic}: ${topic.title}.`
    : copy.noTopic;
  refs.boardStatus.textContent = topic
    ? (boardFeedbackMessage || copy.statusSummary
        .replace("{topic}", topic.title)
        .replace("{notes}", String(topicBoardNotes(topic.id).length))
        .replace("{links}", String(topicBoardLinks(topic.id).length)))
    : (boardFeedbackMessage || copy.statusNoTopic);

  if (!topic) {
    setSelectOptions(refs.connectionFromInput, { "": copy.noConnectionOption }, "");
    setSelectOptions(refs.connectionToInput, { "": copy.noConnectionOption }, "");
    toggleBoardDisabledState(true);
    refs.boardSurface.innerHTML = `
      <div class="board-empty">
        <strong>${escapeHtml(copy.noTopic)}</strong>
        <p>${escapeHtml(copy.connectionHint)}</p>
        <div class="inline-actions">
          <button class="mini-button" type="button" data-topic-jump="planner" data-topic-selector="#planForm">${escapeHtml(copy.focusPlanner)}</button>
        </div>
      </div>
    `;
    refs.boardConnections.innerHTML = `<p class="status-line">${escapeHtml(copy.statusNoTopic)}</p>`;
    return;
  }

  const notes = topicBoardNotes(topic.id);
  const links = topicBoardLinks(topic.id);
  const noteOptions = notes.length
    ? Object.fromEntries(notes.map((note) => [note.id, note.title]))
    : { "": copy.noConnectionOption };
  const currentFrom = notes.some((note) => note.id === refs.connectionFromInput.value) ? refs.connectionFromInput.value : Object.keys(noteOptions)[0] || "";
  const currentToFallback = notes.find((note) => note.id !== currentFrom)?.id || currentFrom || "";
  const currentTo = notes.some((note) => note.id === refs.connectionToInput.value) ? refs.connectionToInput.value : currentToFallback;
  setSelectOptions(refs.connectionFromInput, noteOptions, currentFrom);
  setSelectOptions(refs.connectionToInput, noteOptions, currentTo);
  toggleBoardDisabledState(false, notes.length >= 2);

  if (!notes.length) {
    refs.boardSurface.innerHTML = `
      <div class="board-empty">
        <strong>${escapeHtml(copy.emptyNotes)}</strong>
        <p>${escapeHtml(copy.connectionHint)}</p>
        <div class="inline-actions">
          <button class="mini-button" type="button" data-board-action="seed">${escapeHtml(copy.seed)}</button>
          <button class="mini-button" type="button" data-board-action="focus-note">${escapeHtml(copy.focusNote)}</button>
        </div>
      </div>
    `;
  } else {
    refs.boardSurface.innerHTML = notes.map((note) => {
      const relatedLinks = links.filter((link) => link.fromId === note.id || link.toId === note.id);
      const relatedChips = relatedLinks.length
        ? relatedLinks.map((link) => {
            const linkedId = link.fromId === note.id ? link.toId : link.fromId;
            const linkedNote = notes.find((item) => item.id === linkedId);
            return `<span class="board-link-chip">${escapeHtml(boardConnectionLabel(link.relation))}: ${escapeHtml(linkedNote?.title || t().misc.unknown)}</span>`;
          }).join("")
        : `<span class="board-link-chip muted">${escapeHtml(copy.emptyConnections)}</span>`;
      return `
        <article class="board-note-card kind-${escapeHtml(note.kind)}">
          <div class="board-note-meta">
            <span class="tag">${escapeHtml(boardNoteTypeLabel(note.kind))}</span>
            <div class="item-actions">
              <small>${relatedLinks.length} ${escapeHtml(copy.linkedCount)}</small>
              <button class="mini-button delete" data-delete-board-note="${note.id}" aria-label="${escapeHtml(copy.deleteNote)}">${lang() === "en" ? "Delete" : "Elimina"}</button>
            </div>
          </div>
          <div class="board-note-body">
            <h4>${escapeHtml(note.title)}</h4>
            <p>${escapeHtml(note.body)}</p>
          </div>
          <div class="board-note-links">${relatedChips}</div>
        </article>
      `;
    }).join("");
  }

  const suggestions = buildBoardSuggestions(topic, notes, links);
  if (!links.length && !suggestions.length) {
    refs.boardConnections.innerHTML = `<p class="status-line">${escapeHtml(copy.emptyConnections)}</p>`;
    return;
  }

  const actualLinks = links.map((link) => {
    const fromNote = notes.find((note) => note.id === link.fromId);
    const toNote = notes.find((note) => note.id === link.toId);
    return `
      <article class="board-link-row">
        <div>
          <strong>${escapeHtml(fromNote?.title || t().misc.unknown)} -> ${escapeHtml(toNote?.title || t().misc.unknown)}</strong>
          <p>${escapeHtml(boardConnectionLabel(link.relation))}</p>
        </div>
        <button class="mini-button delete" data-delete-board-link="${link.id}" aria-label="${escapeHtml(copy.deleteConnection)}">${lang() === "en" ? "Remove" : "Rimuovi"}</button>
      </article>
    `;
  }).join("");

  const promptRows = suggestions.length
    ? `
      <div class="board-suggestion-block">
        <p class="board-mini-heading">${escapeHtml(copy.ideaPrompt)}</p>
        ${suggestions.map((suggestion) => `
          <article class="board-link-row suggestion">
            <div>
              <strong>${escapeHtml(suggestion.title)}</strong>
              <p>${escapeHtml(suggestion.body)}</p>
            </div>
          </article>
        `).join("")}
      </div>
    `
    : "";

  refs.boardConnections.innerHTML = `${actualLinks}${promptRows}`;
}

function toggleBoardDisabledState(disableNotes, enableConnections = false) {
  refs.seedBoardBtn.disabled = disableNotes;
  refs.noteBoardForm.querySelectorAll("input, textarea, select, button").forEach((node) => {
    node.disabled = disableNotes;
  });
  refs.connectionForm.querySelectorAll("select, button").forEach((node) => {
    node.disabled = disableNotes || !enableConnections;
  });
}

function buildBoardSuggestions(topic, notes, links) {
  if (notes.length < 2) return [];
  const copy = t().board;
  const relationExists = (fromId, toId, relation) => links.some((link) =>
    link.relation === relation &&
    ((link.fromId === fromId && link.toId === toId) || (link.fromId === toId && link.toId === fromId))
  );
  const byKind = (kind) => notes.filter((note) => note.kind === kind);
  const suggestions = [];
  const concept = byKind("concept")[0];
  const application = byKind("application")[0];
  const evidence = byKind("evidence")[0];
  const question = byKind("question")[0];
  const contrast = byKind("contrast")[0];

  if (concept && application && !relationExists(concept.id, application.id, "application")) {
    suggestions.push({
      title: `${concept.title} -> ${application.title}`,
      body: lang() === "en"
        ? "Build an application link: turning a concept into a real use strengthens transfer."
        : "Crea un collegamento di applicazione: trasformare un concetto in uso reale rafforza il trasferimento."
    });
  }
  if (evidence && question && !relationExists(evidence.id, question.id, "cause")) {
    suggestions.push({
      title: `${evidence.title} -> ${question.title}`,
      body: lang() === "en"
        ? "Connect evidence to the key question so recall follows a stronger causal route."
        : "Collega evidenza e domanda chiave così il richiamo segue una via causale più forte."
    });
  }
  if (concept && contrast && !relationExists(concept.id, contrast.id, "contrast")) {
    suggestions.push({
      title: `${concept.title} -> ${contrast.title}`,
      body: lang() === "en"
        ? "Add one contrast link: discriminating similar ideas reduces interference."
        : "Aggiungi un collegamento di contrasto: discriminare idee simili riduce l'interferenza."
    });
  }

  const isolated = notes.filter((note) => !links.some((link) => link.fromId === note.id || link.toId === note.id));
  if (isolated.length >= 2) {
    suggestions.push({
      title: `${isolated[0].title} -> ${isolated[1].title}`,
      body: lang() === "en"
        ? `These two notes are isolated. Connect them through ${labelForMacro(topic.domainKey).toLowerCase()} logic to improve idea generation.`
        : `Queste due note sono isolate. Collegale con la logica di ${labelForMacro(topic.domainKey).toLowerCase()} per migliorare la generazione di idee.`
    });
  }

  return suggestions.slice(0, 3);
}

function quickReasoningLens(topic) {
  const firstFamily = topic.families[0] || topic.title;
  const secondFamily = topic.families[1] || firstFamily;
  const firstConcept = topic.concepts[0]?.title || firstFamily;
  const secondConcept = topic.concepts[1]?.title || secondFamily;
  const sets = {
    empirical: {
      core: lang() === "en" ? "mechanism" : "meccanismo",
      contrast: lang() === "en" ? "confounding variable" : "variabile che confonde",
      action: lang() === "en" ? "real application" : "applicazione reale",
      check: lang() === "en" ? "verification signal" : "segnale di verifica"
    },
    procedural: {
      core: lang() === "en" ? "procedure" : "procedura",
      contrast: lang() === "en" ? "critical passage" : "passaggio critico",
      action: lang() === "en" ? "execution" : "esecuzione",
      check: lang() === "en" ? "control output" : "output di controllo"
    },
    visual: {
      core: lang() === "en" ? "spatial structure" : "struttura spaziale",
      contrast: lang() === "en" ? "visual confusion" : "confusione visiva",
      action: lang() === "en" ? "reconstruction" : "ricostruzione",
      check: lang() === "en" ? "orientation cue" : "cue di orientamento"
    },
    language: {
      core: lang() === "en" ? "meaning and form" : "significato e forma",
      contrast: lang() === "en" ? "common error" : "errore tipico",
      action: lang() === "en" ? "usable sentence" : "frase utilizzabile",
      check: lang() === "en" ? "self-correction cue" : "cue di autocorrezione"
    },
    applied: {
      core: lang() === "en" ? "decision rule" : "regola decisionale",
      contrast: lang() === "en" ? "constraint that changes the case" : "vincolo che cambia il caso",
      action: lang() === "en" ? "decision" : "decisione",
      check: lang() === "en" ? "operational indicator" : "indicatore operativo"
    },
    humanities: {
      core: lang() === "en" ? "thesis" : "tesi",
      contrast: lang() === "en" ? "alternative reading" : "lettura alternativa",
      action: lang() === "en" ? "interpretive use" : "uso interpretativo",
      check: lang() === "en" ? "strongest evidence" : "evidenza più forte"
    },
    performance: {
      core: lang() === "en" ? "execution cue" : "cue esecutivo",
      contrast: lang() === "en" ? "error under pressure" : "errore sotto pressione",
      action: lang() === "en" ? "practical execution" : "esecuzione pratica",
      check: lang() === "en" ? "feedback signal" : "segnale di feedback"
    }
  };
  return {
    ...sets[topic.domainKey],
    firstFamily,
    secondFamily,
    firstConcept,
    secondConcept
  };
}

function reasoningVariantsForTopic(topic) {
  const lens = quickReasoningLens(topic);
  const tip = lang() === "en"
    ? "Use 60-90 seconds. Answer without notes first, then refine."
    : "Usa 60-90 secondi. Rispondi senza appunti prima, poi rifinisci.";
  return [
    {
      title: lang() === "en" ? `Compression sprint for ${topic.title}` : `Sprint di compressione per ${topic.title}`,
      lead: lang() === "en"
        ? `Reduce the topic to its minimum useful structure around ${lens.core}.`
        : `Riduci l'argomento alla sua struttura minima utile attorno a ${lens.core}.`,
      tip,
      prompts: [
        {
          label: lang() === "en" ? "Core" : "Nucleo",
          body: lang() === "en"
            ? `In one sentence, what is the essential ${lens.core} behind ${lens.firstConcept}?`
            : `In una frase, qual è il ${lens.core} essenziale dietro ${lens.firstConcept}?`
        },
        {
          label: lang() === "en" ? "Structure" : "Struttura",
          body: lang() === "en"
            ? `Name the 3 minimum passages you would keep if ${topic.title} had to be explained in 30 seconds.`
            : `Nomina i 3 passaggi minimi che terresti se ${topic.title} dovesse essere spiegato in 30 secondi.`
        },
        {
          label: lang() === "en" ? "Constraint" : "Vincolo",
          body: lang() === "en"
            ? `Which ${lens.contrast} most often breaks reasoning on ${lens.secondConcept}?`
            : `Quale ${lens.contrast} rompe più spesso il ragionamento su ${lens.secondConcept}?`
        },
        {
          label: lang() === "en" ? "Use now" : "Usalo ora",
          body: lang() === "en"
            ? `Where would you use this in a real ${lens.action} today?`
            : `Dove useresti questo in una ${lens.action} reale già oggi?`
        }
      ]
    },
    {
      title: lang() === "en" ? `Contrast sprint for ${topic.title}` : `Sprint di contrasto per ${topic.title}`,
      lead: lang() === "en"
        ? "Separate what looks similar so recall and judgment become faster."
        : "Separa ciò che sembra simile così richiamo e giudizio diventano più rapidi.",
      tip,
      prompts: [
        {
          label: lang() === "en" ? "Pair" : "Coppia",
          body: lang() === "en"
            ? `Contrast ${lens.firstConcept} with ${lens.secondConcept}: what changes first?`
            : `Metti a contrasto ${lens.firstConcept} e ${lens.secondConcept}: che cosa cambia per prima?`
        },
        {
          label: lang() === "en" ? "Mistake" : "Errore",
          body: lang() === "en"
            ? `What common mistake makes the two collapse into one vague idea?`
            : `Quale errore tipico fa collassare i due elementi in un'unica idea vaga?`
        },
        {
          label: lang() === "en" ? "Rule" : "Regola",
          body: lang() === "en"
            ? `State one quick rule that lets you discriminate them under time pressure.`
            : `Formula una regola rapida che ti permetta di distinguerli sotto pressione di tempo.`
        },
        {
          label: lang() === "en" ? "Check" : "Verifica",
          body: lang() === "en"
            ? `Which ${lens.check} would tell you immediately that your reasoning is correct?`
            : `Quale ${lens.check} ti direbbe subito che il tuo ragionamento è corretto?`
        }
      ]
    },
    {
      title: lang() === "en" ? `Decision sprint for ${topic.title}` : `Sprint decisionale per ${topic.title}`,
      lead: lang() === "en"
        ? "Turn the topic into a short decision path you can actually use."
        : "Trasforma l'argomento in una breve traiettoria decisionale che puoi usare davvero.",
      tip,
      prompts: [
        {
          label: lang() === "en" ? "Case" : "Caso",
          body: lang() === "en"
            ? `Invent a quick case where ${topic.title} matters and name the first decision.`
            : `Immagina un caso rapido in cui ${topic.title} conta e nomina la prima decisione.`
        },
        {
          label: lang() === "en" ? "Input" : "Input",
          body: lang() === "en"
            ? `Which 2 inputs would you inspect before acting?`
            : `Quali 2 input controlleresti prima di agire?`
        },
        {
          label: lang() === "en" ? "Action" : "Azione",
          body: lang() === "en"
            ? `What is the smallest useful ${lens.action} you could perform now?`
            : `Qual è la più piccola ${lens.action} utile che potresti eseguire adesso?`
        },
        {
          label: lang() === "en" ? "Correction" : "Correzione",
          body: lang() === "en"
            ? `If the first move fails, what would you correct immediately?`
            : `Se la prima mossa fallisce, che cosa correggeresti immediatamente?`
        }
      ]
    }
  ];
}

function reasoningWorkspaceTopic() {
  const title = state.reasoningWorkspace.topic.trim();
  if (!title) return null;
  const macroKey = detectMacroSet(title, "auto");
  const macro = MACRO_SETS[macroKey] || MACRO_SETS.empirical;
  const chunks = title.split(/[,:;\-]/).map((item) => item.trim()).filter(Boolean);
  const concepts = (chunks.length ? chunks : [title]).slice(0, 2).map((item) => ({ title: capitalize(item) }));
  return {
    title,
    domainKey: macroKey,
    families: [...macro.families[lang()]],
    concepts
  };
}

function renderReasoningSavedInsights() {
  refs.reasoningSavedList.innerHTML = "";
  const entries = [...state.reasoningWorkspace.savedInsights].sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  if (!entries.length) {
    const empty = document.createElement("article");
    empty.className = "quest-item subtle-card";
    empty.innerHTML = `
      <h4>${escapeHtml(t().reasoning.savedListTitle)}</h4>
      <p>${escapeHtml(lang() === "en" ? "Saved insights will appear here so you can reopen them and keep moving." : "Gli insight salvati compariranno qui, così potrai riaprirli e continuare senza perdere il filo.")}</p>
    `;
    refs.reasoningSavedList.append(empty);
    return;
  }
  const heading = document.createElement("h4");
  heading.textContent = t().reasoning.savedListTitle;
  refs.reasoningSavedList.append(heading);
  entries.slice(0, 8).forEach((entry) => {
    const article = document.createElement("article");
    article.className = "quest-item interactive-card";
    article.innerHTML = `
      <div class="log-meta-row">
        <strong>${escapeHtml(entry.topic || (lang() === "en" ? "Free idea" : "Idea libera"))}</strong>
        <span>${escapeHtml(formatTrackingTime(entry.savedAt))}</span>
      </div>
      <p>${escapeHtml(entry.note)}</p>
      <div class="inline-actions">
        <button class="mini-button" type="button" data-reasoning-open="${entry.id}">${escapeHtml(lang() === "en" ? "Open" : "Apri")}</button>
        <button class="mini-button subtle-action" type="button" data-reasoning-delete="${entry.id}">${escapeHtml(lang() === "en" ? "Delete" : "Elimina")}</button>
      </div>
    `;
    refs.reasoningSavedList.append(article);
  });
}

function reasoningStructureQuestions() {
  return lang() === "en"
    ? [
        ["core", "What is the central idea?", "State the idea in one clean sentence."],
        ["tension", "What problem or tension does it address?", "Name the friction, risk, or decision point."],
        ["options", "What options are on the table?", "List the main paths before choosing one."],
        ["decision", "What is the provisional conclusion?", "Write the strongest current direction."],
        ["firstStep", "What is the first real step?", "Choose one action you can test quickly."]
      ]
    : [
        ["core", "Qual è l'idea centrale?", "Scrivila in una frase pulita e chiara."],
        ["tension", "Quale problema o tensione affronta?", "Nomina il punto di attrito, rischio o decisione."],
        ["options", "Quali opzioni hai sul tavolo?", "Elenca le strade principali prima di sceglierne una."],
        ["decision", "Qual è la conclusione provvisoria?", "Scrivi la direzione più forte in questo momento."],
        ["firstStep", "Qual è il primo passo reale?", "Scegli un'azione che puoi testare subito."]
      ];
}

function reasoningEcologyQuestions() {
  return lang() === "en"
    ? [
        ["context", "Where would this work in real life?", "Context, people, timing, and environment."],
        ["constraint", "What constraint tests it immediately?", "Time, resources, energy, rules, or social friction."],
        ["proof", "What signal tells you it is working?", "Choose one observable proof, not a vague feeling."],
        ["friction", "What could block execution?", "Name the obstacle before it becomes an excuse."],
        ["applicability", "How do you apply it within 24 hours?", "Translate the idea into one concrete move."]
      ]
    : [
        ["context", "Dove funziona davvero nella realtà?", "Contesto, persone, tempi e ambiente."],
        ["constraint", "Quale vincolo la mette subito alla prova?", "Tempo, risorse, energia, regole o attrito sociale."],
        ["proof", "Quale segnale ti dirà che funziona?", "Scegli una prova osservabile, non una sensazione vaga."],
        ["friction", "Cosa potrebbe bloccarne l'esecuzione?", "Nomina l'ostacolo prima che diventi una scusa."],
        ["applicability", "Come la applichi entro 24 ore?", "Traduce l'idea in una mossa concreta."]
      ];
}

function renderReasoningSupportTools(workspace) {
  refs.reasoningQuestionsHeading.textContent = lang() === "en" ? "Guided questions" : "Domande guida";
  refs.reasoningEcologyHeading.textContent = lang() === "en" ? "Ecological validity" : "Validità ecologica";
  refs.reasoningQuestionsFlow.innerHTML = reasoningStructureQuestions().map(([key, label, hint]) => `
    <label class="guided-question-card">
      <span>${escapeHtml(label)}</span>
      <small>${escapeHtml(hint)}</small>
      <textarea rows="2" data-reasoning-structure="${escapeHtml(key)}">${escapeHtml(workspace.structureDraft[key] || "")}</textarea>
    </label>
  `).join("");
  refs.reasoningEcologyFlow.innerHTML = reasoningEcologyQuestions().map(([key, label, hint]) => `
    <label class="guided-question-card">
      <span>${escapeHtml(label)}</span>
      <small>${escapeHtml(hint)}</small>
      <textarea rows="2" data-reasoning-ecology="${escapeHtml(key)}">${escapeHtml(workspace.ecologyDraft[key] || "")}</textarea>
    </label>
  `).join("");
}

function renderReasoning() {
  const copy = t().reasoning;
  const workspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace = workspace;
  const topic = reasoningWorkspaceTopic();
  refs.newReasoningBtn.disabled = !topic;
  refs.saveReasoningBtn.disabled = !workspace.note.trim() && !workspace.topic.trim();
  refs.reasoningTopicInput.value = workspace.topic;
  renderReasoningSupportTools(workspace);
  renderReasoningEcologyCoach();
  if (!topic) {
    refs.reasoningSprintTitle.textContent = copy.emptyTitle;
    refs.reasoningSprintLead.textContent = copy.emptyLead;
    refs.reasoningPromptGrid.innerHTML = "";
    refs.reasoningNoteInput.value = workspace.note || "";
    refs.reasoningStatus.textContent = copy.emptyLead;
    renderReasoningSavedInsights();
    return;
  }
  const variants = reasoningVariantsForTopic(topic);
  const variant = variants[workspace.variantIndex % variants.length];
  refs.reasoningSprintTitle.textContent = variant.title;
  refs.reasoningSprintLead.textContent = variant.lead;
  refs.reasoningPromptGrid.innerHTML = `
    <div class="reasoning-tip">${escapeHtml(copy.tipPrefix)}: ${escapeHtml(variant.tip)}</div>
    ${variant.prompts.map((prompt) => `
      <article class="reasoning-prompt-card">
        <strong>${escapeHtml(prompt.label)}</strong>
        <p>${escapeHtml(prompt.body)}</p>
      </article>
    `).join("")}
  `;
  refs.reasoningNoteInput.value = workspace.note || "";
  refs.reasoningStatus.textContent = workspace.lastSavedAt
    ? (lang() === "en"
        ? `Saved ${formatTrackingTime(workspace.lastSavedAt)}`
        : `Salvato ${formatTrackingTime(workspace.lastSavedAt)}`)
    : variant.tip;
  renderReasoningSavedInsights();
}

function advanceReasoningSprint() {
  if (!state.reasoningWorkspace.topic.trim()) return;
  state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace.variantIndex += 1;
  state.reasoningWorkspace.lastGeneratedAt = nowIso();
  persistAndRender();
}

function updateReasoningTopic() {
  const nextTopic = refs.reasoningTopicInput.value.slice(0, 120);
  const previousTopic = state.reasoningWorkspace.topic.trim().toLowerCase();
  const normalizedNext = nextTopic.trim().toLowerCase();
  state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace.topic = nextTopic;
  if (normalizedNext !== previousTopic) {
    state.reasoningWorkspace.variantIndex = 0;
    state.reasoningWorkspace.note = "";
    state.reasoningWorkspace.lastGeneratedAt = nowIso();
    state.reasoningWorkspace.lastSavedAt = "";
  }
  renderReasoning();
  renderScientificNavigator();
  void writeDbState(state);
}

function syncReasoningDraft() {
  state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace.note = refs.reasoningNoteInput.value;
  void writeDbState(state);
}

function saveReasoningInsight() {
  const note = refs.reasoningNoteInput.value.trim();
  if (!note) {
    refs.reasoningStatus.textContent = lang() === "en"
      ? "Write a short insight before saving."
      : "Scrivi un insight breve prima di salvare.";
    return;
  }
  state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace.note = note;
  state.reasoningWorkspace.lastSavedAt = nowIso();
  state.reasoningWorkspace.savedInsights.unshift({
    id: uid("reasoning-insight"),
    topic: state.reasoningWorkspace.topic.trim(),
    note,
    structureDraft: { ...state.reasoningWorkspace.structureDraft },
    ecologyDraft: { ...state.reasoningWorkspace.ecologyDraft },
    savedAt: state.reasoningWorkspace.lastSavedAt
  });
  state.reasoningWorkspace.savedInsights = state.reasoningWorkspace.savedInsights.slice(0, 20);
  persistAndRender();
}

function openReasoningInsight(insightId) {
  const insight = state.reasoningWorkspace.savedInsights.find((entry) => entry.id === insightId);
  if (!insight) return;
  state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
  state.reasoningWorkspace.topic = insight.topic;
  state.reasoningWorkspace.note = insight.note;
  state.reasoningWorkspace.structureDraft = { ...state.reasoningWorkspace.structureDraft, ...(insight.structureDraft || {}) };
  state.reasoningWorkspace.ecologyDraft = { ...state.reasoningWorkspace.ecologyDraft, ...(insight.ecologyDraft || {}) };
  state.reasoningWorkspace.lastSavedAt = insight.savedAt;
  renderReasoning();
  showTab("reasoning");
  refs.reasoningNoteInput.focus();
  void writeDbState(state);
}

function deleteReasoningInsight(insightId) {
  state.reasoningWorkspace.savedInsights = state.reasoningWorkspace.savedInsights.filter((entry) => entry.id !== insightId);
  persistAndRender();
}

function diaryAdaptiveQuestions() {
  const topic = currentTopic();
  const checkIn = currentCheckIn();
  const pathway = buildAnxietyPathway();
  const topicLine = topic ? `${topic.title} · ${labelForMacro(topic.domainKey)}` : "Nessun percorso attivo: stai lavorando a idee libere.";
  const secondPromptMap = {
    "anti-loop": {
      label: "Quale pensiero oggi sta chiedendo certezza o controllo?",
      hint: "Nomina il loop senza risolverlo subito."
    },
    stabilize: {
      label: "Che cosa sta succedendo nel corpo prima di interpretarlo?",
      hint: "Prima corpo e fatti, poi significato."
    },
    "protective-window": {
      label: "Quale finestra delicata devo proteggere oggi?",
      hint: "Riconosci il momento in cui serve meno attrito e più struttura."
    },
    clarify: {
      label: "Quale fatto mi aiuta a separare realtà e previsione?",
      hint: "Cerca il dato più sobrio, non la rassicurazione perfetta."
    },
    "restore-direction": {
      label: "Quale micro-direzione mi riporta verso ciò che conta?",
      hint: "Punta a movimento utile, non a perfezione interna."
    },
    "keep-course": {
      label: "Qual è il passo semplice che mantiene la rotta?",
      hint: "Continuità prima di intensità."
    }
  };
  const secondPrompt = secondPromptMap[pathway.key] || secondPromptMap["keep-course"];
  return {
    pathway,
    contextRows: [
      ["Percorso adattivo", pathway.title],
      ["Stato letto oggi", `Umore ${checkIn.mood}/10 · Energia ${checkIn.energy}/10 · Ansia ${checkIn.anxiety}/10 · Presenza ${checkIn.presence}/10`],
      ["Percorso attivo", topicLine],
      ["Focus suggerito", pathway.summary]
    ],
    prompts: [
      {
        key: "observation",
        label: "Che cosa sto osservando davvero oggi?",
        hint: "Fatti, contesto, momento, senza commento superfluo."
      },
      secondPrompt,
      {
        key: "idea",
        label: "Quale idea o intuizione non voglio perdere oggi?",
        hint: "La parte viva da salvare, anche se è ancora grezza."
      },
      {
        key: "link",
        label: topic ? `Come si collega al percorso "${topic.title}"?` : "A quale tema reale, progetto o problema si collega?",
        hint: topic ? `Usa il linguaggio del macro-insieme ${labelForMacro(topic.domainKey)}.` : "Collega l'idea a qualcosa di concreto e riutilizzabile."
      },
      {
        key: "experiment",
        label: "Quale prova di validità ecologica posso fare entro 24 ore?",
        hint: "Scegli una verifica osservabile, piccola ma reale."
      },
      {
        key: "close",
        label: "Che cosa voglio ricordarmi quando tornerò qui?",
        hint: "Chiudi con una frase breve di direzione."
      }
    ]
  };
}

function renderDiary() {
  if (!refs.diaryHeading) return;
  state.journal = normalizeJournal(state.journal);
  const copy = t().diary;
  const draft = state.journal.draft;
  const topic = currentTopic();
  const data = diaryAdaptiveQuestions();
  refs.diaryHeading.textContent = copy.title;
  refs.diarySubtitle.textContent = copy.subtitle;
  refs.diarySaveBtn.textContent = copy.save;
  refs.diaryDateLabel.textContent = `${copy.todayTag} · ${draft.date}`;
  refs.diaryAdaptiveLabel.textContent = `${copy.adaptiveTag}: ${data.pathway.title}`;
  refs.diaryLead.textContent = copy.lead;
  refs.diaryContextHeading.textContent = copy.contextHeading;
  refs.diaryPromptIntro.textContent = copy.promptIntro;
  refs.diaryOutputEyebrow.textContent = copy.outputEyebrow;
  refs.diaryTitleLabel.textContent = copy.titleLabel;
  refs.diaryTitleInput.placeholder = copy.titlePlaceholder;
  refs.diaryTitleInput.value = draft.title;
  refs.diaryResetDraftBtn.textContent = copy.reset;
  refs.diaryContextList.innerHTML = data.contextRows.map(([label, value], index) => `
    <div class="quality-row ${index === 0 ? "pass" : "info"}">
      <span>${index + 1}</span>
      <div>
        <strong>${escapeHtml(label)}</strong>
        <p>${escapeHtml(value)}</p>
      </div>
    </div>
  `).join("");
  refs.diaryPromptList.innerHTML = data.prompts.map((prompt) => `
    <label class="guided-question-card">
      <span>${escapeHtml(prompt.label)}</span>
      <small>${escapeHtml(prompt.hint)}</small>
      <textarea rows="3" data-diary-field="${escapeHtml(prompt.key)}">${escapeHtml(draft[prompt.key] || "")}</textarea>
    </label>
  `).join("");
  refs.diaryStatus.textContent = diaryFeedbackMessage || `${topic ? topic.title : "Idee libere"} · ${data.pathway.title}`;
  if (!state.journal.entries.length) {
    refs.diaryEntryList.innerHTML = `<article class="quest-item subtle-card"><h4>${escapeHtml(copy.recent)}</h4><p>${escapeHtml(copy.empty)}</p></article>`;
    return;
  }
  refs.diaryEntryList.innerHTML = `
    <h4>${escapeHtml(copy.recent)}</h4>
    ${state.journal.entries
      .slice(0, 10)
      .map((entry) => `
        <article class="quest-item interactive-card">
          <div class="log-meta-row">
            <strong>${escapeHtml(entry.title || "Pagina senza titolo")}</strong>
            <span>${escapeHtml(formatTrackingTime(entry.savedAt))}</span>
          </div>
          <p><strong>Idea:</strong> ${escapeHtml(entry.idea || entry.observation || "")}</p>
          <p><strong>Percorso:</strong> ${escapeHtml(entry.topicTitle || "Idee libere")} ${entry.macroLabel ? `· ${escapeHtml(entry.macroLabel)}` : ""}</p>
          <p><strong>Prova reale:</strong> ${escapeHtml(entry.experiment || "-")}</p>
          <div class="inline-actions">
            <button class="mini-button" type="button" data-open-diary-entry="${escapeHtml(entry.id)}">Apri</button>
            <button class="mini-button subtle-action" type="button" data-delete-diary-entry="${escapeHtml(entry.id)}">Elimina</button>
          </div>
        </article>
      `).join("")}
  `;
}

function syncDiaryDraftField(key, value) {
  state.journal = normalizeJournal(state.journal);
  state.journal.draft[key] = value;
  state.journal.draft.date = todayKey();
  void writeDbState(state);
}

function saveDiaryEntry() {
  state.journal = normalizeJournal(state.journal);
  const draft = normalizeJournalDraft({
    ...state.journal.draft,
    title: refs.diaryTitleInput.value.trim()
  });
  if (![draft.title, draft.observation, draft.mind, draft.idea, draft.link, draft.experiment, draft.close].some(Boolean)) {
    diaryFeedbackMessage = "Scrivi almeno un punto prima di salvare.";
    renderDiary();
    return;
  }
  const topic = currentTopic();
  const pathway = buildAnxietyPathway();
  state.journal.entries.unshift(normalizeJournalEntry({
    ...draft,
    savedAt: nowIso(),
    topicId: topic?.id || "",
    topicTitle: topic?.title || "",
    macroLabel: topic ? labelForMacro(topic.domainKey) : "",
    adaptivePathKey: pathway.key,
    adaptivePathTitle: pathway.title,
    checkIn: { ...currentCheckIn() }
  }));
  state.journal.entries = state.journal.entries.slice(0, 120);
  state.journal.draft = normalizeJournalDraft({ date: todayKey() });
  diaryFeedbackMessage = t().diary.saved;
  persistAndRender();
}

function resetDiaryDraft() {
  state.journal = normalizeJournal(state.journal);
  state.journal.draft = normalizeJournalDraft({ date: todayKey() });
  diaryFeedbackMessage = "Bozza pulita.";
  persistAndRender();
}

function openDiaryEntry(entryId) {
  const entry = state.journal.entries.find((item) => item.id === entryId);
  if (!entry) return;
  state.journal.draft = normalizeJournalDraft(entry);
  diaryFeedbackMessage = "Pagina riaperta nella bozza.";
  showTab("diary");
  renderDiary();
  refs.diaryTitleInput?.focus();
  void writeDbState(state);
}

function deleteDiaryEntry(entryId) {
  state.journal.entries = state.journal.entries.filter((item) => item.id !== entryId);
  diaryFeedbackMessage = "Pagina rimossa dal diario.";
  persistAndRender();
}

function renderReviewQuickLinks() {
  if (!refs.reviewQuickLinks) return;
  const links = [
    { label: "Percorso", tab: "planner", selector: "#planOutput" },
    { label: "Oggi", tab: "repetitions", selector: "#dailyChallengeList" },
    { label: "Schede", tab: "capture", selector: "#cardForm" },
    { label: "Mappa tema", tab: "board", selector: "#boardSurface" },
    { label: "Idee libere", tab: "reasoning", selector: "#reasoningTopicInput" },
    { label: "Diario", tab: "diary", selector: "#diaryTitleInput" },
    { label: "Uso reale", tab: "apply", selector: "#applicationList" },
    { label: "Rientro", tab: "anxiety", selector: "#anxietyAdaptiveShell" },
    { label: "Progressi", tab: "analytics", selector: "#analyticsSummary" }
  ];
  refs.reviewQuickLinks.innerHTML = links.map((link) => `
    <button class="mini-button" type="button" data-topic-jump="${escapeHtml(link.tab)}" data-topic-selector="${escapeHtml(link.selector)}">${escapeHtml(link.label)}</button>
  `).join("");
}

function renderReview() {
  const copy = t().review;
  renderReviewQuickLinks();
  renderReviewStrategy();
  renderTimerCard();
  renderStudyGuide();
  refs.reviewDebrief.textContent = lastReviewDebrief;
  if (!activeReviewCardId) {
    refs.reviewStatus.textContent = copy.idleStatus;
    refs.reviewQuestion.textContent = copy.idleQuestion;
    refs.answerBox.classList.add("hidden");
    refs.ratingRow.classList.add("hidden");
    refs.reviewAnswer.textContent = "";
    refs.reviewContext.textContent = "";
    return;
  }
  const card = state.cards.find((item) => item.id === activeReviewCardId);
  if (!card) {
    activeReviewCardId = null;
    renderReview();
    return;
  }
  refs.reviewStatus.textContent = `${copy.modeTitles[reviewQueueMode]} · ${Math.max(1, reviewQueue.length || 1)} ${copy.remaining}`;
  refs.reviewQuestion.textContent = card.prompt;
  refs.reviewAnswer.textContent = card.answer;
  refs.reviewContext.textContent = card.context || copy.noContext;
  refs.answerBox.classList.toggle("hidden", !reviewAnswerRevealed);
  refs.ratingRow.classList.toggle("hidden", !reviewAnswerRevealed);
}

function formatTrackingTime(value) {
  if (!value) return lang() === "en" ? "Not completed yet." : "Non ancora completato.";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(lang() === "en" ? "en-GB" : "it-IT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(parsed);
}

function countCorrectionNotes(topic) {
  if (!topic) return 0;
  return [...topic.hourPlan, ...topic.dayPlan].filter((item) => (item.note || "").trim()).length;
}

function buildStudyGuideSteps(topic) {
  const tracking = ensureGuideTracking(topic);
  const apps = topic ? topicApplications(topic.id) : [];
  const validApps = apps.filter((item) => item.validation.valid).length;
  const correctionNotes = countCorrectionNotes(topic);
  const roomCount = topic?.memoryPalace?.rooms?.length || 0;
  const reviewReady = Boolean(activeReviewCardId);
  return [
    {
      key: "focusLastAt",
      title: lang() === "en" ? "Start the focus block" : "Avvia il blocco focus",
      body: lang() === "en"
        ? "Launch the Pomodoro and enter one defined study block."
        : "Avvia il Pomodoro ed entra in un blocco di studio definito.",
      section: lang() === "en" ? "Study session · Timer" : "Sessione studio · Timer",
      detail: lang() === "en"
        ? `${timerModeLabel(state.studyTimer.mode)} · ${formatTimer(state.studyTimer.remainingSeconds)}`
        : `${timerModeLabel(state.studyTimer.mode)} · ${formatTimer(state.studyTimer.remainingSeconds)}`,
      tracking: tracking.focusLastAt,
      done: Boolean(tracking.focusLastAt),
      action: "focus",
      actionLabel: lang() === "en" ? "Open focus" : "Apri focus"
    },
    {
      key: "recallLastAt",
      title: lang() === "en" ? "Recall before looking" : "Richiama prima di guardare",
      body: lang() === "en"
        ? "Write the answer from memory before revealing the solution."
        : "Scrivi la risposta dalla memoria prima di rivelare la soluzione.",
      section: lang() === "en" ? "Study session · Recall" : "Sessione studio · Richiamo",
      detail: reviewReady
        ? (lang() === "en" ? "An active question is ready." : "Una domanda attiva e pronta.")
        : (lang() === "en" ? "Start a session or create due cards." : "Avvia una sessione o crea schede in scadenza."),
      tracking: tracking.recallLastAt,
      done: Boolean(tracking.recallLastAt),
      action: "recall",
      actionLabel: lang() === "en" ? "Open recall" : "Apri richiamo"
    },
    {
      key: "palaceLastAt",
      title: lang() === "en" ? "Walk the memory palace" : "Percorri il palazzo della memoria",
      body: lang() === "en"
        ? "Open the palace and tap one room after mentally walking the route."
        : "Apri il palazzo e tocca una stanza dopo aver percorso mentalmente il tragitto.",
      section: lang() === "en" ? "Path · Memory palace" : "Percorso · Palazzo della memoria",
      detail: lang() === "en"
        ? `${roomCount} rooms ready for this topic.`
        : `${roomCount} stanze pronte per questo argomento.`,
      tracking: tracking.palaceLastAt,
      done: Boolean(tracking.palaceLastAt),
      action: "palace",
      actionLabel: lang() === "en" ? "Open palace" : "Apri palazzo"
    },
    {
      key: "reviewLastAt",
      title: lang() === "en" ? "Reveal and rate" : "Rivela e valuta",
      body: lang() === "en"
        ? "Compare your answer, then rate stability so the next interval is updated."
        : "Confronta la risposta, poi valuta la stabilità così il prossimo intervallo viene aggiornato.",
      section: lang() === "en" ? "Study session · Check" : "Sessione studio · Controllo",
      detail: reviewAnswerRevealed
        ? (lang() === "en" ? "Answer visible: rate it now." : "Risposta visibile: valutala ora.")
        : (lang() === "en" ? "Reveal the answer after the effortful recall." : "Rivela la risposta dopo il richiamo impegnativo."),
      tracking: tracking.reviewLastAt,
      done: Boolean(tracking.reviewLastAt),
      action: "review",
      actionLabel: lang() === "en" ? "Open check" : "Apri controllo"
    },
    {
      key: "applicationLastAt",
      title: lang() === "en" ? "Transfer to a scenario" : "Trasferisci in uno scenario",
      body: lang() === "en"
        ? "Validate one applied answer so the topic becomes usable, not only familiar."
        : "Valida una risposta applicativa così l'argomento diventa utilizzabile, non solo familiare.",
      section: lang() === "en" ? "Applications · Scenario" : "Applicazioni · Scenario",
      detail: lang() === "en"
        ? `${validApps}/${apps.length} validated application tasks.`
        : `${validApps}/${apps.length} prove applicative validate.`,
      tracking: tracking.applicationLastAt,
      done: Boolean(tracking.applicationLastAt),
      action: "application",
      actionLabel: lang() === "en" ? "Open application" : "Apri applicazione"
    },
    {
      key: "correctionLastAt",
      title: lang() === "en" ? "Close with correction" : "Chiudi con correzione",
      body: lang() === "en"
        ? "Leave one correction note with error, decision, and next move."
        : "Lascia una nota di correzione con errore, decisione e prossima mossa.",
      section: lang() === "en" ? "Path · Notes" : "Percorso · Note",
      detail: lang() === "en"
        ? `${correctionNotes} operational notes saved.`
        : `${correctionNotes} note operative salvate.`,
      tracking: tracking.correctionLastAt,
      done: Boolean(tracking.correctionLastAt),
      action: "correction",
      actionLabel: lang() === "en" ? "Open correction" : "Apri correzione"
    }
  ];
}

function renderStudyFlowSections(steps, topic) {
  const currentIndex = steps.findIndex((step) => !step.done);
  refs.studyFlowSections.innerHTML = steps.map((step, index) => `
    <article class="study-flow-card ${step.done ? "done" : index === currentIndex ? "current" : ""}">
      <div class="study-flow-top">
        <span class="study-flow-badge">${step.done ? "OK" : index + 1}</span>
        <div>
          <p class="eyebrow">${escapeHtml(step.section)}</p>
          <h4>${escapeHtml(step.title)}</h4>
        </div>
      </div>
      <p>${escapeHtml(step.body)}</p>
      <p class="study-flow-meta">${escapeHtml(step.detail)}</p>
      <p class="study-flow-meta"><strong>${escapeHtml(lang() === "en" ? "Tracking" : "Tracking")}:</strong> ${escapeHtml(formatTrackingTime(step.tracking))}</p>
      <button class="mini-button study-flow-action" type="button" data-guide-action="${step.action}" ${topic ? "" : "disabled"}>${escapeHtml(step.actionLabel)}</button>
    </article>
  `).join("");
}

function renderTimerCard() {
  refs.timerDisplay.textContent = formatTimer(state.studyTimer.remainingSeconds);
  refs.timerMode.textContent = timerModeLabel(state.studyTimer.mode);
  refs.timerPresetInput.value = String(state.studyTimer.focusMinutes);
  refs.timerStartBtn.disabled = state.studyTimer.running;
  refs.timerPauseBtn.disabled = !state.studyTimer.running;
}

function renderStudyGuide() {
  const topic = currentTopic();
  const steps = buildStudyGuideSteps(topic);
  const currentIndex = steps.findIndex((step) => !step.done);
  const doneCount = steps.filter((step) => step.done).length;
  refs.studyGuideStatus.textContent = !topic
    ? (lang() === "en" ? "Generate a plan: each study step will then become trackable and marked OK when completed." : "Genera un piano: ogni passaggio di studio diventerà tracciabile e sarà marcato OK quando completato.")
    : currentIndex === -1
      ? (lang() === "en" ? "Guide completed: all six essential steps have been tracked for this topic." : "Guida completata: tutti e sei i passaggi essenziali sono stati tracciati per questo argomento.")
      : lang() === "en"
        ? `${doneCount}/6 OK · Next: ${steps[currentIndex].title} (${steps[currentIndex].section})`
        : `${doneCount}/6 OK · Prossimo: ${steps[currentIndex].title} (${steps[currentIndex].section})`;
  refs.studyGuideList.innerHTML = steps.map((step, index) => `
    <div class="guide-step ${step.done ? "done" : index === currentIndex ? "current" : ""}">
      <span>${step.done ? "OK" : index + 1}</span>
      <div>
        <strong>${escapeHtml(step.title)}</strong>
        <p>${escapeHtml(step.body)}</p>
      </div>
    </div>
  `).join("");
  renderStudyFlowSections(steps, topic);
}

function timerModeLabel(mode) {
  if (mode === "longBreak") return t().review.timerModeLong;
  if (mode === "shortBreak") return t().review.timerModeShort;
  return t().review.timerModeFocus;
}

function formatTimer(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function syncTimerToTopic(force = false) {
  const minutes = Number(currentTopic()?.dailyMinutes || refs.minutesInput.value || state.studyTimer.focusMinutes || 25);
  if (force || (!state.studyTimer.running && state.studyTimer.mode === "focus")) {
    state.studyTimer.focusMinutes = minutes;
    if (!state.studyTimer.running) state.studyTimer.remainingSeconds = minutes * 60;
  }
}

function startStudyTimer() {
  const topic = currentTopic();
  syncTimerToTopic();
  if (topic) touchGuideTracking(topic, "focusLastAt");
  state.studyTimer.running = true;
  state.studyTimer.lastTickAt = nowIso();
  startTimerLoop();
  void writeDbState(state);
  renderTimerCard();
  renderStudyGuide();
}

function pauseStudyTimer() {
  state.studyTimer.running = false;
  state.studyTimer.lastTickAt = nowIso();
  if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  void writeDbState(state);
  renderTimerCard();
  renderStudyGuide();
}

function resetStudyTimer(mode = "focus") {
  state.studyTimer.mode = mode;
  state.studyTimer.running = false;
  state.studyTimer.remainingSeconds = timerDurationSeconds(mode);
  state.studyTimer.lastTickAt = nowIso();
  if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  void writeDbState(state);
  renderTimerCard();
  renderStudyGuide();
}

function skipTimerPhase() {
  const wasRunning = state.studyTimer.running;
  advanceTimerPhase(wasRunning);
}

function startTimerLoop() {
  if (timerIntervalId) window.clearInterval(timerIntervalId);
  timerIntervalId = window.setInterval(() => {
    if (!state.studyTimer.running) return;
    state.studyTimer.remainingSeconds = Math.max(0, state.studyTimer.remainingSeconds - 1);
    state.studyTimer.lastTickAt = nowIso();
    if (state.studyTimer.remainingSeconds <= 0) {
      advanceTimerPhase(true);
      return;
    }
    if (state.studyTimer.remainingSeconds % 5 === 0) void writeDbState(state);
    renderTimerCard();
  }, 1000);
}

function advanceTimerPhase(keepRunning = true) {
  if (state.studyTimer.mode === "focus") {
    state.studyTimer.cycleCount += 1;
    state.studyTimer.mode = state.studyTimer.cycleCount % 4 === 0 ? "longBreak" : "shortBreak";
  } else {
    state.studyTimer.mode = "focus";
    syncTimerToTopic(true);
  }
  state.studyTimer.running = keepRunning;
  state.studyTimer.remainingSeconds = timerDurationSeconds(state.studyTimer.mode);
  state.studyTimer.lastTickAt = nowIso();
  if (keepRunning) startTimerLoop();
  else if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  void writeDbState(state);
  renderTimerCard();
  renderStudyGuide();
}

function dueCards() {
  return sortCardsForReview(state.cards.filter((card) => new Date(card.dueAt) <= new Date()));
}

function sortCardsForReview(cards) {
  const statusWeight = { nuovo: 3, fragile: 2, stabile: 1, automatizzato: 0 };
  return [...cards].sort((a, b) => {
    const dueDiff = new Date(a.dueAt) - new Date(b.dueAt);
    if (dueDiff !== 0) return dueDiff;
    const scoreA = (statusWeight[a.status] || 0) * 20 + (a.lapseCount || 0) * 8 - Math.min(a.reviewCount || 0, 6);
    const scoreB = (statusWeight[b.status] || 0) * 20 + (b.lapseCount || 0) * 8 - Math.min(b.reviewCount || 0, 6);
    return scoreB - scoreA;
  });
}

function cardsForReviewMode(mode = "due") {
  if (mode === "all") return sortCardsForReview(state.cards);
  if (mode === "weak") {
    const weakCards = sortCardsForReview(state.cards.filter((card) =>
      ["nuovo", "fragile"].includes(card.status) ||
      (card.lapseCount || 0) > 0 ||
      (card.confidence || 2) === 1 ||
      (card.intervalHours || 0) < 168
    ));
    if (weakCards.length) return weakCards;
    const fallback = dueCards();
    return fallback.length ? fallback : sortCardsForReview(state.cards).slice(0, 12);
  }
  return dueCards();
}

function buildReviewQueue(cards = dueCards()) {
  const grouped = new Map();
  cards.forEach((card) => {
    const key = card.topicId || "orphans";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(card);
  });
  const queue = [];
  while ([...grouped.values()].some((group) => group.length)) {
    for (const group of grouped.values()) {
      if (group.length) queue.push(group.shift());
    }
  }
  return queue;
}

function emptyReviewCopy(mode = "due") {
  if (mode === "all") return { status: t().review.emptyAllStatus, question: t().review.emptyAllQuestion };
  if (mode === "weak") return { status: t().review.emptyWeakStatus, question: t().review.emptyWeakQuestion };
  return { status: t().review.noDueStatus, question: t().review.noDueQuestion };
}

function focusReviewEntry() {
  window.setTimeout(() => {
    const target = activeReviewCardId ? refs.recallInput : refs.startReviewBtn;
    target?.focus();
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 80);
}

function openReviewShortcut(mode = "due") {
  showTab("review");
  startReviewSession(mode);
  focusReviewEntry();
}

function startReviewSession(mode = "due") {
  reviewQueueMode = mode;
  lastReviewDebrief = "";
  reviewQueue = buildReviewQueue(cardsForReviewMode(mode));
  if (!reviewQueue.length) {
    const emptyCopy = emptyReviewCopy(mode);
    refs.reviewStatus.textContent = emptyCopy.status;
    refs.reviewQuestion.textContent = emptyCopy.question;
    refs.answerBox.classList.add("hidden");
    refs.ratingRow.classList.add("hidden");
    return;
  }
  startStudyTimer();
  showNextReviewCard();
}

function showNextReviewCard() {
  const card = reviewQueue[0];
  if (!card) {
    activeReviewCardId = null;
    reviewAnswerRevealed = false;
    refs.reviewStatus.textContent = t().review.doneStatus;
    refs.reviewQuestion.textContent = t().review.doneQuestion;
    refs.answerBox.classList.add("hidden");
    refs.ratingRow.classList.add("hidden");
    persistAndRender();
    return;
  }
  activeReviewCardId = card.id;
  reviewAnswerRevealed = false;
  currentQuestionStartedAt = Date.now();
  refs.reviewStatus.textContent = `${t().review.modeTitles[reviewQueueMode]} · ${reviewQueue.length} ${t().review.remaining}`;
  refs.reviewQuestion.textContent = card.prompt;
  refs.reviewAnswer.textContent = card.answer;
  refs.reviewContext.textContent = card.context || t().review.noContext;
  refs.recallInput.value = "";
  refs.answerBox.classList.add("hidden");
  refs.ratingRow.classList.add("hidden");
  renderStudyGuide();
}

function revealAnswer() {
  if (!activeReviewCardId) return;
  const topic = currentTopic();
  if (topic && refs.recallInput.value.trim()) {
    touchGuideTracking(topic, "recallLastAt");
    void writeDbState(state);
  }
  reviewAnswerRevealed = true;
  refs.answerBox.classList.remove("hidden");
  refs.ratingRow.classList.remove("hidden");
  renderStudyGuide();
}

function rateCard(rating) {
  const card = state.cards.find((item) => item.id === activeReviewCardId);
  if (!card) return;
  const confidence = Number(refs.confidenceInput.value || 2);
  const responseMs = Math.max(1000, Date.now() - currentQuestionStartedAt);
  const correct = rating !== "again";
  const next = scheduleNextReview(card, rating, responseMs, confidence);
  card.intervalIndex = next.intervalIndex;
  card.intervalHours = next.intervalHours;
  card.dueAt = next.dueAt;
  card.confidence = confidence;
  card.reviewCount += 1;
  card.lapseCount += correct ? 0 : 1;
  card.status = next.status;
  card.updatedAt = nowIso();
  card.responseHistory.push({ at: nowIso(), rating, confidence, responseMs, correct });
  if (!correct) card.errorHistory.push({ at: nowIso(), type: "review", value: refs.recallInput.value.trim() });
  const topic = state.topics.find((item) => item.id === card.topicId);
  if (topic) {
    if (refs.recallInput.value.trim()) touchGuideTracking(topic, "recallLastAt");
    touchGuideTracking(topic, "reviewLastAt");
    updateTopicProgress(topic);
  }
  saveSessionEvent(card, rating, confidence, responseMs, correct);
  lastReviewDebrief = reviewDebriefMessage({ rating, confidence, responseMs, next });
  reviewQueue.shift();
  showNextReviewCard();
  void persistAndRender();
}

function scheduleNextReview(card, rating, responseMs, confidence) {
  let intervalIndex = card.intervalIndex ?? 0;
  const slowPenalty = responseMs > 25000 ? -1 : responseMs < 9000 ? 1 : 0;
  const confidenceShift = confidence === 3 ? 1 : confidence === 1 ? -1 : 0;
  const ratingShift = { again: -2, hard: 0, good: 1, easy: 2 }[rating];
  intervalIndex = Math.max(0, Math.min(BASE_INTERVALS_HOURS.length - 1, intervalIndex + ratingShift + confidenceShift + slowPenalty));
  let intervalHours = BASE_INTERVALS_HOURS[intervalIndex];
  if (rating === "again") intervalHours = Math.max(8, Math.round(intervalHours / 3));
  if (rating === "hard") intervalHours = Math.max(18, Math.round(intervalHours * 0.8));
  const dueAt = new Date(Date.now() + intervalHours * 3600000).toISOString();
  let status = "nuovo";
  if (intervalHours >= 336) status = "automatizzato";
  else if (intervalHours >= 168) status = "stabile";
  else if (intervalHours >= 24) status = "fragile";
  return { intervalIndex, intervalHours, dueAt, status };
}

function saveSessionEvent(card, rating, confidence, responseMs, correct) {
  const today = todayKey();
  let session = state.sessions.find((item) => item.date === today);
  if (!session) {
    session = {
      id: uid("session"),
      date: today,
      startedAt: nowIso(),
      events: [],
      accuracy: 0,
      avgResponseMs: 0
    };
    state.sessions.unshift(session);
  }
  session.events.push({ cardId: card.id, topicId: card.topicId, rating, confidence, responseMs, correct, at: nowIso() });
  const correctCount = session.events.filter((event) => event.correct).length;
  session.accuracy = correctCount / session.events.length;
  session.avgResponseMs = Math.round(session.events.reduce((sum, event) => sum + event.responseMs, 0) / session.events.length);
}

function updateTopicProgress(topic) {
  const cards = topicCards(topic.id);
  const responses = cards.flatMap((card) => card.responseHistory || []);
  const apps = topicApplications(topic.id);
  const correct = responses.filter((entry) => entry.correct).length;
  const accuracy = responses.length ? correct / responses.length : 0;
  const avgResponseMs = responses.length ? Math.round(responses.reduce((sum, entry) => sum + entry.responseMs, 0) / responses.length) : 0;
  const stableCards = cards.filter((card) => card.status === "stabile" || card.status === "automatizzato").length;
  const validatedApps = apps.filter((app) => app.validation.valid).length;
  topic.levelProgress = topic.levelProgress.map((levelInfo) => {
    const threshold = levelInfo.threshold || levelThreshold(levelInfo.level);
    const completed =
      cards.filter((card) => card.reviewCount > 0).length >= threshold.minCardsReviewed &&
      accuracy >= threshold.minAccuracy &&
      validatedApps >= threshold.minValidatedApps &&
      stableCards >= threshold.minStableCards;
    return {
      ...levelInfo,
      completed,
      unlocked: levelInfo.level === 1 ? true : topic.levelProgress.find((item) => item.level === levelInfo.level - 1)?.completed || false,
      threshold
    };
  });
  const unlockedLevels = topic.levelProgress.filter((level) => level.unlocked && level.completed).length;
  topic.studyState.masteryLevel = Math.max(1, Math.min(5, unlockedLevels + 1));
  if (topic.levelProgress.find((level) => level.level === 5)?.completed) topic.studyState.masteryLevel = 5;
  topic.studyState.retentionRate = cards.length ? Math.round((stableCards / cards.length) * 100) : 0;
  topic.studyState.accuracy = Math.round(accuracy * 100);
  topic.studyState.avgResponseMs = avgResponseMs;
  topic.status = topic.studyState.masteryLevel >= 5 ? "automatizzato" : topic.studyState.masteryLevel >= 3 ? "stabile" : cards.some((card) => card.reviewCount) ? "fragile" : "nuovo";
  syncTopicWithDomain(state, topic);
  const domain = state.domains.find((item) => item.id === topic.domainId);
  if (domain) updateDomainMetrics(domain, state);
}

function updateDomainMetrics(domain, snapshot) {
  const topics = snapshot.topics.filter((topic) => topic.domainId === domain.id || topic.domainKey === domain.domainKey);
  domain.title = labelForMacro(domain.domainKey);
  domain.topicIds = topics.map((topic) => topic.id);
  domain.masteryLevel = topics.length ? Math.max(1, Math.round(topics.reduce((sum, topic) => sum + topic.studyState.masteryLevel, 0) / topics.length)) : 1;
  domain.retentionRate = topics.length ? Math.round(topics.reduce((sum, topic) => sum + topic.studyState.retentionRate, 0) / topics.length) : 0;
  domain.avgResponseMs = topics.length ? Math.round(topics.reduce((sum, topic) => sum + topic.studyState.avgResponseMs, 0) / topics.length) : 0;
  domain.status = domain.masteryLevel >= 4 ? "stabile" : domain.masteryLevel >= 2 ? "fragile" : "nuovo";
}

function ensureDailyMissions() {
  const topic = currentTopic();
  if (!topic) return;
  const date = todayKey();
  if (state.dailyMissions.some((mission) => mission.date === date && mission.topicId === topic.id)) return;
  generateDailyMissions();
}

function generateDailyMissions() {
  const topic = currentTopic();
  if (!topic) {
    refs.dailyChallengeStatus.textContent = t().repetitions.noTopic;
    return;
  }
  const due = topicCards(topic.id).filter((card) => new Date(card.dueAt) <= new Date()).slice(0, 3);
  const apps = topicApplications(topic.id).filter((app) => !app.validation.valid).slice(0, 1);
  const ecologyDraft = normalizeReasoningWorkspace(state.reasoningWorkspace).ecologyDraft;
  const ecologyPrompt = [ecologyDraft.context, ecologyDraft.constraint, ecologyDraft.proof]
    .filter(Boolean)
    .join(" · ");
  const items = [
    ...due.map((card, index) => missionItem({
      title: lang() === "en" ? `Priority review ${index + 1}` : `Ripasso prioritario ${index + 1}`,
      prompt: card.prompt,
      kind: "review",
      rewardId: "star-fragment",
      xp: 15
    })),
    ...apps.map((app) => missionItem({
      title: lang() === "en" ? "Application task" : "Applicazione",
      prompt: app.prompt,
      kind: "application",
      rewardId: "focus-core",
      xp: 24
    })),
    missionItem({
      title: lang() === "en" ? "Structure check" : "Controllo struttura",
      prompt: lang() === "en"
        ? `Place ${topic.title} in its macro-set pyramid and justify the top source tier.`
        : `Colloca ${topic.title} nella sua piramide di macro-insieme e giustifica il livello di fonte più alto.`,
      kind: "pyramid",
      rewardId: "cosmic-map",
      xp: 18
    }),
    missionItem({
      title: lang() === "en" ? "Ecological validity" : "Validità ecologica",
      prompt: ecologyPrompt
        ? `Per ${topic.title}: ${ecologyPrompt}. Chiudi indicando una prova osservabile entro 24 ore.`
        : `Per ${topic.title}: indica contesto reale, vincolo concreto e segnale osservabile. Chiudi con una prova entro 24 ore.`,
      kind: "ecology",
      rewardId: "focus-core",
      xp: 20
    })
  ];
  if (bossUnlocked(topic) && !topic.boss.defeated) {
    items.push(missionItem({
      title: lang() === "en" ? "Final validation" : "Verifica finale",
      prompt: t().finalBoss.prompt,
      kind: "boss",
      rewardId: "mnemo-key",
      xp: 40
    }));
  }
  state.dailyMissions = state.dailyMissions.filter((mission) => !(mission.date === todayKey() && mission.topicId === topic.id));
  state.dailyMissions.unshift(normalizeMission({ topicId: topic.id, domainId: topic.domainId, date: todayKey(), items }));
  refs.dailyChallengeStatus.textContent = t().repetitions.generated.replace("{topic}", topic.title);
  persistAndRender();
}

function missionItem(data) {
  return { id: uid("mission-item"), ...data, done: false, note: "", rewarded: false };
}

function renderDailyMissions() {
  const mission = state.dailyMissions.find((item) => item.date === todayKey() && item.topicId === currentTopic()?.id) || null;
  refs.dailyChallengeTitle.textContent = t().repetitions.heading;
  refs.dailyChallengeList.innerHTML = "";
  if (!mission) {
    refs.dailyChallengeStatus.textContent = t().repetitions.empty;
    return;
  }
  const done = mission.items.filter((item) => item.done).length;
  refs.dailyChallengeStatus.textContent = `${currentTopic()?.title || ""}: ${done}/${mission.items.length} ${t().repetitions.done}`;
  mission.items.forEach((item) => {
    const article = document.createElement("article");
    article.className = `quest-item ${item.done ? "done" : ""}`;
    article.innerHTML = `
      <label class="check-row">
        <input type="checkbox" data-mission-id="${mission.id}" data-mission-item="${item.id}" ${item.done ? "checked" : ""}>
        <span>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.prompt)}</p>
        </span>
      </label>
      <textarea class="day-note" data-mission-note="${mission.id}" data-mission-item="${item.id}" placeholder="${escapeHtml(t().repetitions.notePlaceholder)}">${escapeHtml(item.note || "")}</textarea>
    `;
    refs.dailyChallengeList.append(article);
  });
}

function renderAnxietySupport() {
  const support = state.anxietySupport;
  support.checkIn = normalizeAnxietyCheckIn(support.checkIn);
  refs.anxietyDistressInput.value = String(support.distress);
  refs.anxietyFactsInput.value = support.facts;
  refs.anxietyTriggerInput.value = support.trigger;
  refs.anxietyThoughtInput.value = support.thought;
  refs.anxietyEvidenceForInput.value = support.evidenceFor;
  refs.anxietyEvidenceAgainstInput.value = support.evidenceAgainst;
  refs.anxietyBalancedInput.value = support.balancedThought;
  refs.anxietyNextActionInput.value = support.nextAction;
  refs.ocdTriggerInput.value = support.ocdTrigger;
  refs.ocdCompulsionInput.value = support.ocdCompulsion;
  refs.ocdDelayValueInput.value = String(support.ocdDelayValue);
  refs.ocdDelayUnitInput.value = support.ocdDelayUnit;
  refs.ocdUncertaintyInput.value = support.ocdUncertainty;
  refs.ocdSafeActionInput.value = support.ocdSafeAction;
  refs.anxietyModeButtons.querySelectorAll("[data-anxiety-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.anxietyMode === support.mode);
  });
  refs.groundingOutput.textContent = support.groundingOutput || t().anxiety.groundingPlaceholder;
  refs.ocdPlanOutput.textContent = support.ocdPlanOutput || t().anxiety.ocdOutputPlaceholder;
  refs.ocdDelaySummary.textContent = t().anxiety.timerSummary.replace("{duration}", anxietyDelayLabel(support.ocdDelayValue, support.ocdDelayUnit));
  refs.ocdTimerDisplay.textContent = formatAnxietyTimer(state.anxietySupport.delayRemainingSeconds);
  refs.ocdTimerStartBtn.disabled = state.anxietySupport.delayRunning;
  refs.ocdTimerPauseBtn.disabled = !state.anxietySupport.delayRunning;
  const selectedHabit = anxietyHabitEntryByDate(support.selectedHabitDate);
  refs.anxietyHabitMonthLabel.textContent = formatHabitMonth(support.habitCalendarMonth);
  refs.anxietyHabitStreakValue.textContent = t().anxiety.streakDays.replace("{n}", String(anxietyHabitStreak()));
  refs.anxietyHabitDateInput.value = support.selectedHabitDate;
  refs.anxietyHabitResultInput.value = selectedHabit?.status || "unset";
  refs.anxietyHabitNoteInput.value = selectedHabit?.note || "";
  refs.anxietyHabitStatus.textContent = support.habitStatusMessage || (selectedHabit ? t().anxiety.habitSaved.replace("{date}", support.selectedHabitDate) : "");
  refs.anxietyLogDateInput.value = support.rationalizationDraft.dateTime || localDateTimeValue();
  refs.anxietyLogPerceivedInput.value = String(support.rationalizationDraft.perceivedAnxiety || 6);
  refs.anxietyLogSituationInput.value = support.rationalizationDraft.situation || "";
  refs.anxietyLogDistortionInput.value = support.rationalizationDraft.distortion || "catastrophizing";
  refs.anxietyLogRationalizationInput.value = support.rationalizationDraft.rationalization || "";
  refs.anxietyLogPostInput.value = String(support.rationalizationDraft.postAnxiety || 4);
  refs.anxietyLogStatus.textContent = support.logStatusMessage || "";
  renderPersonalAnxietyModules();
  renderAnxietyAlternatives();
  renderAnxietyHabitCalendar();
  renderAnxietyRationalizationList();
}

function syncAnxietySupportFromInputs() {
  const support = state.anxietySupport;
  const selectedDelayValue = Math.max(1, Number(refs.ocdDelayValueInput.value || support.ocdDelayValue || 5));
  const selectedDelayUnit = refs.ocdDelayUnitInput.value || support.ocdDelayUnit || "minutes";
  const delayChanged = selectedDelayValue !== support.ocdDelayValue || selectedDelayUnit !== support.ocdDelayUnit;
  support.distress = Number(refs.anxietyDistressInput.value || support.distress || 6);
  support.facts = refs.anxietyFactsInput.value.trim();
  support.trigger = refs.anxietyTriggerInput.value.trim();
  support.thought = refs.anxietyThoughtInput.value.trim();
  support.evidenceFor = refs.anxietyEvidenceForInput.value.trim();
  support.evidenceAgainst = refs.anxietyEvidenceAgainstInput.value.trim();
  support.balancedThought = refs.anxietyBalancedInput.value.trim();
  support.nextAction = refs.anxietyNextActionInput.value.trim();
  support.ocdTrigger = refs.ocdTriggerInput.value.trim();
  support.ocdCompulsion = refs.ocdCompulsionInput.value.trim();
  support.ocdDelayValue = selectedDelayValue;
  support.ocdDelayUnit = selectedDelayUnit;
  support.ocdDelayMinutes = selectedDelayUnit === "minutes" ? selectedDelayValue : support.ocdDelayMinutes;
  support.ocdUncertainty = refs.ocdUncertaintyInput.value.trim();
  support.ocdSafeAction = refs.ocdSafeActionInput.value.trim();
  if (delayChanged && !support.delayRunning) support.delayRemainingSeconds = anxietyDelaySeconds(selectedDelayValue, selectedDelayUnit);
  support.delayLastTickAt = nowIso();
  refreshAnxietyAdaptiveUi({ renderMicro: true, renderReset: delayChanged });
  void writeDbState(state);
}

function anxietyModeLabel(mode) {
  return t().anxiety.modes[mode] || t().anxiety.modes.spike;
}

function buildGroundingOutput() {
  syncAnxietySupportFromInputs();
  const support = state.anxietySupport;
  const facts = support.facts || (lang() === "en" ? "I am here, in the present, and I do not need to solve everything right now." : "Sono qui, nel presente, e non devo risolvere tutto adesso.");
  const trigger = support.trigger || (lang() === "en" ? "anxiety activation" : "attivazione ansiosa");
  const thought = support.thought || (lang() === "en" ? "a feared prediction is pushing hard right now." : "una previsione temuta sta spingendo forte in questo momento.");
  const balanced = support.balancedThought || (lang() === "en"
    ? "This is a spike, not an instruction. I can slow down, return to facts, and let uncertainty exist without fixing it immediately."
    : "Questo è un picco, non un ordine. Posso rallentare, tornare ai fatti e lasciare che l'incertezza esista senza risolverla subito.");
  const nextAction = support.nextAction || (lang() === "en"
    ? "Feet on the floor, longer exhale, one small safe action for the next 5 minutes."
    : "Piedi a terra, espirazione più lunga, una piccola azione sicura per i prossimi 5 minuti.");
  support.groundingOutput = lang() === "en"
    ? [
        `Pattern: ${anxietyModeLabel(support.mode)} (${support.distress}/10).`,
        `Trigger: ${trigger}`,
        `Observable facts now: ${facts}`,
        `What the mind is saying: ${thought}`,
        `More balanced response: ${balanced}`,
        `Next useful action: ${nextAction}`
      ].join("\n")
    : [
        `Pattern: ${anxietyModeLabel(support.mode)} (${support.distress}/10).`,
        `Trigger: ${trigger}`,
        `Fatti osservabili adesso: ${facts}`,
        `Cosa sta dicendo la mente: ${thought}`,
        `Risposta più equilibrata: ${balanced}`,
        `Prossima azione utile: ${nextAction}`
      ].join("\n");
  support.delayLastTickAt = nowIso();
  persistAndRender();
}

function buildOcdPlanOutput() {
  syncAnxietySupportFromInputs();
  const support = state.anxietySupport;
  const obsession = support.ocdTrigger || (lang() === "en" ? "unspecified doubt" : "dubbio non specificato");
  const compulsion = support.ocdCompulsion || (lang() === "en" ? "the ritual or reassurance urge" : "il rituale o la ricerca di rassicurazione");
  const uncertainty = support.ocdUncertainty || (lang() === "en"
    ? "I do not need certainty right now; I can allow the doubt to be present."
    : "Non ho bisogno di certezza adesso; posso lasciare presente il dubbio.");
  const safeAction = support.ocdSafeAction || (lang() === "en"
    ? "Stay where you are, breathe, and continue one safe concrete action."
    : "Resta dove sei, respira e continua una sola azione concreta e sicura.");
  support.ocdPlanOutput = lang() === "en"
    ? [
        `OCD trigger: ${obsession}`,
        `Ritual to delay: ${compulsion}`,
        `ERP micro-step: do not perform the ritual for ${anxietyDelayLabel(support.ocdDelayValue, support.ocdDelayUnit)}. Watch the urge rise and fall without feeding it.`,
        `Uncertainty statement: ${uncertainty}`,
        `Safe action now: ${safeAction}`,
        "Important: this section should not become repeated reassurance. Read the plan once, then do the step."
      ].join("\n")
    : [
        `Trigger OCD: ${obsession}`,
        `Rituale da rimandare: ${compulsion}`,
        `Micro-passo ERP: non eseguire il rituale per ${anxietyDelayLabel(support.ocdDelayValue, support.ocdDelayUnit)}. Osserva l'urgenza salire e scendere senza alimentarla.`,
        `Frase di incertezza: ${uncertainty}`,
        `Azione sicura ora: ${safeAction}`,
        "Importante: questa sezione non deve diventare una rassicurazione ripetuta. Leggi il piano una volta, poi esegui il passo."
      ].join("\n");
  support.delayLastTickAt = nowIso();
  if (!support.delayRunning) support.delayRemainingSeconds = anxietyDelaySeconds(support.ocdDelayValue, support.ocdDelayUnit);
  persistAndRender();
}

function startAnxietyDelayTimer() {
  syncAnxietySupportFromInputs();
  const support = state.anxietySupport;
  if (!support.delayRemainingSeconds || support.delayRemainingSeconds <= 0) {
    support.delayRemainingSeconds = anxietyDelaySeconds(support.ocdDelayValue, support.ocdDelayUnit);
  }
  support.delayRunning = true;
  support.delayLastTickAt = nowIso();
  startAnxietyTimerLoop();
  void writeDbState(state);
  renderAnxietySupport();
}

function pauseAnxietyDelayTimer() {
  state.anxietySupport.delayRunning = false;
  state.anxietySupport.delayLastTickAt = nowIso();
  if (anxietyTimerIntervalId) {
    window.clearInterval(anxietyTimerIntervalId);
    anxietyTimerIntervalId = null;
  }
  void writeDbState(state);
  renderAnxietySupport();
}

function resetAnxietyDelayTimer() {
  state.anxietySupport.delayRunning = false;
  state.anxietySupport.delayRemainingSeconds = anxietyDelaySeconds(state.anxietySupport.ocdDelayValue, state.anxietySupport.ocdDelayUnit);
  state.anxietySupport.delayLastTickAt = nowIso();
  if (anxietyTimerIntervalId) {
    window.clearInterval(anxietyTimerIntervalId);
    anxietyTimerIntervalId = null;
  }
  void writeDbState(state);
  renderAnxietySupport();
}

function startAnxietyTimerLoop() {
  if (anxietyTimerIntervalId) window.clearInterval(anxietyTimerIntervalId);
  anxietyTimerIntervalId = window.setInterval(() => {
    if (!state.anxietySupport.delayRunning) return;
    state.anxietySupport.delayRemainingSeconds = Math.max(0, state.anxietySupport.delayRemainingSeconds - 1);
    state.anxietySupport.delayLastTickAt = nowIso();
    if (state.anxietySupport.delayRemainingSeconds <= 0) {
      state.anxietySupport.delayRunning = false;
      window.clearInterval(anxietyTimerIntervalId);
      anxietyTimerIntervalId = null;
      void writeDbState(state);
      renderAnxietySupport();
      return;
    }
    const saveEverySeconds = state.anxietySupport.ocdDelayUnit === "minutes" ? 5 : 300;
    if (state.anxietySupport.delayRemainingSeconds % saveEverySeconds === 0) void writeDbState(state);
    renderAnxietySupport();
  }, 1000);
}

function anxietyAlternativeActivities() {
  const support = state.anxietySupport;
  const delay = anxietyDelayLabel(support.ocdDelayValue, support.ocdDelayUnit);
  const isEn = lang() === "en";
  const actions = [
    {
      key: "orient",
      title: isEn ? "Reorient to the room" : "Riorientati alla stanza",
      body: isEn
        ? "Name 5 visible details, 3 sounds, and 1 temperature cue. Stay with facts, not interpretations."
        : "Nomina 5 dettagli visibili, 3 suoni e 1 sensazione di temperatura. Resta nei fatti, non nelle interpretazioni.",
      action: isEn ? "Spend one minute naming visible facts in the room." : "Passa un minuto a nominare fatti visibili nella stanza."
    },
    {
      key: "exhale",
      title: isEn ? "Lengthen the exhale" : "Allunga l'espirazione",
      body: isEn
        ? "Run 6 slower exhales than inhales. The goal is not to erase anxiety, but to reduce automatic escalation."
        : "Fai 6 espirazioni più lente dell'inspirazione. L'obiettivo non è cancellare l'ansia, ma ridurre l'escalation automatica.",
      action: isEn ? "Do 6 longer exhales without checking whether you feel safe." : "Fai 6 espirazioni più lunghe senza controllare se ti senti al sicuro."
    },
    {
      key: "return-task",
      title: isEn ? "Return to one neutral task" : "Torna a un compito neutro",
      body: isEn
        ? `Choose one small real task and stay with it for ${delay} instead of negotiating with the urge.`
        : `Scegli un piccolo compito reale e resta lì per ${delay} invece di negoziare con l'urgenza.`,
      action: isEn ? `Return to one neutral task for ${delay}.` : `Torna a un compito neutro per ${delay}.`
    },
    {
      key: "hands",
      title: isEn ? "Use your hands without ritualizing" : "Usa le mani senza ritualizzare",
      body: isEn
        ? "Hold a pen, fold a cloth, water a plant, or write one short list. Keep the action simple and non-magical."
        : "Tieni una penna, piega un panno, annaffia una pianta o scrivi una lista breve. L'azione deve restare semplice e non magica.",
      action: isEn ? "Use your hands in one neutral action for two minutes." : "Usa le mani in un'azione neutra per due minuti."
    },
    {
      key: "uncertainty",
      title: isEn ? "Say the uncertainty line once" : "Di' la frase di incertezza una sola volta",
      body: isEn
        ? "Read or say the uncertainty statement once, then stop. Repetition would turn it into reassurance."
        : "Leggi o pronuncia la frase di incertezza una sola volta, poi fermati. Ripeterla la trasformerebbe in rassicurazione.",
      action: isEn ? "Say the uncertainty line once, then stop and continue the plan." : "Di' la frase di incertezza una volta, poi fermati e continua il piano."
    },
    {
      key: "walk",
      title: isEn ? "Reset posture and movement" : "Reset di postura e movimento",
      body: isEn
        ? "Stand up, drop the shoulders, and walk briefly with attention on the environment instead of on the loop."
        : "Alzati, lascia scendere le spalle e cammina brevemente tenendo l'attenzione sull'ambiente invece che sul loop.",
      action: isEn ? "Walk briefly and reorient to the environment." : "Cammina brevemente e riorientati all'ambiente."
    }
  ];

  if (support.mode === "reassurance") {
    return actions.filter((item) => ["return-task", "orient", "uncertainty", "hands"].includes(item.key));
  }
  if (support.mode === "derealization") {
    return actions.filter((item) => ["orient", "exhale", "walk", "hands"].includes(item.key));
  }
  if (support.mode === "compulsion" || support.mode === "obsession") {
    return actions.filter((item) => ["return-task", "uncertainty", "exhale", "orient", "hands"].includes(item.key));
  }
  return actions.filter((item) => ["orient", "exhale", "return-task", "walk"].includes(item.key));
}

function renderAnxietyAlternatives() {
  const alternatives = anxietyAlternativeActivities();
  const selectedKey = state.anxietySupport.selectedAlternativeKey;
  refs.anxietyAlternativeList.innerHTML = alternatives.map((item) => `
    <article class="quest-item interactive-card ${selectedKey === item.key ? "active" : ""}">
      <div class="log-meta-row">
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(selectedKey === item.key ? (lang() === "en" ? "Active" : "Attiva") : anxietyModeLabel(state.anxietySupport.mode))}</span>
      </div>
      <p>${escapeHtml(item.body)}</p>
      <div class="inline-actions">
        <button class="mini-button" type="button" data-anxiety-alternative="${item.key}">${escapeHtml(lang() === "en" ? "Use this action" : "Usa questa azione")}</button>
      </div>
    </article>
  `).join("");
  refs.anxietyNeuroList.innerHTML = t().anxiety.neuroItems.map((item, index) => `
    <div class="quality-row info">
      <span>${index + 1}</span>
      <div>
        <strong>${escapeHtml(lang() === "en" ? "Scientific rationale" : "Razionalità clinica")}</strong>
        <p>${escapeHtml(item)}</p>
      </div>
    </div>
  `).join("");
}

function useAnxietyAlternative(alternativeKey) {
  const choice = anxietyAlternativeActivities().find((item) => item.key === alternativeKey);
  if (!choice) return;
  state.anxietySupport.selectedAlternativeKey = alternativeKey;
  state.anxietySupport.ocdSafeAction = choice.action;
  state.anxietySupport.nextAction = choice.action;
  state.anxietySupport.ocdPlanOutput = state.anxietySupport.ocdPlanOutput || "";
  persistAndRender();
}

function anxietyHabitEntryByDate(dateKey) {
  return state.anxietySupport.habitEntries.find((entry) => entry.date === dateKey) || null;
}

function anxietyHabitStreak(anchorDate = todayKey()) {
  let streak = 0;
  let cursor = new Date(`${anchorDate}T12:00:00`);
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    const entry = anxietyHabitEntryByDate(key);
    if (!entry || entry.status !== "clear") break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function renderAnxietyHabitCalendar() {
  const support = state.anxietySupport;
  refs.anxietyHabitCalendar.innerHTML = "";
  const [year, month] = support.habitCalendarMonth.split("-").map(Number);
  const first = new Date(year, month - 1, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  weekdayLabels().forEach((label) => {
    const cell = document.createElement("div");
    cell.className = "habit-weekday";
    cell.textContent = label;
    refs.anxietyHabitCalendar.append(cell);
  });
  for (let i = 0; i < startOffset; i += 1) {
    const spacer = document.createElement("div");
    spacer.className = "habit-day habit-day-empty";
    refs.anxietyHabitCalendar.append(spacer);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${support.habitCalendarMonth}-${String(day).padStart(2, "0")}`;
    const entry = anxietyHabitEntryByDate(dateKey);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `habit-day ${entry?.status || "unset"} ${support.selectedHabitDate === dateKey ? "selected" : ""}`;
    button.dataset.habitDate = dateKey;
    button.innerHTML = `
      <span class="habit-day-number">${day}</span>
      <span class="habit-day-mark">${habitCalendarMark(entry?.status || "unset")}</span>
    `;
    refs.anxietyHabitCalendar.append(button);
  }
}

function habitCalendarMark(status) {
  if (status === "clear") return lang() === "en" ? "Clear" : "Libero";
  if (status === "partial") return lang() === "en" ? "Delay" : "Ridotta";
  if (status === "compulsed") return lang() === "en" ? "Loop" : "Loop";
  return "";
}

async function saveAnxietyHabit() {
  const support = state.anxietySupport;
  const dateKey = refs.anxietyHabitDateInput.value || todayKey();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    support.habitStatusMessage = lang() === "en" ? "Choose a valid date first." : "Scegli prima una data valida.";
    renderAnxietySupport();
    return;
  }
  const payload = normalizeAnxietyHabitEntry({
    date: dateKey,
    status: refs.anxietyHabitResultInput.value || "unset",
    note: refs.anxietyHabitNoteInput.value.trim(),
    updatedAt: nowIso()
  });
  support.habitEntries = support.habitEntries.filter((entry) => entry.date !== dateKey);
  support.habitEntries.unshift(payload);
  support.habitEntries = support.habitEntries.slice(0, 366);
  support.selectedHabitDate = dateKey;
  support.habitCalendarMonth = dateKey.slice(0, 7);
  support.habitStatusMessage = t().anxiety.habitSaved.replace("{date}", dateKey);
  await persistAndRender();
  renderAnxietySupport();
  if (refs.anxietyHabitStatus) refs.anxietyHabitStatus.textContent = support.habitStatusMessage;
}

function openAnxietyHabitDate(dateKey) {
  if (!dateKey) return;
  state.anxietySupport.selectedHabitDate = dateKey;
  state.anxietySupport.habitCalendarMonth = dateKey.slice(0, 7);
  state.anxietySupport.habitStatusMessage = "";
  renderAnxietySupport();
  void writeDbState(state);
}

function shiftAnxietyHabitMonth(offset) {
  state.anxietySupport.habitCalendarMonth = shiftMonthAnchor(state.anxietySupport.habitCalendarMonth, offset);
  state.anxietySupport.habitStatusMessage = "";
  renderAnxietySupport();
  void writeDbState(state);
}

function syncAnxietyLogDraft() {
  state.anxietySupport.rationalizationDraft = {
    dateTime: refs.anxietyLogDateInput.value || localDateTimeValue(),
    perceivedAnxiety: Number(refs.anxietyLogPerceivedInput.value || 6),
    situation: refs.anxietyLogSituationInput.value.trim(),
    distortion: refs.anxietyLogDistortionInput.value || "catastrophizing",
    rationalization: refs.anxietyLogRationalizationInput.value.trim(),
    postAnxiety: Number(refs.anxietyLogPostInput.value || 4)
  };
  state.anxietySupport.logStatusMessage = "";
  void writeDbState(state);
}

function saveAnxietyRationalization() {
  syncAnxietyLogDraft();
  const draft = state.anxietySupport.rationalizationDraft;
  if (!draft.situation || !draft.rationalization) return;
  state.anxietySupport.rationalizationEntries.unshift(normalizeAnxietyRationalizationEntry({
    id: uid("anxiety-log"),
    dateTime: draft.dateTime || localDateTimeValue(),
    perceivedAnxiety: draft.perceivedAnxiety,
    situation: draft.situation,
    distortion: draft.distortion,
    rationalization: draft.rationalization,
    postAnxiety: draft.postAnxiety,
    updatedAt: nowIso()
  }));
  state.anxietySupport.rationalizationDraft = {
    dateTime: localDateTimeValue(),
    perceivedAnxiety: draft.perceivedAnxiety,
    situation: "",
    distortion: draft.distortion,
    rationalization: "",
    postAnxiety: draft.postAnxiety
  };
  state.anxietySupport.logStatusMessage = t().anxiety.logSaved;
  persistAndRender();
}

function renderAnxietyRationalizationList() {
  refs.anxietyLogList.innerHTML = "";
  const entries = [...state.anxietySupport.rationalizationEntries].sort((a, b) => b.dateTime.localeCompare(a.dateTime));
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "status-line";
    empty.textContent = t().anxiety.logEmpty;
    refs.anxietyLogList.append(empty);
    return;
  }
  entries.slice(0, 10).forEach((entry) => {
    const article = document.createElement("article");
    article.className = "quest-item";
    article.innerHTML = `
      <div class="log-meta-row">
        <strong>${escapeHtml(anxietyDistortionLabel(entry.distortion))}</strong>
        <span>${escapeHtml(t().anxiety.logMeta.replace("{date}", entry.dateTime.replace("T", " ")).replace("{before}", String(entry.perceivedAnxiety)).replace("{after}", String(entry.postAnxiety)))}</span>
      </div>
      <p><strong>${lang() === "en" ? "Situation" : "Situazione"}:</strong> ${escapeHtml(entry.situation)}</p>
      <p><strong>${lang() === "en" ? "Rationalization" : "Razionalizzazione"}:</strong> ${escapeHtml(entry.rationalization)}</p>
    `;
    refs.anxietyLogList.append(article);
  });
}

function anxietyDistortionLabel(key) {
  return t().anxiety.distortions[key] || key;
}

function anxietyOwnerName() {
  return (state.settings.username || "").trim();
}

function anxietyToolSettings() {
  return state.anxietySupport.personalSettings;
}

function anxietyToolName() {
  const stored = (anxietyToolSettings().toolName || "").trim();
  if (stored && stored !== "Atlas Reset") return stored;
  return anxietyOwnerName() ? `${anxietyOwnerName()} Reset` : (stored || "Atlas Reset");
}

function anxietyThemePalette() {
  const palettes = {
    ember: { accent: "#c67e54", glow: "rgba(198, 126, 84, 0.22)" },
    cobalt: { accent: "#7ea1d8", glow: "rgba(126, 161, 216, 0.22)" },
    emerald: { accent: "#78b89b", glow: "rgba(120, 184, 155, 0.22)" },
    violet: { accent: "#9d88d1", glow: "rgba(157, 136, 209, 0.22)" }
  };
  return palettes[anxietyToolSettings().theme] || palettes.ember;
}

function applyAnxietyToolTheme() {
  const panel = $("#anxiety");
  if (!panel) return;
  const palette = anxietyThemePalette();
  panel.dataset.toolMode = anxietyToolSettings().mode || "dark";
  panel.style.setProperty("--anxiety-tool-accent", palette.accent);
  panel.style.setProperty("--anxiety-tool-glow", palette.glow);
}

function cognitiveDistortionsCatalog() {
  const isEn = lang() === "en";
  return {
    catastrophizing: {
      label: isEn ? "Catastrophizing" : "Catastrofizzazione",
      description: isEn ? "The mind projects the worst outcome as if it were the most probable one." : "La mente proietta l'esito peggiore come se fosse quello più probabile.",
      question: isEn ? "Am I treating the worst-case scenario as if it were already certain?" : "Sto trattando lo scenario peggiore come se fosse già certo?",
      alternative: isEn ? "My mind is generating a scenario, not issuing a sentence." : "La mia mente sta producendo uno scenario, non una sentenza."
    },
    mindReading: {
      label: isEn ? "Mind reading" : "Lettura del pensiero",
      description: isEn ? "You assume you already know what others think or what reality means." : "Dai per scontato di sapere già cosa pensano gli altri o cosa significhi la realtà.",
      question: isEn ? "What am I assuming without direct evidence?" : "Che cosa sto assumendo senza una prova diretta?",
      alternative: isEn ? "An interpretation is not the same thing as evidence." : "Un'interpretazione non è la stessa cosa di una prova."
    },
    intoleranceUncertainty: {
      label: isEn ? "Intolerance of uncertainty" : "Intolleranza dell'incertezza",
      description: isEn ? "The mind wants absolute certainty before allowing you to relax or move on." : "La mente vuole certezza assoluta prima di lasciarti riposare o andare avanti.",
      question: isEn ? "Am I demanding total certainty before acting?" : "Sto pretendendo certezza totale prima di agire?",
      alternative: isEn ? "I can move with partial uncertainty and still stay safe enough." : "Posso muovermi con una quota di incertezza e restare comunque abbastanza al sicuro."
    },
    fusion: {
      label: isEn ? "Thought-reality fusion" : "Fusione pensiero-realtà",
      description: isEn ? "The thought feels so vivid that it starts to look like proof or danger by itself." : "Il pensiero è così vivido che comincia a sembrare una prova o un pericolo in sé.",
      question: isEn ? "Am I confusing the presence of a thought with the truth of that thought?" : "Sto confondendo la presenza di un pensiero con la verità di quel pensiero?",
      alternative: isEn ? "A thought can be loud without being authoritative." : "Un pensiero può essere rumoroso senza essere autorevole."
    },
    shoulds: {
      label: isEn ? "Should statements" : "Doverizzazione",
      description: isEn ? "You place rigid demands on how you should feel, think, or control the moment." : "Ti imponi richieste rigide su come dovresti sentirti, pensare o controllare il momento.",
      question: isEn ? "What rigid rule am I imposing on myself right now?" : "Quale regola rigida mi sto imponendo in questo momento?",
      alternative: isEn ? "I do not need a perfect internal state before I take a useful step." : "Non ho bisogno di uno stato interno perfetto prima di fare un passo utile."
    },
    emotionalReasoning: {
      label: isEn ? "Emotional reasoning" : "Ragionamento emotivo",
      description: isEn ? "Because the body feels danger, the mind concludes that danger must be present." : "Poiché il corpo sente pericolo, la mente conclude che il pericolo debba esserci davvero.",
      question: isEn ? "Am I using the feeling as if it were proof?" : "Sto usando la sensazione come se fosse una prova?",
      alternative: isEn ? "My body can feel alarm even when reality is less dramatic than it seems." : "Il mio corpo può sentire allarme anche quando la realtà è meno drammatica di quanto sembri."
    },
    overcontrol: {
      label: isEn ? "Excessive control" : "Controllo eccessivo",
      description: isEn ? "You try to neutralize discomfort by monitoring, checking, or analyzing more and more." : "Cerchi di neutralizzare il disagio monitorando, controllando o analizzando sempre di più.",
      question: isEn ? "Is more checking actually helping, or is it feeding the loop?" : "Più controllo sta davvero aiutando o sta alimentando il loop?",
      alternative: isEn ? "Control feels protective in the short term, but direction helps more in the long term." : "Il controllo sembra protettivo nel breve, ma la direzione aiuta di più nel lungo."
    },
    hyperResponsibility: {
      label: isEn ? "Hyper-responsibility" : "Iper-responsabilità",
      description: isEn ? "You act as if it were your job to prevent every possible bad outcome." : "Ti comporti come se fosse tuo compito prevenire ogni esito negativo possibile.",
      question: isEn ? "What am I taking on that no human can guarantee fully?" : "Che cosa mi sto caricando addosso che nessun essere umano può garantire del tutto?",
      alternative: isEn ? "I can be responsible without becoming the absolute controller of every outcome." : "Posso essere responsabile senza diventare il controllore assoluto di ogni esito."
    },
    perfectionism: {
      label: isEn ? "Cognitive perfectionism" : "Perfezionismo cognitivo",
      description: isEn ? "You demand the perfect thought, perfect certainty, or perfect internal calm before acting." : "Pretendi il pensiero perfetto, la certezza perfetta o la calma perfetta prima di agire.",
      question: isEn ? "Would a good-enough response be more useful than a perfect one?" : "Una risposta abbastanza buona sarebbe più utile di una perfetta?",
      alternative: isEn ? "Progress grows from repeated useful actions, not from mental perfection." : "Il progresso cresce da azioni utili ripetute, non dalla perfezione mentale."
    },
    threatBias: {
      label: isEn ? "Selective attention to threat" : "Attenzione selettiva alla minaccia",
      description: isEn ? "Attention narrows on danger signals and stops seeing neutral or reassuring context." : "L'attenzione si restringe sui segnali di pericolo e smette di vedere il contesto neutro o rassicurante.",
      question: isEn ? "What useful or neutral information am I not noticing right now?" : "Quali informazioni utili o neutre non sto notando in questo momento?",
      alternative: isEn ? "If I widen attention, the picture usually becomes less absolute." : "Se allargo l'attenzione, il quadro di solito diventa meno assoluto."
    }
  };
}

function selectedDistortionData() {
  const catalog = cognitiveDistortionsCatalog();
  return catalog[state.anxietySupport.selectedDistortionKey] || catalog.intoleranceUncertainty;
}

function anxietyAbcExamples() {
  const isEn = lang() === "en";
  return [
    {
      key: "evening-fatigue",
      title: isEn ? "Evening tiredness" : "Stanchezza serale",
      event: isEn ? "It is evening and I feel drained at home." : "È sera e mi sento scarico a casa.",
      place: isEn ? "Home" : "Casa",
      people: isEn ? "Alone" : "Da solo",
      timeContext: isEn ? "Late evening" : "Tarda sera",
      thought: isEn ? "My mind says I may feel sick or lose control." : "La mente dice che potrei stare male o perdere il controllo.",
      bodyEmotion: isEn ? "Tension, stomach discomfort, urge to monitor." : "Tensione, stomaco chiuso, impulso a monitorare.",
      alternative: isEn ? "My body may be tired, not necessarily in danger." : "Il corpo può essere stanco, non per forza in pericolo.",
      action: isEn ? "Run a 5-minute reset instead of checking mentally." : "Faccio un reset di 5 minuti invece di controllare mentalmente."
    },
    {
      key: "quiet-space-pattern",
      title: isEn ? "Quiet-space pattern" : "Pattern da ambiente silenzioso",
      event: isEn ? "I am in a very quiet space and the evening stillness makes my attention narrow." : "Sono in un ambiente molto silenzioso e la quiete serale restringe l'attenzione.",
      place: isEn ? "Quiet place" : "Luogo tranquillo",
      people: isEn ? "With myself" : "Con me stesso",
      timeContext: isEn ? "Evening" : "Sera",
      thought: isEn ? "Maybe this sensation means something is wrong." : "Forse questa sensazione significa che c'è qualcosa che non va.",
      bodyEmotion: isEn ? "Nausea, alertness, desire for certainty." : "Nausea, allerta, desiderio di certezza.",
      alternative: isEn ? "This is a familiar evening pattern, not a prophecy." : "È un pattern serale noto, non una profezia.",
      action: isEn ? "Reduce stimuli, move gently, and come back to one real task." : "Riduzione stimoli, movimento dolce e ritorno a un compito reale."
    },
    {
      key: "body-signal",
      title: isEn ? "Body signal" : "Segnale corporeo",
      event: isEn ? "A body sensation appears after a demanding day." : "Compare una sensazione corporea dopo una giornata intensa.",
      place: isEn ? "Where I am now" : "Dove sono ora",
      people: isEn ? "Present moment" : "Momento presente",
      timeContext: isEn ? "After work or training" : "Dopo lavoro o allenamento",
      thought: isEn ? "If I feel this, maybe I should analyze it immediately." : "Se sento questo, forse devo analizzarlo subito.",
      bodyEmotion: isEn ? "Activation, scanning, urge to interpret." : "Attivazione, scanning, impulso a interpretare.",
      alternative: isEn ? "A body signal can stay just a signal until stronger facts appear." : "Un segnale corporeo può restare solo un segnale finché non compaiono fatti più forti.",
      action: isEn ? "Ground, breathe, hydrate, then choose one concrete action." : "Grounding, respiro, acqua e poi una sola azione concreta."
    }
  ];
}

function detectiveQuestions() {
  return lang() === "en"
    ? [
        "What evidence do I actually have that this thought is true?",
        "What evidence suggests it is not fully true?",
        "Am I ignoring useful information right now?",
        "Is there a simpler alternative explanation?",
        "What would I tell a client, student, or friend in this same moment?",
        "Does this response move me closer to the person I want to become?"
      ]
    : [
        "Quali prove ho che questo pensiero sia vero?",
        "Quali prove ho che non sia completamente vero?",
        "Sto ignorando informazioni utili o importanti?",
        "C'è una spiegazione alternativa più semplice?",
        "Cosa direi a un mio cliente, allievo o amico se mi raccontasse questa cosa?",
        "Questa risposta mi avvicina o mi allontana dalla persona che voglio diventare?"
      ];
}

function anxietyResetProtocols() {
  const activities = anxietyToolSettings().helpfulActivities.toLowerCase();
  const prefersMovement = /(allenamento|camminata|mobilita|mobilità|danza|movement|walk)/.test(activities);
  const isEn = lang() === "en";
  return [
    {
      key: "breath",
      label: isEn ? "Slow breathing" : "Respirazione lenta",
      lead: isEn ? "Useful when the system is activated and you need to slow the surge." : "Utile quando il sistema è molto attivato e serve rallentare il picco."
    },
    {
      key: "grounding",
      label: "Grounding 5-4-3-2-1",
      lead: isEn ? "Useful when attention is glued to the threat." : "Utile quando l'attenzione resta incollata alla minaccia."
    },
    {
      key: "walk",
      label: isEn ? "Mindful walk" : "Camminata consapevole",
      lead: isEn ? "Useful when movement helps you restart." : "Utile quando il movimento ti aiuta a riavviarti."
    },
    {
      key: "mobility",
      label: isEn ? "Gentle mobility" : "Mobilità dolce",
      lead: isEn ? "Use the joints to reopen space and lower internal compression." : "Usa le articolazioni per riaprire spazio e ridurre la compressione interna."
    },
    {
      key: "isometric",
      label: isEn ? "Light isometric" : "Isometria leggera",
      lead: isEn ? "Useful when you need containment and a clear body cue." : "Utile quando ti serve contenimento e un cue corporeo netto."
    },
    {
      key: "ars-movens",
      label: "Micro-flow ArsMovens",
      lead: prefersMovement
        ? (isEn ? "Body, rhythm, and direction become regulation." : "Corpo, ritmo e direzione diventano regolazione.")
        : (isEn ? "A short movement flow to return from mind-noise to directed action." : "Un piccolo flow per tornare dal rumore mentale all'azione diretta.")
    },
    {
      key: "stretch-affirm",
      label: isEn ? "Stretching + affirmation" : "Stretching + autoaffermazione",
      lead: isEn ? "Useful in evening drops, when the body needs permission to soften." : "Utile nei cali serali, quando il corpo ha bisogno di un permesso a decontrarsi."
    }
  ];
}

function resetProtocolByKey(key) {
  return anxietyResetProtocols().find((item) => item.key === key) || anxietyResetProtocols()[0];
}

function anxietyResetSteps(protocolKey, durationMinutes) {
  const isEn = lang() === "en";
  const maps = {
    breath: isEn
      ? ["Place both feet on the floor.", "Inhale for 4 seconds and exhale for 6 seconds.", "Complete 6 calm cycles.", "Notice the shoulders dropping.", "Choose one real action before the timer ends."]
      : ["Appoggia bene i piedi a terra.", "Inspira per 4 secondi ed espira per 6 secondi.", "Completa 6 cicli calmi.", "Nota le spalle che scendono.", "Scegli una sola azione reale prima che finisca il timer."],
    grounding: isEn
      ? ["Name 5 things you see.", "Touch 4 surfaces.", "Notice 3 sounds.", "Name 2 smells or air sensations.", "Say 1 orienting sentence out loud."]
      : ["Nomina 5 cose che vedi.", "Tocca 4 superfici.", "Rileva 3 suoni.", "Nomina 2 odori o sensazioni dell'aria.", "Di' 1 frase di orientamento a voce alta."],
    walk: isEn
      ? ["Stand up slowly.", "Walk for the whole reset with soft gaze.", "Count 10 steps twice.", "Keep attention on pressure under the feet.", "End by choosing the next concrete task."]
      : ["Alzati lentamente.", "Cammina per tutto il reset con sguardo morbido.", "Conta 10 passi per due volte.", "Tieni l'attenzione sulla pressione sotto i piedi.", "Chiudi scegliendo il prossimo compito concreto."],
    mobility: isEn
      ? ["Mobilize neck and shoulders slowly.", "Open rib cage with 6 arm circles.", "Move hips and ankles without forzare.", "Breathe into the slow movement.", "Return to upright posture and check intensity."]
      : ["Mobilizza collo e spalle lentamente.", "Apri la gabbia toracica con 6 cerchi delle braccia.", "Muovi anche e caviglie senza forzare.", "Respira dentro il movimento lento.", "Torna in postura eretta e controlla l'intensità."],
    isometric: isEn
      ? ["Press palms together for 10 seconds.", "Release and breathe out slowly.", "Repeat with glutes and feet against the floor.", "Use the muscle signal as grounding, not as proof of danger.", "End with one practical next step."]
      : ["Premi i palmi tra loro per 10 secondi.", "Rilascia ed espira lentamente.", "Ripeti con glutei e piedi contro il pavimento.", "Usa il segnale muscolare come grounding, non come prova di pericolo.", "Chiudi con un solo passo pratico."],
    "ars-movens": isEn
      ? ["Feet grounded, spine long.", "Run 10 slow shoulder, neck, and hip movements.", "Add a small rhythmic transfer from one foot to the other.", "Let the body lead attention back to direction.", "Repeat: 'My body can be tired without being in danger.'"]
      : ["Piedi radicati, colonna lunga.", "Fai 10 movimenti lenti di spalle, collo e anche.", "Aggiungi un piccolo trasferimento ritmico da un piede all'altro.", "Lascia che il corpo riporti l'attenzione nella direzione.", "Ripeti: 'Il mio corpo può essere stanco senza essere in pericolo.'"],
    "stretch-affirm": isEn
      ? ["Lengthen the back of the neck.", "Open chest and hips gently.", "Exhale longer than you inhale.", "Repeat one chosen affirmation once or twice.", "Choose a soft but real action."]
      : ["Allunga la parte posteriore del collo.", "Apri torace e anche con dolcezza.", "Espira più a lungo di quanto inspiri.", "Ripeti una sola autoaffermazione una o due volte.", "Scegli un'azione morbida ma reale."]
  };
  const base = maps[protocolKey] || maps["ars-movens"];
  if (durationMinutes === 3) return base.slice(0, 4);
  if (durationMinutes === 10) {
    return [
      ...base,
      isEn ? "Stay with the chosen action for two more calm minutes." : "Resta sull'azione scelta per altri due minuti calmi."
    ];
  }
  return base;
}

function currentCheckIn() {
  return state.anxietySupport.checkIn;
}

function normalizeSearchText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function bestContextMatch(source, values) {
  const cleanSource = normalizeSearchText(source);
  if (!cleanSource) return "";
  return values.find((item) => {
    const cleanItem = normalizeSearchText(item);
    if (!cleanItem) return false;
    if (cleanSource.includes(cleanItem)) return true;
    return cleanItem
      .split(" ")
      .filter((token) => token.length >= 4)
      .some((token) => cleanSource.includes(token));
  }) || "";
}

function mostFrequentValue(values) {
  return frequentValues(values.filter(Boolean), 1)[0]?.[0] || "";
}

function anxietyAdaptiveContext() {
  const support = state.anxietySupport;
  const checkIn = currentCheckIn();
  const settings = anxietyToolSettings();
  const helpfulActivities = splitToolValues(settings.helpfulActivities);
  const routines = splitToolValues(settings.routines);
  const triggers = splitToolValues(settings.triggers);
  const sensitivePlaces = splitToolValues(settings.sensitivePlaces);
  const mergedText = [
    checkIn.situation,
    support.facts,
    support.trigger,
    support.thought,
    support.ocdTrigger,
    support.ocdCompulsion,
    support.abcDraft.event,
    support.abcDraft.thought
  ].filter(Boolean).join(" ");
  const matchedTrigger = bestContextMatch(mergedText, triggers);
  const matchedPlace = bestContextMatch(mergedText, sensitivePlaces);
  const criticalWindow = settings.criticalWindow || "sera";
  const criticalSource = `${criticalWindow} ${checkIn.situation} ${support.abcDraft.timeContext || ""}`;
  const explicitCriticalMatch = bestContextMatch(criticalSource, [criticalWindow]);
  const eveningLike = /sera|evening|notte|night|late/.test(normalizeSearchText(criticalWindow)) && new Date().getHours() >= 17;
  const recentReset = support.resetHistory[0] || null;
  const recentResetGain = recentReset ? recentReset.startIntensity - recentReset.endIntensity : null;
  return {
    support,
    checkIn,
    settings,
    helpfulActivities,
    routines,
    triggers,
    sensitivePlaces,
    mergedText,
    mode: support.mode,
    matchedTrigger,
    matchedPlace,
    inCriticalWindow: Boolean(explicitCriticalMatch) || eveningLike,
    recentReset,
    recentResetGain,
    recentResetWeak: recentResetGain !== null && recentResetGain < 2,
    recentAlternative: mostFrequentValue(support.abcEntries.map((entry) => entry.alternative)),
    recentMicroAction: mostFrequentValue(support.microActionHistory.map((entry) => entry.label)),
    lowMood: checkIn.mood <= 4,
    lowEnergy: checkIn.energy <= 4,
    lowPresence: checkIn.presence <= 4,
    highAnxiety: checkIn.anxiety >= 7,
    moderateAnxiety: checkIn.anxiety >= 5 && checkIn.anxiety < 7,
    loopMode: ["obsession", "compulsion", "reassurance"].includes(support.mode),
    cognitiveRoom: checkIn.energy >= 5 && checkIn.presence >= 5,
    hasThoughtMaterial: Boolean(support.facts || support.trigger || support.thought || support.abcDraft.event || support.abcDraft.thought),
    hasCompulsionText: Boolean(support.ocdCompulsion || support.ocdTrigger)
  };
}

function buildAnxietyPathway() {
  const context = anxietyAdaptiveContext();
  const {
    checkIn,
    mode,
    matchedTrigger,
    matchedPlace,
    inCriticalWindow,
    recentResetWeak,
    recentAlternative,
    recentMicroAction,
    helpfulActivities,
    routines
  } = context;
  const firstAction = recentMicroAction || helpfulActivities[0] || "camminata lenta";
  const secondAction = helpfulActivities[1] || helpfulActivities[0] || "mobilità dolce";
  const firstRoutine = routines[0] || "un reset breve";
  const candidates = [
    {
      key: "anti-loop",
      order: 1,
      score:
        (context.loopMode ? 5 : 0) +
        (context.highAnxiety ? 2 : 0) +
        (context.hasCompulsionText ? 2 : 0) +
        (matchedTrigger ? 1 : 0)
    },
    {
      key: "stabilize",
      order: 2,
      score:
        (context.highAnxiety ? 3 : 0) +
        (context.lowEnergy ? 2 : 0) +
        (context.lowPresence ? 2 : 0) +
        (mode === "derealization" ? 2 : 0) +
        (recentResetWeak ? 1 : 0)
    },
    {
      key: "protective-window",
      order: 3,
      score:
        (context.lowEnergy ? 2 : 0) +
        (inCriticalWindow ? 3 : 0) +
        (matchedPlace ? 1 : 0) +
        (context.highAnxiety ? 1 : 0)
    },
    {
      key: "clarify",
      order: 4,
      score:
        (context.moderateAnxiety ? 2 : 0) +
        (context.cognitiveRoom ? 2 : 0) +
        (context.hasThoughtMaterial ? 2 : 0) +
        (recentAlternative ? 1 : 0)
    },
    {
      key: "restore-direction",
      order: 5,
      score:
        (context.lowMood ? 4 : 0) +
        (!context.highAnxiety ? 1 : 0) +
        (checkIn.energy >= 4 ? 1 : 0)
    },
    {
      key: "keep-course",
      order: 6,
      score: 1 + (!context.highAnxiety && !context.lowMood ? 1 : 0)
    }
  ];
  const selected = [...candidates].sort((a, b) => b.score - a.score || a.order - b.order)[0];
  const pickedKey = selected.score <= 1 ? "keep-course" : selected.key;

  if (pickedKey === "anti-loop") {
    return {
      key: pickedKey,
      title: "Percorso anti-loop",
      summary: "I segnali attuali fanno pensare che il rischio principale non sia il contenuto del pensiero, ma la catena ossessione -> urgenza -> controllo.",
      science: "Qui conviene seguire logica CBT/ERP: nomina il loop, ritarda il rituale, separa fatti e interpretazione, poi scegli un'azione neutra e coerente.",
      signals: [
        `Modalità: ${anxietyModeLabel(mode)}`,
        `Ansia ${checkIn.anxiety}/10`,
        matchedTrigger ? `Pattern riconosciuto: ${matchedTrigger}` : "",
        context.hasCompulsionText ? "Urgenza rituale già descritta" : "",
        recentAlternative ? "Hai già una frase alternativa utile disponibile" : ""
      ].filter(Boolean).slice(0, 5),
      steps: [
        "Nomina il loop senza discuterlo: è un evento mentale, non una prova.",
        "Apri la dilazione della risposta e lascia passare i primi minuti senza eseguire il rituale.",
        "Scrivi tre fatti osservabili e tienili separati dal dubbio temuto.",
        recentAlternative
          ? `Riprendi questa linea già utile: "${recentAlternative}".`
          : "Usa ABC o Detective gentile per costruire una frase più sobria e meno fusa con il pensiero.",
        `Chiudi con un'azione neutra e concreta, ad esempio ${firstAction}.`
      ],
      avoid: "Evita rassicurazioni ripetute, controlli nascosti e ricerca di certezza assoluta.",
      primaryModule: "ocd",
      cta: "Apri dilazione e piano OCD",
      links: [
        { label: "Apri dilazione e piano OCD", selector: "#anxiety-ocd-module" },
        { label: "Apri ABC", selector: "#anxiety-abc-module" },
        { label: "Apri Detective gentile", selector: "#anxietyDetectiveShell" }
      ]
    };
  }

  if (pickedKey === "stabilize") {
    return {
      key: pickedKey,
      title: "Stabilizza prima di analizzare",
      summary: "Il segnale dominante è corpo sovraccarico: ansia alta insieme a poca energia, poca presenza o sensazione di distacco.",
      science: "Quando il carico corporeo è alto, grounding, espirazione lenta e movimento leggero tendono a funzionare meglio di altra analisi immediata.",
      signals: [
        `Ansia ${checkIn.anxiety}/10`,
        `Energia ${checkIn.energy}/10`,
        `Presenza ${checkIn.presence}/10`,
        mode === "derealization" ? "È attiva una sensazione di distacco/confusione" : "",
        recentResetWeak ? "L'ultimo reset ha ridotto poco l'intensità" : ""
      ].filter(Boolean).slice(0, 5),
      steps: [
        "Piedi a terra: orientati su tre fatti visibili qui e ora.",
        "Avvia un reset da 3 o 5 minuti con espirazione più lunga dell'inspirazione.",
        `Aggiungi un movimento a basso attrito, per esempio ${secondAction}.`,
        recentResetWeak
          ? "Se il corpo scende poco, dopo il reset passa subito ad ABC breve invece di ripetere all'infinito lo stesso giro."
          : "Rivaluta l'intensità solo alla fine del reset, non durante ogni minuto.",
        `Chiudi con una sola azione concreta dentro ${firstRoutine}.`
      ],
      avoid: "Evita di discutere la minaccia mentre senti ancora il corpo in allarme pieno.",
      primaryModule: "reset",
      cta: "Apri reset corporeo",
      links: [
        { label: "Apri reset corporeo", selector: "#anxiety-reset-module" },
        { label: "Apri grounding", selector: "#anxiety-ground-module" },
        { label: "Apri Micro-Azione", selector: "#anxiety-micro-module" }
      ]
    };
  }

  if (pickedKey === "protective-window") {
    return {
      key: pickedKey,
      title: "Proteggi la finestra delicata",
      summary: "Qui il nodo non è spingere di più, ma abbassare attrito e stimoli nel momento in cui l'energia cala.",
      science: "Quando l'energia scende, interpretare tutto come segnale di pericolo diventa più probabile. Una routine protettiva breve aiuta a non amplificare il pattern.",
      signals: [
        `Energia ${checkIn.energy}/10`,
        inCriticalWindow ? `Finestra critica attiva: ${context.settings.criticalWindow}` : "",
        matchedPlace ? `Contesto sensibile: ${matchedPlace}` : "",
        matchedTrigger ? `Trigger ricorrente: ${matchedTrigger}` : ""
      ].filter(Boolean).slice(0, 5),
      steps: [
        "Riconosci che il momento sta amplificando il segnale, ma non sta provando il contenuto del pensiero.",
        "Riduci una fonte di stimolo: luce, rumore, schermi o controllo mentale urgente.",
        `Scegli una sola azione protettiva dalla tua routine, iniziando da ${firstRoutine}.`,
        `Aggiungi un movimento morbido come ${firstAction}.`,
        "Chiudi con un passo semplice per il resto del momento, senza riaprire il loop."
      ],
      avoid: "Evita di trasformare un calo temporaneo in una previsione globale sul resto della giornata.",
      primaryModule: "micro",
      cta: "Apri micro-azioni",
      links: [
        { label: "Apri micro-azioni", selector: "#anxiety-micro-module" },
        { label: "Apri reset corporeo", selector: "#anxiety-reset-module" },
        { label: "Apri gratitudine", selector: "#anxietyGratitudeShell" }
      ]
    };
  }

  if (pickedKey === "clarify") {
    return {
      key: pickedKey,
      title: "Chiarisci senza entrare nel loop",
      summary: "Hai ancora abbastanza presenza per fare un lavoro cognitivo breve e utile: qui serve distinguere bene fatti, previsione e scelta.",
      science: "Con ansia moderata e buona presenza corporea, un passaggio breve su ABC, distorsioni e domanda correttiva tende a migliorare lucidità e decisione.",
      signals: [
        `Ansia ${checkIn.anxiety}/10`,
        `Energia ${checkIn.energy}/10`,
        `Presenza ${checkIn.presence}/10`,
        context.hasThoughtMaterial ? "Hai già materiale cognitivo scritto da chiarire" : "",
        recentAlternative ? "Esiste già una risposta alternativa riutilizzabile" : ""
      ].filter(Boolean).slice(0, 5),
      steps: [
        "Scrivi il fatto osservabile in una frase corta e separata dal timore.",
        "Nomina la distorsione cognitiva più probabile prima di rispondere al pensiero.",
        recentAlternative
          ? `Riparti da questa formulazione già utile: "${recentAlternative}".`
          : "Compila un ABC breve e poi passa al Detective gentile per rifinire la risposta.",
        "Chiudi con una decisione piccola e concreta, non con altra analisi.",
        `Se resta attrito, passa a una micro-azione come ${firstAction}.`
      ],
      avoid: "Evita di trasformare il chiarimento in un'analisi senza fine.",
      primaryModule: "abc",
      cta: "Apri ABC",
      links: [
        { label: "Apri ABC", selector: "#anxiety-abc-module" },
        { label: "Apri distorsioni", selector: "#anxietyDistortionShell" },
        { label: "Apri Detective gentile", selector: "#anxietyDetectiveShell" }
      ]
    };
  }

  if (pickedKey === "restore-direction") {
    return {
      key: pickedKey,
      title: "Ricostruisci direzione",
      summary: "Il punto fragile qui è l'orientamento: serve recuperare un minimo di direzione e non far decidere tutto al momento più pesante.",
      science: "Quando l'umore si abbassa, una combinazione di attivazione comportamentale, gratitudine concreta e passo realistico tende a riaccendere movimento.",
      signals: [
        `Umore ${checkIn.mood}/10`,
        `Energia ${checkIn.energy}/10`,
        matchedTrigger ? `Pattern che pesa: ${matchedTrigger}` : "",
        recentMicroAction ? `Azione che in passato ti ha aiutato: ${recentMicroAction}` : ""
      ].filter(Boolean).slice(0, 5),
      steps: [
        "Nomina cosa pesa senza usarlo per definire tutta la giornata.",
        "Registra una cosa fatta bene e una cosa ancora sotto il tuo controllo.",
        `Scegli una micro-azione costruttiva, per esempio ${firstAction}.`,
        "Aggiungi una riga di gratitudine vera, anche minima.",
        "Segna il pattern nei progressi invece di giudicare il momento."
      ],
      avoid: "Evita di misurare tutto il tuo valore soltanto dal punto più duro della giornata.",
      primaryModule: "gratitude",
      cta: "Apri gratitudine",
      links: [
        { label: "Apri gratitudine", selector: "#anxietyGratitudeShell" },
        { label: "Apri frasi identitarie", selector: "#anxietyIdentityShell" },
        { label: "Apri progressi", selector: "#anxietyProgressShell" }
      ]
    };
  }

  return {
    key: "keep-course",
    title: "Mantieni il corso semplice",
    summary: "Lo stato attuale è lavorabile. Qui il vantaggio sta nella continuità: un passo concreto, una nota utile, nessuna complessità in più.",
    science: "Quando il segnale è moderato, una sequenza stabile e breve tende a funzionare meglio di un intervento più intenso ma dispersivo.",
    signals: [
      `Umore ${checkIn.mood}/10`,
      `Energia ${checkIn.energy}/10`,
      `Ansia ${checkIn.anxiety}/10`,
      `Presenza ${checkIn.presence}/10`
    ].filter(Boolean),
    steps: [
      "Conferma che cosa sta davvero accadendo nel presente.",
      `Scegli una sola azione utile, iniziando da ${firstAction}.`,
      "Se la mente va in previsione, portala in una frase equilibrata.",
      "Completa un piccolo compito e registra che cosa ti ha aiutato.",
      "Tieni il prossimo passo più piccolo dell'urgenza di ipercontrollo."
    ],
    avoid: "Evita di aggiungere complessità quando una sequenza semplice è già sufficiente.",
    primaryModule: "micro",
    cta: "Apri micro-azioni",
    links: [
      { label: "Apri micro-azioni", selector: "#anxiety-micro-module" },
      { label: "Apri ABC", selector: "#anxiety-abc-module" },
      { label: "Apri progressi", selector: "#anxietyProgressShell" }
    ]
  };
}

function adaptiveAnxietySuggestion() {
  const pathway = buildAnxietyPathway();
  return {
    module: pathway.primaryModule,
    title: pathway.title,
    body: pathway.summary,
    cta: pathway.cta || pathway.links[0]?.label || "Apri il modulo suggerito"
  };
}

function syncAdaptiveSuggestionCard() {
  const suggestion = adaptiveAnxietySuggestion();
  const title = refs.anxietyCheckInShell?.querySelector("[data-anxiety-suggestion-title]");
  const body = refs.anxietyCheckInShell?.querySelector("[data-anxiety-suggestion-body]");
  const button = refs.anxietyCheckInShell?.querySelector("[data-anxiety-suggestion-cta]");
  if (title) title.textContent = suggestion.title;
  if (body) body.textContent = suggestion.body;
  if (button) {
    button.dataset.anxietyCta = suggestion.module;
    button.textContent = suggestion.cta;
  }
}

function refreshAnxietyAdaptiveUi({ renderMicro = true, renderReset = false } = {}) {
  renderAnxietyAdaptiveShell();
  syncAdaptiveSuggestionCard();
  if (renderMicro) renderAnxietyMicroShell();
  if (renderReset) renderAnxietyResetShell();
}

function splitToolValues(value) {
  return String(value || "")
    .split(/,|;|\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function suggestedMicroActions() {
  const checkIn = currentCheckIn();
  const isEn = lang() === "en";
  const eveningAtHome = /sera|evening/i.test(anxietyToolSettings().criticalWindow) && /casa|home|quiet|silent|calm|silenz|tranquill/i.test(`${checkIn.situation} ${anxietyToolSettings().sensitivePlaces}`);
  const rows = [];
  if (checkIn.anxiety >= 7) {
    rows.push(
      { key: "water", label: isEn ? "Drink water slowly" : "Bevi acqua lentamente", reason: isEn ? "A simple orienting action that pulls attention back into the body." : "Un'azione orientante semplice che riporta attenzione nel corpo." },
      { key: "walk-3", label: isEn ? "Walk for 3 minutes" : "Cammina per 3 minuti", reason: isEn ? "Movement often helps restart without overthinking." : "Il movimento aiuta spesso a ripartire senza overthinking." },
      { key: "grounding-short", label: isEn ? "Run a short grounding" : "Fai un grounding breve", reason: isEn ? "Useful when attention is fused with the threat." : "Utile quando l'attenzione è fusa con la minaccia." }
    );
  }
  if (checkIn.energy <= 4) {
    rows.push(
      { key: "mobility-light", label: isEn ? "Light mobility" : "Mobilità leggera", reason: isEn ? "Helps when energy is low but the body needs movement." : "Aiuta quando l'energia è bassa ma il corpo ha bisogno di muoversi." },
      { key: "light-air", label: isEn ? "Light and fresh air" : "Luce e aria", reason: isEn ? "Useful when the space itself is shrinking attention." : "Utile quando è lo spazio a stringere l'attenzione." },
      { key: "order-5", label: isEn ? "5 minutes of physical order" : "5 minuti di ordine fisico", reason: isEn ? "A small external action can reduce internal noise." : "Una piccola azione esterna può ridurre il rumore interno." }
    );
  }
  if (["obsession", "compulsion", "reassurance"].includes(state.anxietySupport.mode)) {
    rows.push(
      { key: "delay-10", label: isEn ? "10-minute no-check timer" : "Timer 10 minuti senza controllo", reason: isEn ? "Useful when the mind wants certainty right now." : "Utile quando la mente vuole certezza adesso." },
      { key: "write-postpone", label: isEn ? "Write it and postpone analysis" : "Scrivilo e rimanda l'analisi", reason: isEn ? "Naming the thought reduces fusion without feeding the ritual." : "Nominare il pensiero riduce la fusione senza alimentare il rituale." },
      { key: "opposite-action", label: isEn ? "Do the opposite useful action" : "Fai l'azione opposta utile", reason: isEn ? "Direction matters more than reassurance." : "Conta di più la direzione della rassicurazione." }
    );
  }
  if (eveningAtHome) {
    rows.push(
      { key: "evening-routine", label: isEn ? "Protective evening routine" : "Routine serale protettiva", reason: isEn ? "This looks like a predictable evening pattern, not a prophecy." : "Sembra un pattern serale prevedibile, non una profezia." },
      { key: "soft-move", label: isEn ? "Gentle movement + lower stimulation" : "Movimento dolce + meno stimoli", reason: isEn ? "Useful in the evening when the body needs softness, not alarm." : "Utile la sera quando il corpo ha bisogno di morbidezza, non di allarme." }
    );
  }
  const unique = new Map();
  rows.forEach((row) => {
    if (!unique.has(row.key)) unique.set(row.key, row);
  });
  return [...unique.values()].slice(0, 6);
}

function frequentValues(values, limit = 3) {
  const counts = new Map();
  values.map((item) => String(item || "").trim()).filter(Boolean).forEach((item) => {
    counts.set(item, (counts.get(item) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

function commitCheckInSnapshot() {
  const snapshot = normalizeAnxietyCheckInEntry({
    id: uid("checkin"),
    dateTime: nowIso(),
    ...state.anxietySupport.checkIn
  });
  state.anxietySupport.checkInHistory.unshift(snapshot);
  state.anxietySupport.checkInHistory = state.anxietySupport.checkInHistory.slice(0, 120);
}

function renderAnxietyCheckInShell() {
  const checkIn = currentCheckIn();
  const suggestion = adaptiveAnxietySuggestion();
  const isEn = lang() === "en";
  refs.anxietyCheckInShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div class="anxiety-tool-header">
        <div>
          <p class="eyebrow">${escapeHtml(isEn ? anxietyToolName() : `${anxietyToolName()} · check-in`)}</p>
          <h3>${escapeHtml(isEn ? "How do I feel right now?" : "Come sto adesso?")}</h3>
          <p>${escapeHtml(
            anxietyOwnerName()
              ? (isEn
                ? `Built around ${anxietyOwnerName()}: body, values, direction, and non-fusion with the thought.`
                : `Uno spazio pensato per ${anxietyOwnerName()}: corpo, valori, direzione e meno fusione con il pensiero.`)
              : (isEn
                ? "A space built around body, values, direction, and non-fusion with the thought."
                : "Uno spazio centrato su corpo, valori, direzione e meno fusione con il pensiero.")
          )}</p>
        </div>
        <div class="xp-pill">${escapeHtml(isEn ? "Self-regulation tool" : "Tool di autoregolazione")}</div>
      </div>
      <div class="anxiety-check-grid">
        ${[
          ["mood", isEn ? "Mood" : "Umore", checkIn.mood],
          ["energy", isEn ? "Energy" : "Energia", checkIn.energy],
          ["anxiety", isEn ? "Anxiety" : "Ansia", checkIn.anxiety],
          ["presence", isEn ? "Body presence" : "Presenza nel corpo", checkIn.presence]
        ].map(([key, label, value]) => `
          <label class="checkin-slider">
            <div><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}/10</strong></div>
            <input type="range" min="1" max="10" value="${escapeHtml(String(value))}" data-checkin-field="${escapeHtml(key)}" />
          </label>
        `).join("")}
      </div>
      <label>
        <span>${escapeHtml(isEn ? "What is happening now?" : "Cosa sta succedendo ora?")}</span>
        <textarea rows="3" data-checkin-field="situation" placeholder="${escapeHtml(isEn ? "A short note about the moment, the place, or the pattern you are noticing..." : "Una nota breve sul momento, sul luogo o sul pattern che stai notando...")}">${escapeHtml(checkIn.situation)}</textarea>
      </label>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-anxiety-cta="reset">${escapeHtml(isEn ? "Start reset" : "Avvia Reset")}</button>
        <button class="secondary-button" type="button" data-anxiety-cta="abc">${escapeHtml(isEn ? "Fill ABC" : "Compila ABC")}</button>
        <button class="mini-button" type="button" data-anxiety-cta="micro">${escapeHtml(isEn ? "Take micro-action" : "Fai Micro-Azione")}</button>
      </div>
      <article class="science-box analytics-insight-card">
        <h3>${escapeHtml(isEn ? "Suggested next move" : "Prossima mossa suggerita")}</h3>
        <p><strong data-anxiety-suggestion-title>${escapeHtml(suggestion.title)}</strong><br><span data-anxiety-suggestion-body>${escapeHtml(suggestion.body)}</span></p>
        <div class="inline-actions">
          <button class="mini-button" type="button" data-anxiety-suggestion-cta data-anxiety-cta="${escapeHtml(suggestion.module)}">${escapeHtml(suggestion.cta)}</button>
        </div>
      </article>
    </article>
  `;
}

function renderAnxietyAdaptiveShell() {
  const isEn = lang() === "en";
  const settings = anxietyToolSettings();
  const pathway = buildAnxietyPathway();
  const ownerLine = anxietyOwnerName()
    ? (isEn
      ? `${anxietyOwnerName()} responds well to movement, body awareness, and directed action.`
      : `${anxietyOwnerName()} risponde bene a movimento, corpo e azione diretta.`)
    : (isEn
      ? "Movement, body awareness, and directed action often help more than over-analysis."
      : "Movimento, corpo e azione diretta aiutano spesso più dell'over-analisi.");
  refs.anxietyAdaptiveShell.innerHTML = `
    <article class="science-box analytics-insight-card anxiety-personal-card">
      <h3>${escapeHtml(isEn ? "Adaptive path" : "Percorso adattivo")}</h3>
      <p>${escapeHtml(`${ownerLine} ${isEn ? "When the heavier window opens, the goal is not to defeat every thought but to return to the body, reduce mental checking, and move according to values." : "Quando si apre la finestra più delicata, l'obiettivo non è vincere ogni pensiero ma tornare nel corpo, ridurre il controllo mentale e muoversi secondo valori."}`)}</p>
      <div class="quality-check-list">
        <div class="quality-row pass">
          <span>1</span>
          <div>
            <strong>${escapeHtml(pathway.title)}</strong>
            <p>${escapeHtml(pathway.summary)}</p>
          </div>
        </div>
        <div class="quality-row info">
          <span>2</span>
          <div>
            <strong>${escapeHtml(isEn ? "Why this path" : "Perche questo percorso")}</strong>
            <p>${escapeHtml(pathway.science)}</p>
          </div>
        </div>
      </div>
      <article class="science-box">
        <h3>${escapeHtml(isEn ? "Signals read now" : "Segnali letti adesso")}</h3>
        <div class="chip-row">
          ${pathway.signals.map((signal) => `<span class="signal-chip">${escapeHtml(signal)}</span>`).join("")}
        </div>
      </article>
      <div class="quality-check-list">
        ${[
          isEn ? `Helpful activities: ${settings.helpfulActivities}` : `Attività che aiutano: ${settings.helpfulActivities}`,
          isEn ? `Sensitive places: ${settings.sensitivePlaces}` : `Luoghi sensibili: ${settings.sensitivePlaces}`,
          isEn ? `Critical window: ${settings.criticalWindow}` : `Finestra critica: ${settings.criticalWindow}`
        ].map((row, index) => `
          <div class="quality-row info">
            <span>${index + 1}</span>
            <div><p>${escapeHtml(row)}</p></div>
          </div>
        `).join("")}
      </div>
      <article class="quest-item interactive-card active">
        <div class="log-meta-row">
          <strong>${escapeHtml(isEn ? "Do this now" : "Fai questo adesso")}</strong>
          <span>${escapeHtml(isEn ? "3-5 practical steps" : "3-5 passi pratici")}</span>
        </div>
        <div class="quality-check-list">
          ${pathway.steps.map((step, index) => `
            <div class="quality-row info">
              <span>${index + 1}</span>
              <div><p>${escapeHtml(step)}</p></div>
            </div>
          `).join("")}
        </div>
        <p><strong>${escapeHtml(isEn ? "For now avoid" : "Per ora evita")}:</strong> ${escapeHtml(pathway.avoid)}</p>
        <div class="inline-actions">
          ${pathway.links.map((link) => `
            <button class="mini-button" type="button" data-section-jump="${escapeHtml(link.selector)}">${escapeHtml(link.label)}</button>
          `).join("")}
        </div>
      </article>
    </article>
  `;
}

function renderAnxietyAbcShell() {
  const draft = state.anxietySupport.abcDraft;
  const examples = anxietyAbcExamples();
  const isEn = lang() === "en";
  const recent = [...state.anxietySupport.abcEntries].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4);
  refs.anxietyAbcShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card" id="anxiety-abc-module">
      <div>
        <h3>${escapeHtml(isEn ? "ABC journal" : "Modulo ABC personalizzato")}</h3>
        <p>${escapeHtml(isEn ? "Observe -> name -> regulate -> reframe -> act. Use this when the mind wants to fuse with the worst-case story." : "Osservo -> nomino -> regolo -> riformulo -> agisco. Usalo quando la mente vuole fondersi con la storia peggiore.")}</p>
      </div>
      <div class="chip-row">
        ${examples.map((example) => `<button class="mini-button" type="button" data-abc-example="${escapeHtml(example.key)}">${escapeHtml(example.title)}</button>`).join("")}
      </div>
      <div class="grid-two">
        <label>
          <span>${escapeHtml(isEn ? "Date and time" : "Data e ora")}</span>
          <input type="datetime-local" data-abc-field="dateTime" value="${escapeHtml(draft.dateTime)}" />
        </label>
        <label>
          <span>${escapeHtml(isEn ? "Where are you?" : "Dove sei?")}</span>
          <input data-abc-field="place" value="${escapeHtml(draft.place)}" placeholder="${escapeHtml(isEn ? "Home, studio, quiet place..." : "Casa, studio, luogo tranquillo...")}" />
        </label>
        <label>
          <span>${escapeHtml(isEn ? "Who are you with?" : "Con chi sei?")}</span>
          <input data-abc-field="people" value="${escapeHtml(draft.people)}" placeholder="${escapeHtml(isEn ? "Alone, partner, clients..." : "Solo, partner, clienti...")}" />
        </label>
        <label>
          <span>${escapeHtml(isEn ? "What time / phase?" : "Che ora / che fase?")}</span>
          <input data-abc-field="timeContext" value="${escapeHtml(draft.timeContext)}" placeholder="${escapeHtml(isEn ? "Evening, after training..." : "Sera, dopo allenamento...")}" />
        </label>
        <label class="grid-span-two">
          <span>A – ${escapeHtml(isEn ? "Activating event" : "Evento attivante")}</span>
          <textarea rows="3" data-abc-field="event" placeholder="${escapeHtml(isEn ? "What happened?" : "Che cosa è successo?")}">${escapeHtml(draft.event)}</textarea>
        </label>
        <label class="grid-span-two">
          <span>B – ${escapeHtml(isEn ? "Thought / interpretation" : "Pensiero / interpretazione")}</span>
          <textarea rows="3" data-abc-field="thought" placeholder="${escapeHtml(isEn ? "What did the mind say?" : "Che cosa ti ha detto la mente?")}">${escapeHtml(draft.thought)}</textarea>
        </label>
        <label class="grid-span-two">
          <span>C – ${escapeHtml(isEn ? "Emotion, body, and behavior" : "Emozione, corpo e comportamento")}</span>
          <textarea rows="3" data-abc-field="bodyEmotion" placeholder="${escapeHtml(isEn ? "What happened in the body? What urge appeared?" : "Che cosa hai sentito nel corpo? Che impulso è apparso?")}">${escapeHtml(draft.bodyEmotion)}</textarea>
        </label>
        <label class="grid-span-two">
          <span>D – ${escapeHtml(isEn ? "Alternative response" : "Risposta alternativa")}</span>
          <textarea rows="3" data-abc-field="alternative" placeholder="${escapeHtml(isEn ? "What is a more balanced, useful explanation?" : "Qual è una spiegazione più equilibrata, utile e realistica?")}">${escapeHtml(draft.alternative)}</textarea>
        </label>
        <label class="grid-span-two">
          <span>E – ${escapeHtml(isEn ? "Value-consistent action" : "Azione coerente")}</span>
          <textarea rows="3" data-abc-field="action" placeholder="${escapeHtml(isEn ? "What small action can you do now?" : "Quale piccola azione puoi fare ora?")}">${escapeHtml(draft.action)}</textarea>
        </label>
      </div>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-abc-save>${escapeHtml(isEn ? "Save ABC" : "Salva ABC")}</button>
      </div>
      <div class="day-plan-list">
        ${recent.length ? recent.map((entry) => `
          <article class="quest-item interactive-card">
            <div class="log-meta-row">
              <strong>${escapeHtml(entry.event || (isEn ? "ABC entry" : "Voce ABC"))}</strong>
              <span>${escapeHtml(formatTrackingTime(entry.updatedAt))}</span>
            </div>
            <p><strong>B:</strong> ${escapeHtml(entry.thought)}</p>
            <p><strong>D:</strong> ${escapeHtml(entry.alternative)}</p>
            <p><strong>E:</strong> ${escapeHtml(entry.action)}</p>
          </article>
        `).join("") : `<article class="quest-item subtle-card"><p>${escapeHtml(isEn ? "Your recent ABC entries will appear here." : "Qui compariranno i tuoi ABC recenti.")}</p></article>`}
      </div>
    </article>
  `;
}

function renderAnxietyDistortionShell() {
  const catalog = cognitiveDistortionsCatalog();
  const selected = selectedDistortionData();
  const isEn = lang() === "en";
  refs.anxietyDistortionShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "Cognitive distortion detector" : "Rilevatore di distorsioni cognitive")}</h3>
        <p>${escapeHtml(isEn ? "Choose the distortion that seems closest to the current loop. Then use the corrective question and the alternative phrase." : "Scegli la distorsione che somiglia di più al loop attuale. Poi usa la domanda correttiva e la frase alternativa.")}</p>
      </div>
      <div class="chip-row">
        ${Object.entries(catalog).map(([key, item]) => `
          <button class="mini-button ${state.anxietySupport.selectedDistortionKey === key ? "active" : ""}" type="button" data-distortion-key="${escapeHtml(key)}">${escapeHtml(item.label)}</button>
        `).join("")}
      </div>
      <article class="science-box analytics-insight-card">
        <h3>${escapeHtml(selected.label)}</h3>
        <p>${escapeHtml(selected.description)}</p>
        <div class="quality-check-list">
          <div class="quality-row info"><span>1</span><div><strong>${escapeHtml(isEn ? "Corrective question" : "Domanda correttiva")}</strong><p>${escapeHtml(selected.question)}</p></div></div>
          <div class="quality-row pass"><span>2</span><div><strong>${escapeHtml(isEn ? "Alternative line" : "Frase alternativa")}</strong><p>${escapeHtml(selected.alternative)}</p></div></div>
        </div>
        <div class="inline-actions">
          <button class="secondary-button" type="button" data-distortion-apply>${escapeHtml(isEn ? "Use this in the ABC" : "Usa questa nell'ABC")}</button>
        </div>
      </article>
    </article>
  `;
}

function renderAnxietyDetectiveShell() {
  const isEn = lang() === "en";
  refs.anxietyDetectiveShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "Gentle detective" : "Detective gentile")}</h3>
        <p>${escapeHtml(isEn ? "No harsh commands. Observe, name, and return to action." : "Niente frasi aggressive. Osserva, nomina e torna all'azione.")}</p>
      </div>
      <div class="quality-check-list">
        ${detectiveQuestions().map((question, index) => `
          <div class="quality-row info">
            <span>${index + 1}</span>
            <div><p>${escapeHtml(question)}</p></div>
          </div>
        `).join("")}
      </div>
      <label>
        <span>${escapeHtml(isEn ? "Detective note" : "Nota del detective")}</span>
        <textarea rows="4" data-detective-note placeholder="${escapeHtml(isEn ? "Write the most grounded thought you can reach right now..." : "Scrivi il pensiero più radicato e sobrio che riesci a raggiungere adesso...")}">${escapeHtml(state.anxietySupport.detectiveNote)}</textarea>
      </label>
      <div class="inline-actions">
        <button class="mini-button" type="button" data-detective-apply>${escapeHtml(isEn ? "Move it into the balanced response" : "Portala nella risposta equilibrata")}</button>
      </div>
    </article>
  `;
}

function renderAnxietyResetShell() {
  const tool = state.anxietySupport.resetTool;
  const active = resetProtocolByKey(tool.protocolKey);
  const isEn = lang() === "en";
  refs.anxietyResetShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card" id="anxiety-reset-module">
      <div>
        <h3>${escapeHtml(isEn ? "Somatic reset: back to the body" : "Reset somatico: torna nel corpo")}</h3>
        <p>${escapeHtml(isEn ? "Choose 3, 5, or 10 minutes. The reset is not about forcing calm, but about changing channel through the body." : "Scegli 3, 5 o 10 minuti. Il reset non serve a forzare la calma, ma a cambiare canale attraverso il corpo.")}</p>
      </div>
      <div class="chip-row">
        ${anxietyResetProtocols().map((protocol) => `
          <button class="mini-button ${protocol.key === tool.protocolKey ? "active" : ""}" type="button" data-reset-protocol="${escapeHtml(protocol.key)}">${escapeHtml(protocol.label)}</button>
        `).join("")}
      </div>
      <article class="science-box analytics-insight-card">
        <h3>${escapeHtml(active.label)}</h3>
        <p>${escapeHtml(active.lead)}</p>
      </article>
      <div class="inline-actions">
        ${[3, 5, 10].map((value) => `<button class="mini-button ${tool.durationMinutes === value ? "active" : ""}" type="button" data-reset-duration="${value}">${value} min</button>`).join("")}
      </div>
      <div class="quality-check-list">
        ${anxietyResetSteps(tool.protocolKey, tool.durationMinutes).map((step, index) => `
          <div class="quality-row info">
            <span>${index + 1}</span>
            <div><p>${escapeHtml(step)}</p></div>
          </div>
        `).join("")}
      </div>
      <article class="timer-card anxiety-timer-card">
        <div>
          <p class="eyebrow">${escapeHtml(isEn ? "Body timer" : "Timer corporeo")}</p>
          <h3>${escapeHtml(formatTimer(tool.remainingSeconds))}</h3>
          <p>${escapeHtml(isEn ? "Intensity before reset" : "Intensità prima del reset")}: ${tool.startIntensity}/10</p>
        </div>
        <div class="timer-controls">
          <label>
            <span>${escapeHtml(isEn ? "Starting intensity" : "Intensità iniziale")}</span>
            <select data-reset-intensity="start">${Array.from({ length: 10 }, (_, i) => i + 1).map((value) => `<option value="${value}" ${tool.startIntensity === value ? "selected" : ""}>${value}/10</option>`).join("")}</select>
          </label>
          <div class="timer-buttons">
            <button class="secondary-button compact" type="button" data-reset-control="start">${escapeHtml(isEn ? "Start" : "Avvia")}</button>
            <button class="mini-button" type="button" data-reset-control="pause">${escapeHtml(isEn ? "Pause" : "Pausa")}</button>
            <button class="mini-button" type="button" data-reset-control="reset">${escapeHtml(isEn ? "Reset" : "Reset")}</button>
          </div>
        </div>
      </article>
      <div class="grid-two">
        <label>
          <span>${escapeHtml(isEn ? "How intense is it now?" : "Com'è l'intensità adesso?")}</span>
          <select data-reset-intensity="end">${Array.from({ length: 10 }, (_, i) => i + 1).map((value) => `<option value="${value}" ${tool.endIntensity === value ? "selected" : ""}>${value}/10</option>`).join("")}</select>
        </label>
        <label>
          <span>${escapeHtml(isEn ? "Suggested affirmation" : "Autoaffermazione suggerita")}</span>
          <input value="${escapeHtml(isEn ? "My body can be tired without being in danger." : "Il mio corpo può essere stanco senza essere in pericolo.")}" readonly />
        </label>
      </div>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-reset-save>${escapeHtml(isEn ? "Record reset" : "Registra reset")}</button>
      </div>
    </article>
  `;
}

function renderAnxietyMicroShell() {
  const isEn = lang() === "en";
  const items = suggestedMicroActions();
  const history = [...state.anxietySupport.microActionHistory].slice(0, 4);
  refs.anxietyMicroShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card" id="anxiety-micro-module">
      <div>
        <h3>${escapeHtml(isEn ? "Micro-action generator" : "Modulo Micro-Azione")}</h3>
        <p>${escapeHtml(isEn ? "Choose one useful action even if anxiety is still present. Direction comes before certainty." : "Scegli un'azione utile anche se l'ansia è ancora presente. La direzione viene prima della certezza.")}</p>
      </div>
      <div class="day-plan-list">
        ${items.map((item) => `
          <article class="quest-item interactive-card">
            <div class="log-meta-row">
              <strong>${escapeHtml(item.label)}</strong>
              <span>${escapeHtml(isEn ? "Suggested now" : "Suggerita ora")}</span>
            </div>
            <p>${escapeHtml(item.reason)}</p>
            <div class="inline-actions">
              <button class="mini-button" type="button" data-micro-action="${escapeHtml(item.key)}">${escapeHtml(isEn ? "Choose this" : "Scegli questa")}</button>
            </div>
          </article>
        `).join("")}
      </div>
      <article class="science-box">
        <h3>${escapeHtml(isEn ? "Recent useful moves" : "Ultime mosse utili")}</h3>
        <div class="quality-check-list">
          ${history.length ? history.map((item, index) => `
            <div class="quality-row pass">
              <span>${index + 1}</span>
              <div>
                <strong>${escapeHtml(item.label)}</strong>
                <p>${escapeHtml(formatTrackingTime(item.completedAt))}</p>
              </div>
            </div>
          `).join("") : `<div class="quality-row info"><span>1</span><div><p>${escapeHtml(isEn ? "When you complete a micro-action, it appears here." : "Quando completi una micro-azione, comparirà qui.")}</p></div></div>`}
        </div>
      </article>
    </article>
  `;
}

function renderAnxietyIdentityShell() {
  const isEn = lang() === "en";
  refs.anxietyIdentityShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "The self I am building" : "Il Me che sto costruendo")}</h3>
        <p>${escapeHtml(isEn ? "Identity grows by repeated responses, not by perfect internal states." : "L'identità cresce per risposte ripetute, non per stati interni perfetti.")}</p>
      </div>
      <div class="day-plan-list">
        ${state.anxietySupport.identityLines.map((line, index) => `
          <label>
            <span>${escapeHtml(`${index + 1}. ${isEn ? "Identity line" : "Frase identitaria"}`)}</span>
            <textarea rows="2" data-identity-line="${index}">${escapeHtml(line)}</textarea>
          </label>
        `).join("")}
      </div>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-identity-save>${escapeHtml(isEn ? "Save identity lines" : "Salva frasi identitarie")}</button>
      </div>
    </article>
  `;
}

function renderAnxietyGratitudeShell() {
  const draft = state.anxietySupport.gratitudeDraft;
  const latest = state.anxietySupport.gratitudeEntries[0];
  const isEn = lang() === "en";
  refs.anxietyGratitudeShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "Gratitude and self-compassion" : "Gratitudine e auto-compassione")}</h3>
        <p>${escapeHtml(isEn ? "Not forced positivity: just enough evidence that life is larger than the loop." : "Non positività forzata: solo abbastanza evidenze per ricordare che la vita è più grande del loop.")}</p>
      </div>
      <div class="grid-two">
        <label><span>${escapeHtml(isEn ? "1st gratitude" : "1ª gratitudine")}</span><input data-gratitude-field="grateful1" value="${escapeHtml(draft.grateful1)}" /></label>
        <label><span>${escapeHtml(isEn ? "2nd gratitude" : "2ª gratitudine")}</span><input data-gratitude-field="grateful2" value="${escapeHtml(draft.grateful2)}" /></label>
        <label class="grid-span-two"><span>${escapeHtml(isEn ? "3rd gratitude" : "3ª gratitudine")}</span><input data-gratitude-field="grateful3" value="${escapeHtml(draft.grateful3)}" /></label>
        <label><span>${escapeHtml(isEn ? "One thing I did well" : "Una cosa che ho fatto bene")}</span><textarea rows="2" data-gratitude-field="didWell">${escapeHtml(draft.didWell)}</textarea></label>
        <label><span>${escapeHtml(isEn ? "One difficulty I faced" : "Una difficoltà che ho affrontato")}</span><textarea rows="2" data-gratitude-field="faced">${escapeHtml(draft.faced)}</textarea></label>
        <label><span>${escapeHtml(isEn ? "One self-compassion line" : "Una frase di auto-compassione")}</span><textarea rows="2" data-gratitude-field="compassion">${escapeHtml(draft.compassion)}</textarea></label>
        <label><span>${escapeHtml(isEn ? "One action for tomorrow" : "Un'azione per domani")}</span><textarea rows="2" data-gratitude-field="tomorrow">${escapeHtml(draft.tomorrow)}</textarea></label>
      </div>
      <article class="science-box">
        <h3>${escapeHtml(isEn ? "Personal affirmations" : "Autoaffermazioni personalizzate")}</h3>
        <div class="quality-check-list">
          ${[
            isEn ? "I can feel anxiety and still stay free." : "Posso sentire ansia e restare libero.",
            isEn ? "My energy returns when I return to the body." : "La mia energia ritorna quando torno al corpo.",
            isEn ? "I do not need to control everything to be safe." : "Non devo controllare tutto per essere al sicuro.",
            isEn ? "Gentle discipline builds peace." : "La disciplina gentile costruisce pace.",
            isEn ? "Movement is my bridge toward clarity and strength." : "Il movimento è il mio ponte verso lucidità e forza."
          ].map((line, index) => `
            <div class="quality-row pass"><span>${index + 1}</span><div><p>${escapeHtml(line)}</p></div></div>
          `).join("")}
        </div>
      </article>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-gratitude-save>${escapeHtml(isEn ? "Save journal" : "Salva diario")}</button>
      </div>
      ${latest ? `
        <article class="quest-item subtle-card">
          <div class="log-meta-row">
            <strong>${escapeHtml(isEn ? "Latest entry" : "Ultima voce")}</strong>
            <span>${escapeHtml(formatTrackingTime(latest.dateTime))}</span>
          </div>
          <p>${escapeHtml(latest.grateful1)}</p>
          <p>${escapeHtml(latest.didWell)}</p>
        </article>
      ` : ""}
    </article>
  `;
}

function renderAnxietyProgressShell() {
  const isEn = lang() === "en";
  const checkIns = state.anxietySupport.checkInHistory;
  const lastSeven = checkIns.slice(0, 7).reverse();
  const avg = (key) => lastSeven.length ? Math.round(lastSeven.reduce((sum, item) => sum + item[key], 0) / lastSeven.length) : 0;
  const topTriggers = frequentValues(state.anxietySupport.abcEntries.map((entry) => entry.event));
  const topAlternatives = frequentValues(state.anxietySupport.abcEntries.map((entry) => entry.alternative));
  const topActions = frequentValues(state.anxietySupport.microActionHistory.map((entry) => entry.label));
  refs.anxietyProgressShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "Progress" : "Progressi")}</h3>
        <p>${escapeHtml(isEn ? "Do not chase perfection. Look for useful patterns." : "Non cercare perfezione. Cerca pattern utili.")}</p>
      </div>
      <div class="dashboard analytics-summary">
        ${[
          [isEn ? "Resets completed" : "Reset completati", state.anxietySupport.resetHistory.length],
          [isEn ? "ABC entries" : "ABC compilati", state.anxietySupport.abcEntries.length],
          [isEn ? "Average mood" : "Umore medio", avg("mood") ? `${avg("mood")}/10` : "-"],
          [isEn ? "Average anxiety" : "Ansia media", avg("anxiety") ? `${avg("anxiety")}/10` : "-"]
        ].map(([label, value]) => `<div class="metric"><span>${escapeHtml(String(value))}</span><p>${escapeHtml(label)}</p></div>`).join("")}
      </div>
      <div class="analytics-grid">
        <article class="chart-card">
          <h3>${escapeHtml(isEn ? "State over time" : "Stato nel tempo")}</h3>
          <div class="bar-chart">
            ${lastSeven.length ? lastSeven.map((entry) => `
              <div class="chart-row">
                <span class="chart-label">${escapeHtml(entry.dateTime.slice(5, 10))}</span>
                <span class="chart-track"><span class="chart-fill" style="width:${Math.max(8, entry.anxiety * 10)}%"></span></span>
                <span class="chart-value">${escapeHtml(`${entry.mood}/${entry.energy}/${entry.anxiety}`)}</span>
              </div>
            `).join("") : `<p class="status-line">${escapeHtml(isEn ? "Record a few check-ins to see the trend." : "Registra qualche check-in per vedere il trend.")}</p>`}
          </div>
        </article>
        <article class="chart-card">
          <h3>${escapeHtml(isEn ? "Useful patterns" : "Pattern utili")}</h3>
          <div class="quality-check-list">
            <div class="quality-row info"><span>1</span><div><strong>${escapeHtml(isEn ? "Top triggers" : "Trigger più frequenti")}</strong><p>${escapeHtml(topTriggers.map(([value, count]) => `${value} (${count})`).join(" · ") || (isEn ? "No clear trigger yet." : "Nessun trigger chiaro ancora."))}</p></div></div>
            <div class="quality-row pass"><span>2</span><div><strong>${escapeHtml(isEn ? "Most used alternative lines" : "Frasi alternative più usate")}</strong><p>${escapeHtml(topAlternatives.map(([value]) => value).join(" · ") || (isEn ? "No alternative lines saved yet." : "Nessuna frase alternativa salvata ancora."))}</p></div></div>
            <div class="quality-row warn"><span>3</span><div><strong>${escapeHtml(isEn ? "Helpful micro-actions" : "Micro-azioni più efficaci")}</strong><p>${escapeHtml(topActions.map(([value, count]) => `${value} (${count})`).join(" · ") || (isEn ? "No micro-actions recorded yet." : "Nessuna micro-azione registrata ancora."))}</p></div></div>
          </div>
        </article>
      </div>
    </article>
  `;
}

function renderAnxietySettingsShell() {
  const settings = anxietyToolSettings();
  const isEn = lang() === "en";
  refs.anxietySettingsShell.innerHTML = `
    <article class="challenge-board anxiety-tool-card">
      <div>
        <h3>${escapeHtml(isEn ? "Personal settings" : "Personalizzazione")}</h3>
        <p>${escapeHtml(isEn ? "Adjust the tool so it feels closer to your real patterns and strengths." : "Regola il tool in modo che somigli davvero ai tuoi pattern e alle tue risorse.")}</p>
      </div>
      <div class="grid-two">
        <label><span>${escapeHtml(isEn ? "Tool name" : "Nome del tool")}</span><input data-anxiety-setting="toolName" value="${escapeHtml(settings.toolName)}" /></label>
        <label><span>${escapeHtml(isEn ? "Critical window" : "Orario critico")}</span><input data-anxiety-setting="criticalWindow" value="${escapeHtml(settings.criticalWindow)}" /></label>
        <label class="grid-span-two"><span>${escapeHtml(isEn ? "Main triggers" : "Trigger principali")}</span><textarea rows="2" data-anxiety-setting="triggers">${escapeHtml(settings.triggers)}</textarea></label>
        <label class="grid-span-two"><span>${escapeHtml(isEn ? "Preferred routines" : "Routine preferite")}</span><textarea rows="2" data-anxiety-setting="routines">${escapeHtml(settings.routines)}</textarea></label>
        <label><span>${escapeHtml(isEn ? "Sensitive places" : "Luoghi sensibili")}</span><input data-anxiety-setting="sensitivePlaces" value="${escapeHtml(settings.sensitivePlaces)}" /></label>
        <label><span>${escapeHtml(isEn ? "Helpful activities" : "Attività che aiutano")}</span><input data-anxiety-setting="helpfulActivities" value="${escapeHtml(settings.helpfulActivities)}" /></label>
        <label><span>${escapeHtml(isEn ? "Accent theme" : "Colore tema")}</span>
          <select data-anxiety-setting="theme">
            ${[
              ["ember", isEn ? "Ember" : "Brace"],
              ["cobalt", "Cobalt"],
              ["emerald", isEn ? "Emerald" : "Smeraldo"],
              ["violet", "Violet"]
            ].map(([value, label]) => `<option value="${value}" ${settings.theme === value ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}
          </select>
        </label>
        <label><span>${escapeHtml(isEn ? "Display mode" : "Modalità")}</span>
          <select data-anxiety-setting="mode">
            <option value="dark" ${settings.mode === "dark" ? "selected" : ""}>${escapeHtml(isEn ? "Dark" : "Scura")}</option>
            <option value="light" ${settings.mode === "light" ? "selected" : ""}>${escapeHtml(isEn ? "Light" : "Chiara")}</option>
          </select>
        </label>
      </div>
      <div class="inline-actions">
        <button class="primary-button" type="button" data-anxiety-settings-save>${escapeHtml(isEn ? "Save settings" : "Salva impostazioni")}</button>
      </div>
    </article>
  `;
}

function renderPersonalAnxietyModules() {
  applyAnxietyToolTheme();
  renderAnxietyCheckInShell();
  renderAnxietyAdaptiveShell();
  renderAnxietyAbcShell();
  renderAnxietyDistortionShell();
  renderAnxietyDetectiveShell();
  renderAnxietyResetShell();
  renderAnxietyMicroShell();
  renderAnxietyIdentityShell();
  renderAnxietyGratitudeShell();
  renderAnxietyProgressShell();
  renderAnxietySettingsShell();
}

function saveAbcEntry() {
  const draft = normalizeAnxietyAbcDraft(state.anxietySupport.abcDraft);
  if (!draft.event || !draft.thought || !draft.alternative || !draft.action) return;
  state.anxietySupport.abcEntries.unshift(normalizeAnxietyAbcEntry({ ...draft, id: uid("abc"), updatedAt: nowIso() }));
  state.anxietySupport.abcEntries = state.anxietySupport.abcEntries.slice(0, 80);
  state.anxietySupport.abcDraft = normalizeAnxietyAbcDraft({
    dateTime: localDateTimeValue(),
    place: draft.place,
    people: draft.people,
    timeContext: draft.timeContext,
    distortion: draft.distortion
  });
  commitCheckInSnapshot();
  persistAndRender();
}

function applyDistortionToDraft() {
  const distortion = selectedDistortionData();
  state.anxietySupport.abcDraft.alternative = distortion.alternative;
  state.anxietySupport.detectiveNote = distortion.question;
  state.anxietySupport.balancedThought = distortion.alternative;
  refs.anxietyBalancedInput.value = distortion.alternative;
  refs.anxietyThoughtInput.focus();
  persistAndRender();
}

function startAnxietyReset() {
  const tool = state.anxietySupport.resetTool;
  if (!tool.remainingSeconds || tool.remainingSeconds <= 0) tool.remainingSeconds = tool.durationMinutes * 60;
  tool.running = true;
  tool.lastTickAt = nowIso();
  startAnxietyResetLoop();
  void writeDbState(state);
  renderAnxietyResetShell();
}

function pauseAnxietyReset() {
  state.anxietySupport.resetTool.running = false;
  state.anxietySupport.resetTool.lastTickAt = nowIso();
  if (anxietyResetTimerIntervalId) {
    window.clearInterval(anxietyResetTimerIntervalId);
    anxietyResetTimerIntervalId = null;
  }
  void writeDbState(state);
  renderAnxietyResetShell();
}

function resetAnxietyReset() {
  state.anxietySupport.resetTool.running = false;
  state.anxietySupport.resetTool.remainingSeconds = state.anxietySupport.resetTool.durationMinutes * 60;
  state.anxietySupport.resetTool.lastTickAt = nowIso();
  if (anxietyResetTimerIntervalId) {
    window.clearInterval(anxietyResetTimerIntervalId);
    anxietyResetTimerIntervalId = null;
  }
  void writeDbState(state);
  renderAnxietyResetShell();
}

function completeAnxietyReset() {
  const tool = state.anxietySupport.resetTool;
  state.anxietySupport.resetHistory.unshift(normalizeAnxietyResetRecord({
    protocolKey: tool.protocolKey,
    durationMinutes: tool.durationMinutes,
    startIntensity: tool.startIntensity,
    endIntensity: tool.endIntensity,
    completedAt: nowIso()
  }));
  state.anxietySupport.resetHistory = state.anxietySupport.resetHistory.slice(0, 120);
  state.anxietySupport.resetTool.running = false;
  state.anxietySupport.resetTool.remainingSeconds = tool.durationMinutes * 60;
  state.anxietySupport.delayLastTickAt = nowIso();
  commitCheckInSnapshot();
  persistAndRender();
}

function startAnxietyResetLoop() {
  if (anxietyResetTimerIntervalId) window.clearInterval(anxietyResetTimerIntervalId);
  anxietyResetTimerIntervalId = window.setInterval(() => {
    if (!state.anxietySupport.resetTool.running) return;
    state.anxietySupport.resetTool.remainingSeconds = Math.max(0, state.anxietySupport.resetTool.remainingSeconds - 1);
    state.anxietySupport.resetTool.lastTickAt = nowIso();
    if (state.anxietySupport.resetTool.remainingSeconds <= 0) {
      state.anxietySupport.resetTool.running = false;
      window.clearInterval(anxietyResetTimerIntervalId);
      anxietyResetTimerIntervalId = null;
      void writeDbState(state);
      renderAnxietyResetShell();
      return;
    }
    if (state.anxietySupport.resetTool.remainingSeconds % 5 === 0) void writeDbState(state);
    renderAnxietyResetShell();
  }, 1000);
}

function useMicroAction(actionKey) {
  const choice = suggestedMicroActions().find((item) => item.key === actionKey);
  if (!choice) return;
  state.anxietySupport.microActionHistory.unshift(normalizeAnxietyMicroActionRecord({
    key: choice.key,
    label: choice.label,
    reason: choice.reason,
    completedAt: nowIso()
  }));
  state.anxietySupport.microActionHistory = state.anxietySupport.microActionHistory.slice(0, 120);
  state.anxietySupport.nextAction = choice.label;
  state.anxietySupport.checkIn.situation = state.anxietySupport.checkIn.situation || choice.reason;
  persistAndRender();
}

function saveGratitudeEntry() {
  const draft = normalizeGratitudeDraft(state.anxietySupport.gratitudeDraft);
  if (!draft.grateful1 && !draft.didWell && !draft.tomorrow) return;
  state.anxietySupport.gratitudeEntries.unshift(normalizeGratitudeEntry({ ...draft, dateTime: localDateTimeValue() }));
  state.anxietySupport.gratitudeEntries = state.anxietySupport.gratitudeEntries.slice(0, 90);
  state.anxietySupport.gratitudeDraft = normalizeGratitudeDraft({});
  commitCheckInSnapshot();
  persistAndRender();
}

function saveAnxietyToolSettings() {
  state.anxietySupport.personalSettings = normalizePersonalToolSettings(state.anxietySupport.personalSettings);
  persistAndRender();
}

function jumpToAnxietyModule(module) {
  const map = {
    reset: "#anxiety-reset-module",
    abc: "#anxiety-abc-module",
    micro: "#anxiety-micro-module",
    gratitude: "#anxietyGratitudeShell",
    ocd: "#anxiety-ocd-module",
    detective: "#anxietyDetectiveShell",
    progress: "#anxietyProgressShell",
    grounding: "#anxiety-ground-module"
  };
  commitCheckInSnapshot();
  void writeDbState(state);
  const target = $(map[module] || map.reset);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderApplications() {
  const topic = currentTopic();
  refs.applicationList.innerHTML = "";
  if (!topic) {
    refs.challengeText.textContent = t().apply.empty;
    renderApplicationCoach(null);
    return;
  }
  const apps = topicApplications(topic.id);
  if (!apps.length) {
    refs.challengeText.textContent = t().apply.empty;
    renderApplicationCoach(null);
    return;
  }
  const active = state.applications.find((item) => item.id === currentApplicationId) || apps[0];
  currentApplicationId = active.id;
  apps.forEach((app) => {
    const item = document.createElement("article");
    const isActive = app.id === currentApplicationId;
    item.className = `day-card application-card ${app.validation.valid ? "done" : ""} ${isActive ? "active" : ""}`;
    item.innerHTML = `
      <div>
        <h4>${escapeHtml(app.title)} - ${escapeHtml(levelName(app.masteryLevel))}</h4>
        <p>${escapeHtml(app.prompt)}</p>
        <small>${escapeHtml(app.validation.feedback || "")}</small>
      </div>
      <button class="mini-button" ${isActive ? "disabled aria-current=\"true\"" : `data-open-application="${app.id}"`} type="button">${escapeHtml(isActive ? t().apply.activeAction : t().apply.openAction)}</button>
    `;
    refs.applicationList.append(item);
  });
  refs.challengeText.textContent = active.prompt;
  refs.applicationInput.value = active.userResponse || "";
  renderApplicationCoach(active, active.userResponse || "");
}

function chooseApplication(applicationId) {
  currentApplicationId = applicationId;
  renderApplications();
  window.setTimeout(() => {
    refs.challengeText?.scrollIntoView({ behavior: "smooth", block: "center" });
    refs.applicationInput?.focus();
  }, 80);
}

function handleGuideAction(action) {
  const topic = currentTopic();
  if (!topic) return;
  if (action === "focus") {
    showTab("review");
    startStudyTimer();
    window.setTimeout(() => refs.recallInput.focus(), 80);
    return;
  }
  if (action === "recall") {
    showTab("review");
    if (!activeReviewCardId) startReviewSession();
    window.setTimeout(() => refs.recallInput.focus(), 80);
    return;
  }
  if (action === "palace") {
    showTab("planner");
    window.setTimeout(() => {
      refs.memoryPalaceBox.scrollIntoView({ behavior: "smooth", block: "center" });
      refs.memoryPalaceBox.querySelector("[data-palace-room]")?.focus();
    }, 80);
    return;
  }
  if (action === "review") {
    showTab("review");
    if (!activeReviewCardId) startReviewSession();
    else if (!reviewAnswerRevealed) revealAnswer();
    window.setTimeout(() => {
      const firstRating = refs.ratingRow.querySelector("[data-rating]");
      if (reviewAnswerRevealed && firstRating) firstRating.focus();
      else refs.revealBtn.focus();
    }, 80);
    return;
  }
  if (action === "application") {
    showTab("apply");
    if (!currentApplicationId) currentApplicationId = topicApplications(topic.id)[0]?.id || null;
    renderApplications();
    window.setTimeout(() => refs.applicationInput.focus(), 80);
    return;
  }
  if (action === "correction") {
    showTab("planner");
    window.setTimeout(() => {
      const noteField = refs.hourPlanList.querySelector("[data-group-note]") || refs.dayPlanList.querySelector("[data-group-note]");
      noteField?.focus();
      noteField?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }
}

function validateCurrentApplication() {
  const application = state.applications.find((item) => item.id === currentApplicationId) || topicApplications(currentTopic()?.id || "")[0];
  if (!application) return;
  const response = refs.applicationInput.value.trim();
  if (!response) {
    refs.applicationStatus.textContent = t().apply.writeFirst;
    renderApplicationCoach(application, response);
    return;
  }
  const validation = validateApplicationResponse(application, response);
  application.userResponse = response;
  application.validation = validation;
  application.status = validation.valid ? "stabile" : "fragile";
  application.updatedAt = nowIso();
  if (!validation.valid) application.errorHistory.push({ at: nowIso(), type: "application", value: response });
  refs.applicationStatus.textContent = validation.valid ? t().apply.saved : t().apply.failed;
  renderApplicationCoach(application, response);
  const topic = state.topics.find((item) => item.id === application.topicId);
  if (topic) {
    if (validation.valid) touchGuideTracking(topic, "applicationLastAt");
    updateTopicProgress(topic);
  }
  persistAndRender();
}

function validateApplicationResponse(application, response) {
  const report = applicationValidationBreakdown(application, response);
  return {
    valid: report.valid,
    score: report.score,
    feedback: report.feedback
  };
}

function defeatBoss(topicId) {
  const topic = state.topics.find((item) => item.id === topicId);
  if (!topic || !bossUnlocked(topic) || topic.boss.defeated) return;
  const validation = validateBossAnswer(topic.boss.answer || "");
  topic.boss.status = validation.message;
  if (!validation.valid) {
    persistAndRender();
    window.setTimeout(() => {
      refs.finalBossBox?.querySelector(`[data-boss-answer="${topicId}"]`)?.focus();
    }, 120);
    return;
  }
  topic.boss.defeated = true;
  topic.boss.defeatedAt = nowIso();
  topic.boss.status = validation.message;
  topic.studyState.masteryLevel = 5;
  topic.levelProgress = topic.levelProgress.map((level) => ({ ...level, unlocked: true, completed: true }));
  addReward("cosmic-crown");
  updateTopicProgress(topic);
  persistAndRender();
}

function renderAnalytics() {
  const stableCards = state.cards.filter((card) => card.status === "stabile" || card.status === "automatizzato").length;
  const avgResponseMs = state.sessions.length
    ? Math.round(state.sessions.reduce((sum, session) => sum + (session.avgResponseMs || 0), 0) / state.sessions.length)
    : 0;
  const validatedApplications = state.applications.filter((application) => application.validation?.valid).length;
  const due = dueCards().length;
  const retention = averageRetention();
  const topic = currentTopic();
  const topicCardsCount = topic ? topicCards(topic.id).length : 0;
  const topicApps = topic ? topicApplications(topic.id) : [];
  const validTopicApps = topicApps.filter((application) => application.validation.valid).length;
  const adapted = macroSectionAdaptation(topic);
  refs.analyticsSummary.innerHTML = [
    { label: lang() === "en" ? "Active topics" : "Argomenti attivi", value: state.topics.length, body: lang() === "en" ? "Paths currently tracked." : "Percorsi attualmente monitorati." },
    { label: lang() === "en" ? "Stable cards" : "Schede stabili", value: stableCards, body: lang() === "en" ? "Cards already consolidated." : "Schede già consolidate." },
    { label: lang() === "en" ? "Avg response" : "Tempo medio", value: avgResponseMs ? `${Math.round(avgResponseMs / 1000)}s` : "-", body: lang() === "en" ? "Average recall response time." : "Tempo medio di risposta nel richiamo." },
    { label: lang() === "en" ? "Validated applications" : "Applicazioni validate", value: validatedApplications, body: lang() === "en" ? "Applied answers checked positively." : "Risposte applicative controllate positivamente." }
  ].map((item) => `
    <div class="metric">
      <span>${escapeHtml(String(item.value))}</span>
      <p><strong>${escapeHtml(item.label)}</strong><br>${escapeHtml(item.body)}</p>
    </div>
  `).join("");
  renderAnalyticsRows(refs.analyticsGuideList, buildAnalyticsGuideRows(), "info");
  renderAnalyticsRows(refs.analyticsActionList, buildAnalyticsActionRows({
    due,
    retention,
    stableCards,
    avgResponseMs,
    validatedApplications,
    topic,
    topicCardsCount,
    topicAppsCount: topicApps.length,
    validTopicApps
  }));
  refs.analyticsTopicInsight.textContent = topic
    ? adapted?.analytics || (lang() === "en"
      ? `${topic.title} should be checked for retrieval stability, real transfer, and not only familiarity.`
      : `${topic.title} va letto controllando stabilità nel richiamo, trasferimento reale e non solo familiarità.`)
    : t().analytics.noTopicInsight;
  renderBarChart(
    refs.stabilityChart,
    state.domains.map((domain) => ({ label: domain.title, value: domain.masteryLevel, display: `L${domain.masteryLevel}` })),
    t().misc.unknown
  );
  renderBarChart(
    refs.reviewChart,
    last14Days().map((dateKey) => {
      const count = state.sessions
        .filter((session) => session.date === dateKey)
        .reduce((sum, session) => sum + session.events.length, 0);
      return { label: dateKey.slice(5), value: count };
    }),
    t().misc.unknown
  );
  renderBarChart(
    refs.loadChart,
    [
      { label: "24h", value: state.cards.filter((card) => hoursUntil(card.dueAt) <= 24).length },
      { label: "72h", value: state.cards.filter((card) => hoursUntil(card.dueAt) > 24 && hoursUntil(card.dueAt) <= 72).length },
      { label: "7g", value: state.cards.filter((card) => hoursUntil(card.dueAt) > 72 && hoursUntil(card.dueAt) <= 168).length },
      { label: "14g", value: state.cards.filter((card) => hoursUntil(card.dueAt) > 168 && hoursUntil(card.dueAt) <= 336).length },
      { label: "30g", value: state.cards.filter((card) => hoursUntil(card.dueAt) > 336).length }
    ].filter((row) => row.value > 0),
    t().misc.unknown
  );
  renderBarChart(
    refs.coverageChart,
    state.topics.map((topic) => ({
      label: topic.title,
      value: topic.studyState.masteryLevel * 20 + topic.studyState.retentionRate / 5,
      display: `${levelName(topic.studyState.masteryLevel)}`
    })),
    t().misc.unknown
  );
}

function buildAnalyticsGuideRows() {
  if (lang() === "en") {
    return [
      {
        tone: "info",
        label: "Active topics",
        body: "Shows how many learning paths are currently open. Too many active topics usually dilute focus."
      },
      {
        tone: "info",
        label: "Stable cards and memory stability",
        body: "These tell you what is no longer fragile. High stability means the material is likely to hold beyond the next review."
      },
      {
        tone: "info",
        label: "Avg response time",
        body: "This is a fluency signal, not a truth signal. Faster answers help, but only if recall stays correct and usable."
      },
      {
        tone: "info",
        label: "Validated applications and coverage",
        body: "These show whether knowledge is reaching practice. If applications stay low, the topic is still mostly theoretical."
      }
    ];
  }
  return [
    {
      tone: "info",
      label: "Argomenti attivi",
      body: "Indica quanti percorsi stai tenendo aperti. Troppi argomenti attivi insieme tendono a disperdere il focus."
    },
    {
      tone: "info",
      label: "Schede stabili e memoria stabile",
      body: "Ti dicono cosa non è più fragile. Una stabilità alta segnala che il contenuto regge oltre il prossimo ripasso."
    },
    {
      tone: "info",
      label: "Tempo medio di risposta",
      body: "È un segnale di fluidità, non di verità assoluta. Risposte più rapide aiutano solo se restano corrette e utilizzabili."
    },
    {
      tone: "info",
      label: "Applicazioni validate e copertura",
      body: "Misurano se la conoscenza arriva davvero nella pratica. Se le applicazioni restano basse, l'argomento è ancora troppo teorico."
    }
  ];
}

function buildAnalyticsActionRows({ due, retention, stableCards, avgResponseMs, validatedApplications, topic, topicCardsCount, topicAppsCount, validTopicApps }) {
  const rows = [];
  if (!state.cards.length) {
    rows.push({
      tone: "fail",
      label: lang() === "en" ? "Build the first memory base" : "Costruisci la prima base di memoria",
      body: lang() === "en"
        ? "Create 3 to 5 atomic cards from the active topic. Without cards, the data section stays almost empty."
        : "Crea 3-5 schede atomiche dall'argomento attivo. Senza schede, la sezione dati resta quasi vuota.",
      action: { type: "tab", target: "capture", label: lang() === "en" ? "Open Cards" : "Apri Schede" }
    });
  } else if (due > 0) {
    rows.push({
      tone: "fail",
      label: lang() === "en" ? "Close urgent reviews first" : "Chiudi prima i ripassi urgenti",
      body: lang() === "en"
        ? `${due} cards are already due. Clear them before adding too much new material.`
        : `${due} schede sono già in scadenza. Chiudile prima di aggiungere troppo materiale nuovo.`,
      action: { type: "review", target: "due", label: lang() === "en" ? "Open urgent review" : "Apri ripassi urgenti" }
    });
  } else {
    rows.push({
      tone: "pass",
      label: lang() === "en" ? "Urgent load under control" : "Carico urgente sotto controllo",
      body: lang() === "en"
        ? "No urgent cards right now. You can use Study for a full review or move to practice."
        : "Non ci sono schede urgenti adesso. Puoi usare Studio per un ripasso completo o passare alla pratica.",
      action: { type: "review", target: "all", label: lang() === "en" ? "Open full review" : "Apri ripasso completo" }
    });
  }

  if (retention < 40) {
    rows.push({
      tone: "fail",
      label: lang() === "en" ? "Memory stability still fragile" : "Memoria ancora fragile",
      body: lang() === "en"
        ? `Average memory stability is ${retention}%. Shorten prompts, simplify answers, and run a memory-strengthening review.`
        : `La stabilità media della memoria è ${retention}%. Accorcia le domande, semplifica le risposte e usa il rinforzo memoria.`,
      action: { type: "review", target: "weak", label: lang() === "en" ? "Strengthen memory" : "Rinforza memoria" }
    });
  } else if (retention < 70) {
    rows.push({
      tone: "warn",
      label: lang() === "en" ? "Memory stability is improving" : "La memoria sta migliorando",
      body: lang() === "en"
        ? `Average memory stability is ${retention}%. Keep the rhythm stable and prefer retrieval over rereading.`
        : `La stabilità media della memoria è ${retention}%. Mantieni il ritmo stabile e privilegia il richiamo rispetto alla rilettura.`,
      action: { type: "review", target: "due", label: lang() === "en" ? "Continue study" : "Continua lo studio" }
    });
  } else {
    rows.push({
      tone: "pass",
      label: lang() === "en" ? "Memory stability is solid" : "La memoria è stabile",
      body: lang() === "en"
        ? `Average memory stability is ${retention}%. You can shift more energy toward applications and hard cases.`
        : `La stabilità media della memoria è ${retention}%. Puoi spostare più energia su applicazioni e casi più difficili.`,
      action: { type: "tab", target: "apply", label: lang() === "en" ? "Open Practice" : "Apri Pratica" }
    });
  }

  if (avgResponseMs && avgResponseMs > 18000) {
    rows.push({
      tone: "warn",
      label: lang() === "en" ? "Answers are still slow" : "Le risposte sono ancora lente",
      body: lang() === "en"
        ? "Response time is high: split large cards, add a real cue, and train short free recall before rating."
        : "Il tempo di risposta è alto: spezza le schede grandi, aggiungi un cue reale e allena un richiamo libero breve prima della valutazione."
    });
  }

  if (topic) {
    if (topicCardsCount < 3) {
      rows.push({
        tone: "warn",
        label: lang() === "en" ? "The active topic needs more raw material" : "Il tema attivo ha bisogno di più materiale grezzo",
        body: lang() === "en"
          ? `${topic.title} has only ${topicCardsCount} cards. Add a few core prompts before expecting a useful data reading.`
          : `${topic.title} ha solo ${topicCardsCount} schede. Aggiungi alcune domande nucleari prima di aspettarti una lettura dati davvero utile.`,
        action: { type: "tab", target: "capture", label: lang() === "en" ? "Add cards" : "Aggiungi schede" }
      });
    } else if (topicAppsCount && validTopicApps === 0) {
      rows.push({
        tone: "warn",
        label: lang() === "en" ? "Move the active topic into practice" : "Porta il tema attivo nella pratica",
        body: lang() === "en"
          ? `${topic.title} has cards but no validated applications yet. Use one scenario to test real transfer.`
          : `${topic.title} ha schede ma nessuna applicazione validata. Usa almeno uno scenario per testare il trasferimento reale.`,
        action: { type: "tab", target: "apply", label: lang() === "en" ? "Open scenario" : "Apri scenario" }
      });
    } else if (validTopicApps > 0) {
      rows.push({
        tone: "pass",
        label: lang() === "en" ? "The active topic is reaching practice" : "Il tema attivo sta arrivando nella pratica",
        body: lang() === "en"
          ? `${validTopicApps}/${topicAppsCount} application tasks are validated for ${topic.title}.`
          : `${validTopicApps}/${topicAppsCount} prove applicative sono validate per ${topic.title}.`,
        action: { type: "tab", target: "apply", label: lang() === "en" ? "Inspect practice" : "Controlla pratica" }
      });
    }
  }

  if (!validatedApplications && state.cards.length >= 3) {
    rows.push({
      tone: "warn",
      label: lang() === "en" ? "Theory is ahead of transfer" : "La teoria è avanti rispetto al trasferimento",
      body: lang() === "en"
        ? "You have enough cards to remember, but still no validated application. Add one concrete case."
        : "Hai abbastanza schede per ricordare, ma ancora nessuna applicazione validata. Aggiungi un caso concreto.",
      action: { type: "tab", target: "apply", label: lang() === "en" ? "Write a case" : "Scrivi un caso" }
    });
  }

  return rows.slice(0, 4);
}

function renderAnalyticsRows(container, rows, fallbackTone = "info") {
  container.innerHTML = rows.map((row, index) => `
    <div class="quality-row ${escapeHtml(row.tone || fallbackTone)}">
      <span>${escapeHtml(String(index + 1))}</span>
      <div>
        <strong>${escapeHtml(row.label)}</strong>
        <p>${escapeHtml(row.body)}</p>
        ${row.action ? `<div class="inline-actions"><button class="mini-button" type="button" data-analytics-action="${escapeHtml(row.action.type)}" data-analytics-target="${escapeHtml(row.action.target)}">${escapeHtml(row.action.label)}</button></div>` : ""}
      </div>
    </div>
  `).join("");
}

function renderBarChart(container, rows, emptyText) {
  container.innerHTML = "";
  if (!rows.length) {
    container.innerHTML = `<p class="status-line">${escapeHtml(emptyText)}</p>`;
    return;
  }
  const max = Math.max(...rows.map((row) => row.value), 1);
  rows.forEach((row) => {
    const div = document.createElement("div");
    div.className = "chart-row";
    div.innerHTML = `
      <span class="chart-label">${escapeHtml(row.label)}</span>
      <span class="chart-track"><span class="chart-fill" style="width:${Math.max(4, (row.value / max) * 100)}%"></span></span>
      <span class="chart-value">${escapeHtml(String(row.display || row.value))}</span>
    `;
    container.append(div);
  });
}

function last14Days() {
  const dates = [];
  for (let i = 13; i >= 0; i -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().slice(0, 10));
  }
  return dates;
}

function hoursUntil(dateIso) {
  return (new Date(dateIso) - new Date()) / 3600000;
}

function renderStore() {
  const copy = t().store;
  renderStoreList(refs.marketInsightList, copy.market);
  renderStoreList(refs.freeTierList, copy.free);
  renderStoreList(refs.premiumTierList, copy.premium);
  renderStoreList(refs.quickUseList, copy.quick);
  renderStoreList(refs.widgetFeatureList, copy.widget);
  refs.widgetPreviewTopic.textContent = currentTopic()?.title || copy.productTitle;
  refs.widgetPreviewLevel.textContent = `L${overallLevel()}`;
  refs.widgetPreviewTrack.innerHTML = "";
  const progress = currentTopic() ? currentTopic().studyState.masteryLevel : 1;
  for (let i = 1; i <= 5; i += 1) {
    const dot = document.createElement("span");
    dot.className = i < progress ? "done" : i === progress ? "current" : "";
    refs.widgetPreviewTrack.append(dot);
  }
}

function renderStoreList(container, items) {
  container.innerHTML = items.map((item) => `<div class="store-list-item"><span></span><p>${escapeHtml(item)}</p></div>`).join("");
}

function renderDomains() {
  if (!state.domains.length) {
    refs.domainList.innerHTML = `<p class="status-line">${escapeHtml(t().misc.noDomains)}</p>`;
    return;
  }
  const query = refs.searchInput.value.trim().toLowerCase();
  const rows = state.domains.flatMap((domain) => {
    const topics = state.topics.filter((topic) => topic.domainId === domain.id || topic.domainKey === domain.domainKey);
    return topics.map((topic) => ({
      domain,
      topic
    }));
  }).filter((row) => !query || `${row.domain.title} ${row.topic.title}`.toLowerCase().includes(query));
  refs.domainList.innerHTML = rows.length
    ? rows.map((row) => `
        <article class="topic-item dungeon-room">
          <div>
            <span class="tag">${escapeHtml(row.domain.title)}</span>
            <h3>${escapeHtml(row.topic.title)}</h3>
            <p>${escapeHtml(levelName(row.topic.studyState.masteryLevel))} - ${row.topic.studyState.retentionRate}% ${escapeHtml(t().misc.retention.toLowerCase())}</p>
          </div>
          <button class="mini-button" data-open-topic="${row.topic.id}">${escapeHtml(t().misc.open)}</button>
        </article>
      `).join("")
    : `<p class="status-line">${escapeHtml(t().misc.noDomains)}</p>`;
}

function renderLibrary() {
  const query = refs.searchInput.value.trim().toLowerCase();
  const cards = state.cards.filter((card) => {
    const topic = state.topics.find((item) => item.id === card.topicId);
    const haystack = `${card.prompt} ${card.answer} ${topic?.title || ""}`.toLowerCase();
    return !query || haystack.includes(query);
  });
  refs.cardList.innerHTML = cards.length
    ? cards.map((card) => {
        const topic = state.topics.find((item) => item.id === card.topicId);
        return `
          <article class="memory-item">
            <div>
              <span class="tag">${escapeHtml(topic?.title || labelForMacro(topic?.domainKey || "empirical"))}</span>
              <h3>${escapeHtml(card.prompt)}</h3>
              <p>${escapeHtml(card.answer)}</p>
              <small>${escapeHtml(formatDue(card.dueAt))} - ${escapeHtml(card.status)} - ${escapeHtml(levelName(card.masteryLevel))}</small>
            </div>
            <div class="item-actions">
              <button class="mini-button edit" data-edit-card="${card.id}">${escapeHtml(t().library.edit)}</button>
              <button class="mini-button delete" data-delete-card="${card.id}">${escapeHtml(t().library.delete)}</button>
            </div>
          </article>
        `;
      }).join("")
    : `<p class="status-line">${escapeHtml(t().library.empty)}</p>`;
}

function formatDue(dateIso) {
  const hours = Math.ceil(hoursUntil(dateIso));
  if (hours <= 0) return t().misc.today;
  if (hours < 48) return `${hours}h`;
  return `${Math.ceil(hours / 24)}g`;
}

function topicXp(topic) {
  const cards = topicCards(topic.id);
  const apps = topicApplications(topic.id);
  const reviewEvents = topicReviews(topic.id);
  return cards.length * 8 + reviewEvents.length * 12 + apps.filter((app) => app.validation.valid).length * 24 + (topic.boss.defeated ? 100 : 0);
}

function heroMark() {
  return (state.settings.username || "@").trim().charAt(0).toUpperCase() || "@";
}

function capitalize(value) {
  const str = String(value || "");
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function bindEvents() {
  refs.tabs.forEach((tab) => {
    tab.addEventListener("click", () => showTab(tab.dataset.tab));
  });
  refs.tutorialBtn.addEventListener("click", openTutorial);
  refs.tutorialCloseBtn.addEventListener("click", closeTutorial);
  refs.profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    state.settings.username = refs.usernameInput.value.trim().slice(0, 24);
    state.settings.journey = refs.journeyInput.value || "balanced";
    persistAndRender();
  });
  refs.dueMetricBtn.addEventListener("click", () => openReviewShortcut("due"));
  refs.totalMetricBtn.addEventListener("click", () => openReviewShortcut("all"));
  refs.masteryMetricBtn.addEventListener("click", () => openReviewShortcut("weak"));
  refs.dailyResumeBtn.addEventListener("click", () => showTab(currentTopic() ? "planner" : "planner"));
  refs.dailyTodayBtn.addEventListener("click", () => showTab("repetitions"));
  refs.dailyStudyBtn.addEventListener("click", () => {
    if (dueCards().length > 0) openReviewShortcut("due");
    else showTab("review");
  });
  refs.dailyCaptureBtn.addEventListener("click", () => showTab("capture"));
  refs.dailyCalmBtn.addEventListener("click", () => showTab("anxiety"));
  refs.eisenhowerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    saveEisenhowerTask();
    await persistAndRender();
  });
  refs.eisenhowerUseTopBtn?.addEventListener("click", () => {
    const topTask = topEisenhowerTask();
    if (!topTask) return;
    useEisenhowerTask(topTask.id);
  });
  refs.reviewReturnBtn?.addEventListener("click", () => {
    showTab("review");
    window.setTimeout(() => {
      scrollToSelector("#reviewCard");
      const focusTarget = activeReviewCardId ? refs.recallInput : refs.startReviewBtn;
      focusTarget?.focus();
    }, 90);
  });
  refs.planForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = {
      title: refs.topicInput.value.trim(),
      goal: refs.goalInput.value,
      minutes: Number(refs.minutesInput.value),
      days: Number(refs.daysInput.value),
      totalHours: Number(refs.totalHoursInput.value),
      volume: refs.volumeInput.value,
      selectedMacro: refs.domainInput.value
    };
    if (!input.title) return;
    buildTopicFromInput(input, true);
    boardFeedbackMessage = "";
    state.studyTimer.focusMinutes = input.minutes;
    if (!state.studyTimer.running || state.studyTimer.mode === "focus") {
      state.studyTimer.mode = "focus";
      state.studyTimer.remainingSeconds = input.minutes * 60;
    }
    ensureDailyMissions();
    await persistAndRender();
    showTab("planner");
    window.setTimeout(() => {
      refs.planOutput?.classList.remove("hidden");
      scrollToSelector("#planOutput");
      refs.seedCardsBtn?.focus();
    }, 140);
  });
  refs.seedCardsBtn.addEventListener("click", async () => {
    const topic = currentTopic();
    if (!topic) return;
    const existingPrompts = new Set(topicCards(topic.id).map((card) => card.prompt));
    buildStarterCards(topic).forEach((card) => {
      if (!existingPrompts.has(card.prompt)) state.cards.unshift(card);
    });
    persistAndRender();
  });
  refs.seedBoardBtn.addEventListener("click", async () => {
    const topic = currentTopic();
    if (!topic) return;
    seedBoardAnchors(topic);
    boardFeedbackMessage = t().board.seedReady;
    persistAndRender();
  });
  refs.newReasoningBtn.addEventListener("click", advanceReasoningSprint);
  refs.saveReasoningBtn.addEventListener("click", saveReasoningInsight);
  refs.reasoningTopicInput.addEventListener("input", updateReasoningTopic);
  refs.reasoningNoteInput.addEventListener("input", syncReasoningDraft);
  [
    refs.questionInput,
    refs.answerInput,
    refs.contextInput,
    refs.tagInput
  ].forEach((field) => field?.addEventListener("input", renderCardCoach));
  [refs.typeInput, refs.difficultyInput].forEach((field) => field?.addEventListener("change", renderCardCoach));
  refs.applicationInput?.addEventListener("input", () => {
    const topic = currentTopic();
    const application = state.applications.find((item) => item.id === currentApplicationId) || topicApplications(topic?.id || "")[0] || null;
    renderApplicationCoach(application, refs.applicationInput.value);
  });
  refs.diarySaveBtn?.addEventListener("click", saveDiaryEntry);
  refs.diaryResetDraftBtn?.addEventListener("click", resetDiaryDraft);
  refs.diaryTitleInput?.addEventListener("input", () => {
    diaryFeedbackMessage = "";
    syncDiaryDraftField("title", refs.diaryTitleInput.value);
  });
  refs.noteBoardForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const topic = currentTopic();
    if (!topic) return;
    const title = refs.noteTitleInput.value.trim();
    const body = refs.noteBodyInput.value.trim();
    if (!title || !body) return;
    state.boardNotes.unshift(normalizeBoardNote({
      id: uid("board-note"),
      topicId: topic.id,
      domainId: topic.domainId,
      title,
      body,
      kind: refs.noteTypeInput.value || "concept"
    }));
    refs.noteBoardForm.reset();
    refs.noteTypeInput.value = "concept";
    boardFeedbackMessage = t().board.noteSaved;
    persistAndRender();
  });
  refs.connectionForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const topic = currentTopic();
    if (!topic) return;
    const notes = topicBoardNotes(topic.id);
    if (notes.length < 2) {
      window.alert(t().board.needTwoNotes);
      return;
    }
    const fromId = refs.connectionFromInput.value;
    const toId = refs.connectionToInput.value;
    if (!fromId || !toId || fromId === toId) {
      window.alert(t().board.sameNote);
      return;
    }
    const relation = refs.connectionTypeInput.value || "cause";
    const exists = state.boardLinks.some((link) =>
      link.topicId === topic.id &&
      link.relation === relation &&
      ((link.fromId === fromId && link.toId === toId) || (link.fromId === toId && link.toId === fromId))
    );
    if (!exists) {
      state.boardLinks.unshift(normalizeBoardLink({
        id: uid("board-link"),
        topicId: topic.id,
        fromId,
        toId,
        relation
      }));
      boardFeedbackMessage = t().board.linksSaved;
    }
    refs.connectionTypeInput.value = "cause";
    persistAndRender();
  });
  refs.cardForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const topic = currentTopic();
    if (!topic) return;
    const payload = {
      topicId: topic.id,
      domainId: topic.domainId,
      prompt: refs.questionInput.value.trim(),
      answer: refs.answerInput.value.trim(),
      context: refs.contextInput.value.trim(),
      type: refs.typeInput.value,
      difficulty: Number(refs.difficultyInput.value),
      dueAt: nowIso(),
      intervalHours: 0,
      intervalIndex: 0,
      confidence: 2,
      reviewCount: 0,
      lapseCount: 0,
      masteryLevel: Math.min(5, topic.studyState.masteryLevel),
      responseHistory: [],
      sourceLevel: 1
    };
    if (!payload.prompt || !payload.answer) return;
    if (state.editingCardId) {
      const card = state.cards.find((item) => item.id === state.editingCardId);
      if (card) Object.assign(card, payload, { updatedAt: nowIso() });
      state.editingCardId = null;
    } else {
      state.cards.unshift(createCardEntity(payload));
    }
    refs.cardForm.reset();
    persistAndRender();
  });
  refs.startReviewBtn.addEventListener("click", startReviewSession);
  refs.timerPresetInput.addEventListener("change", () => {
    state.studyTimer.focusMinutes = Number(refs.timerPresetInput.value || 25);
    if (!state.studyTimer.running || state.studyTimer.mode === "focus") {
      state.studyTimer.remainingSeconds = timerDurationSeconds("focus");
    }
    persistAndRender();
  });
  refs.timerStartBtn.addEventListener("click", startStudyTimer);
  refs.timerPauseBtn.addEventListener("click", pauseStudyTimer);
  refs.timerResetBtn.addEventListener("click", () => resetStudyTimer("focus"));
  refs.revealBtn.addEventListener("click", revealAnswer);
  refs.ratingRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rating]");
    if (button) rateCard(button.dataset.rating);
  });
  refs.generateDailyBtn.addEventListener("click", generateDailyMissions);
  refs.saveApplicationBtn.addEventListener("click", validateCurrentApplication);
  refs.anxietyModeButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-anxiety-mode]");
    if (!button) return;
    state.anxietySupport.mode = button.dataset.anxietyMode;
    persistAndRender();
  });
  [
    refs.anxietyFactsInput,
    refs.anxietyTriggerInput,
    refs.anxietyThoughtInput,
    refs.anxietyEvidenceForInput,
    refs.anxietyEvidenceAgainstInput,
    refs.anxietyBalancedInput,
    refs.anxietyNextActionInput,
    refs.ocdTriggerInput,
    refs.ocdCompulsionInput,
    refs.ocdUncertaintyInput,
    refs.ocdSafeActionInput
  ].forEach((field) => field.addEventListener("input", syncAnxietySupportFromInputs));
  [refs.anxietyDistressInput, refs.ocdDelayValueInput, refs.ocdDelayUnitInput].forEach((field) => field.addEventListener("change", () => {
    syncAnxietySupportFromInputs();
    renderAnxietySupport();
  }));
  refs.anxietyHabitNoteInput.addEventListener("input", () => {
    state.anxietySupport.habitStatusMessage = "";
    void writeDbState(state);
  });
  [refs.anxietyLogSituationInput, refs.anxietyLogRationalizationInput].forEach((field) => field.addEventListener("input", syncAnxietyLogDraft));
  [refs.anxietyLogDateInput, refs.anxietyLogPerceivedInput, refs.anxietyLogDistortionInput, refs.anxietyLogPostInput].forEach((field) => {
    field.addEventListener("change", syncAnxietyLogDraft);
  });
  refs.groundingPlanBtn.addEventListener("click", buildGroundingOutput);
  refs.ocdPlanBtn.addEventListener("click", buildOcdPlanOutput);
  refs.ocdTimerStartBtn.addEventListener("click", startAnxietyDelayTimer);
  refs.ocdTimerPauseBtn.addEventListener("click", pauseAnxietyDelayTimer);
  refs.ocdTimerResetBtn.addEventListener("click", resetAnxietyDelayTimer);
  refs.anxietyHabitPrevBtn.addEventListener("click", () => shiftAnxietyHabitMonth(-1));
  refs.anxietyHabitNextBtn.addEventListener("click", () => shiftAnxietyHabitMonth(1));
  refs.anxietyHabitDateInput.addEventListener("change", () => openAnxietyHabitDate(refs.anxietyHabitDateInput.value));
  refs.anxietyHabitSaveBtn.addEventListener("click", saveAnxietyHabit);
  refs.anxietyHabitCalendar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-habit-date]");
    if (!button) return;
    openAnxietyHabitDate(button.dataset.habitDate);
  });
  refs.anxietyHabitResultInput.addEventListener("change", () => {
    state.anxietySupport.habitStatusMessage = "";
    void writeDbState(state);
  });
  refs.anxietyLogSaveBtn.addEventListener("click", saveAnxietyRationalization);
  refs.searchInput.addEventListener("input", () => {
    renderDomains();
    renderLibrary();
  });
  refs.exportBtn.addEventListener("click", exportState);
  refs.resetBtn.addEventListener("click", resetState);

  document.addEventListener("change", (event) => {
    const taskBox = event.target.closest("[data-group][data-item-id]");
    if (taskBox) {
      updateTaskState(taskBox.dataset.group, taskBox.dataset.itemId, { done: taskBox.checked });
    }
    const missionBox = event.target.closest("[data-mission-id][data-mission-item]");
    if (missionBox) {
      updateMissionState(missionBox.dataset.missionId, missionBox.dataset.missionItem, { done: missionBox.checked });
    }
  });
  document.addEventListener("input", (event) => {
    const checkInField = event.target.closest("[data-checkin-field]");
    if (checkInField) {
      const key = checkInField.dataset.checkinField;
      const isRange = checkInField.type === "range";
      state.anxietySupport.checkIn[key] = isRange ? Number(checkInField.value || 5) : checkInField.value;
      state.anxietySupport.checkIn.lastUpdatedAt = nowIso();
      if (key === "anxiety") state.anxietySupport.distress = Number(checkInField.value || state.anxietySupport.distress || 6);
      const labelValue = checkInField.closest(".checkin-slider")?.querySelector("strong");
      if (labelValue && isRange) labelValue.textContent = `${checkInField.value}/10`;
      refreshAnxietyAdaptiveUi({ renderMicro: true });
      renderScientificNavigator();
      void writeDbState(state);
      return;
    }
    const abcField = event.target.closest("[data-abc-field]");
    if (abcField) {
      state.anxietySupport.abcDraft[abcField.dataset.abcField] = abcField.value;
      void writeDbState(state);
      return;
    }
    const detectiveNote = event.target.closest("[data-detective-note]");
    if (detectiveNote) {
      state.anxietySupport.detectiveNote = detectiveNote.value;
      void writeDbState(state);
      return;
    }
    const diaryField = event.target.closest("[data-diary-field]");
    if (diaryField) {
      diaryFeedbackMessage = "";
      syncDiaryDraftField(diaryField.dataset.diaryField, diaryField.value);
      return;
    }
    const reasoningStructure = event.target.closest("[data-reasoning-structure]");
    if (reasoningStructure) {
      state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
      state.reasoningWorkspace.structureDraft[reasoningStructure.dataset.reasoningStructure] = reasoningStructure.value;
      void writeDbState(state);
      return;
    }
    const reasoningEcology = event.target.closest("[data-reasoning-ecology]");
    if (reasoningEcology) {
      state.reasoningWorkspace = normalizeReasoningWorkspace(state.reasoningWorkspace);
      state.reasoningWorkspace.ecologyDraft[reasoningEcology.dataset.reasoningEcology] = reasoningEcology.value;
      renderReasoningEcologyCoach();
      renderScientificNavigator();
      void writeDbState(state);
      return;
    }
    const gratitudeField = event.target.closest("[data-gratitude-field]");
    if (gratitudeField) {
      state.anxietySupport.gratitudeDraft[gratitudeField.dataset.gratitudeField] = gratitudeField.value;
      void writeDbState(state);
      return;
    }
    const identityLine = event.target.closest("[data-identity-line]");
    if (identityLine) {
      state.anxietySupport.identityLines[Number(identityLine.dataset.identityLine)] = identityLine.value;
      void writeDbState(state);
      return;
    }
    const toolSetting = event.target.closest("[data-anxiety-setting]");
    if (toolSetting) {
      state.anxietySupport.personalSettings[toolSetting.dataset.anxietySetting] = toolSetting.value;
      if (toolSetting.dataset.anxietySetting === "mode" || toolSetting.dataset.anxietySetting === "theme") {
        renderAnxietySupport();
      } else if (["triggers", "routines", "criticalWindow", "sensitivePlaces", "helpfulActivities"].includes(toolSetting.dataset.anxietySetting)) {
        refreshAnxietyAdaptiveUi({ renderMicro: true, renderReset: toolSetting.dataset.anxietySetting === "helpfulActivities" });
      }
      void writeDbState(state);
      return;
    }
    const note = event.target.closest("[data-group-note][data-item-id]");
    if (note) updateTaskState(note.dataset.groupNote, note.dataset.itemId, { note: note.value });
    const missionNote = event.target.closest("[data-mission-note][data-mission-item]");
    if (missionNote) updateMissionState(missionNote.dataset.missionNote, missionNote.dataset.missionItem, { note: missionNote.value });
    const bossAnswer = event.target.closest("[data-boss-answer]");
    if (bossAnswer) {
      const topic = state.topics.find((item) => item.id === bossAnswer.dataset.bossAnswer);
      if (topic) {
        topic.boss.answer = bossAnswer.value;
        topic.boss.updatedAt = nowIso();
        writeDbState(state);
      }
    }
  });
  document.addEventListener("click", (event) => {
    const tutorialToggle = event.target.closest("#tutorialBtn");
    if (tutorialToggle) {
      openTutorial();
      return;
    }
    const tutorialClose = event.target.closest("#tutorialCloseBtn");
    if (tutorialClose) {
      closeTutorial();
      return;
    }
    const openGuide = event.target.closest("[data-open-guide]");
    if (openGuide) {
      openTutorial();
      return;
    }
    const sectionJump = event.target.closest("[data-section-jump]");
    if (sectionJump) {
      scrollToSelector(sectionJump.dataset.sectionJump);
      return;
    }
    const navigatorReview = event.target.closest("[data-navigator-review]");
    if (navigatorReview) {
      openReviewShortcut(navigatorReview.dataset.navigatorReview);
      if (navigatorReview.dataset.topicSelector) {
        window.setTimeout(() => scrollToSelector(navigatorReview.dataset.topicSelector), 140);
      }
      return;
    }
    const navigatorTab = event.target.closest("[data-navigator-tab][data-topic-selector]");
    if (navigatorTab) {
      openTabSection(navigatorTab.dataset.navigatorTab, navigatorTab.dataset.topicSelector);
      return;
    }
    const topicJump = event.target.closest("[data-topic-jump][data-topic-selector]");
    if (topicJump) {
      openTabSection(topicJump.dataset.topicJump, topicJump.dataset.topicSelector);
      return;
    }
    const matrixUse = event.target.closest("[data-eisenhower-use]");
    if (matrixUse) {
      useEisenhowerTask(matrixUse.dataset.eisenhowerUse);
      return;
    }
    const matrixDone = event.target.closest("[data-eisenhower-done]");
    if (matrixDone) {
      toggleEisenhowerTask(matrixDone.dataset.eisenhowerDone);
      persistAndRender();
      return;
    }
    const matrixDelete = event.target.closest("[data-eisenhower-delete]");
    if (matrixDelete) {
      deleteEisenhowerTask(matrixDelete.dataset.eisenhowerDelete);
      persistAndRender();
      return;
    }
    const masteryStep = event.target.closest("[data-mastery-step]");
    if (masteryStep) {
      openMasteryStep(masteryStep.dataset.masteryStep);
      return;
    }
    const anxietyCta = event.target.closest("[data-anxiety-cta]");
    if (anxietyCta) {
      if (anxietyCta.dataset.anxietyCta === "reset") state.anxietySupport.resetTool.startIntensity = currentCheckIn().anxiety;
      jumpToAnxietyModule(anxietyCta.dataset.anxietyCta);
      return;
    }
    const abcExample = event.target.closest("[data-abc-example]");
    if (abcExample) {
      const example = anxietyAbcExamples().find((item) => item.key === abcExample.dataset.abcExample);
      if (!example) return;
      state.anxietySupport.abcDraft = normalizeAnxietyAbcDraft({
        dateTime: localDateTimeValue(),
        event: example.event,
        place: example.place,
        people: example.people,
        timeContext: example.timeContext,
        thought: example.thought,
        bodyEmotion: example.bodyEmotion,
        alternative: example.alternative,
        action: example.action,
        distortion: "intoleranceUncertainty"
      });
      persistAndRender();
      return;
    }
    const saveAbc = event.target.closest("[data-abc-save]");
    if (saveAbc) {
      saveAbcEntry();
      return;
    }
    const distortionKey = event.target.closest("[data-distortion-key]");
    if (distortionKey) {
      state.anxietySupport.selectedDistortionKey = distortionKey.dataset.distortionKey;
      state.anxietySupport.abcDraft.distortion = distortionKey.dataset.distortionKey;
      renderAnxietyDistortionShell();
      void writeDbState(state);
      return;
    }
    const distortionApply = event.target.closest("[data-distortion-apply]");
    if (distortionApply) {
      applyDistortionToDraft();
      return;
    }
    const detectiveApply = event.target.closest("[data-detective-apply]");
    if (detectiveApply) {
      state.anxietySupport.abcDraft.alternative = state.anxietySupport.detectiveNote || state.anxietySupport.abcDraft.alternative;
      state.anxietySupport.balancedThought = state.anxietySupport.detectiveNote || state.anxietySupport.balancedThought;
      persistAndRender();
      return;
    }
    const resetProtocol = event.target.closest("[data-reset-protocol]");
    if (resetProtocol) {
      state.anxietySupport.resetTool.protocolKey = resetProtocol.dataset.resetProtocol;
      state.anxietySupport.resetTool.remainingSeconds = state.anxietySupport.resetTool.durationMinutes * 60;
      renderAnxietyResetShell();
      void writeDbState(state);
      return;
    }
    const resetDuration = event.target.closest("[data-reset-duration]");
    if (resetDuration) {
      state.anxietySupport.resetTool.durationMinutes = Number(resetDuration.dataset.resetDuration || 5);
      state.anxietySupport.resetTool.remainingSeconds = state.anxietySupport.resetTool.durationMinutes * 60;
      renderAnxietyResetShell();
      void writeDbState(state);
      return;
    }
    const resetControl = event.target.closest("[data-reset-control]");
    if (resetControl) {
      if (resetControl.dataset.resetControl === "start") startAnxietyReset();
      if (resetControl.dataset.resetControl === "pause") pauseAnxietyReset();
      if (resetControl.dataset.resetControl === "reset") resetAnxietyReset();
      return;
    }
    const resetSave = event.target.closest("[data-reset-save]");
    if (resetSave) {
      completeAnxietyReset();
      return;
    }
    const microAction = event.target.closest("[data-micro-action]");
    if (microAction) {
      useMicroAction(microAction.dataset.microAction);
      return;
    }
    const identitySave = event.target.closest("[data-identity-save]");
    if (identitySave) {
      state.anxietySupport.identityLines = normalizeIdentityLines(state.anxietySupport.identityLines);
      persistAndRender();
      return;
    }
    const gratitudeSave = event.target.closest("[data-gratitude-save]");
    if (gratitudeSave) {
      saveGratitudeEntry();
      return;
    }
    const settingsSave = event.target.closest("[data-anxiety-settings-save]");
    if (settingsSave) {
      saveAnxietyToolSettings();
      return;
    }
    const analyticsAction = event.target.closest("[data-analytics-action][data-analytics-target]");
    if (analyticsAction) {
      if (analyticsAction.dataset.analyticsAction === "review") openReviewShortcut(analyticsAction.dataset.analyticsTarget);
      if (analyticsAction.dataset.analyticsAction === "tab") showTab(analyticsAction.dataset.analyticsTarget);
      return;
    }
    const alternative = event.target.closest("[data-anxiety-alternative]");
    if (alternative) {
      useAnxietyAlternative(alternative.dataset.anxietyAlternative);
      return;
    }
    const reasoningOpen = event.target.closest("[data-reasoning-open]");
    if (reasoningOpen) {
      openReasoningInsight(reasoningOpen.dataset.reasoningOpen);
      return;
    }
    const reasoningDelete = event.target.closest("[data-reasoning-delete]");
    if (reasoningDelete) {
      deleteReasoningInsight(reasoningDelete.dataset.reasoningDelete);
      return;
    }
    const guideAction = event.target.closest("[data-guide-action]");
    if (guideAction) {
      handleGuideAction(guideAction.dataset.guideAction);
      return;
    }
    const palaceRoom = event.target.closest("[data-palace-room]");
    if (palaceRoom) {
      const topic = currentTopic();
      if (topic) {
        topic.memoryPalace = normalizeMemoryPalace(topic.memoryPalace, topic.title, topic.domainKey, topic);
        topic.memoryPalace.activeRoomIndex = Number(palaceRoom.dataset.palaceRoom || 0);
        const roomId = topic.memoryPalace.rooms[topic.memoryPalace.activeRoomIndex]?.id;
        if (roomId && !topic.memoryPalace.visitedRoomIds.includes(roomId)) topic.memoryPalace.visitedRoomIds.push(roomId);
        touchGuideTracking(topic, "palaceLastAt");
        persistAndRender();
      }
      return;
    }
    const palaceBuild = event.target.closest("[data-palace-build]");
    if (palaceBuild) {
      const topic = currentTopic();
      const description = refs.memoryPalaceBox.querySelector("[data-palace-description]")?.value.trim() || "";
      if (!topic) return;
      topic.memoryPalace = normalizeMemoryPalace(buildMemoryPalace(topic.title, topic.domainKey, {
        ...topic,
        goal: topic.objective,
        memoryPalaceDescription: description
      }), topic.title, topic.domainKey, topic);
      persistAndRender();
      return;
    }
    const openTopic = event.target.closest("[data-open-topic]");
    if (openTopic) {
      state.activeTopicId = openTopic.dataset.openTopic;
      boardFeedbackMessage = "";
      ensureDailyMissions();
      void persistAndRender().then(() => {
        showTab("planner");
        window.setTimeout(() => scrollToSelector("#planOutput"), 140);
      });
      return;
    }
    const boardAction = event.target.closest("[data-board-action]");
    if (boardAction) {
      if (boardAction.dataset.boardAction === "seed") {
        const topic = currentTopic();
        if (!topic) {
          showTab("planner");
          return;
        }
        seedBoardAnchors(topic);
        boardFeedbackMessage = t().board.seedReady;
        persistAndRender();
      }
      if (boardAction.dataset.boardAction === "focus-note") {
        refs.noteTitleInput?.focus();
        refs.noteTitleInput?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    const openApp = event.target.closest("[data-open-application]");
    if (openApp) {
      chooseApplication(openApp.dataset.openApplication);
      showTab("apply");
    }
    const openDiary = event.target.closest("[data-open-diary-entry]");
    if (openDiary) openDiaryEntry(openDiary.dataset.openDiaryEntry);
    const deleteDiary = event.target.closest("[data-delete-diary-entry]");
    if (deleteDiary) deleteDiaryEntry(deleteDiary.dataset.deleteDiaryEntry);
    const editCard = event.target.closest("[data-edit-card]");
    if (editCard) editCardById(editCard.dataset.editCard);
    const deleteCard = event.target.closest("[data-delete-card]");
    if (deleteCard) removeCard(deleteCard.dataset.deleteCard);
    const deleteBoardNote = event.target.closest("[data-delete-board-note]");
    if (deleteBoardNote) removeBoardNote(deleteBoardNote.dataset.deleteBoardNote);
    const deleteBoardLink = event.target.closest("[data-delete-board-link]");
    if (deleteBoardLink) removeBoardLink(deleteBoardLink.dataset.deleteBoardLink);
    const boss = event.target.closest("[data-boss-defeat]");
    if (boss) defeatBoss(boss.dataset.bossDefeat);
  });
  document.addEventListener("change", (event) => {
    const resetIntensity = event.target.closest("[data-reset-intensity]");
    if (resetIntensity) {
      const field = resetIntensity.dataset.resetIntensity;
      const value = Number(resetIntensity.value || 5);
      if (field === "start") state.anxietySupport.resetTool.startIntensity = value;
      if (field === "end") state.anxietySupport.resetTool.endIntensity = value;
      void writeDbState(state);
      return;
    }
    const checkInField = event.target.closest("[data-checkin-field]");
    if (checkInField) {
      renderPersonalAnxietyModules();
      return;
    }
  });
}

function updateTaskState(group, itemId, patch) {
  const topic = currentTopic();
  if (!topic) return;
  const map = { hour: topic.hourPlan, day: topic.dayPlan };
  const list = map[group];
  if (!list) return;
  const item = list.find((entry) => entry.id === itemId);
  if (!item) return;
  const hadNote = Boolean((item.note || "").trim());
  Object.assign(item, patch);
  if (patch.done) item.updatedAt = nowIso();
  if (Object.prototype.hasOwnProperty.call(patch, "note") && String(patch.note || "").trim() && !hadNote) {
    touchGuideTracking(topic, "correctionLastAt");
  }
  persistAndRender();
}

function updateMissionState(missionId, itemId, patch) {
  const mission = state.dailyMissions.find((item) => item.id === missionId);
  const item = mission?.items.find((entry) => entry.id === itemId);
  if (!item) return;
  const wasDone = item.done;
  const hadNote = Boolean((item.note || "").trim());
  Object.assign(item, patch);
  if (patch.done && !wasDone && !item.rewarded) {
    addReward(item.rewardId);
    item.rewarded = true;
  }
  if (Object.prototype.hasOwnProperty.call(patch, "note") && String(patch.note || "").trim() && !hadNote) {
    const topic = state.topics.find((entry) => entry.id === mission.topicId);
    if (topic) touchGuideTracking(topic, "correctionLastAt");
  }
  persistAndRender();
}

function editCardById(cardId) {
  const card = state.cards.find((item) => item.id === cardId);
  if (!card) return;
  state.editingCardId = cardId;
  refs.questionInput.value = card.prompt;
  refs.answerInput.value = card.answer;
  refs.contextInput.value = card.context;
  refs.tagInput.value = currentTopic()?.title || "";
  refs.typeInput.value = card.type;
  refs.difficultyInput.value = String(card.difficulty);
  persistAndRender();
  showTab("capture");
}

function removeCard(cardId) {
  if (!window.confirm(t().misc.confirmDeleteCard)) return;
  state.cards = state.cards.filter((card) => card.id !== cardId);
  persistAndRender();
}

function removeBoardNote(noteId) {
  state.boardNotes = state.boardNotes.filter((note) => note.id !== noteId);
  state.boardLinks = state.boardLinks.filter((link) => link.fromId !== noteId && link.toId !== noteId);
  boardFeedbackMessage = t().board.noteDeleted;
  persistAndRender();
}

function removeBoardLink(linkId) {
  state.boardLinks = state.boardLinks.filter((link) => link.id !== linkId);
  boardFeedbackMessage = t().board.linkDeleted;
  persistAndRender();
}

async function exportState() {
  const fileName = `atlas-recall-${todayKey()}.json`;
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  try {
    if ("showSaveFilePicker" in window) {
      const handle = await window.showSaveFilePicker({
        suggestedName: fileName,
        types: [{ description: "JSON", accept: { "application/json": [".json"] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return;
    }
  } catch (error) {
    if (error?.name === "AbortError") return;
  }
  try {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    document.body.append(anchor);
    anchor.click();
    window.setTimeout(() => {
      anchor.remove();
      URL.revokeObjectURL(url);
    }, 120);
  } catch {
    window.alert(lang() === "en"
      ? "Export could not be completed in this browser."
      : "Impossibile completare l'esportazione in questo browser.");
  }
}

async function importState(event) {
  const file = event.target.files[0];
  if (!file) return;
  const textValue = await file.text();
  try {
    if (timerIntervalId) {
      window.clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
    if (anxietyTimerIntervalId) {
      window.clearInterval(anxietyTimerIntervalId);
      anxietyTimerIntervalId = null;
    }
    if (anxietyResetTimerIntervalId) {
      window.clearInterval(anxietyResetTimerIntervalId);
      anxietyResetTimerIntervalId = null;
    }
    state = normalizeState(JSON.parse(textValue));
    hydrateTimerState();
    hydrateAnxietyTimerState();
    hydrateAnxietyResetState();
    await writeDbState(state);
    ensureDailyMissions();
    renderAll();
  } catch {
    window.alert(t().misc.invalidImport);
  }
  event.target.value = "";
}

async function resetState() {
  if (!window.confirm(t().misc.confirmReset)) return;
  if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  if (anxietyTimerIntervalId) {
    window.clearInterval(anxietyTimerIntervalId);
    anxietyTimerIntervalId = null;
  }
  if (anxietyResetTimerIntervalId) {
    window.clearInterval(anxietyResetTimerIntervalId);
    anxietyResetTimerIntervalId = null;
  }
  state = safeClone(DEFAULT_STATE);
  await writeDbState(state);
  reviewQueue = [];
  activeReviewCardId = null;
  currentApplicationId = null;
  reviewAnswerRevealed = false;
  reviewReturnContext = null;
  lastReviewDebrief = "";
  boardFeedbackMessage = "";
  diaryFeedbackMessage = "";
  renderAll();
}

function showTab(tabName) {
  const previousTab = activeWorkspaceTab;
  if (previousTab === "review" && tabName !== "review") {
    reviewReturnContext = {
      from: "review",
      to: tabName,
      startedAt: nowIso()
    };
  } else if (tabName === "review") {
    reviewReturnContext = null;
  }
  activeWorkspaceTab = tabName;
  refs.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabName));
  refs.tabs.forEach((tab) => {
    if (tab.dataset.tab === tabName) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  refs.panels.forEach((panel) => panel.classList.toggle("active", panel.id === tabName));
  renderWorkspaceGuide();
  renderReviewReturnBar();
  renderSectionRail();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function persistAndRender() {
  state = normalizeState(state);
  try {
    await writeDbState(state);
  } catch (error) {
    console.warn("Persistenza locale non disponibile, continuo con il render.", error);
  }
  renderAll();
  if (state.studyTimer.running && !timerIntervalId) startTimerLoop();
  if (state.anxietySupport.delayRunning && !anxietyTimerIntervalId) startAnxietyTimerLoop();
  if (state.anxietySupport.resetTool.running && !anxietyResetTimerIntervalId) startAnxietyResetLoop();
}

function updateWidgetState() {
  const topic = currentTopic();
  const widgetState = {
    topic: topic?.title || t().appTitle,
    level: overallLevel(),
    progress: topic?.studyState.masteryLevel || 1,
    total: 5,
    nextQuest: nextWidgetMission(),
    dueCards: dueCards().length,
    username: state.settings.username || "",
    journey: state.settings.journey || "balanced",
    updatedAt: nowIso()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(widgetState));
  if (window.MemoryDungeonAndroid?.syncWidgetState) {
    window.MemoryDungeonAndroid.syncWidgetState(JSON.stringify(widgetState));
  }
}

function nextWidgetMission() {
  const mission = state.dailyMissions.find((item) => item.date === todayKey() && item.topicId === currentTopic()?.id);
  return mission?.items.find((item) => !item.done)?.prompt || t().store.widgetQuest;
}
