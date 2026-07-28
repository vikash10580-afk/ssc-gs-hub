import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, BookOpen, Star, HelpCircle, RefreshCw, 
  Check, X, Sparkles, AlertCircle, Award, ArrowRight, BookOpenCheck 
} from "lucide-react";
import { PHRASAL_VERBS, PhrasalVerb } from "../data/phrasalVerbs";

interface PhrasalVerbsTabProps {
  darkMode: boolean;
}

export default function PhrasalVerbsTab({ darkMode }: PhrasalVerbsTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<"study" | "practice">("study");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVerbFilter, setSelectedVerbFilter] = useState<string>("ALL");
  const [filterStarredOnly, setFilterBookmarked] = useState(false);
  
  // Bookmarks for phrasal verbs
  const [starredPhrases, setStarredPhrases] = useState<string[]>(() => {
    const saved = localStorage.getItem("phrasal_starred");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleStarPhrase = (phrase: string) => {
    setStarredPhrases((prev) => {
      const next = prev.includes(phrase) ? prev.filter((p) => p !== phrase) : [...prev, phrase];
      localStorage.setItem("phrasal_starred", JSON.stringify(next));
      return next;
    });
  };

  // Extract unique base verbs for filtering chips
  const baseVerbs = useMemo(() => {
    const uniqueVerbs = Array.from(new Set(PHRASAL_VERBS.map(pv => pv.verb)));
    return ["ALL", ...uniqueVerbs];
  }, []);

  // Filter phrasal verbs for study mode
  const filteredPhrases = useMemo(() => {
    return PHRASAL_VERBS.filter((pv) => {
      const matchesSearch = 
        pv.phrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pv.verb.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pv.meanings.some(m => 
          m.meaningEng.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.meaningHin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.example.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesVerb = selectedVerbFilter === "ALL" || pv.verb === selectedVerbFilter;
      const matchesStarred = !filterStarredOnly || starredPhrases.includes(pv.phrase);

      return matchesSearch && matchesVerb && matchesStarred;
    });
  }, [searchQuery, selectedVerbFilter, filterStarredOnly, starredPhrases]);

  // Expandable cards state
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpandCard = (phrase: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [phrase]: !prev[phrase]
    }));
  };

  // Practice Mode state
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizStats, setQuizStats] = useState({
    correct: 0,
    wrong: 0,
    score: 0,
    attempted: 0,
  });
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Generate 10 random quiz questions from phrasal verbs dataset
  const startNewQuiz = () => {
    // Generate list of questions
    const shuffled = [...PHRASAL_VERBS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);

    const questionsList = selected.map((pv) => {
      // Pick a random meaning of this phrasal verb
      const correctMeaningObj = pv.meanings[Math.floor(Math.random() * pv.meanings.length)];
      const correctAnswer = correctMeaningObj.meaningEng;

      // Gather other random meanings for distractor options
      const otherMeanings = PHRASAL_VERBS
        .filter((item) => item.phrase !== pv.phrase)
        .flatMap((item) => item.meanings.map(m => m.meaningEng));
      
      const distractors = [...new Set(otherMeanings)]
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      const options = [correctAnswer, ...distractors].sort(() => 0.5 - Math.random());

      return {
        phrase: pv.phrase,
        verb: pv.verb,
        correctMeaning: correctAnswer,
        correctHindi: correctMeaningObj.meaningHin,
        example: correctMeaningObj.example,
        options
      };
    });

    setQuizQuestions(questionsList);
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setQuizStats({ correct: 0, wrong: 0, score: 0, attempted: 0 });
    setQuizCompleted(false);
  };

  const handlePickOption = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);

    const question = quizQuestions[currentQuizIndex];
    const isCorrect = option === question.correctMeaning;

    setQuizStats(prev => {
      const correct = isCorrect ? prev.correct + 1 : prev.correct;
      const wrong = !isCorrect ? prev.wrong + 1 : prev.wrong;
      const attempted = prev.attempted + 1;
      const score = correct * 2 - wrong * 0.5; // SSC scheme (+2 for right, -0.5 for wrong)
      return { correct, wrong, score, attempted };
    });
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  return (
    <div className={`flex-1 flex flex-col overflow-hidden ${
      darkMode ? "bg-[#0d1117]" : "bg-[#F8FAFC]"
    }`}>
      
      {/* Tab Switcher */}
      <div className={`px-4 pt-3.5 pb-2.5 flex items-center justify-between shrink-0 border-b ${
        darkMode ? "bg-slate-950/40 border-slate-850" : "bg-white border-slate-200"
      }`}>
        <div className="flex bg-slate-900/10 dark:bg-slate-950/40 p-1.5 rounded-2xl gap-1 flex-1 max-w-[280px]">
          <button
            onClick={() => setActiveSubTab("study")}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-display tracking-wide transition-all ${
              activeSubTab === "study"
                ? darkMode 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/10" 
                  : "bg-white text-blue-600 shadow-sm border border-slate-200"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            }`}
          >
            STUDY LIST
          </button>
          <button
            onClick={() => {
              setActiveSubTab("practice");
              startNewQuiz();
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold font-display tracking-wide transition-all ${
              activeSubTab === "practice"
                ? darkMode 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/10" 
                  : "bg-white text-blue-600 shadow-sm border border-slate-200"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            }`}
          >
            MOCK PRACTICE
          </button>
        </div>

        {/* Counter Badge */}
        {activeSubTab === "study" && (
          <span className={`text-[10px] font-bold font-mono px-3 py-1.5 rounded-full ${
            darkMode ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-blue-50 text-blue-600 border border-blue-100"
          }`}>
            {filteredPhrases.length} Phrasal Verbs
          </span>
        )}
      </div>

      {activeSubTab === "study" ? (
        // --- STUDY TAB ---
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Filters Area */}
          <div className={`px-4 py-3 shrink-0 border-b space-y-3 ${
            darkMode ? "bg-slate-950/20 border-slate-850" : "bg-white border-slate-200/50"
          }`}>
            {/* Search Input */}
            <div className="relative">
              <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 ${
                darkMode ? "text-slate-500" : "text-slate-400"
              }`} />
              <input
                type="text"
                placeholder="Search phrasal verbs, meanings, examples..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl text-xs border transition-all focus:outline-none ${
                  darkMode
                    ? "bg-[#161b22] border-slate-800 text-slate-200 focus:border-blue-500/50"
                    : "bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500/50"
                }`}
              />
            </div>

            {/* Verb Filter Chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
              {baseVerbs.map((verb) => (
                <button
                  key={verb}
                  onClick={() => setSelectedVerbFilter(verb)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wider font-mono transition-all ${
                    selectedVerbFilter === verb
                      ? darkMode 
                        ? "bg-blue-600 text-white" 
                        : "bg-blue-600 text-white"
                      : darkMode
                        ? "bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-300"
                        : "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {verb}
                </button>
              ))}
            </div>

            {/* Starred Filter */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => setFilterBookmarked(!filterStarredOnly)}
                className={`flex items-center gap-1.5 text-[11px] font-bold ${
                  filterStarredOnly 
                    ? "text-amber-500" 
                    : darkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${filterStarredOnly ? "fill-current text-amber-500" : ""}`} />
                <span>Show Starred Only ({starredPhrases.length})</span>
              </button>
            </div>
          </div>

          {/* List of Phrases */}
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3.5">
            <AnimatePresence mode="popLayout">
              {filteredPhrases.map((pv) => {
                const isExpanded = !!expandedCards[pv.phrase];
                const isStarred = starredPhrases.includes(pv.phrase);

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={pv.phrase}
                    className={`rounded-3xl p-4.5 border transition-all relative ${
                      darkMode 
                        ? "bg-[#161b22] border-slate-800 hover:border-slate-750" 
                        : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className={`text-[9px] font-bold font-mono tracking-widest px-2 py-0.5 rounded-md uppercase ${
                          darkMode ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"
                        }`}>
                          VERB: {pv.verb}
                        </span>
                        <h4 className={`text-base font-black tracking-tight ${
                          darkMode ? "text-slate-100" : "text-slate-800"
                        }`}>
                          {pv.phrase}
                        </h4>
                      </div>

                      <div className="flex gap-2.5">
                        <button
                          onClick={() => toggleStarPhrase(pv.phrase)}
                          className={`p-2 rounded-xl transition-all ${
                            isStarred
                              ? "bg-amber-500/10 text-amber-500"
                              : darkMode ? "bg-slate-800/40 text-slate-500" : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          <Star className={`w-4 h-4 ${isStarred ? "fill-current" : ""}`} />
                        </button>
                        <button
                          onClick={() => toggleExpandCard(pv.phrase)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold tracking-wide font-mono transition-all ${
                            isExpanded
                              ? darkMode ? "bg-blue-600 text-white" : "bg-blue-600 text-white"
                              : darkMode ? "bg-slate-850 text-slate-300" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {isExpanded ? "HIDE DETAILS" : "EXPLAIN"}
                        </button>
                      </div>
                    </div>

                    {/* Short preview of first meaning */}
                    {!isExpanded && (
                      <div className="mt-3.5 space-y-1">
                        <p className={`text-xs font-semibold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                          Eng: {pv.meanings[0].meaningEng}
                        </p>
                        <p className="text-xs text-slate-400">
                          Hindi: {pv.meanings[0].meaningHin}
                        </p>
                      </div>
                    )}

                    {/* Expandable detailed view */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-3.5 border-t border-dashed border-slate-700/20 dark:border-slate-800 space-y-4"
                        >
                          {pv.meanings.map((m, idx) => (
                            <div key={idx} className="space-y-2 pb-3 last:pb-0 border-b last:border-b-0 border-slate-800/10 dark:border-slate-800/40">
                              {pv.meanings.length > 1 && (
                                <span className="text-[10px] font-black font-mono text-blue-500 tracking-widest block">
                                  MEANING {idx + 1}
                                </span>
                              )}
                              
                              <div className="space-y-1">
                                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">English Definition</span>
                                <p className={`text-xs font-bold leading-relaxed ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
                                  {m.meaningEng}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">Hindi Meaning (हिन्दी अर्थ)</span>
                                <p className="text-xs font-bold text-amber-500 dark:text-amber-400 font-sans">
                                  {m.meaningHin}
                                </p>
                              </div>

                              <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/5 dark:bg-slate-950/40 border border-slate-200/30 dark:border-slate-800/40">
                                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">Example Usage</span>
                                <p className={`text-xs italic leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                                  "{m.example}"
                                </p>
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Empty list search state */}
            {filteredPhrases.length === 0 && (
              <div className="text-center py-16 space-y-4">
                <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                  darkMode ? "bg-slate-900 border border-slate-850 text-slate-600" : "bg-slate-100 text-slate-400"
                }`}>
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className={`text-sm font-bold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                    No Phrasal Verbs Found
                  </p>
                  <p className="text-xs text-slate-400 max-w-[240px] mx-auto">
                    Try checking spelling or changing base verb filter settings.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        // --- PRACTICE TEST MODE TAB ---
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar p-4">
          {!quizCompleted && quizQuestions.length > 0 ? (
            <div className="space-y-4">
              {/* Question header progress */}
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-slate-400">
                  QUESTION {currentQuizIndex + 1} OF 10
                </span>
                
                {/* Scoring feedback */}
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                  <span className="text-emerald-500">+{quizStats.correct * 2}</span>
                  <span className="text-red-500">-{quizStats.wrong * 0.5}</span>
                  <span className={`px-2 py-0.5 rounded-md ${darkMode ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"}`}>
                    SCORE: {quizStats.score.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                <div 
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${((currentQuizIndex + 1)/10)*100}%` }}
                />
              </div>

              {/* Question Card */}
              <div className={`rounded-3xl p-5 border relative overflow-hidden ${
                darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}>
                <div className="space-y-1.5">
                  <span className={`text-[10px] font-bold tracking-widest font-mono uppercase px-2 py-0.5 rounded-md inline-block ${
                    darkMode ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"
                  }`}>
                    VERB: {quizQuestions[currentQuizIndex].verb}
                  </span>
                  <h3 className={`text-xl font-black tracking-tight ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                    Choose correct meaning of <span className="text-blue-500 dark:text-blue-400">"{quizQuestions[currentQuizIndex].phrase}"</span>
                  </h3>
                </div>
              </div>

              {/* Multi-choice options */}
              <div className="space-y-2.5">
                {quizQuestions[currentQuizIndex].options.map((option: string, idx: number) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isCorrectAnswer = option === quizQuestions[currentQuizIndex].correctMeaning;
                  const isPickedAnswer = option === selectedOption;

                  let optionStyle = darkMode
                    ? "bg-[#161b22] border-slate-800 hover:border-slate-700 text-slate-300"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-xs";

                  if (isAnswered) {
                    if (isCorrectAnswer) {
                      // Correct option always highlighted green
                      optionStyle = "bg-emerald-500/15 border-emerald-500 text-emerald-400";
                    } else if (isPickedAnswer) {
                      // If user picked wrong, show red
                      optionStyle = "bg-rose-500/15 border-rose-500 text-rose-400";
                    } else {
                      optionStyle = "opacity-50 border-slate-800/40 text-slate-500";
                    }
                  }

                  return (
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      key={option}
                      disabled={isAnswered}
                      onClick={() => handlePickOption(option)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all text-xs font-semibold ${optionStyle}`}
                    >
                      <span className={`w-6 h-6 shrink-0 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold ${
                        isAnswered && isCorrectAnswer
                          ? "bg-emerald-500 text-white"
                          : isAnswered && isPickedAnswer
                            ? "bg-rose-500 text-white"
                            : darkMode ? "bg-slate-850 text-slate-400" : "bg-slate-100 text-slate-600"
                      }`}>
                        {letter}
                      </span>
                      <span className="leading-relaxed flex-1">{option}</span>

                      {/* feedback icons */}
                      {isAnswered && isCorrectAnswer && <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />}
                      {isAnswered && isPickedAnswer && !isCorrectAnswer && <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanatory solution card revealed after answering */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-3xl p-5 border space-y-3 ${
                      darkMode ? "bg-slate-900/60 border-slate-800" : "bg-slate-100/50 border-slate-200"
                    }`}
                  >
                    <div className="flex gap-2 items-center text-xs font-bold text-blue-500 uppercase tracking-widest font-mono">
                      <BookOpenCheck className="w-4 h-4" />
                      <span>Vocabulary Solution EXPLAINED</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">हिन्दी अर्थ (Hindi Meaning)</span>
                      <p className="text-xs font-bold text-amber-500 dark:text-amber-400">
                        {quizQuestions[currentQuizIndex].correctHindi}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Context Example Sentence</span>
                      <p className={`text-xs italic leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                        "{quizQuestions[currentQuizIndex].example}"
                      </p>
                    </div>

                    <button
                      onClick={handleNextQuestion}
                      className="w-full mt-2.5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold font-display tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/20 active:scale-95"
                    >
                      <span>{currentQuizIndex < quizQuestions.length - 1 ? "NEXT QUESTION" : "FINISH PRACTICE"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            // Quiz completed summary view
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6 space-y-6"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto text-white shadow-xl shadow-amber-500/20">
                <Award className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-extrabold text-blue-500 font-mono tracking-widest block uppercase">
                  PRACTICE SESSION COMPLETED
                </span>
                <h3 className={`text-2xl font-black tracking-tight ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                  Test Performance Report
                </h3>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-4 rounded-2xl border text-center ${darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"}`}>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">FINAL SCORE</span>
                  <strong className="text-xl font-black font-display text-blue-500">
                    {quizStats.score.toFixed(1)} pts
                  </strong>
                </div>

                <div className={`p-4 rounded-2xl border text-center ${darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"}`}>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">ACCURACY</span>
                  <strong className="text-xl font-black font-display text-emerald-500">
                    {quizStats.attempted > 0 ? Math.round((quizStats.correct / quizStats.attempted) * 100) : 0}%
                  </strong>
                </div>

                <div className={`p-4 rounded-2xl border text-center ${darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"}`}>
                  <span className="text-[10px] text-rose-500/80 dark:text-rose-400/80 font-mono uppercase block mb-1">CORRECT</span>
                  <strong className={`text-xl font-black font-display text-slate-400 dark:text-slate-200`}>
                    {quizStats.correct} / 10
                  </strong>
                </div>

                <div className={`p-4 rounded-2xl border text-center ${darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"}`}>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">WRONG ANSWERS</span>
                  <strong className="text-xl font-black font-display text-rose-500">
                    {quizStats.wrong}
                  </strong>
                </div>
              </div>

              {/* Scoring Schema explanation */}
              <p className={`text-[10px] font-mono leading-relaxed px-4 py-2.5 rounded-xl border ${
                darkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
              }`}>
                Performance was scored under standard SSC marking: <strong>+2.0</strong> marks per Correct and <strong>-0.5</strong> penalty per Incorrect response.
              </p>

              {/* Action buttons */}
              <button
                onClick={startNewQuiz}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold font-display tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/20 active:scale-95"
              >
                <RefreshCw className="w-4 h-4" />
                <span>START A NEW PRACTICE SESSION</span>
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
