import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, Volume2, ChevronLeft, ChevronRight, Shuffle, 
  RotateCcw, Sparkles, BookOpen, Layers, Check, ArrowRight, HelpCircle
} from "lucide-react";
import { QUESTIONS_A } from "../data/questionsA";
import { QUESTIONS as QUESTIONS_B } from "../data/questions";
import { QUESTIONS_C } from "../data/questionsC";
import { QUESTIONS_D } from "../data/questionsD";
import { QUESTIONS_E } from "../data/questionsE";
import { Question } from "../types";

export interface QuestionWithLetter extends Question {
  letter: "A" | "B" | "C" | "D" | "E";
}

interface VocabularyFlashcardsProps {
  currentLetter: "A" | "B" | "C" | "D" | "E";
  bookmarkedWords: string[];
  onToggleBookmark: (word: string) => void;
  darkMode: boolean;
  onGoToStudy: () => void;
}

export default function VocabularyFlashcards({
  currentLetter,
  bookmarkedWords,
  onToggleBookmark,
  darkMode,
  onGoToStudy,
}: VocabularyFlashcardsProps) {
  // Combine all questions across letters A-E with letter tag
  const allVocabQuestions = useMemo<QuestionWithLetter[]>(() => {
    return [
      ...QUESTIONS_A.map((q) => ({ ...q, letter: "A" as const })),
      ...QUESTIONS_B.map((q) => ({ ...q, letter: "B" as const })),
      ...QUESTIONS_C.map((q) => ({ ...q, letter: "C" as const })),
      ...QUESTIONS_D.map((q) => ({ ...q, letter: "D" as const })),
      ...QUESTIONS_E.map((q) => ({ ...q, letter: "E" as const })),
    ];
  }, []);

  // Filter mode: 'current' (current letter tab) or 'all' (all letters A-E)
  const [scope, setScope] = useState<"current" | "all">("current");

  // Deck calculation based on bookmarks
  const originalDeck = useMemo(() => {
    return allVocabQuestions.filter((q) => {
      const isBookmarked = bookmarkedWords.includes(q.word);
      if (!isBookmarked) return false;
      if (scope === "current") {
        return q.letter === currentLetter;
      }
      return true;
    });
  }, [allVocabQuestions, bookmarkedWords, scope, currentLetter]);

  // Active deck state (supports shuffling)
  const [deck, setDeck] = useState<QuestionWithLetter[]>(originalDeck);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  // Sync deck when bookmarks or scope change
  useEffect(() => {
    setDeck(originalDeck);
    if (currentIndex >= originalDeck.length && originalDeck.length > 0) {
      setCurrentIndex(originalDeck.length - 1);
    } else if (originalDeck.length === 0) {
      setCurrentIndex(0);
    }
    setIsFlipped(false);
  }, [originalDeck]);

  const currentCard = deck[currentIndex];

  // TTS audio playback
  const handleSpeak = (e: React.MouseEvent, word: string) => {
    e.stopPropagation();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      setSpeakingWord(word);
      utterance.onend = () => setSpeakingWord(null);
      utterance.onerror = () => setSpeakingWord(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNext = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleShuffle = () => {
    if (deck.length <= 1) return;
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const currentLetterBookmarksCount = useMemo(() => {
    return allVocabQuestions.filter((q) => q.letter === currentLetter && bookmarkedWords.includes(q.word)).length;
  }, [allVocabQuestions, currentLetter, bookmarkedWords]);

  const allLettersBookmarksCount = useMemo(() => {
    return allVocabQuestions.filter((q) => bookmarkedWords.includes(q.word)).length;
  }, [allVocabQuestions, bookmarkedWords]);

  return (
    <div className="p-4 space-y-4 flex flex-col min-h-full pb-16">
      {/* Scope Selector Header */}
      <div className={`p-3 rounded-2xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5 ${
        darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200"
      }`}>
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl ${
            darkMode ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-amber-100 text-amber-700"
          }`}>
            <Star className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h3 className={`text-xs font-black uppercase tracking-wider ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
              Vocabulary Flashcards
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Only Bookmarked Words ({deck.length} in stack)
            </p>
          </div>
        </div>

        {/* Scope Switcher Pills */}
        <div className={`flex p-1 rounded-xl border text-[10px] font-bold w-full sm:w-auto ${
          darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-100 border-slate-200"
        }`}>
          <button
            onClick={() => {
              setScope("current");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
              scope === "current"
                ? "bg-amber-500 text-slate-950 shadow-sm font-extrabold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span>Letter '{currentLetter}' ({currentLetterBookmarksCount})</span>
          </button>
          <button
            onClick={() => {
              setScope("all");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
              scope === "all"
                ? "bg-amber-500 text-slate-950 shadow-sm font-extrabold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span>All Letters ({allLettersBookmarksCount})</span>
          </button>
        </div>
      </div>

      {/* Main Flashcard Container or Empty State */}
      {deck.length > 0 && currentCard ? (
        <div className="space-y-4">
          {/* Progress bar and counter */}
          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 px-1">
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isFlipped ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`} />
              {isFlipped ? "ANSWER SIDE" : "QUESTION SIDE"}
            </span>
            <span>CARD {currentIndex + 1} OF {deck.length}</span>
          </div>

          <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-900" : "bg-slate-200"}`}>
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
            />
          </div>

          {/* Interactive Flip Card */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <motion.div
              key={currentCard.word + (isFlipped ? "-back" : "-front")}
              initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`min-h-[340px] rounded-3xl p-6 border flex flex-col justify-between relative shadow-lg transition-all ${
                darkMode 
                  ? isFlipped 
                    ? "bg-gradient-to-b from-[#1c2128] to-[#161b22] border-amber-500/40 shadow-amber-500/5"
                    : "bg-gradient-to-b from-[#161b22] to-[#0d1117] border-slate-800 hover:border-amber-500/30" 
                  : isFlipped 
                    ? "bg-gradient-to-b from-amber-50/80 to-white border-amber-300 shadow-amber-100"
                    : "bg-white border-slate-200 hover:border-amber-300"
              }`}
            >
              {/* Top Controls Bar */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-lg border ${
                    darkMode ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-amber-100 text-amber-800 border-amber-200"
                  }`}>
                    LETTER {currentCard.letter}
                  </span>
                  
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    darkMode ? "bg-slate-900 text-slate-400 border-slate-800" : "bg-slate-100 text-slate-500 border-slate-200"
                  }`}>
                    #{allVocabQuestions.findIndex(q => q.word === currentCard.word) + 1}
                  </span>
                </div>

                <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={(e) => handleSpeak(e, currentCard.word)}
                    title="Listen Pronunciation"
                    className={`p-2 rounded-full border transition-all active:scale-95 ${
                      speakingWord === currentCard.word
                        ? "bg-amber-500 text-slate-950 border-amber-500 animate-pulse"
                        : darkMode
                          ? "bg-slate-900 text-slate-300 border-slate-800 hover:text-amber-400"
                          : "bg-slate-100 text-slate-600 border-slate-200 hover:text-amber-600"
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(currentCard.word);
                    }}
                    title="Toggle Bookmark"
                    className="p-2 rounded-full text-amber-400 hover:text-amber-300 transition-transform active:scale-125"
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>

              {/* Card Center Content */}
              {!isFlipped ? (
                /* FRONT SIDE */
                <div className="my-auto text-center space-y-4 py-6">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-400 block">
                    Target Word
                  </span>

                  <h2 className={`font-display text-4xl sm:text-5xl font-black tracking-wide ${
                    darkMode ? "text-amber-400" : "text-amber-600"
                  }`}>
                    {currentCard.word}
                  </h2>

                  <div className="pt-4 flex justify-center">
                    <span className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                      darkMode
                        ? "bg-slate-900/80 text-slate-300 border-slate-800 hover:border-amber-500/40"
                        : "bg-slate-100 text-slate-700 border-slate-200 hover:border-amber-300"
                    }`}>
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Tap card to reveal Hindi & English meaning 🔄
                    </span>
                  </div>
                </div>
              ) : (
                /* BACK SIDE */
                <div className="my-auto space-y-4 py-2">
                  {/* Meanings */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b pb-3 border-slate-700/30">
                      <div>
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                          Hindi Meaning (हिंदी अर्थ)
                        </span>
                        <p className={`text-xl font-extrabold mt-0.5 ${
                          darkMode ? "text-emerald-400" : "text-emerald-700"
                        }`}>
                          {currentCard.hin}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                          English Meaning
                        </span>
                        <p className={`text-xs font-semibold mt-0.5 max-w-xs ${
                          darkMode ? "text-slate-200" : "text-slate-800"
                        }`}>
                          {currentCard.eng}
                        </p>
                      </div>
                    </div>

                    {/* Example Usage */}
                    <div className={`p-3 rounded-2xl border text-xs space-y-1 ${
                      darkMode ? "bg-slate-950/80 border-slate-850" : "bg-slate-50 border-slate-200"
                    }`}>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                        Exam Example Sentence
                      </span>
                      <p className={`italic ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                        "{currentCard.example}"
                      </p>
                      <p className={`font-bold text-xs ${darkMode ? "text-amber-400" : "text-amber-700"}`}>
                        {currentCard.hin_ex}
                      </p>
                    </div>

                    {/* Key Synonyms / Options */}
                    {currentCard.related && currentCard.related.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                          Synonyms & Related Words
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentCard.related.map((rel, idx) => (
                            <span 
                              key={idx}
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                                darkMode 
                                  ? "bg-amber-500/10 text-amber-300 border-amber-500/20" 
                                  : "bg-amber-100 text-amber-800 border-amber-200"
                              }`}
                            >
                              {rel}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Bottom Flip Cue */}
              <div className="text-center pt-2 border-t border-slate-700/20">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {isFlipped ? "Tap to Flip back to Word 🔄" : "Click anywhere on the card to flip"}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Navigation and Shuffle controls */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              onClick={handlePrev}
              className={`flex-1 py-3 px-4 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 ${
                darkMode
                  ? "bg-[#161b22] text-slate-200 border-slate-800 hover:border-slate-700"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-xs"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleShuffle}
              title="Shuffle Deck"
              className={`p-3 rounded-2xl border transition-all active:scale-95 ${
                darkMode
                  ? "bg-[#161b22] text-amber-400 border-slate-800 hover:border-amber-500/30"
                  : "bg-white text-amber-600 border-slate-200 hover:border-amber-300 shadow-xs"
              }`}
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className={`flex-1 py-3 px-4 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 ${
                darkMode
                  ? "bg-amber-500 text-slate-950 border-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/20"
                  : "bg-amber-500 text-slate-950 border-amber-500 hover:bg-amber-400 shadow-md shadow-amber-500/20"
              }`}
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Empty State when no words are bookmarked */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-3xl border p-8 text-center space-y-5 my-auto ${
            darkMode ? "bg-[#161b22] border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}
        >
          <div className="relative inline-block">
            <div className={`p-5 rounded-3xl border inline-block ${
              darkMode ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : "bg-amber-50 border-amber-200 text-amber-600"
            }`}>
              <Star className="w-12 h-12 stroke-[1.5]" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 rounded-full p-1.5">
              <Layers className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-2 max-w-sm mx-auto">
            <h3 className={`text-lg font-black tracking-tight ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
              No Bookmarked Words in Flashcards
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Flashcards <strong className="text-amber-400">kewal unhi words ke banege jinhe aap bookmark karenge</strong>.
            </p>
            <div className={`text-left p-3.5 rounded-2xl border text-xs space-y-1.5 mt-3 ${
              darkMode ? "bg-slate-950/60 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-700"
            }`}>
              <div className="font-bold flex items-center gap-1.5 text-amber-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Jaise:</span>
              </div>
              <p className="text-[11px] leading-normal">
                Letter <strong>'{currentLetter}'</strong> Study Cards me jaakar kisi bhi word (jaise <strong>'Abhor'</strong> ya <strong>'Abolish'</strong>) ke corner me ⭐ <strong>Bookmark Icon</strong> par tap karein. Wo turant aapke Flashcards Deck me include ho jayega!
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            {scope === "current" && allLettersBookmarksCount > 0 && (
              <button
                onClick={() => setScope("all")}
                className={`px-5 py-3 rounded-2xl border text-xs font-bold transition-all ${
                  darkMode ? "bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700" : "bg-slate-100 text-slate-800 border-slate-200"
                }`}
              >
                View All Letters Bookmarks ({allLettersBookmarksCount})
              </button>
            )}

            <button
              onClick={onGoToStudy}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-2xl font-bold text-xs tracking-wide shadow-lg shadow-amber-500/20 transition-all active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Go to Study Cards</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
