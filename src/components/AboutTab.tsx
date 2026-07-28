import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, Shield, FileCode, CheckCircle, Copy, Info, 
  HelpCircle, Star, Sparkles, AlertCircle, BookOpen, 
  ExternalLink, Smartphone, ChevronRight, RotateCcw 
} from "lucide-react";
import { TestStats } from "../types";

interface AboutTabProps {
  aStats: TestStats;
  bStats: TestStats;
  cStats: TestStats;
  dStats: TestStats;
  eStats: TestStats;
  totalAWords: number;
  totalBWords: number;
  totalCWords: number;
  totalDWords: number;
  totalEWords: number;
  darkMode: boolean;
  onResetOnboarding: () => void;
}

export default function AboutTab({ 
  aStats, 
  bStats, 
  cStats,
  dStats,
  eStats,
  totalAWords, 
  totalBWords, 
  totalCWords,
  totalDWords,
  totalEWords,
  darkMode,
  onResetOnboarding
}: AboutTabProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const completedACount = aStats.answers.filter((a) => a !== null).length;
  const completedBCount = bStats.answers.filter((a) => a !== null).length;
  const completedCCount = cStats.answers.filter((a) => a !== null).length;
  const completedDCount = dStats.answers.filter((a) => a !== null).length;
  const completedECount = eStats.answers.filter((a) => a !== null).length;

  const triggerCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const sampleAppJson = `{
  "expo": {
    "name": "SSC Vocab Hub",
    "slug": "ssc-vocab-hub",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "dark",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#0d1117"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#0d1117"
      },
      "package": "com.ssc.vocab.hub"
    }
  }
}`;

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto p-5 space-y-6 no-scrollbar ${
      darkMode ? "bg-[#0d1117]" : "bg-[#F8FAFC]"
    }`}>
      {/* 1. App Title Info Card */}
      <div className={`text-center space-y-3.5 py-6 rounded-3xl border relative overflow-hidden shadow-sm ${
        darkMode 
          ? "bg-[#161b22] border-slate-800" 
          : "bg-white border-slate-200"
      }`}>
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <BookOpen className="w-24 h-24 text-blue-500" />
        </div>

        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-blue-500/25">
          <Award className="w-9 h-9 text-white stroke-[2]" />
        </div>

        <div className="space-y-1">
          <h2 className={`font-display text-3xl font-extrabold tracking-wide ${
            darkMode ? "text-blue-400" : "text-blue-600"
          }`}>
            SSC VOCAB HUB
          </h2>
          <p className={`text-xs font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            Engineered for Competitive Excellence
          </p>
          <p className={`text-[10px] font-mono inline-block px-3 py-1 rounded-full border ${
            darkMode 
              ? "bg-slate-900 border-slate-800 text-slate-400" 
              : "bg-slate-100 border-slate-200 text-slate-500"
          }`}>
            v1.0.0 (EAS Active Build)
          </p>
        </div>
      </div>

      {/* 2. Onboarding Tutorial Replay */}
      <div className={`rounded-3xl p-4 border flex items-center justify-between shadow-sm ${
        darkMode 
          ? "bg-gradient-to-r from-blue-900/10 to-transparent border-slate-800 text-slate-200" 
          : "bg-gradient-to-r from-blue-50 to-transparent border-blue-100 text-slate-800"
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-xl ${
            darkMode ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"
          }`}>
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold font-sans">New to the platform?</h4>
            <p className="text-[10px] text-slate-400">Review app guidelines & tutorial</p>
          </div>
        </div>
        <button
          onClick={onResetOnboarding}
          className="text-xs font-bold py-1.5 px-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-md shadow-blue-500/10 flex items-center gap-1 active:scale-95"
        >
          <RotateCcw className="w-3 h-3" /> Replay Tour
        </button>
      </div>

      {/* 3. Detailed Stats Card */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">
          AGGREGATED STUDY STATS
        </h3>
        <div className={`border rounded-3xl p-4 divide-y shadow-sm ${
          darkMode 
            ? "bg-[#161b22] border-slate-800 divide-slate-800 text-slate-300" 
            : "bg-white border-slate-200 divide-slate-100 text-slate-700"
        }`}>
          <div className="pb-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Letter A-Vocab Covered</span>
              <span className="font-mono font-bold">{completedACount} / {totalAWords} words</span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>└ Mock Score / Accuracy</span>
              <span className="font-mono font-bold text-blue-500">{aStats.score.toFixed(1)} pts ({aStats.accuracy}%)</span>
            </div>
          </div>
          
          <div className="py-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Letter B-Vocab Covered</span>
              <span className="font-mono font-bold">{completedBCount} / {totalBWords} words</span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>└ Mock Score / Accuracy</span>
              <span className="font-mono font-bold text-indigo-500">{bStats.score.toFixed(1)} pts ({bStats.accuracy}%)</span>
            </div>
          </div>

          <div className="py-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Letter C-Vocab Covered</span>
              <span className="font-mono font-bold">{completedCCount} / {totalCWords} words</span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>└ Mock Score / Accuracy</span>
              <span className="font-mono font-bold text-purple-500">{cStats.score.toFixed(1)} pts ({cStats.accuracy}%)</span>
            </div>
          </div>

          <div className="py-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Letter D-Vocab Covered</span>
              <span className="font-mono font-bold">{completedDCount} / {totalDWords} words</span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>└ Mock Score / Accuracy</span>
              <span className="font-mono font-bold text-amber-500">{dStats.score.toFixed(1)} pts ({dStats.accuracy}%)</span>
            </div>
          </div>

          <div className="py-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Letter E-Vocab Covered</span>
              <span className="font-mono font-bold">{completedECount} / {totalEWords} words</span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>└ Mock Score / Accuracy</span>
              <span className="font-mono font-bold text-teal-500">{eStats.score.toFixed(1)} pts ({eStats.accuracy}%)</span>
            </div>
          </div>

          <div className="pt-3 flex justify-between items-center text-xs">
            <span className="font-semibold">Target Exam Season</span>
            <span className="font-extrabold text-blue-500 dark:text-blue-400">SSC CGL / CHSL 2026</span>
          </div>
        </div>
      </div>

      {/* 4. EAS Build Instruction Card */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <Smartphone className="w-4.5 h-4.5 text-blue-500" />
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">
            EXPO EAS ANDROID COMPILING GUIDE
          </h3>
        </div>

        <div className={`border rounded-3xl p-4 space-y-4 shadow-sm ${
          darkMode 
            ? "bg-[#161b22] border-slate-800 text-slate-300" 
            : "bg-white border-slate-200 text-slate-700"
        }`}>
          <p className="text-xs leading-relaxed">
            This workspace utilizes standard React Native compliant modules. You can easily port these screens and files straight into a native <strong>Expo workspace</strong> to compile your custom APK!
          </p>

          <div className="space-y-3 pt-1">
            <h4 className="text-xs font-extrabold text-blue-500 dark:text-blue-400 flex items-center gap-1">
              <ChevronRight className="w-3.5 h-3.5" />
              CLI Command Sequences:
            </h4>
            
            <div className="text-xs space-y-3">
              <div className="space-y-1">
                <p className="font-bold text-[11px]">1. Setup Expo Blank Project</p>
                <div className={`p-2.5 rounded-xl border font-mono text-[10px] flex items-center justify-between ${
                  darkMode ? "bg-slate-950/60 border-slate-800 text-blue-400" : "bg-slate-50 border-slate-200 text-blue-600"
                }`}>
                  <span>npx create-expo-app ssc-vocab-hub --template blank-typescript</span>
                  <button
                    onClick={() => triggerCopy("npx create-expo-app ssc-vocab-hub --template blank-typescript", "init")}
                    className="text-slate-400 hover:text-blue-500 transition-all active:scale-95"
                  >
                    {copiedText === "init" ? "Copied" : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[11px]">2. Install EAS CLI Tool</p>
                <div className={`p-2.5 rounded-xl border font-mono text-[10px] flex items-center justify-between ${
                  darkMode ? "bg-slate-950/60 border-slate-800 text-blue-400" : "bg-slate-50 border-slate-200 text-blue-600"
                }`}>
                  <span>npm install -g eas-cli && eas login</span>
                  <button
                    onClick={() => triggerCopy("npm install -g eas-cli && eas login", "eas-cli")}
                    className="text-slate-400 hover:text-blue-500 transition-all active:scale-95"
                  >
                    {copiedText === "eas-cli" ? "Copied" : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[11px]">3. Trigger Android Preview APK Build</p>
                <div className={`p-2.5 rounded-xl border font-mono text-[10px] flex items-center justify-between ${
                  darkMode ? "bg-slate-950/60 border-slate-800 text-blue-400" : "bg-slate-50 border-slate-200 text-blue-600"
                }`}>
                  <span>eas build --platform android --profile preview</span>
                  <button
                    onClick={() => triggerCopy("eas build --platform android --profile preview", "cmd")}
                    className="text-slate-400 hover:text-blue-500 transition-all active:scale-95"
                  >
                    {copiedText === "cmd" ? "Copied" : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sample app.json config preview */}
          <div className="space-y-2 pt-2 border-t border-slate-800/30">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Sample Expo app.json config</span>
              <button
                onClick={() => triggerCopy(sampleAppJson, "json")}
                className="text-xs text-blue-500 font-bold font-mono hover:underline flex items-center gap-1 active:scale-95"
              >
                {copiedText === "json" ? "Copied Config!" : "Copy app.json"}
              </button>
            </div>
            <pre className={`p-3 rounded-2xl border text-[10px] font-mono overflow-x-auto max-h-40 ${
              darkMode ? "bg-slate-950/40 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
            }`}>
              {sampleAppJson}
            </pre>
          </div>
        </div>
      </div>

      {/* 5. Strategy Banner */}
      <div className={`p-4 border rounded-3xl space-y-2 shadow-sm ${
        darkMode 
          ? "bg-[#2563EB]/5 border-blue-500/20" 
          : "bg-blue-50/50 border-blue-100"
      }`}>
        <h4 className={`text-xs font-bold flex items-center gap-1.5 ${
          darkMode ? "text-blue-400" : "text-blue-600"
        }`}>
          <Sparkles className="w-4 h-4 fill-current" />
          High-Yield Vocabulary Strategy
        </h4>
        <p className={`text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Vocabulary contributes over 40% of the total marks in the SSC CGL English Section. Focus heavily on repeating PYQs from the RWA (Rojgar with Ankit) series. Master these synonyms to lock in an absolute full score in your exams!
        </p>
      </div>

      {/* Footer footer */}
      <div className="text-center pt-2 pb-8">
        <p className="text-[10px] text-slate-500 font-mono">
          © 2026 SSC Vocab Hub · Created for Success
        </p>
      </div>
    </div>
  );
}
