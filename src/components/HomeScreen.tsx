import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, Unlock, Search, Flame, BookOpen, AlertCircle, 
  Sparkles, CheckCircle2, ChevronRight, GraduationCap, 
  BookMarked, BarChart3, TrendingUp, HelpCircle 
} from "lucide-react";
import { TestStats } from "../types";

interface HomeScreenProps {
  onSelectLetter: (letter: string) => void;
  onSelectPhrasalTab?: () => void;
  onSelectHomonymsTab?: () => void;
  aStats: TestStats;
  bStats: TestStats;
  cStats: TestStats;
  dStats: TestStats;
  eStats: TestStats;
  darkMode: boolean;
  bookmarkedCount: number;
}

export default function HomeScreen({ 
  onSelectLetter, 
  onSelectPhrasalTab,
  onSelectHomonymsTab,
  aStats, 
  bStats, 
  cStats,
  dStats,
  eStats,
  darkMode,
  bookmarkedCount 
}: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedComingSoon, setSelectedComingSoon] = useState<string | null>(null);

  // Generate A to Z letters
  const alphabets = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  const filteredAlphabets = alphabets.filter((char) =>
    `${char} Vocabulary`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCompletedQuestionsCount = (char: string) => {
    if (char === "A") {
      return aStats.answers.filter(a => a !== null).length;
    }
    if (char === "B") {
      return bStats.answers.filter(a => a !== null).length;
    }
    if (char === "C") {
      return cStats.answers.filter(a => a !== null).length;
    }
    if (char === "D") {
      return dStats.answers.filter(a => a !== null).length;
    }
    if (char === "E") {
      return eStats.answers.filter(a => a !== null).length;
    }
    return 0;
  };

  const getWordCount = (char: string) => {
    if (char === "A") return 150;
    if (char === "B") return 101;
    if (char === "C") return 164;
    if (char === "D") return 129;
    if (char === "E") return 119;
    return 0;
  };

  // Aggregated progress stats
  const totalCompleted = getCompletedQuestionsCount("A") + getCompletedQuestionsCount("B") + getCompletedQuestionsCount("C") + getCompletedQuestionsCount("D") + getCompletedQuestionsCount("E");
  const totalWords = getWordCount("A") + getWordCount("B") + getWordCount("C") + getWordCount("D") + getWordCount("E");
  const overallProgressPercent = totalWords > 0 ? Math.round((totalCompleted / totalWords) * 100) : 0;

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto no-scrollbar ${
      darkMode ? "bg-[#0d1117]" : "bg-[#F8FAFC]"
    }`}>
      {/* 1. Header with Beautiful App Gradient banner */}
      <div className="relative shrink-0 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-300 ${
          darkMode 
            ? "from-[#2563EB]/25 via-indigo-600/10 to-transparent" 
            : "from-[#2563EB]/15 via-[#3B82F6]/5 to-transparent"
        } pointer-events-none`} />
        
        <div className="px-5 pt-6 pb-5 space-y-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <GraduationCap className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${
                  darkMode ? "text-blue-400" : "text-blue-600"
                }`}>
                  Aspirant Companion
                </span>
                <h2 className={`text-2xl font-display font-black tracking-wide leading-none ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}>
                  SSC VOCAB HUB
                </h2>
              </div>
            </div>

            {/* Streak count indicator */}
            <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors ${
              darkMode 
                ? "bg-[#2563EB]/10 border-[#2563EB]/25 text-blue-400" 
                : "bg-blue-50 border-blue-100 text-blue-600"
            }`}>
              <Flame className="w-4 h-4 fill-current text-orange-500 animate-pulse" />
              <span>STREAK: 1 DAY</span>
            </div>
          </div>

          {/* Motivational banner card - Duolingo/Notion-like helper element */}
          <div className={`rounded-2xl p-4 border overflow-hidden relative shadow-sm ${
            darkMode 
              ? "bg-[#161b22] border-slate-800" 
              : "bg-white border-slate-200/60"
          }`}>
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Sparkles className="w-14 h-14 text-blue-500" />
            </div>
            
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl mt-0.5 ${
                darkMode ? "bg-amber-500/10 text-amber-400" : "bg-amber-50 text-amber-600"
              }`}>
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className={`text-xs font-bold tracking-wider font-mono uppercase ${
                  darkMode ? "text-amber-400" : "text-amber-700"
                }`}>
                  Target SSC CGL 2026
                </h4>
                <p className={`text-xs leading-relaxed font-sans ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}>
                  Practice high-yield synonyms from the <strong>Rojgar with Ankit</strong> PYQ series. Study and test Letter A & B vocabulary decks.
                </p>
              </div>
            </div>
          </div>

          {/* Search bar - Top, rounded Material Design 3 style */}
          <div className="relative">
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 ${
              darkMode ? "text-slate-500" : "text-slate-400"
            }`} />
            <input
              type="text"
              placeholder="Search alphabets (A to Z)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl text-xs border transition-all shadow-sm focus:outline-none ${
                darkMode
                  ? "bg-[#161b22] border-slate-800 text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
                  : "bg-white border-slate-200 text-slate-800 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
              }`}
            />
          </div>
        </div>
      </div>

      {/* 2. Unified Performance Dashboard - Large Material 3 Progress block */}
      <div className="px-5 pb-5">
        <div className={`rounded-3xl p-5 border relative overflow-hidden shadow-sm ${
          darkMode 
            ? "bg-[#161b22] border-slate-800 text-slate-200" 
            : "bg-white border-slate-200/60 text-slate-800"
        }`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-extrabold tracking-widest font-mono text-slate-400 uppercase flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-blue-500" />
              STUDY PERFORMANCE
            </h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              overallProgressPercent > 50 
                ? "bg-emerald-500/10 text-emerald-500" 
                : "bg-blue-500/10 text-blue-500"
            }`}>
              {overallProgressPercent}% Done
            </span>
          </div>

          {/* Overall percentage indicator track */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className={darkMode ? "text-slate-300" : "text-slate-600"}>Overall Course Progress</span>
                <span className="font-mono">{totalCompleted} / {totalWords} Words</span>
              </div>
              <div className={`w-full h-3 rounded-full overflow-hidden ${
                darkMode ? "bg-slate-800" : "bg-slate-100"
              }`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                />
              </div>
            </div>

            {/* Sub progress metrics inside dashboard */}
            <div className="grid grid-cols-2 gap-3.5 pt-3.5 border-t border-dashed border-slate-700/20 dark:border-slate-800">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Letter A Progress</span>
                <strong className={`text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                  {getCompletedQuestionsCount("A")} / 150 <span className="text-xs font-normal text-slate-400">({Math.round((getCompletedQuestionsCount("A")/150)*100)}%)</span>
                </strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Letter B Progress</span>
                <strong className={`text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                  {getCompletedQuestionsCount("B")} / 101 <span className="text-xs font-normal text-slate-400">({Math.round((getCompletedQuestionsCount("B")/101)*100)}%)</span>
                </strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Letter C Progress</span>
                <strong className={`text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                  {getCompletedQuestionsCount("C")} / 164 <span className="text-xs font-normal text-slate-400">({Math.round((getCompletedQuestionsCount("C")/164)*100)}%)</span>
                </strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Letter D Progress</span>
                <strong className={`text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                  {getCompletedQuestionsCount("D")} / 129 <span className="text-xs font-normal text-slate-400">({Math.round((getCompletedQuestionsCount("D")/129)*100)}%)</span>
                </strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Letter E Progress</span>
                <strong className={`text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                  {getCompletedQuestionsCount("E")} / 119 <span className="text-xs font-normal text-slate-400">({Math.round((getCompletedQuestionsCount("E")/119)*100)}%)</span>
                </strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Testing Accuracy</span>
                <strong className={`text-sm flex items-center gap-1 ${darkMode ? "text-emerald-400" : "text-emerald-600"}`}>
                  <TrendingUp className="w-3.5 h-3.5" />
                  {bStats.attempted > 0 || aStats.attempted > 0 || cStats.attempted > 0 || dStats.attempted > 0 || eStats.attempted > 0 ? (
                    <span>
                      {Math.round(((aStats.correct + bStats.correct + cStats.correct + dStats.correct + eStats.correct) / Math.max(1, aStats.attempted + bStats.attempted + cStats.attempted + dStats.attempted + eStats.attempted)) * 100)}%
                    </span>
                  ) : "0%"}
                </strong>
              </div>
              <div className="space-y-1 col-span-2 pt-1 border-t border-slate-700/10 dark:border-slate-800/50">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Starred Vocabulary</span>
                <strong className={`text-sm flex items-center gap-1 ${darkMode ? "text-amber-400" : "text-amber-600"}`}>
                  <BookMarked className="w-3.5 h-3.5 fill-current" />
                  {bookmarkedCount} words starred for quick revision
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Grid of A-Z Vocabulary cards - Styled cleanly with Material 3 Rounded Grid */}
      <div className="flex-1 px-5 pb-8 space-y-4">
        <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">
          CHOOSE ALPHABET DECK
        </h3>

        <div className="grid grid-cols-2 gap-3.5">
          {filteredAlphabets.map((char) => {
            const isActive = char === "A" || char === "B" || char === "C" || char === "D" || char === "E";
            const completedCount = getCompletedQuestionsCount(char);
            const totalCount = getWordCount(char);
            
            return (
              <motion.div
                key={char}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  if (isActive) {
                    onSelectLetter(char);
                  } else {
                    setSelectedComingSoon(char);
                  }
                }}
                className={`relative rounded-3xl p-4 border flex flex-col justify-between transition-all cursor-pointer h-32 select-none ${
                  isActive
                    ? darkMode
                      ? "bg-[#161b22] border-blue-500/30 hover:border-blue-500/60 shadow-[0_4px_20px_rgba(37,99,235,0.06)]"
                      : "bg-white border-blue-200/80 hover:border-blue-300 shadow-[0_4px_16px_rgba(37,99,235,0.04)]"
                    : darkMode
                      ? "bg-slate-950/20 opacity-60 border-slate-800/60"
                      : "bg-slate-100/50 opacity-70 border-slate-200/50"
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`font-display text-4xl font-extrabold leading-none ${
                    isActive 
                      ? darkMode ? "text-blue-400" : "text-blue-600" 
                      : "text-slate-500"
                  }`}>
                    {char}
                  </span>
                  
                  <div>
                    {isActive ? (
                      <span className={`flex items-center justify-center w-7 h-7 rounded-full border ${
                        darkMode 
                          ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                          : "bg-blue-50 text-blue-600 border-blue-100"
                      }`}>
                        <Unlock className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    ) : (
                      <span className={`flex items-center justify-center w-7 h-7 rounded-full border ${
                        darkMode ? "bg-slate-800/40 text-slate-600 border-slate-800" : "bg-slate-200/40 text-slate-400 border-slate-200"
                      }`}>
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className={`text-xs font-extrabold ${
                    darkMode ? "text-slate-200" : "text-slate-800"
                  }`}>
                    {char} Vocabulary
                  </h4>
                  {isActive ? (
                    <div className="flex flex-col mt-1">
                      <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                        {totalCount} Words
                      </span>
                      {completedCount > 0 && (
                        <div className="mt-1 space-y-1">
                          <div className={`w-full h-1 rounded-full overflow-hidden ${
                            darkMode ? "bg-slate-800" : "bg-slate-100"
                          }`}>
                            <div 
                              className="h-full bg-emerald-500" 
                              style={{ width: `${Math.round((completedCount/totalCount)*100)}%` }} 
                            />
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono block">
                            Progress: {completedCount}/{totalCount}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="text-[10px] text-amber-600/80 dark:text-amber-500/60 font-semibold font-mono mt-0.5 block">
                      Coming Soon
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Specialized Phrasal Verbs Section Promo Banner */}
        {onSelectPhrasalTab && searchQuery === "" && (
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSelectPhrasalTab}
            className={`rounded-3xl p-5 border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer select-none transition-all mt-4 relative overflow-hidden ${
              darkMode
                ? "bg-gradient-to-br from-[#161b22] to-slate-900 border-indigo-500/25 hover:border-indigo-500/50 shadow-md shadow-indigo-500/5"
                : "bg-gradient-to-br from-white to-slate-50 border-indigo-200 hover:border-indigo-300 shadow-sm"
            }`}
          >
            {/* Ambient Background spark effect */}
            <div className="absolute -bottom-8 -right-8 opacity-10 pointer-events-none">
              <Sparkles className="w-24 h-24 text-indigo-500" />
            </div>

            <div className="space-y-1.5 flex-1 relative z-10 text-left">
              <span className={`text-[10px] font-extrabold font-mono tracking-widest px-2 py-0.5 rounded-md uppercase inline-block ${
                darkMode ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-50 text-indigo-600"
              }`}>
                PREMIUM STUDY RESOURCE
              </span>
              <h3 className={`text-base font-black tracking-tight ${
                darkMode ? "text-slate-100" : "text-slate-800"
              }`}>
                Phrasal Verbs Master Deck
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Study and test multiple-meaning Phrasal Verbs like <strong>ADD</strong>, <strong>AGREE</strong>, and <strong>BREAK</strong>. Includes dynamic mock exams and full bilingual explanations!
              </p>
            </div>

            <div className={`p-3.5 rounded-2xl flex items-center justify-center shrink-0 relative z-10 transition-colors ${
              darkMode ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20" : "bg-indigo-50 text-indigo-600 border border-indigo-100"
            }`}>
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </motion.div>
        )}

        {/* Specialized Homonyms Section Promo Banner */}
        {onSelectHomonymsTab && searchQuery === "" && (
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSelectHomonymsTab}
            className={`rounded-3xl p-5 border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer select-none transition-all mt-3 relative overflow-hidden ${
              darkMode
                ? "bg-gradient-to-br from-[#161b22] to-amber-950/20 border-amber-500/30 hover:border-amber-500/60 shadow-md shadow-amber-500/5"
                : "bg-gradient-to-br from-white to-amber-50/50 border-amber-200 hover:border-amber-300 shadow-sm"
            }`}
          >
            <div className="absolute -bottom-8 -right-8 opacity-10 pointer-events-none">
              <Sparkles className="w-24 h-24 text-amber-500" />
            </div>

            <div className="space-y-1.5 flex-1 relative z-10 text-left">
              <span className={`text-[10px] font-extrabold font-mono tracking-widest px-2 py-0.5 rounded-md uppercase inline-block ${
                darkMode ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-amber-100 text-amber-800"
              }`}>
                150+ HOMONYM GROUPS
              </span>
              <h3 className={`text-base font-black tracking-tight ${
                darkMode ? "text-amber-400" : "text-amber-900"
              }`}>
                Homonyms & Confusing Words Hub
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Master 150+ confusing word pairs (e.g. <strong>Abate / Rebate</strong>, <strong>Counsel / Council</strong>, <strong>Elicit / Illicit</strong>). Includes practice questions & flashcards!
              </p>
            </div>

            <div className={`p-3.5 rounded-2xl flex items-center justify-center shrink-0 relative z-10 transition-colors ${
              darkMode ? "bg-amber-500/15 text-amber-400 border border-amber-500/20" : "bg-amber-100 text-amber-700 border border-amber-200"
            }`}>
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </motion.div>
        )}

        {/* Empty state searching fallback */}
        {filteredAlphabets.length === 0 && (
          <div className="text-center py-12 space-y-3">
            <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
              darkMode ? "bg-slate-850 text-slate-600" : "bg-slate-100 text-slate-400"
            }`}>
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <p className={`text-sm font-bold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                No Decks Found
              </p>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                No alphabetical lessons match your query "{searchQuery}".
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Coming Soon Modal - Material 3 Dialog Style */}
      <AnimatePresence>
        {selectedComingSoon && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-6 z-40">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`rounded-3xl p-6 w-full max-w-xs text-center space-y-4 border shadow-2xl ${
                darkMode 
                  ? "bg-[#161b22] border-slate-800 text-slate-100" 
                  : "bg-white border-slate-200 text-slate-800"
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto border ${
                darkMode ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-blue-50 text-blue-600 border-blue-100"
              }`}>
                <Lock className="w-6 h-6 stroke-[2]" />
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold">
                  {selectedComingSoon} Vocabulary
                </h3>
                <p className="text-xs text-slate-400 font-semibold font-mono">
                  DECK COMING SOON
                </p>
              </div>

              <p className={`text-xs leading-relaxed p-3.5 rounded-2xl border ${
                darkMode 
                  ? "bg-slate-950/50 border-slate-800 text-slate-300" 
                  : "bg-slate-50 border-slate-200/60 text-slate-600"
              }`}>
                Lessons and practice questions for Letter <strong>'{selectedComingSoon}'</strong> are being curated from authentic SSC PYQ papers.
              </p>

              <button
                onClick={() => setSelectedComingSoon(null)}
                className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 transition-colors rounded-2xl text-xs font-bold font-display tracking-wider shadow-lg shadow-blue-500/20"
              >
                DISMISS
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
