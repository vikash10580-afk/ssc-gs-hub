import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, BookOpen, Info, Sun, Moon, Wifi, Battery, 
  Smartphone, Award, ExternalLink, RefreshCw, Star, Play, Search, GraduationCap, Sparkles, Zap
} from "lucide-react";

// Components
import SplashScreen from "./components/SplashScreen";
import OnboardingScreen from "./components/OnboardingScreen";
import HomeScreen from "./components/HomeScreen";
import VocabularyTab from "./components/VocabularyTab";
import PhrasalVerbsTab from "./components/PhrasalVerbsTab";
import { HomonymsTab } from "./components/HomonymsTab";
import AboutTab from "./components/AboutTab";
import SearchBottomSheet from "./components/SearchBottomSheet";

// Data & Types
import { QUESTIONS } from "./data/questions";
import { QUESTIONS_A } from "./data/questionsA";
import { QUESTIONS_C } from "./data/questionsC";
import { QUESTIONS_D } from "./data/questionsD";
import { QUESTIONS_E } from "./data/questionsE";
import { TestStats } from "./types";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "vocabulary" | "about" | "phrasal" | "homonyms">("home");
  const [activeLetter, setActiveLetter] = useState<"A" | "B" | "C" | "D" | "E">("B");
  const [darkMode, setDarkMode] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Synchronized bookmark/starred state
  const [bookmarkedWords, setBookmarkedWords] = useState<string[]>(() => {
    const saved = localStorage.getItem("vocab_bookmarks");
    return saved ? JSON.parse(saved) : [];
  });

  const handleToggleBookmark = (word: string) => {
    setBookmarkedWords((prev) => {
      const next = prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word];
      localStorage.setItem("vocab_bookmarks", JSON.stringify(next));
      return next;
    });
  };

  // Initialize A statistics
  const [aStats, setAStats] = useState<TestStats>(() => {
    const saved = localStorage.getItem("ssc_vocab_hub_stats_A");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers && parsed.answers.length === QUESTIONS_A.length) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to load saved A stats", e);
      }
    }
    return {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS_A.length).fill(null),
    };
  });

  // Initialize B statistics
  const [bStats, setBStats] = useState<TestStats>(() => {
    const saved = localStorage.getItem("ssc_vocab_hub_stats");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers && parsed.answers.length === QUESTIONS.length) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to load saved B stats", e);
      }
    }
    return {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS.length).fill(null),
    };
  });

  // Initialize C statistics
  const [cStats, setCStats] = useState<TestStats>(() => {
    const saved = localStorage.getItem("ssc_vocab_hub_stats_C");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers && parsed.answers.length === QUESTIONS_C.length) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to load saved C stats", e);
      }
    }
    return {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS_C.length).fill(null),
    };
  });

  // Initialize D statistics
  const [dStats, setDStats] = useState<TestStats>(() => {
    const saved = localStorage.getItem("ssc_vocab_hub_stats_D");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers && parsed.answers.length === QUESTIONS_D.length) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to load saved D stats", e);
      }
    }
    return {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS_D.length).fill(null),
    };
  });

  // Initialize E statistics
  const [eStats, setEStats] = useState<TestStats>(() => {
    const saved = localStorage.getItem("ssc_vocab_hub_stats_E");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers && parsed.answers.length === QUESTIONS_E.length) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to load saved E stats", e);
      }
    }
    return {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS_E.length).fill(null),
    };
  });

  // Keep time updated in status bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 30000); // update every 30s
    return () => clearInterval(interval);
  }, []);

  // Sync stats to localStorage when changed
  const handleUpdateStats = (letter: "A" | "B" | "C" | "D" | "E", newStats: TestStats) => {
    if (letter === "A") {
      setAStats(newStats);
      localStorage.setItem("ssc_vocab_hub_stats_A", JSON.stringify(newStats));
    } else if (letter === "B") {
      setBStats(newStats);
      localStorage.setItem("ssc_vocab_hub_stats", JSON.stringify(newStats));
    } else if (letter === "C") {
      setCStats(newStats);
      localStorage.setItem("ssc_vocab_hub_stats_C", JSON.stringify(newStats));
    } else if (letter === "D") {
      setDStats(newStats);
      localStorage.setItem("ssc_vocab_hub_stats_D", JSON.stringify(newStats));
    } else {
      setEStats(newStats);
      localStorage.setItem("ssc_vocab_hub_stats_E", JSON.stringify(newStats));
    }
  };

  // Navigates directly to A, B, C, D or E Vocabulary tab
  const handleSelectLetter = (letter: string) => {
    if (letter === "A" || letter === "B" || letter === "C" || letter === "D" || letter === "E") {
      setActiveLetter(letter as "A" | "B" | "C" | "D" | "E");
      setActiveTab("vocabulary");
    }
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem("ssc_vocab_onboarded");
    setShowOnboarding(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-[#05070f] text-[#f1f5f9]" : "bg-slate-100 text-slate-800"
    } flex flex-col md:flex-row items-center justify-center p-0 md:p-6 lg:p-8 font-sans antialiased overflow-x-hidden relative z-10`}>
      
      {/* Frosted Glass Ambient Blur Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[5%] w-[45%] h-[45%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[35%] right-[-10%] w-[50%] h-[50%] bg-blue-500/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[25%] w-[35%] h-[35%] bg-indigo-500/6 rounded-full blur-[130px]" />
      </div>

      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen 
            key="splash" 
            onComplete={() => {
              const onboarded = localStorage.getItem("ssc_vocab_onboarded");
              setShowSplash(false);
              if (onboarded !== "true") {
                setShowOnboarding(true);
              }
            }} 
          />
        ) : showOnboarding ? (
          <motion.div
            key="onboarding-frame"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`w-full max-w-[410px] aspect-[9/19] max-h-[840px] md:rounded-[40px] md:border-8 md:shadow-2xl overflow-hidden relative flex flex-col ${
              darkMode 
                ? "md:bg-white/5 md:backdrop-blur-2xl md:border-white/10 md:shadow-indigo-950/40" 
                : "md:bg-white/50 md:backdrop-blur-2xl md:border-slate-300/60 md:shadow-slate-400/30"
            }`}
          >
            <OnboardingScreen 
              darkMode={darkMode} 
              onComplete={() => setShowOnboarding(false)} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="app-main"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-6xl flex flex-col md:flex-row gap-8 items-center justify-center z-10"
          >
            {/* Left Panel: Desktop Showcase with branding and details (visible only on md/lg screens) */}
            <div className="hidden md:flex flex-col max-w-md space-y-6 shrink-0 text-left">
              <div className="space-y-3">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold font-mono ${
                  darkMode 
                    ? "bg-blue-500/10 border-blue-500/20 text-blue-400" 
                    : "bg-blue-50 border-blue-100 text-blue-600"
                }`}>
                  <Award className="w-3.5 h-3.5" />
                  <span>MATERIAL 3 DESIGN EDITION</span>
                </div>
                <h1 className="font-display text-4xl font-black tracking-tight bg-gradient-to-r from-blue-500 via-indigo-500 to-indigo-400 bg-clip-text text-transparent">
                  SSC VOCAB HUB
                </h1>
                <p className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-600"} leading-relaxed`}>
                  A premium, high-fidelity practice simulator built strictly on Material Design 3 guidelines for SSC CGL, CHSL, and MTS vocabulary mastery. Practice actual PYQs under beautiful light or dark mode themes.
                </p>
              </div>

              {/* Progress metrics widget */}
              <div className={`border p-4.5 rounded-3xl shadow-lg ${
                darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
              }`}>
                <h4 className="text-xs font-mono font-bold text-blue-500 uppercase tracking-wider mb-2.5">
                  Unified Study Status
                </h4>
                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Syllabus Progress:</span>
                    <strong className={darkMode ? "text-slate-200" : "text-slate-700"}>
                      {bStats.attempted + aStats.attempted + cStats.attempted + dStats.attempted + eStats.attempted} / 663 Words
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Latest Performance:</span>
                    <strong className="text-blue-500 font-mono text-sm block">
                      {((aStats.score + bStats.score + cStats.score + dStats.score + eStats.score)).toFixed(1)} pts
                    </strong>
                  </div>
                </div>
              </div>

              {/* EAS Android simulator message */}
              <div className={`border p-4.5 rounded-3xl shadow-lg flex items-start gap-3.5 ${
                darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
              }`}>
                <div className={`p-2 rounded-2xl shrink-0 ${
                  darkMode ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                }`}>
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-bold ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>Expo React Native Mapping</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Components and data modules are cleanly structured and 100% prepared for compiling as a standalone native Android APK using Expo EAS Build.
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-500 font-mono">
                Press <kbd className={`border px-1.5 py-0.5 rounded ${
                  darkMode ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-600"
                }`}>CTRL+D</kbd> to bookmark for lightning-fast offline revision.
              </div>
            </div>

            {/* Right/Center Panel: Immersive Android Device simulator frame with beautiful glass border */}
            <div className={`w-full max-w-[410px] aspect-[9/19] max-h-[840px] md:rounded-[40px] md:border-8 md:shadow-2xl overflow-hidden relative flex flex-col ${
              darkMode 
                ? "md:bg-white/5 md:backdrop-blur-2xl md:border-white/10 md:shadow-indigo-950/40" 
                : "md:bg-white/50 md:backdrop-blur-2xl md:border-slate-300/60 md:shadow-slate-400/30"
            }`}>
              
              {/* Device Notch & Status Bar (Simulating actual native phone status bar) */}
              <div className={`px-5 pt-3.5 pb-1.5 flex items-center justify-between shrink-0 font-mono text-[10px] select-none z-20 ${
                darkMode ? "bg-slate-950/40 text-slate-400" : "bg-slate-200/50 text-slate-600"
              }`}>
                {/* Simulated Time */}
                <span className="font-bold tracking-tight">{currentTime || "10:30 AM"}</span>
                
                {/* Status bar icons */}
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 font-bold text-blue-500 scale-95 uppercase tracking-wider">5G</span>
                  <Wifi className="w-3.5 h-3.5" />
                  <Battery className="w-3.5 h-3.5" />
                  <span className="font-bold text-[9px]">100%</span>
                </div>
              </div>

              {/* App Shell Viewport */}
              <div className={`flex-1 flex flex-col overflow-hidden relative z-10 ${
                darkMode ? "bg-transparent" : "bg-white/60"
              }`}>
                
                {/* Header Actions inside Simulated Viewport */}
                <div className={`px-4 py-2.5 border-b flex items-center justify-between shrink-0 z-20 ${
                  darkMode ? "bg-white/5 border-white/10" : "bg-white/80 border-slate-200/80 shadow-xs"
                } backdrop-blur-md`}>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-md shadow-blue-500/50" />
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400">Offline Caching Sync</span>
                  </div>

                  {/* Dark Mode toggle */}
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`p-1.5 rounded-xl border transition-all ${
                      darkMode 
                        ? "bg-white/5 border-white/10 text-amber-400 hover:text-amber-300 hover:bg-white/10" 
                        : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200"
                    }`}
                    title="Toggle simulated UI Mode"
                  >
                    {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Simulated Main Tab Screens */}
                <div className="flex-1 flex flex-col overflow-hidden relative z-10">
                  <AnimatePresence mode="wait">
                    {activeTab === "home" && (
                      <motion.div
                        key="tab-home"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col overflow-hidden"
                      >
                        <HomeScreen 
                          onSelectLetter={handleSelectLetter} 
                          onSelectPhrasalTab={() => setActiveTab("phrasal")}
                          onSelectHomonymsTab={() => setActiveTab("homonyms")}
                          aStats={aStats}
                          bStats={bStats}
                          cStats={cStats}
                          dStats={dStats}
                          eStats={eStats}
                          darkMode={darkMode}
                          bookmarkedCount={bookmarkedWords.length}
                        />
                      </motion.div>
                    )}

                    {activeTab === "vocabulary" && (
                      <motion.div
                        key="tab-vocab"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col overflow-hidden"
                      >
                        <VocabularyTab 
                          letter={activeLetter}
                          stats={
                            activeLetter === "A" ? aStats :
                            activeLetter === "B" ? bStats :
                            activeLetter === "C" ? cStats :
                            activeLetter === "D" ? dStats : eStats
                          }
                          onUpdateStats={(newStats) => handleUpdateStats(activeLetter, newStats)}
                          bookmarkedWords={bookmarkedWords}
                          onToggleBookmark={handleToggleBookmark}
                          darkMode={darkMode}
                        />
                      </motion.div>
                    )}

                    {activeTab === "phrasal" && (
                      <motion.div
                        key="tab-phrasal"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col overflow-hidden"
                      >
                        <PhrasalVerbsTab darkMode={darkMode} />
                      </motion.div>
                    )}

                    {activeTab === "homonyms" && (
                      <motion.div
                        key="tab-homonyms"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col overflow-hidden"
                      >
                        <HomonymsTab 
                          darkMode={darkMode}
                          bookmarkedWords={bookmarkedWords}
                          onToggleBookmark={handleToggleBookmark}
                        />
                      </motion.div>
                    )}

                    {activeTab === "about" && (
                      <motion.div
                        key="tab-about"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col overflow-hidden"
                      >
                        <AboutTab 
                          aStats={aStats}
                          bStats={bStats} 
                          cStats={cStats} 
                          dStats={dStats}
                          eStats={eStats}
                          totalAWords={QUESTIONS_A.length}
                          totalBWords={QUESTIONS.length} 
                          totalCWords={QUESTIONS_C.length} 
                          totalDWords={QUESTIONS_D.length}
                          totalEWords={QUESTIONS_E.length}
                          darkMode={darkMode}
                          onResetOnboarding={handleResetOnboarding}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Material 3 Floating Action Button (FAB) for global search */}
                {activeTab !== "about" && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setIsSearchOpen(true)}
                    className="absolute bottom-20 right-5 z-30 w-14 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 border border-blue-500/20 active:scale-95 transition-all"
                    title="Global Vocabulary Search"
                  >
                    <Search className="w-6 h-6 stroke-[2.5]" />
                  </motion.button>
                )}

                {/* Simulated Bottom Navigation bar (Material Design 3 spec with active capsule pill) */}
                <div className={`px-1 py-3 border-t flex justify-around items-center shrink-0 z-20 ${
                  darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                } backdrop-blur-md`}>
                  <button
                    onClick={() => setActiveTab("home")}
                    className="flex flex-col items-center justify-center py-1 px-2.5 text-xs font-bold transition-all relative select-none flex-1"
                  >
                    <div className={`px-4.5 py-1.5 rounded-full transition-all flex items-center justify-center mb-1 ${
                      activeTab === "home"
                        ? "bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
                        : "text-slate-400 hover:text-slate-600"
                    }`}>
                      <Home className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase font-semibold ${
                      activeTab === "home" ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                    }`}>Home</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("vocabulary")}
                    className="flex flex-col items-center justify-center py-1 px-2.5 text-xs font-bold transition-all relative select-none flex-1"
                  >
                    <div className={`px-4.5 py-1.5 rounded-full transition-all flex items-center justify-center mb-1 ${
                      activeTab === "vocabulary"
                        ? "bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
                        : "text-slate-400 hover:text-slate-600"
                    }`}>
                      <BookOpen className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase font-semibold ${
                      activeTab === "vocabulary" ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                    }`}>Vocab</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("phrasal")}
                    className="flex flex-col items-center justify-center py-1 px-1.5 text-xs font-bold transition-all relative select-none flex-1"
                  >
                    <div className={`px-3 py-1.5 rounded-full transition-all flex items-center justify-center mb-1 ${
                      activeTab === "phrasal"
                        ? "bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
                        : "text-slate-400 hover:text-slate-600"
                    }`}>
                      <Sparkles className="w-4.5 h-4.5 stroke-[2]" />
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase font-semibold ${
                      activeTab === "phrasal" ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                    }`}>Phrasal</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("homonyms")}
                    className="flex flex-col items-center justify-center py-1 px-1.5 text-xs font-bold transition-all relative select-none flex-1"
                  >
                    <div className={`px-3 py-1.5 rounded-full transition-all flex items-center justify-center mb-1 ${
                      activeTab === "homonyms"
                        ? "bg-amber-500/10 dark:bg-amber-500/20 text-amber-500 dark:text-amber-400"
                        : "text-slate-400 hover:text-slate-600"
                    }`}>
                      <Zap className="w-4.5 h-4.5 stroke-[2]" />
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase font-semibold ${
                      activeTab === "homonyms" ? "text-amber-500 dark:text-amber-400" : "text-slate-400"
                    }`}>Homonyms</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("about")}
                    className="flex flex-col items-center justify-center py-1 px-2.5 text-xs font-bold transition-all relative select-none flex-1"
                  >
                    <div className={`px-4.5 py-1.5 rounded-full transition-all flex items-center justify-center mb-1 ${
                      activeTab === "about"
                        ? "bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
                        : "text-slate-400 hover:text-slate-600"
                    }`}>
                      <Info className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase font-semibold ${
                      activeTab === "about" ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                    }`}>About</span>
                  </button>
                </div>

                {/* Simulated Android software back/home/recents bottom bar */}
                <div className={`hidden md:flex justify-center items-center py-2 shrink-0 z-20 ${
                  darkMode ? "bg-slate-950/40" : "bg-slate-200/50"
                }`}>
                  <div className="w-32 h-1 bg-slate-600/80 rounded-full" />
                </div>

                {/* Material 3 Global search bottom sheet overlay */}
                <SearchBottomSheet
                  isOpen={isSearchOpen}
                  onClose={() => setIsSearchOpen(false)}
                  darkMode={darkMode}
                  bookmarkedWords={bookmarkedWords}
                  onToggleBookmark={handleToggleBookmark}
                />

              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
