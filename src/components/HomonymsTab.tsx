import React, { useState, useMemo } from "react";
import { ALL_HOMONYMS } from "../data/homonyms";
import { HomonymGroup } from "../types";
import { 
  Search, 
  Bookmark, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  HelpCircle, 
  Award, 
  Filter,
  Check,
  ChevronDown,
  Layers,
  Zap,
  Volume2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HomonymsTabProps {
  darkMode: boolean;
  bookmarkedWords: string[];
  onToggleBookmark: (word: string) => void;
}

export function HomonymsTab({
  darkMode,
  bookmarkedWords,
  onToggleBookmark,
}: HomonymsTabProps) {
  const [viewMode, setActiveViewMode] = useState<"explorer" | "quiz" | "flashcards">("explorer");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // User practice quiz state
  const [quizQuestions, setQuizQuestions] = useState<HomonymGroup[]>([]);
  const [currentQuizIdx, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, { selected: string; correct: boolean }>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Category List
  const categories = ["All", "The Pundits 100", "Rani Ma'am Specials", "Eduquity Pattern", "Bookmarked"];

  // Filtered Homonyms
  const filteredHomonyms = useMemo(() => {
    return ALL_HOMONYMS.filter((group) => {
      const matchesSearch = 
        group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.words.some(w => 
          w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.hin.includes(searchQuery) ||
          w.eng.toLowerCase().includes(searchQuery.toLowerCase())
        );

      if (selectedCategory === "All") return matchesSearch;
      if (selectedCategory === "Bookmarked") {
        return matchesSearch && bookmarkedWords.includes(`homonym_${group.id}`);
      }
      return matchesSearch && group.category === selectedCategory;
    });
  }, [searchQuery, selectedCategory, bookmarkedWords]);

  // Start Quiz
  const startQuiz = () => {
    const questionsWithPractice = ALL_HOMONYMS.filter(g => g.practiceQuestion);
    // Shuffle
    const shuffled = [...questionsWithPractice].sort(() => Math.random() - 0.5).slice(0, 15);
    setQuizQuestions(shuffled);
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setUserAnswers({});
    setQuizFinished(false);
    setActiveViewMode("quiz");
  };

  const handleQuizAnswer = (option: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(option);
  };

  const submitQuizAnswer = () => {
    if (!selectedOption || !quizQuestions[currentQuizIdx]?.practiceQuestion) return;
    const currentQ = quizQuestions[currentQuizIdx];
    const correctOpt = currentQ.practiceQuestion!.correctAnswer;
    
    // Check correctness (either exact match or starting option letter A/B/C/D)
    const isCorrect = selectedOption === correctOpt || selectedOption.startsWith(correctOpt.charAt(0));
    
    setIsAnswerSubmitted(true);
    setUserAnswers(prev => ({
      ...prev,
      [currentQuizIdx]: { selected: selectedOption, correct: isCorrect }
    }));

    if (isCorrect) {
      setQuizScore(prev => prev + 2);
    } else {
      setQuizScore(prev => Math.max(0, prev - 0.5));
    }
  };

  const nextQuizQuestion = () => {
    if (currentQuizIdx + 1 < quizQuestions.length) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  // Text-to-speech helper
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className={`flex flex-col h-full overflow-y-auto ${darkMode ? "bg-[#0d1117] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Header Banner */}
      <div className={`p-4 border-b shrink-0 ${darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
              <Sparkles className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight font-rajdhani flex items-center gap-2">
                HOMONYMS HUB
                <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/30">
                  {ALL_HOMONYMS.length} Sets
                </span>
              </h1>
              <p className="text-xs text-slate-400">Complete standard list from The Pundits & Rani Ma'am Specials</p>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-900/40 border border-slate-800/60 mt-3">
          <button
            onClick={() => setActiveViewMode("explorer")}
            className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewMode === "explorer"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Study ({filteredHomonyms.length})
          </button>
          
          <button
            onClick={startQuiz}
            className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewMode === "quiz"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Quiz Mode
          </button>

          <button
            onClick={() => {
              setActiveViewMode("flashcards");
              setIsFlipped(false);
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewMode === "flashcards"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Flashcards
          </button>
        </div>
      </div>

      {/* VIEW 1: EXPLORER MODE */}
      {viewMode === "explorer" && (
        <div className="p-4 space-y-4 pb-24">
          
          {/* Search & Category Pills */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search homonyms (e.g. Abate, Counsel, Site)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs outline-none transition-all border ${
                  darkMode 
                    ? "bg-[#161b22] border-slate-800 text-slate-200 focus:border-amber-500/50" 
                    : "bg-white border-slate-200 text-slate-800 focus:border-amber-500"
                }`}
              />
            </div>

            {/* Categories scrollable pill */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg font-semibold shrink-0 transition-all ${
                    selectedCategory === cat
                      ? "bg-amber-500 text-slate-950 shadow"
                      : darkMode
                      ? "bg-slate-800/60 text-slate-300 hover:bg-slate-800"
                      : "bg-slate-200/80 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Homonym Cards List */}
          {filteredHomonyms.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No homonyms match your search query or filter.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHomonyms.map((group) => {
                const bookmarkKey = `homonym_${group.id}`;
                const isBookmarked = bookmarkedWords.includes(bookmarkKey);
                const isExpanded = expandedId === group.id;

                return (
                  <motion.div
                    key={group.id}
                    layout
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      darkMode ? "bg-[#161b22] border-slate-800/80" : "bg-white border-slate-200"
                    }`}
                  >
                    {/* Header bar of Card */}
                    <div 
                      onClick={() => setExpandedId(isExpanded ? null : group.id)}
                      className="p-3.5 flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 font-bold text-xs flex items-center justify-center shrink-0 border border-amber-500/20 font-mono">
                          #{group.id}
                        </span>
                        <div>
                          <h3 className="font-extrabold text-sm font-rajdhani text-amber-500 dark:text-amber-400">
                            {group.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-0.5">
                            {group.examTag && (
                              <span className="text-[10px] font-semibold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                                {group.examTag}
                              </span>
                            )}
                            <span className="text-[10px] text-slate-400">
                              {group.words.length} confusing words
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(bookmarkKey);
                          }}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isBookmarked 
                              ? "text-amber-400 bg-amber-400/10" 
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                          title="Bookmark Homonym"
                        >
                          <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-amber-400" : ""}`} />
                        </button>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                      </div>
                    </div>

                    {/* Words breakdown list */}
                    <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-slate-800/40">
                      {group.words.map((item, idx) => (
                        <div 
                          key={idx} 
                          className={`p-3 rounded-xl border ${
                            darkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-sm text-slate-100 dark:text-white flex items-center gap-1.5">
                                {item.word}
                                {item.pos && (
                                  <span className="text-[10px] font-normal px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 uppercase tracking-wider">
                                    {item.pos}
                                  </span>
                                )}
                              </span>
                            </div>
                            <button
                              onClick={() => speakText(item.word)}
                              className="p-1 text-slate-400 hover:text-amber-400 transition-colors"
                              title="Listen pronunciation"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-xs font-semibold text-emerald-500 mb-0.5 font-sans">
                            {item.hin}
                          </div>

                          <div className="text-xs text-slate-300 dark:text-slate-300 leading-relaxed mb-1.5">
                            {item.eng}
                          </div>

                          {item.example && (
                            <div className="text-[11px] text-slate-400 bg-slate-950/40 p-2 rounded-lg italic border border-slate-800/50">
                              <span className="font-bold text-amber-500/80 not-italic mr-1">Ex:</span>
                              "{item.example}"
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Practice question inline card */}
                      {group.practiceQuestion && (
                        <div className={`mt-3 p-3 rounded-xl border ${
                          darkMode ? "bg-amber-950/20 border-amber-500/20" : "bg-amber-50 border-amber-200"
                        }`}>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500 mb-1.5">
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Practice Fill in the Blanks:</span>
                          </div>
                          <p className="text-xs font-medium mb-2 text-slate-200 leading-relaxed">
                            {group.practiceQuestion.question}
                          </p>
                          
                          <div className="space-y-1 mb-2">
                            {group.practiceQuestion.options.map((opt, oIdx) => (
                              <div key={oIdx} className="text-xs text-slate-300 bg-slate-900/50 px-2.5 py-1.5 rounded border border-slate-800">
                                {opt}
                              </div>
                            ))}
                          </div>

                          <div className="text-xs text-emerald-400 font-semibold bg-emerald-950/30 p-2 rounded border border-emerald-500/20">
                            <span className="text-emerald-500 font-bold">Answer: </span>
                            {group.practiceQuestion.correctAnswer}
                            {group.practiceQuestion.explanation && (
                              <p className="text-[11px] text-slate-300 font-normal mt-1 italic">
                                {group.practiceQuestion.explanation}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: QUIZ MODE */}
      {viewMode === "quiz" && (
        <div className="p-4 flex-1 flex flex-col justify-between max-w-xl mx-auto w-full pb-24">
          {!quizFinished ? (
            quizQuestions.length > 0 ? (
              <div className="space-y-4">
                {/* Quiz Header status */}
                <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
                  <span>Question {currentQuizIdx + 1} of {quizQuestions.length}</span>
                  <span className="font-mono text-amber-400 font-bold">Score: {quizScore.toFixed(1)} pts</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${((currentQuizIdx + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question Box */}
                {quizQuestions[currentQuizIdx]?.practiceQuestion && (
                  <div className={`p-4 rounded-2xl border ${
                    darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <div className="text-xs font-bold text-amber-500 mb-2 uppercase tracking-wider">
                      {quizQuestions[currentQuizIdx].title}
                    </div>

                    <h2 className="text-sm font-semibold leading-relaxed mb-4 text-slate-100">
                      {quizQuestions[currentQuizIdx].practiceQuestion!.question}
                    </h2>

                    {/* Options list */}
                    <div className="space-y-2.5">
                      {quizQuestions[currentQuizIdx].practiceQuestion!.options.map((opt, idx) => {
                        const isSelected = selectedOption === opt;
                        const correctOpt = quizQuestions[currentQuizIdx].practiceQuestion!.correctAnswer;
                        const isCorrectOpt = opt === correctOpt || opt.startsWith(correctOpt.charAt(0));

                        let btnStyle = darkMode ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-slate-100 border-slate-200 text-slate-800";

                        if (isAnswerSubmitted) {
                          if (isCorrectOpt) {
                            btnStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold";
                          } else if (isSelected && !isCorrectOpt) {
                            btnStyle = "bg-rose-500/20 border-rose-500 text-rose-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-amber-500/20 border-amber-500 text-amber-400 font-bold";
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswerSubmitted}
                            onClick={() => handleQuizAnswer(opt)}
                            className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswerSubmitted && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                            {isAnswerSubmitted && isSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Solution Explanation if submitted */}
                    {isAnswerSubmitted && quizQuestions[currentQuizIdx].practiceQuestion?.explanation && (
                      <div className="mt-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                        <strong className="text-amber-400 block mb-1">Explanation:</strong>
                        {quizQuestions[currentQuizIdx].practiceQuestion!.explanation}
                      </div>
                    )}
                  </div>
                )}

                {/* Submit / Next button */}
                <div className="pt-2">
                  {!isAnswerSubmitted ? (
                    <button
                      disabled={!selectedOption}
                      onClick={submitQuizAnswer}
                      className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={nextQuizQuestion}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                      <span>{currentQuizIdx + 1 < quizQuestions.length ? "Next Question" : "View Final Results"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : null
          ) : (
            /* Quiz Completed Screen */
            <div className={`p-6 rounded-2xl border text-center space-y-4 my-auto ${
              darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
            }`}>
              <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/30">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-xl font-black font-rajdhani text-amber-500">Quiz Completed!</h2>
                <p className="text-xs text-slate-400 mt-1">Great job practicing homonym questions!</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="text-2xl font-black text-emerald-400 font-mono">
                  {quizScore.toFixed(1)} <span className="text-xs font-normal text-slate-400">pts</span>
                </div>
                <div className="text-xs text-slate-300">
                  Answered {Object.values(userAnswers).filter((a) => (a as { selected: string; correct: boolean }).correct).length} out of {quizQuestions.length} questions correctly.
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: FLASHCARDS MODE */}
      {viewMode === "flashcards" && (
        <div className="p-4 flex-1 flex flex-col justify-between max-w-md mx-auto w-full pb-24">
          <div className="text-center text-xs text-slate-400 mb-2 font-semibold">
            Card {cardIndex + 1} of {ALL_HOMONYMS.length}
          </div>

          {/* Flashcard container */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`min-h-[280px] p-6 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-xl ${
              darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="font-mono font-bold text-amber-500">#{ALL_HOMONYMS[cardIndex]?.id}</span>
              <span className="text-[10px] uppercase bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20">
                Tap to flip
              </span>
            </div>

            <div className="my-auto text-center space-y-3">
              {!isFlipped ? (
                <div>
                  <h2 className="text-2xl font-black text-amber-400 font-rajdhani">
                    {ALL_HOMONYMS[cardIndex]?.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-2">
                    What is the exact distinction between these words?
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-left">
                  {ALL_HOMONYMS[cardIndex]?.words.map((w, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs">
                      <div className="font-bold text-amber-400 text-sm">{w.word} ({w.pos || 'word'})</div>
                      <div className="text-emerald-400 font-semibold">{w.hin}</div>
                      <div className="text-slate-300 text-[11px]">{w.eng}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="text-center text-[10px] text-slate-500">
              {isFlipped ? "Showing Meanings" : "Showing Word Pair"}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => {
                setCardIndex(prev => Math.max(0, prev - 1));
                setIsFlipped(false);
              }}
              disabled={cardIndex === 0}
              className="flex-1 py-3 rounded-xl border border-slate-800 bg-slate-900/60 text-xs font-bold disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => {
                setCardIndex(prev => Math.min(ALL_HOMONYMS.length - 1, prev + 1));
                setIsFlipped(false);
              }}
              disabled={cardIndex === ALL_HOMONYMS.length - 1}
              className="flex-1 py-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
