import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Star, BookOpen, Volume2, ChevronRight, CornerDownRight } from "lucide-react";
import { QUESTIONS as QUESTIONS_B } from "../data/questions";
import { QUESTIONS_A } from "../data/questionsA";
import { QUESTIONS_C } from "../data/questionsC";
import { QUESTIONS_D } from "../data/questionsD";
import { QUESTIONS_E } from "../data/questionsE";
import { Question } from "../types";

interface SearchBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  bookmarkedWords: string[];
  onToggleBookmark: (word: string) => void;
}

export default function SearchBottomSheet({
  isOpen,
  onClose,
  darkMode,
  bookmarkedWords,
  onToggleBookmark,
}: SearchBottomSheetProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWord, setSelectedWord] = useState<Question | null>(null);

  // Combine all word lists
  const allWords = useMemo(() => {
    return [...QUESTIONS_A, ...QUESTIONS_B, ...QUESTIONS_C, ...QUESTIONS_D, ...QUESTIONS_E];
  }, []);

  // Filter words
  const filteredWords = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return allWords.filter(
      (w) =>
        w.word.toLowerCase().includes(query) ||
        w.eng.toLowerCase().includes(query) ||
        w.hin.toLowerCase().includes(query)
    ).slice(0, 15); // limit to top 15 results for performance
  }, [allWords, searchQuery]);

  // Handle word selection
  const handleSelectWord = (word: Question) => {
    setSelectedWord(selectedWord?.word === word.word ? null : word);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Bottom Sheet Container */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className={`w-full max-h-[82%] rounded-t-[28px] border-t flex flex-col overflow-hidden relative shadow-2xl ${
              darkMode 
                ? "bg-[#161b22] border-slate-800 text-slate-100" 
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            {/* Drag Handle & Close */}
            <div className="flex flex-col items-center py-2.5 relative shrink-0">
              <div className={`w-10 h-1.5 rounded-full ${
                darkMode ? "bg-slate-700" : "bg-slate-300"
              }`} />
              
              <button
                onClick={onClose}
                className={`absolute right-4 top-3 p-1.5 rounded-full transition-colors ${
                  darkMode ? "hover:bg-white/5 text-slate-400" : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title / Description */}
            <div className="px-5 pb-3">
              <h3 className={`font-display text-lg font-extrabold flex items-center gap-2 ${
                darkMode ? "text-blue-400" : "text-blue-600"
              }`}>
                <Search className="w-4 h-4 stroke-[2.5]" />
                GLOBAL SEARCH
              </h3>
              <p className="text-[10px] text-slate-400">
                Search all 415 Letter A, B & C synonyms instantly
              </p>
            </div>

            {/* Search Input */}
            <div className="px-5 pb-3 relative">
              <div className="relative">
                <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 ${
                  darkMode ? "text-slate-500" : "text-slate-400"
                }`} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a word, meaning, or Hindi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-10 py-3 rounded-2xl text-xs border transition-all focus:outline-none ${
                    darkMode
                      ? "bg-slate-950/50 border-slate-800 text-slate-200 focus:border-blue-500/50"
                      : "bg-slate-50 border-slate-200 text-slate-800 focus:border-blue-500/50"
                  }`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Results Scroll View */}
            <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-3">
              {searchQuery.trim() === "" ? (
                // Empty state or Quick links
                <div className="text-center py-12 space-y-3">
                  <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                    darkMode ? "bg-slate-800/40 text-slate-500" : "bg-slate-50 text-slate-400"
                  }`}>
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <p className={`text-xs font-bold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                      Search SSC Vocabulary
                    </p>
                    <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                      Begin typing above to search synonyms, definitions, and Hindi meanings instantly.
                    </p>
                  </div>
                </div>
              ) : filteredWords.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <p className="text-xs text-slate-400">No results found for "{searchQuery}"</p>
                  <p className="text-[10px] text-slate-500">Check spelling or search for another term.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Search Results ({filteredWords.length})
                  </span>
                  
                  {filteredWords.map((wordObj) => {
                    const isStarred = bookmarkedWords.includes(wordObj.word);
                    const isExpanded = selectedWord?.word === wordObj.word;

                    return (
                      <div
                        key={wordObj.word}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isExpanded
                            ? darkMode
                              ? "bg-slate-900/50 border-blue-500/30"
                              : "bg-blue-50/40 border-blue-200"
                            : darkMode
                              ? "bg-slate-950/20 border-slate-800/60 hover:border-slate-800"
                              : "bg-slate-50/50 border-slate-200/60 hover:border-slate-200"
                        }`}
                      >
                        {/* Word Summary Header */}
                        <div
                          onClick={() => handleSelectWord(wordObj)}
                          className="p-3.5 flex items-center justify-between cursor-pointer select-none"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className={`text-sm font-extrabold tracking-wide ${
                                darkMode ? "text-white" : "text-slate-900"
                              }`}>
                                {wordObj.word}
                              </h4>
                              <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded ${
                                wordObj.word.toUpperCase().startsWith("A")
                                  ? "bg-blue-500/10 text-blue-400"
                                  : wordObj.word.toUpperCase().startsWith("B")
                                    ? "bg-indigo-500/10 text-indigo-400"
                                    : "bg-purple-500/10 text-purple-400"
                              }`}>
                                {wordObj.word.toUpperCase().startsWith("A")
                                  ? "Letter A"
                                  : wordObj.word.toUpperCase().startsWith("B")
                                    ? "Letter B"
                                    : "Letter C"}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-1">{wordObj.eng}</p>
                          </div>

                          <div className="flex items-center space-x-2.5 shrink-0 pl-2">
                            {/* Star Toggle */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleBookmark(wordObj.word);
                              }}
                              className={`p-1 rounded-full transition-transform active:scale-125 ${
                                isStarred ? "text-amber-400" : "text-slate-400 hover:text-amber-400"
                              }`}
                            >
                              <Star className={`w-4 h-4 ${isStarred ? "fill-current" : ""}`} />
                            </button>
                            <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${
                              isExpanded ? "rotate-90" : ""
                            }`} />
                          </div>
                        </div>

                        {/* Expanded detail card */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className={`px-4 pb-4 border-t ${
                                darkMode ? "border-slate-800" : "border-slate-200"
                              } space-y-3 pt-3.5`}
                            >
                              <div className="grid grid-cols-2 gap-3.5 text-xs">
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">English Definition</span>
                                  <p className={`font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                                    {wordObj.eng}
                                  </p>
                                </div>
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Hindi (हिंदी)</span>
                                  <p className={`font-bold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                                    {wordObj.hin}
                                  </p>
                                </div>
                              </div>

                              {/* Example sentence */}
                              <div className={`p-2.5 rounded-xl text-xs space-y-1 ${
                                darkMode ? "bg-slate-950/60" : "bg-slate-100"
                              }`}>
                                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Exam Example Usage</span>
                                <p className={`italic ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                                  "{wordObj.example}"
                                </p>
                                <p className={`font-medium ${darkMode ? "text-blue-400" : "text-blue-600"}`}>
                                  {wordObj.hin_ex}
                                </p>
                              </div>

                              {/* Related words/synonyms */}
                              <div className="flex flex-wrap gap-1.5 items-center pt-0.5">
                                <span className="text-[9px] text-slate-400 font-mono">Synonyms:</span>
                                {wordObj.related.map((syn) => (
                                  <span
                                    key={syn}
                                    className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                                      darkMode
                                        ? "bg-blue-500/10 text-blue-400 border-blue-500/15"
                                        : "bg-blue-50 text-blue-600 border-blue-200"
                                    }`}
                                  >
                                    {syn}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
