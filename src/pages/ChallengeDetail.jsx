import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Flame,
  Trophy,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
} from "lucide-react";

import { challenges } from "../services/api";

function ChallengeDetail() {
  const { id } = useParams();

  const challenge = challenges.find(
    (item) => item.id === Number(id)
  );

  // State
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(30);
  const [showStats, setShowStats] = useState(true);

  const targetReps = 50;

  const progress = Math.min((count / targetReps) * 100, 100);
  const caloriesBurned = count * 0.5;

  // Auto open popup on load
  useEffect(() => {
    setShowStats(true);
  }, []);

  // Controls
  const startWorkout = () => setRunning(true);
  const pauseWorkout = () => setRunning(false);

  const resetWorkout = () => {
    setCount(0);
    setTime(30);
    setRunning(false);
  };

  const increaseCount = () => setCount(count + 1);

  const decreaseCount = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <div className="relative h-[500px] overflow-hidden">

        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          src={challenge.image}
          alt={challenge.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="absolute top-10 left-10 w-72 h-72 bg-red-500/20 blur-3xl rounded-full animate-pulse"></div>

        <div className="absolute inset-0 flex flex-col justify-center px-10">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-extrabold mb-4"
          >
            {challenge.title}
          </motion.h1>

          <div className="flex gap-4 flex-wrap">

            <div className="bg-red-500 px-5 py-2 rounded-full flex items-center gap-2">
              <Dumbbell size={20} />
              {challenge.category}
            </div>

            <div className="bg-orange-500 px-5 py-2 rounded-full flex items-center gap-2">
              <Flame size={20} />
              {challenge.difficulty}
            </div>

          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Trophy className="text-yellow-400" />
            Challenge Details
          </h2>

          <p className="text-gray-300 text-lg leading-8">
            Push your body beyond limits with this intense fitness challenge.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-black/40 rounded-2xl p-5">
              <p className="text-gray-400">Workout Time</p>
              <h3 className="text-3xl font-bold mt-2">{time} min</h3>
            </div>

            <div className="bg-black/40 rounded-2xl p-5">
              <p className="text-gray-400">Reps Done</p>
              <h3 className="text-3xl font-bold mt-2">{count}</h3>
            </div>

          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Timer className="text-red-500" />
            Workout Controls
          </h2>

          {/* Counter */}
          <div className="flex items-center justify-center gap-6 mb-10">

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={decreaseCount}
              className="bg-white/10 p-5 rounded-2xl hover:bg-red-500"
            >
              <Minus size={28} />
            </motion.button>

            <div className="text-6xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              {count}
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={increaseCount}
              className="bg-white/10 p-5 rounded-2xl hover:bg-green-500"
            >
              <Plus size={28} />
            </motion.button>

          </div>

          {/* Buttons */}
          <div className="grid grid-cols-3 gap-4">

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={startWorkout}
              className="bg-green-500 py-4 rounded-2xl flex flex-col items-center gap-2 font-semibold"
            >
              <Play />
              Start
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={pauseWorkout}
              className="bg-yellow-500 py-4 rounded-2xl flex flex-col items-center gap-2 font-semibold"
            >
              <Pause />
              Pause
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={resetWorkout}
              className="bg-red-500 py-4 rounded-2xl flex flex-col items-center gap-2 font-semibold"
            >
              <RotateCcw />
              Reset
            </motion.button>

          </div>

          {/* Status */}
          <div className="mt-8 text-center">
            <p className={`text-xl font-semibold ${running ? "text-green-400" : "text-gray-400"}`}>
              {running ? "🔥 Workout In Progress" : "⏸ Workout Paused"}
            </p>
          </div>
        </motion.div>
      </div>

      {/* 🔥 POPUP MODAL */}
      {showStats && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 w-[90%] max-w-md text-white"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">
              🏋️ Live Workout Stats
            </h2>

            <div className="space-y-4 text-lg">

              <p>🔥 Reps Completed: <b>{count}</b></p>

              <p>📊 Progress: <b>{progress.toFixed(1)}%</b></p>

              <p>⚡ Calories Burned: <b>{caloriesBurned.toFixed(1)} kcal</b></p>

              <p className={running ? "text-green-400" : "text-yellow-400"}>
                {running ? "Workout Running" : "Workout Paused"}
              </p>

            </div>

            <button
              onClick={() => setShowStats(false)}
              className="mt-6 w-full bg-red-500 py-3 rounded-xl font-semibold"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
}

export default ChallengeDetail;