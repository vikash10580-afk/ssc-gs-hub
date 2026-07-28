import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, BookOpen, Trophy, Play, RotateCcw, 
  ChevronLeft, ChevronRight, CheckCircle2, XCircle, 
  ArrowRight, Info, HelpCircle, Star, Sparkles, Check, X, AlertCircle, Layers
} from "lucide-react";
import { QUESTIONS as QUESTIONS_B } from "../data/questions";
import { QUESTIONS_A } from "../data/questionsA";
import { QUESTIONS_C } from "../data/questionsC";
import { QUESTIONS_D } from "../data/questionsD";
import { QUESTIONS_E } from "../data/questionsE";
import { Question, UserAnswer, TestStats } from "../types";
import VocabularyFlashcards from "./VocabularyFlashcards";

interface VocabularyTabProps {
  letter: "A" | "B" | "C" | "D" | "E";
  stats: TestStats;
  onUpdateStats: (newStats: TestStats) => void;
  bookmarkedWords: string[];
  onToggleBookmark: (word: string) => void;
  darkMode: boolean;
}

export default function VocabularyTab({ 
  letter, 
  stats, 
  onUpdateStats,
  bookmarkedWords,
  onToggleBookmark,
  darkMode
}: VocabularyTabProps) {
  const QUESTIONS = useMemo(() => {
    if (letter === "A") return QUESTIONS_A;
    if (letter === "B") return QUESTIONS_B;
    if (letter === "C") return QUESTIONS_C;
    if (letter === "D") return QUESTIONS_D;
    return QUESTIONS_E;
  }, [letter]);

  const bStats = stats;
  const [activeSubTab, setActiveSubTab] = useState<"study" | "flashcards" | "test">("study");
  
  const letterBookmarksCount = useMemo(() => {
    return QUESTIONS.filter((q) => bookmarkedWords.includes(q.word)).length;
  }, [QUESTIONS, bookmarkedWords]);
  
  // Study View State
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBookmarked, setFilterBookmarked] = useState(false);

  // Mock Test State
  const [currentQ, setCurrentQ] = useState(0);
  const [testComplete, setTestComplete] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Study View Filter
  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => {
      const matchesSearch = 
        q.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.eng.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.hin.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (filterBookmarked) {
        return matchesSearch && bookmarkedWords.includes(q.word);
      }
      return matchesSearch;
    });
  }, [QUESTIONS, searchQuery, filterBookmarked, bookmarkedWords]);

  // Mock Test Functions
  const pickOption = (optionLetter: string) => {
    if (bStats.answers[currentQ]) return; // already answered

    const question = QUESTIONS[currentQ];
    const isCorrect = optionLetter === question.correct;
    
    const newAnswers = [...bStats.answers];
    newAnswers[currentQ] = { picked: optionLetter, correct: isCorrect };

    // Calculate score
    let newCorrect = bStats.correct;
    let newWrong = bStats.wrong;
    if (isCorrect) {
      newCorrect += 1;
    } else {
      newWrong += 1;
    }

    const attempted = newAnswers.filter((a) => a !== null).length;
    // Score calculation (+2 for correct, -0.5 for wrong)
    const score = newCorrect * 2 - newWrong * 0.5;
    const accuracy = attempted > 0 ? Math.round((newCorrect / attempted) * 100) : 0;

    const updatedStats: TestStats = {
      score,
      correct: newCorrect,
      wrong: newWrong,
      attempted,
      accuracy,
      answers: newAnswers,
    };

    onUpdateStats(updatedStats);

    // Check if test completed
    const totalAnswered = newAnswers.filter((a) => a !== null).length;
    if (totalAnswered === QUESTIONS.length) {
      setTimeout(() => {
        setTestComplete(true);
      }, 1200);
    } else {
      setTimeout(() => {
        // Find next unanswered question
        const nextIdx = findNextUnanswered(currentQ, newAnswers);
        if (nextIdx !== -1) {
          setCurrentQ(nextIdx);
        }
      }, 1500);
    }
  };

  const findNextUnanswered = (curr: number, answersList: (UserAnswer | null)[]) => {
    // Search forward
    for (let i = curr + 1; i < QUESTIONS.length; i++) {
      if (!answersList[i]) return i;
    }
    // Search backward from 0
    for (let i = 0; i < curr; i++) {
      if (!answersList[i]) return i;
    }
    return -1;
  };

  const restartTest = () => {
    const emptyStats: TestStats = {
      score: 0,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0,
      answers: new Array(QUESTIONS.length).fill(null),
    };
    onUpdateStats(emptyStats);
    setCurrentQ(0);
    setTestComplete(false);
  };

  const goToQuestion = (idx: number) => {
    if (idx >= 0 && idx < QUESTIONS.length) {
      setCurrentQ(idx);
    }
  };

  return (
    <div ref={containerRef} className={`flex-1 flex flex-col overflow-hidden ${
      darkMode ? "bg-[#0d1117]" : "bg-[#F8FAFC]"
    }`}>
      
      {/* 1. Header with custom segmented controls */}
      <div className={`p-4 border-b flex flex-col shrink-0 relative overflow-hidden ${
        darkMode ? "bg-[#161b22]/80 border-slate-850" : "bg-white border-slate-200"
      }`}>
        <div className="flex items-center justify-between mb-3.5 relative z-10">
          <div>
            <h2 className={`text-lg font-display font-extrabold tracking-wide flex items-center gap-1.5 ${
              darkMode ? "text-blue-400" : "text-blue-600"
            }`}>
              <span>📘 LETTER '{letter}' VOCAB LESSON</span>
            </h2>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-mono">
              RWA PYQ Series ({QUESTIONS.length} Words)
            </p>
          </div>
          
          <span className={`text-[9px] uppercase font-bold tracking-wider font-mono px-2 py-0.5 rounded-full border ${
            darkMode 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
              : "bg-emerald-50 text-emerald-600 border-emerald-100"
          }`}>
            ACTIVE
          </span>
        </div>

        {/* Sub-Tabs Segment Selector (Material 3 Segmented Control) */}
        <div className={`flex p-1 rounded-2xl border relative z-10 ${
          darkMode ? "bg-slate-950/40 border-slate-800" : "bg-slate-100 border-slate-200"
        }`}>
          <button
            onClick={() => {
              setActiveSubTab("study");
              setSearchQuery("");
            }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl transition-all select-none active:scale-[0.98] ${
              activeSubTab === "study"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Study Cards ({QUESTIONS.length})
          </button>
          <button
            onClick={() => setActiveSubTab("flashcards")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl transition-all select-none active:scale-[0.98] ${
              activeSubTab === "flashcards"
                ? "bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Flashcards (⭐{letterBookmarksCount})
          </button>
          <button
            onClick={() => setActiveSubTab("test")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl transition-all select-none active:scale-[0.98] ${
              activeSubTab === "test"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            Mock Test ({bStats.attempted}/{QUESTIONS.length})
          </button>
        </div>
      </div>

      {/* 2. Main content pages */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {activeSubTab === "study" ? (
          /* ================== STUDY VIEW ================== */
          <div className="p-4 space-y-4">
            {/* Search and filter row */}
            <div className="space-y-2.5">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                  darkMode ? "text-slate-500" : "text-slate-400"
                }`} />
                <input
                  type="text"
                  placeholder={`Search ${QUESTIONS.length} words, meanings, or Hindi...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-9 pr-4 py-2.5 rounded-2xl text-xs border transition-all focus:outline-none ${
                    darkMode
                      ? "bg-[#161b22] border-slate-800 text-slate-200 focus:border-blue-500/40"
                      : "bg-white border-slate-200 text-slate-800 focus:border-blue-500/40"
                  }`}
                />
              </div>
              
              {/* Star / Bookmark Quick toggle filter */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setFilterBookmarked(!filterBookmarked)}
                  className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                    filterBookmarked 
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/30 font-bold" 
                      : darkMode
                        ? "bg-slate-950/40 text-slate-400 border-slate-800 hover:text-slate-200"
                        : "bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-800"
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${filterBookmarked ? "fill-current" : ""}`} />
                  <span>Starred Words ({bookmarkedWords.length})</span>
                </button>
                
                <span className="text-[10px] text-slate-400 font-bold font-mono">
                  Showing {filteredQuestions.length} / {QUESTIONS.length}
                </span>
              </div>
            </div>

            {/* Vocabulary list items */}
            <div className="space-y-4 pb-12">
              {filteredQuestions.map((q) => {
                const isBookmarked = bookmarkedWords.includes(q.word);
                const rawIdx = QUESTIONS.findIndex(item => item.word === q.word);
                const testAnswer = bStats.answers[rawIdx];

                return (
                  <motion.div
                    key={q.word}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-3xl border p-4 relative shadow-sm hover:shadow-md transition-all ${
                      darkMode 
                        ? "bg-[#161b22] border-slate-800 hover:border-blue-500/25" 
                        : "bg-white border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    {/* Item Header */}
                    <div className="flex justify-between items-start mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${
                          darkMode 
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                            : "bg-blue-50 text-blue-600 border-blue-100"
                        }`}>
                          WORD #{rawIdx + 1}
                        </span>
                        
                        {testAnswer && (
                          <span className={`text-[9px] font-mono font-bold flex items-center gap-0.5 px-2 py-0.5 rounded border ${
                            testAnswer.correct 
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                              : "bg-red-500/10 text-red-500 border-red-500/20"
                          }`}>
                            {testAnswer.correct ? "✓ SOLVED" : "✗ INCORRECT"}
                          </span>
                        )}
                      </div>

                      {/* Animated Bookmarking star */}
                      <button
                        onClick={() => onToggleBookmark(q.word)}
                        className={`p-1 rounded-full transition-transform active:scale-125 ${
                          isBookmarked ? "text-amber-400" : "text-slate-400 hover:text-amber-400"
                        }`}
                      >
                        <Star className={`w-4.5 h-4.5 ${isBookmarked ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    {/* Word Title & Meaning side-by-side grids */}
                    <div className="space-y-2.5">
                      <h3 className={`font-display text-2xl font-black tracking-wide leading-none ${
                        darkMode ? "text-blue-400" : "text-blue-600"
                      }`}>
                        {q.word}
                      </h3>
                      
                      <div className={`grid grid-cols-2 gap-3.5 pt-2 border-t ${
                        darkMode ? "border-slate-800" : "border-slate-200"
                      }`}>
                        <div className="space-y-0.5">
                          <p className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">English Meaning</p>
                          <p className={`text-xs font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                            {q.eng}
                          </p>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Hindi (हिंदी)</p>
                          <p className={`text-xs font-extrabold ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
                            {q.hin}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Example sentence Card section */}
                    <div className={`mt-3.5 p-3 rounded-2xl border text-xs space-y-1 ${
                      darkMode 
                        ? "bg-slate-950/60 border-slate-850" 
                        : "bg-slate-50 border-slate-100"
                    }`}>
                      <p className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest">Exam Example Usage</p>
                      <p className={`italic ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                        "{q.example}"
                      </p>
                      <p className={`font-bold mt-0.5 ${darkMode ? "text-blue-400" : "text-blue-600"}`}>
                        {q.hin_ex}
                      </p>
                    </div>

                    {/* Related Words / Synonyms chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[9px] font-bold text-slate-400 uppercase font-mono tracking-wider">Related Synonyms:</span>
                      {q.related.map((syn) => (
                        <span 
                          key={syn} 
                          className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${
                            darkMode 
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                              : "bg-blue-50 text-blue-600 border-blue-100"
                          }`}
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}

              {/* Empty state search filters */}
              {filteredQuestions.length === 0 && (
                <div className="text-center py-12 space-y-3">
                  <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                    darkMode ? "bg-slate-850 text-slate-600" : "bg-slate-100 text-slate-400"
                  }`}>
                    <AlertCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                      No Words Found
                    </p>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      Try resetting your search query or toggling off "Starred Words".
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : activeSubTab === "flashcards" ? (
          /* ================== FLASHCARDS VIEW ================== */
          <VocabularyFlashcards
            currentLetter={letter}
            bookmarkedWords={bookmarkedWords}
            onToggleBookmark={onToggleBookmark}
            darkMode={darkMode}
            onGoToStudy={() => setActiveSubTab("study")}
          />
        ) : (
          /* ================== MOCK TEST VIEW ================== */
          <div className="flex flex-col h-full">
            {testComplete ? (
              /* MOCK RESULTS SCREEN */
              <div className="p-5 text-center space-y-6 flex-1 flex flex-col justify-center">
                <div className="relative inline-block mx-auto">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 ${
                    darkMode ? "bg-blue-500/10 border-blue-500/20" : "bg-blue-50 border-blue-100"
                  }`}>
                    <Trophy className="w-10 h-10 text-blue-500 stroke-[1.8]" />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-1.5 text-[#05070f]">
                    <CheckCircle2 className="w-4 h-4 fill-current stroke-[2.5]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className={`font-display text-2xl font-black tracking-wide ${
                    darkMode ? "text-blue-400" : "text-blue-600"
                  }`}>
                    MOCK COMPLETED!
                  </h3>
                  <p className="text-xs text-slate-400 px-4 leading-relaxed">
                    Splendid! You have answered all {QUESTIONS.length} vocabulary questions starting with the letter '{letter}'.
                  </p>
                </div>

                {/* Score summary panel */}
                <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto w-full">
                  <div className={`border rounded-2xl p-3.5 text-center shadow-xs ${
                    darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <span className="text-2xl font-display font-extrabold text-blue-500 leading-none block">
                      {bStats.score.toFixed(1)}
                    </span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-mono block mt-1.5">Final Score</span>
                  </div>
                  <div className={`border rounded-2xl p-3.5 text-center shadow-xs ${
                    darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <span className="text-2xl font-display font-extrabold text-emerald-500 leading-none block">
                      {bStats.accuracy}%
                    </span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-mono block mt-1.5">Accuracy</span>
                  </div>
                  <div className={`border rounded-2xl p-3.5 text-center shadow-xs ${
                    darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <span className="text-xl font-display font-extrabold text-emerald-500 leading-none block">
                      {bStats.correct}
                    </span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-mono block mt-1.5">Correct</span>
                  </div>
                  <div className={`border rounded-2xl p-3.5 text-center shadow-xs ${
                    darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <span className="text-xl font-display font-extrabold text-red-500 leading-none block">
                      {bStats.wrong}
                    </span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-mono block mt-1.5">Wrong Responses</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={restartTest}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white transition-all rounded-2xl text-xs font-bold font-display tracking-wider shadow-lg shadow-blue-500/25 active:scale-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                    RESTART MOCK TEST
                  </button>
                </div>
              </div>
            ) : (
              /* ACTIVE MOCK LAYOUT */
              <div className="p-4 space-y-4 flex flex-col min-h-full pb-16">
                
                {/* Score stats block */}
                <div className="grid grid-cols-4 gap-2">
                  <div className={`border rounded-2xl p-2.5 text-center ${
                    darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                  }`}>
                    <div className="text-blue-500 font-display font-bold text-sm leading-none">
                      {bStats.attempted}
                    </div>
                    <div className="text-[8px] text-slate-400 uppercase font-mono tracking-widest mt-1">Done</div>
                  </div>
                  <div className={`border rounded-2xl p-2.5 text-center ${
                    darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                  }`}>
                    <div className="text-emerald-500 font-display font-bold text-sm leading-none">
                      {bStats.correct}
                    </div>
                    <div className="text-[8px] text-slate-400 uppercase font-mono tracking-widest mt-1">Correct</div>
                  </div>
                  <div className={`border rounded-2xl p-2.5 text-center ${
                    darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                  }`}>
                    <div className="text-red-500 font-display font-bold text-sm leading-none">
                      {bStats.wrong}
                    </div>
                    <div className="text-[8px] text-slate-400 uppercase font-mono tracking-widest mt-1">Wrong</div>
                  </div>
                  <div className={`border rounded-2xl p-2.5 text-center ${
                    darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                  }`}>
                    <div className="text-blue-500 font-display font-bold text-sm leading-none">
                      {bStats.score.toFixed(1)}
                    </div>
                    <div className="text-[8px] text-slate-400 uppercase font-mono tracking-widest mt-1">Score</div>
                  </div>
                </div>

                {/* Question Navigator Pill box */}
                <div className={`border rounded-3xl p-3.5 shadow-sm ${
                  darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                }`}>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-[9px] font-mono uppercase font-extrabold text-slate-400">NAVIGATOR ({QUESTIONS.length})</span>
                    <button 
                      onClick={() => {
                        const nextUnans = findNextUnanswered(currentQ, bStats.answers);
                        if (nextUnans !== -1) goToQuestion(nextUnans);
                      }}
                      className="text-[9px] text-blue-500 dark:text-blue-400 font-bold font-mono hover:underline"
                    >
                      Next Unsolved →
                    </button>
                  </div>
                  
                  {/* Navigator grid list */}
                  <div className="grid grid-cols-10 gap-1.5 max-h-24 overflow-y-auto pr-1 no-scrollbar">
                    {QUESTIONS.map((_, i) => {
                      const ans = bStats.answers[i];
                      const isCurrent = i === currentQ;
                      let btnCls = "w-full aspect-square text-[9px] rounded-lg font-mono font-bold flex items-center justify-center transition-colors border select-none ";
                      if (isCurrent) {
                        btnCls += "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/25";
                      } else if (ans) {
                        btnCls += ans.correct 
                          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" 
                          : "bg-red-500/15 text-red-500 border-red-500/20";
                      } else {
                        btnCls += darkMode 
                          ? "bg-slate-900/40 text-slate-500 border-slate-800 hover:border-slate-700" 
                          : "bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300";
                      }

                      return (
                        <button
                          key={i}
                          onClick={() => goToQuestion(i)}
                          className={btnCls}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Question Card */}
                {(() => {
                  const q = QUESTIONS[currentQ];
                  const userAnswer = bStats.answers[currentQ];

                  return (
                    <div className={`border rounded-3xl p-5 space-y-4 shadow-sm ${
                      darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                    }`}>
                      {/* Meta chips */}
                      <div className="flex flex-wrap items-center gap-1.5 text-[9px]">
                        <span className="bg-blue-600 text-white font-mono font-bold px-2 py-0.5 rounded-full shadow-xs">
                          QUESTION {currentQ + 1} / {QUESTIONS.length}
                        </span>
                        <span className={`font-mono font-bold px-2 py-0.5 rounded-full border ${
                          darkMode ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}>
                          Synonyms & Meanings
                        </span>
                        <span className={`font-mono font-bold px-2 py-0.5 rounded-full border ${
                          darkMode ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                        }`}>
                          SSC CGL Caching
                        </span>
                      </div>

                      {/* Question Text */}
                      <div className="space-y-1">
                        <p className="text-xs text-slate-400 font-semibold">Choose the correct synonym for:</p>
                        <h3 className={`font-display text-2xl font-black tracking-wide leading-none ${
                          darkMode ? "text-blue-400" : "text-blue-600"
                        }`}>
                          {q.word}
                        </h3>
                      </div>

                      {/* Options list container */}
                      <div className="space-y-2.5">
                        {q.opts.map((opt) => {
                          const isPicked = userAnswer?.picked === opt.l;
                          const isCorrectOpt = opt.l === q.correct;
                          
                          let optCls = "w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 relative select-none ";
                          let bubbleCls = "w-6.5 h-6.5 rounded-xl flex items-center justify-center font-display font-extrabold text-xs shrink-0 transition-colors ";

                          if (userAnswer) {
                            // Solved states
                            if (isCorrectOpt) {
                              optCls += darkMode 
                                ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 font-bold" 
                                : "bg-emerald-50 border-emerald-200 text-emerald-800 font-bold";
                              bubbleCls += "bg-emerald-500 text-white";
                            } else if (isPicked) {
                              optCls += darkMode 
                                ? "bg-red-500/10 border-red-500/50 text-red-400 font-bold" 
                                : "bg-red-50 border-red-200 text-red-800 font-bold";
                              bubbleCls += "bg-red-505 text-white bg-red-500";
                            } else {
                              optCls += "opacity-40 cursor-not-allowed text-slate-500 " + (darkMode ? "border-slate-800 bg-transparent" : "border-slate-100 bg-transparent");
                              bubbleCls += darkMode ? "bg-slate-800 text-slate-600" : "bg-slate-100 text-slate-400";
                            }
                          } else {
                            // Unanswered clickable states
                            optCls += darkMode
                              ? "bg-slate-950/20 border-slate-800 hover:border-blue-500/50 hover:bg-slate-900/30 cursor-pointer text-slate-300"
                              : "bg-slate-50 border-slate-200/80 hover:border-blue-500/50 hover:bg-blue-50/20 cursor-pointer text-slate-700";
                            bubbleCls += darkMode ? "bg-slate-900 text-slate-400" : "bg-slate-200/60 text-slate-600";
                          }

                          return (
                            <button
                              key={opt.l}
                              disabled={!!userAnswer}
                              onClick={() => pickOption(opt.l)}
                              className={optCls}
                            >
                              <div className={bubbleCls}>
                                {userAnswer ? (
                                  isCorrectOpt ? "✓" : isPicked ? "✗" : opt.l
                                ) : (
                                  opt.l
                                )}
                              </div>
                              <div className="flex-1">
                                <span className="font-extrabold text-sm block">{opt.w}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* REDESIGNED SOLUTION EXPLANATIONS - NO TABLES (As requested: "Replace plain tables with beautiful cards") */}
                      <AnimatePresence>
                        {userAnswer && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className={`pt-4 border-t space-y-4 overflow-hidden ${
                              darkMode ? "border-slate-800" : "border-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-2 flex-wrap">
                              {userAnswer.correct ? (
                                <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                                  darkMode 
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                                    : "bg-emerald-50 text-emerald-600 border-emerald-100"
                                }`}>
                                  <Check className="w-3.5 h-3.5" /> CORRECT RESPONSE (+2.0)
                                </span>
                              ) : (
                                <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                                  darkMode 
                                    ? "bg-red-500/10 text-red-400 border-red-500/20" 
                                    : "bg-red-50 text-red-600 border-red-100"
                                }`}>
                                  <X className="w-3.5 h-3.5" /> WRONG PENALTY (-0.5)
                                </span>
                              )}
                              
                              <span className="text-xs text-slate-400">
                                Answer: <strong className="text-blue-500">{q.correct}) {q.opts.find(o => o.l === q.correct)?.w}</strong>
                              </span>
                            </div>

                            {/* Full word meaning card */}
                            <div className={`border rounded-2xl p-4 space-y-2.5 ${
                              darkMode ? "bg-slate-950/40 border-slate-800" : "bg-slate-50 border-slate-100"
                            }`}>
                              <h4 className={`font-display font-bold text-lg leading-none ${
                                darkMode ? "text-blue-400" : "text-blue-600"
                              }`}>{q.word}</h4>
                              
                              <div className="grid grid-cols-2 gap-3.5 pt-1 text-xs">
                                <div className="space-y-0.5">
                                  <span className="text-[9px] uppercase font-mono text-slate-500 block font-bold">English Meaning</span>
                                  <span className={`font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>{q.eng}</span>
                                </div>
                                <div className="space-y-0.5">
                                  <span className="text-[9px] uppercase font-mono text-slate-500 block font-bold">Hindi Translation</span>
                                  <span className={`font-bold ${darkMode ? "text-slate-200" : "text-slate-800"}`}>{q.hin}</span>
                                </div>
                              </div>

                              <div className={`pt-2.5 border-t text-xs space-y-1 ${
                                darkMode ? "border-slate-800/60" : "border-slate-200"
                              }`}>
                                <span className="text-[9px] uppercase font-mono text-slate-500 block font-bold">Example Usage</span>
                                <p className={`italic ${darkMode ? "text-slate-300" : "text-slate-600"}`}>"{q.example}"</p>
                                <p className={`font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>{q.hin_ex}</p>
                              </div>
                            </div>

                            {/* Options cards - replaced standard tables with beautiful Material item cards */}
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider block">📋 Option Details Explained</span>
                              <div className="space-y-2">
                                {q.opts.map((opt) => {
                                  const isCorrect = opt.l === q.correct;
                                  const isPicked = opt.l === userAnswer.picked;

                                  let rowCls = "p-3 rounded-2xl border text-xs flex items-start gap-2.5 shadow-xs ";
                                  let badgeEl = null;

                                  if (isCorrect) {
                                    rowCls += darkMode 
                                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400" 
                                      : "border-emerald-200 bg-emerald-50/40 text-emerald-800";
                                    badgeEl = <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 font-bold">Correct Option</span>;
                                  } else if (isPicked) {
                                    rowCls += darkMode 
                                      ? "border-red-500/20 bg-red-500/5 text-red-400" 
                                      : "border-red-200 bg-red-50/40 text-red-800";
                                    badgeEl = <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/25 font-bold">Your Incorrect Pick</span>;
                                  } else {
                                    rowCls += darkMode 
                                      ? "border-slate-800 bg-slate-900/10 text-slate-300" 
                                      : "border-slate-200 bg-slate-50/50 text-slate-700";
                                    badgeEl = opt.type === "opposite" 
                                      ? <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/10 text-amber-500 font-bold">Antonym</span>
                                      : <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-slate-200 text-slate-500 dark:bg-slate-850 dark:text-slate-400">Distractor</span>;
                                  }

                                  return (
                                    <div key={opt.l} className={rowCls}>
                                      <span className={`font-display text-base font-extrabold shrink-0 mt-0.5 ${
                                        isCorrect ? "text-emerald-500" : isPicked ? "text-red-500" : "text-slate-400"
                                      }`}>{opt.l}</span>
                                      <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                          <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs">{opt.w}</span>
                                          {badgeEl}
                                        </div>
                                        <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                                          {opt.d} · <em className="font-medium text-slate-600 dark:text-slate-300">{opt.h}</em>
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Related Synonyms chips */}
                            <div className="flex flex-wrap gap-1.5 items-center pt-2">
                              <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">Synonyms:</span>
                              {q.related.map((word) => (
                                <span 
                                  key={word} 
                                  className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${
                                    darkMode 
                                      ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                                      : "bg-blue-50 text-blue-600 border-blue-100"
                                  }`}
                                >
                                  {word}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()}

                {/* Next / Prev question controls */}
                <div className={`flex justify-between items-center gap-4 border p-3.5 rounded-3xl shrink-0 mt-auto shadow-xs ${
                  darkMode ? "bg-[#161b22] border-slate-850" : "bg-white border-slate-200"
                }`}>
                  <button
                    onClick={() => goToQuestion(currentQ - 1)}
                    disabled={currentQ === 0}
                    className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-2xl text-xs font-bold font-sans border transition-colors disabled:opacity-45 ${
                      darkMode 
                        ? "bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-950" 
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[2.5]" /> PREV
                  </button>
                  <div className="text-xs text-slate-400 font-bold font-mono text-center px-1">
                    Q <strong className="text-blue-500">{currentQ + 1}</strong> / {QUESTIONS.length}
                  </div>
                  <button
                    onClick={() => goToQuestion(currentQ + 1)}
                    disabled={currentQ === QUESTIONS.length - 1}
                    className="flex-1 flex items-center justify-center gap-1 py-2.5 rounded-2xl text-xs font-bold font-sans bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-45 transition-all shadow-md shadow-blue-500/20 active:scale-95"
                  >
                    NEXT <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                {/* Admin reset stats button */}
                <div className="text-center pt-2">
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to clear your statistics and restart this Letter Mock test?")) {
                        restartTest();
                      }
                    }}
                    className="inline-flex items-center gap-1 text-[10px] text-red-500 hover:text-red-600 font-bold font-mono transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> CLEAR STATS & RESET MOCK
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
