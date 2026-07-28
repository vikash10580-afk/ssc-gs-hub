import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ArrowRight, BookOpen, Trophy, Star, Sparkles, ShieldCheck } from "lucide-react";

interface OnboardingScreenProps {
  onComplete: () => void;
  darkMode: boolean;
}

export default function OnboardingScreen({ onComplete, darkMode }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Master High-Yield PYQs",
      description: "Dive deep into the handpicked synonyms and one-word substitutions from the famous Rojgar with Ankit (RWA) series. Real exam-tested words.",
      icon: (
        <div className={`w-28 h-28 rounded-3xl flex items-center justify-center relative ${
          darkMode 
            ? "bg-blue-500/10 border border-blue-500/20 text-blue-400" 
            : "bg-blue-50 text-blue-600 border border-blue-200"
        }`}>
          <BookOpen className="w-14 h-14 stroke-[1.8]" />
          <div className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 p-2 rounded-2xl shadow-lg shadow-amber-500/20 border-2 border-white dark:border-slate-900">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>
        </div>
      ),
      badge: "LATEST CGL 2026 DECK",
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: 2,
      title: "Real Exam Mock Testing",
      description: "Put your knowledge to the test with our smart simulator. Replicates actual marking schemes (+2.0 points for correct, -0.5 points for wrong responses).",
      icon: (
        <div className={`w-28 h-28 rounded-3xl flex items-center justify-center relative ${
          darkMode 
            ? "bg-amber-500/10 border border-amber-500/20 text-amber-400" 
            : "bg-amber-50 text-amber-600 border border-amber-200"
        }`}>
          <Trophy className="w-14 h-14 stroke-[1.8]" />
          <div className="absolute -top-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-white dark:border-slate-900">
            <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>
      ),
      badge: "LIVE EVALUATION",
      color: "from-amber-500 to-orange-600",
    },
    {
      id: 3,
      title: "Star & Memorize Anywhere",
      description: "Star difficult words for custom study sessions. Full offline caching enables seamless learning on-the-go. Export EAS setup to compile as a native APK.",
      icon: (
        <div className={`w-28 h-28 rounded-3xl flex items-center justify-center relative ${
          darkMode 
            ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
            : "bg-emerald-50 text-emerald-600 border border-emerald-200"
        }`}>
          <Star className="w-14 h-14 fill-current stroke-[1.5]" />
          <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-2 rounded-2xl shadow-lg shadow-blue-500/20 border-2 border-white dark:border-slate-900">
            <span className="text-[10px] font-bold font-mono">APK</span>
          </div>
        </div>
      ),
      badge: "MEMORIZATION TOOLKIT",
      color: "from-emerald-500 to-teal-600",
    },
  ];

  const handleNext = () => {
    if (currentSlide === slides.length - 1) {
      localStorage.setItem("ssc_vocab_onboarded", "true");
      onComplete();
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const current = slides[currentSlide];

  return (
    <div className={`w-full max-w-[410px] h-full flex flex-col justify-between p-7 select-none overflow-hidden relative ${
      darkMode ? "bg-[#0d1117]" : "bg-[#F8FAFC]"
    }`}>
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute -top-12 -left-12 w-48 h-48 rounded-full blur-[80px] transition-colors duration-500 ${
          currentSlide === 0 ? "bg-blue-500/10" : currentSlide === 1 ? "bg-amber-500/10" : "bg-emerald-500/10"
        }`} />
        <div className={`absolute -bottom-12 -right-12 w-48 h-48 rounded-full blur-[80px] transition-colors duration-500 ${
          currentSlide === 0 ? "bg-indigo-500/10" : currentSlide === 1 ? "bg-orange-500/10" : "bg-teal-500/10"
        }`} />
      </div>

      {/* Skip Button */}
      <div className="flex justify-end z-10">
        <button
          onClick={() => {
            localStorage.setItem("ssc_vocab_onboarded", "true");
            onComplete();
          }}
          className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
            darkMode 
              ? "text-slate-400 hover:text-white bg-white/5" 
              : "text-slate-600 hover:text-slate-900 bg-slate-200/50"
          }`}
        >
          Skip
        </button>
      </div>

      {/* Core slide layout */}
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 z-10 py-4">
        {/* Animated Icon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -10 }}
            transition={{ type: "spring", damping: 15 }}
            className="mb-4"
          >
            {current.icon}
          </motion.div>
        </AnimatePresence>

        {/* Badge */}
        <AnimatePresence mode="wait">
          <motion.span
            key={`badge-${currentSlide}`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className={`text-[10px] font-bold tracking-widest px-3 py-1 rounded-full ${
              darkMode 
                ? "bg-slate-800 text-slate-300 border border-slate-700/50" 
                : "bg-slate-100 text-slate-700 border border-slate-200"
            }`}
          >
            {current.badge}
          </motion.span>
        </AnimatePresence>

        {/* Text Details */}
        <div className="space-y-3 px-2">
          <AnimatePresence mode="wait">
            <motion.h2
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className={`font-display text-2xl font-black tracking-wide ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              {current.title}
            </motion.h2>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.1 }}
              className={`text-xs leading-relaxed max-w-xs ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {current.description}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Lower controls (dots + next CTA button) */}
      <div className="flex flex-col space-y-6 z-10">
        {/* Dot indicators */}
        <div className="flex justify-center items-center space-x-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentSlide 
                  ? "w-6 bg-blue-600" 
                  : `w-2 ${darkMode ? "bg-slate-800" : "bg-slate-300"}`
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-[20px] font-display font-extrabold tracking-wider text-sm flex items-center justify-center gap-2 text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all"
        >
          {currentSlide === slides.length - 1 ? (
            <>
              START STUDYING <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </>
          ) : (
            <>
              CONTINUE <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
