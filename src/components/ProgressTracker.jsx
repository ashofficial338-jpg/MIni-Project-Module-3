import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

import {
  Activity,
  Flame,
  Trophy,
  ChevronUp,
  ChevronDown,
  Crown,
  Sparkles,
  Zap,
  Star,
  Target,
} from "lucide-react";

function ProgressTracker() {
  const [progress, setProgress] = useState(75);

  // LEVEL SYSTEM
  const [level, setLevel] = useState("Elite");

  // XP SYSTEM
  const [xp, setXp] = useState(750);

  // ACHIEVEMENT POPUP
  const [showAchievement, setShowAchievement] =
    useState(false);

  // MOTIVATION QUOTES
  const quotes = [
    "🔥 Pain is temporary. Pride is forever.",
    "💪 Stronger every single day.",
    "⚡ Sweat now, shine later.",
    "🏆 Champions never quit.",
    "🚀 Push yourself beyond limits.",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  // LEVEL UPDATE
  useEffect(() => {
    if (progress >= 100) {
      setLevel("Legend");

      // CONFETTI EFFECT
      confetti({
        particleCount: 300,
        spread: 120,
      });

      // SHOW ACHIEVEMENT
      setShowAchievement(true);

      setTimeout(() => {
        setShowAchievement(false);
      }, 4000);
    } else if (progress >= 75) {
      setLevel("Elite");
    } else if (progress >= 50) {
      setLevel("Pro");
    } else {
      setLevel("Beginner");
    }

    // RANDOM QUOTE
    const randomQuote =
      quotes[
        Math.floor(Math.random() * quotes.length)
      ];

    setQuote(randomQuote);
  }, [progress]);

  // INCREASE
  const increaseProgress = () => {
    if (progress < 100) {
      setProgress(progress + 5);
      setXp((prev) => prev + 50);
    }
  };

  // DECREASE
  const decreaseProgress = () => {
    if (progress > 0) {
      setProgress(progress - 5);
      setXp((prev) => prev - 30);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-6 relative overflow-hidden">

      {/* ANIMATED BACKGROUND */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-500/20 blur-3xl rounded-full animate-pulse"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full animate-bounce"></div>

      {/* FLOATING SPARKLES */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute top-20 right-20"
      >
        <Sparkles
          className="text-yellow-400"
          size={40}
        />
      </motion.div>

      {/* CARD */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
          y: 50,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="relative z-10 w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/10 rounded-[35px] shadow-2xl p-8 overflow-hidden"
      >
        {/* GLOW */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/20 rounded-full blur-3xl"></div>

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Activity
                className="text-red-500"
                size={34}
              />
              Progress
            </h2>

            <p className="text-gray-400 mt-2">
              Push Beyond Your Limits 🚀
            </p>
          </div>

          {/* LEVEL BADGE */}
          <motion.div
            whileHover={{
              rotate: 10,
              scale: 1.1,
            }}
            className="bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-2xl shadow-lg"
          >
            <Trophy
              className="text-white"
              size={28}
            />
          </motion.div>
        </div>

        {/* LEVEL CARD */}
        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 flex items-center justify-between mb-6">

          <div>
            <p className="text-gray-400 text-sm">
              Current Level
            </p>

            <h3 className="text-2xl font-bold text-yellow-400">
              {level}
            </h3>
          </div>

          <Crown
            className="text-yellow-400"
            size={34}
          />
        </div>

        {/* CIRCLE */}
        <div className="flex justify-center items-center relative mb-8">
          <div className="relative w-56 h-56">

            <svg className="w-full h-full rotate-[-90deg]">

              {/* BG */}
              <circle
                cx="112"
                cy="112"
                r="90"
                stroke="#2d2d2d"
                strokeWidth="15"
                fill="transparent"
              />

              {/* PROGRESS */}
              <motion.circle
                cx="112"
                cy="112"
                r="90"
                stroke="url(#gradient)"
                strokeWidth="15"
                fill="transparent"
                strokeLinecap="round"
                strokeDasharray={565}
                strokeDashoffset={
                  565 - (565 * progress) / 100
                }
                animate={{
                  strokeDashoffset:
                    565 - (565 * progress) / 100,
                }}
                transition={{
                  duration: 1,
                }}
              />

              {/* GRADIENT */}
              <defs>
                <linearGradient
                  id="gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="#ef4444"
                  />

                  <stop
                    offset="100%"
                    stopColor="#f97316"
                  />
                </linearGradient>
              </defs>
            </svg>

            {/* CENTER */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
              >
                <Flame
                  className="text-orange-400 mb-2"
                  size={32}
                />
              </motion.div>

              <h1 className="text-5xl font-bold text-white">
                {progress}%
              </h1>

              <p className="text-gray-400 mt-2">
                Completed
              </p>
            </div>
          </div>
        </div>

        {/* XP BAR */}
        <div className="mb-6">
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-300">
              XP Progress
            </span>

            <span className="text-cyan-400">
              {xp} XP
            </span>
          </div>

          <div className="w-full h-4 bg-black/40 rounded-full overflow-hidden">
            <motion.div
              animate={{
                width: `${progress}%`,
              }}
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">

          {/* INCREASE */}
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0px 0px 20px rgb(239,68,68)",
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={increaseProgress}
            className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-2xl flex items-center justify-center gap-2 font-semibold shadow-lg"
          >
            <ChevronUp size={22} />
            Increase
          </motion.button>

          {/* DECREASE */}
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={decreaseProgress}
            className="flex-1 bg-white/10 border border-white/10 text-white py-4 rounded-2xl flex items-center justify-center gap-2 font-semibold"
          >
            <ChevronDown size={22} />
            Decrease
          </motion.button>
        </div>

        {/* AI MOTIVATION */}
        <motion.div
          key={quote}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mt-8 bg-black/40 border border-yellow-500/20 rounded-2xl p-4 flex items-center gap-3"
        >
          <Zap
            className="text-yellow-400"
            size={24}
          />

          <p className="text-gray-200">
            {quote}
          </p>
        </motion.div>

        {/* ACHIEVEMENT */}
        <AnimatePresence>
          {showAchievement && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.7,
              }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50 rounded-[35px]"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
              >
                <Star
                  className="text-yellow-400"
                  size={80}
                />
              </motion.div>

              <h1 className="text-4xl font-bold text-white mt-4">
                Achievement Unlocked
              </h1>

              <p className="text-gray-300 mt-3">
                🏆 You completed the challenge!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER TEXT */}
        <motion.div
          key={progress}
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="text-center mt-8"
        >
          <p className="text-lg text-gray-300">
            {progress >= 100
              ? "🏆 You Are A Legend!"
              : progress >= 75
              ? "🔥 Almost There!"
              : progress >= 50
              ? "💪 Keep Grinding!"
              : "🚀 Start Your Fitness Journey!"}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default ProgressTracker;