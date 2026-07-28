import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Award, CheckCircle } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small buffer after 100%
          return 100;
        }
        return prev + 4; // increment progress
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0d1117] flex flex-col items-center justify-between p-8 z-50 overflow-hidden">
      {/* Top ambient glow */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[80px]" />

      <div /> {/* Spacer */}

      {/* Main Logo Content */}
      <div className="flex flex-col items-center space-y-6 text-center">
        <motion.div
          initial={{ scale: 0.5, rotate: -15, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.2 }}
          className="relative w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.25)] border-2 border-amber-300/40"
        >
          <BookOpen className="w-12 h-12 text-[#0d1117] stroke-[2.5]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute -top-2 -right-2 bg-sky-500 rounded-full p-1 border-2 border-[#0d1117]"
          >
            <Award className="w-4 h-4 text-[#0d1117] stroke-[2.5]" />
          </motion.div>
        </motion.div>

        <div className="space-y-2">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="font-display text-4xl font-extrabold tracking-wider text-amber-400"
          >
            SSC VOCAB HUB
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xs text-slate-400 tracking-widest font-mono uppercase"
          >
            Rojgar with Ankit · PYQ Series
          </motion.p>
        </div>
      </div>

      {/* Progress & Bottom Info */}
      <div className="w-full max-w-xs flex flex-col items-center space-y-8 pb-12">
        <div className="w-full space-y-2">
          <div className="flex justify-between items-center text-xs font-mono text-slate-500">
            <span>Optimizing Vocabulary Database...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="text-center">
          <p className="text-[10px] text-slate-500 tracking-wider">
            Created for SSC Aspirants
          </p>
          <p className="text-[9px] text-amber-500/60 mt-1 font-mono">
            v1.0.0 (EAS Active Build)
          </p>
        </div>
      </div>
    </div>
  );
}
