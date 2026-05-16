import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Play,
  Pause,
  RotateCcw,
  X,
  Flame,
  Timer,
  Users,
  Dumbbell,
  Sparkles,
  Bot,
  Trophy,
  Crown,
  Medal,
  Heart,
} from "lucide-react";

function ChallengeCard({
  challenge,
}) {
  const [showPopup, setShowPopup] =
    useState(false);

  const [running, setRunning] =
    useState(false);

  const [seconds, setSeconds] =
    useState(0);

  const [kcal, setKcal] = useState(0);

  // FAVORITE STATE
  const [favorite, setFavorite] =
    useState(false);

  // GEMINI AI
  const [aiQuote, setAiQuote] =
    useState("");

  const [loadingAI, setLoadingAI] =
    useState(false);

  // WORKOUT COMPLETE
  const [
    workoutCompleted,
    setWorkoutCompleted,
  ] = useState(false);

  // LIVE LEADERBOARD
  const [participants, setParticipants] =
    useState([
      {
        id: 1,
        name: "Rahul",
        points: 120,
        reacted: false,
      },

      {
        id: 2,
        name: "Priya",
        points: 100,
        reacted: false,
      },

      {
        id: 3,
        name: "Arjun",
        points: 80,
        reacted: false,
      },
    ]);

  // CHECK FAVORITE ON LOAD
  useEffect(() => {
    const favorites =
      JSON.parse(
        localStorage.getItem(
          "favorites"
        )
      ) || [];

    const exists = favorites.find(
      (item) =>
        item.id === challenge.id
    );

    setFavorite(!!exists);
  }, [challenge.id]);

  // AI QUOTES
  const quotes = [
    "🔥 Push harder than yesterday.",
    "💪 Your body can do it.",
    "⚡ Every workout gets you stronger.",
    "🏋️ Sweat today shine tomorrow.",
    "🚀 Small progress is still progress.",
    "🔥 Train insane or remain the same.",
    "💯 Consistency beats motivation.",
    "🏆 One more rep one more step.",
  ];

  // TIMER
  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);

        setKcal((prev) => prev + 0.5);
      }, 1000);
    }

    return () =>
      clearInterval(interval);
  }, [running]);

  // GEMINI AI AUTO QUOTE
  useEffect(() => {
    if (showPopup) {
      setLoadingAI(true);

      setTimeout(() => {
        const randomQuote =
          quotes[
            Math.floor(
              Math.random() *
                quotes.length
            )
          ];

        setAiQuote(randomQuote);

        setLoadingAI(false);
      }, 1500);
    }
  }, [showPopup]);

  // FORMAT TIME
  const formatTime = () => {
    const mins = Math.floor(
      seconds / 60
    );

    const secs = seconds % 60;

    return `${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  // RESET
  const resetWorkout = () => {
    setRunning(false);

    setSeconds(0);

    setKcal(0);

    setWorkoutCompleted(false);
  };

  // COMPLETE WORKOUT
  const completeWorkout = () => {
    setRunning(false);

    setWorkoutCompleted(true);

    // UPDATE LEADERBOARD
    let updatedParticipants =
      participants.map((user) =>
        user.name === "Rahul"
          ? {
              ...user,
              points:
                user.points + 50,
              reacted: true,
            }
          : user
      );

    // SORT POSITIONS
    updatedParticipants.sort(
      (a, b) =>
        b.points - a.points
    );

    setParticipants(
      updatedParticipants
    );
  };

  // FAVORITE TOGGLE
  const toggleFavorite = (
    e
  ) => {
    e.stopPropagation();

    let favorites =
      JSON.parse(
        localStorage.getItem(
          "favorites"
        )
      ) || [];

    if (favorite) {
      // REMOVE
      favorites =
        favorites.filter(
          (item) =>
            item.id !==
            challenge.id
        );

      setFavorite(false);
    } else {
      // ADD
      favorites.push(challenge);

      setFavorite(true);
    }

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

    // AUTO UPDATE FAVORITES PAGE
    window.dispatchEvent(
      new Event("storage")
    );
  };

  return (
    <>
      {/* CARD */}
      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        onClick={() =>
          setShowPopup(true)
        }
        className="relative bg-black/70 rounded-3xl overflow-hidden shadow-2xl border border-white/10 cursor-pointer"
      >
        {/* HEART BUTTON */}
        <button
          onClick={
            toggleFavorite
          }
          className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md p-2 rounded-full"
        >
          <Heart
            size={22}
            className={`transition-all duration-300 ${
              favorite
                ? "fill-red-500 text-red-500 scale-110"
                : "text-white"
            }`}
          />
        </button>

        {/* IMAGE */}
        <img
          src={challenge.image}
          alt={challenge.title}
          className="w-full h-60 object-cover"
        />

        {/* CONTENT */}
        <div className="p-5">
          <h2 className="text-2xl font-bold text-white">
            {challenge.title}
          </h2>

          <p className="text-gray-400 mt-2">
            {challenge.category}
          </p>

          <button className="mt-5 w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-2xl font-semibold">
            Start Workout
          </button>
        </div>
      </motion.div>

      {/* POPUP */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() =>
              setShowPopup(false)
            }
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          >
            {/* MAIN POPUP */}
            <motion.div
              initial={{
                scale: 0.8,
                y: 50,
              }}
              animate={{
                scale: 1,
                y: 0,
              }}
              exit={{
                scale: 0.8,
                y: 50,
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
              className="bg-zinc-900 rounded-3xl w-full max-w-md p-5 text-white relative border border-cyan-500/20 shadow-[0_0_40px_rgba(0,255,255,0.15)] overflow-y-auto max-h-[95vh]"
            >
              {/* CLOSE */}
              <button
                onClick={() =>
                  setShowPopup(false)
                }
                className="absolute top-4 right-4 bg-white/10 hover:bg-red-500 p-2 rounded-full transition-all duration-300"
              >
                <X />
              </button>

              {/* IMAGE */}
              <img
                src={challenge.image}
                alt={challenge.title}
                className="w-full h-40 object-cover rounded-xl mb-3"
              />

              {/* TITLE */}
              <h1 className="text-xl font-bold">
                {challenge.title}
              </h1>

              <p className="text-gray-400 text-sm">
                {
                  challenge.category
                }{" "}
                •{" "}
                {
                  challenge.difficulty
                }
              </p>

              {/* DESCRIPTION */}
              <p className="text-gray-300 text-sm mt-2">
                {
                  challenge.description
                }
              </p>

              {/* AI SECTION */}
              <motion.div className="mt-4 bg-black/40 border border-cyan-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      repeat:
                        Infinity,
                      duration: 4,
                      ease:
                        "linear",
                    }}
                  >
                    <Sparkles
                      className="text-yellow-400"
                      size={18}
                    />
                  </motion.div>

                  <span className="text-cyan-300 font-semibold text-sm">
                    Gemini AI Coach
                  </span>

                  <Bot
                    className="text-cyan-400"
                    size={16}
                  />
                </div>

                {loadingAI ? (
                  <motion.p
                    animate={{
                      opacity: [
                        0.4,
                        1,
                        0.4,
                      ],
                    }}
                    transition={{
                      repeat:
                        Infinity,
                      duration: 1.5,
                    }}
                    className="text-sm text-gray-300"
                  >
                    Generating
                    motivation...
                  </motion.p>
                ) : (
                  <motion.p className="text-sm text-white font-medium">
                    {aiQuote}
                  </motion.p>
                )}
              </motion.div>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                <div className="bg-black/40 p-3 rounded-xl flex items-center gap-2">
                  <Timer
                    size={16}
                    className="text-orange-400"
                  />
                  {
                    challenge.duration
                  }
                </div>

                <div className="bg-black/40 p-3 rounded-xl flex items-center gap-2">
                  <Flame
                    size={16}
                    className="text-red-400"
                  />
                  {
                    challenge.calories
                  }
                </div>

                <div className="bg-black/40 p-3 rounded-xl flex items-center gap-2">
                  <Dumbbell
                    size={16}
                    className="text-blue-400"
                  />
                  {
                    challenge.workouts
                  }
                </div>

                <div className="bg-black/40 p-3 rounded-xl flex items-center gap-2">
                  <Users
                    size={16}
                    className="text-green-400"
                  />
                  {
                    challenge.members
                  }
                </div>
              </div>

              {/* TIMER */}
              <div className="text-center mt-5">
                <motion.p className="text-4xl font-bold">
                  {formatTime()}
                </motion.p>

                <p className="text-red-400 text-lg mt-1">
                  {kcal.toFixed(1)}{" "}
                  kcal
                </p>
              </div>

              {/* CONTROLS */}
              <div className="flex justify-center gap-3 mt-5">
                <button
                  onClick={() =>
                    setRunning(true)
                  }
                  className="bg-green-500 hover:bg-green-600 p-3 rounded-xl"
                >
                  <Play />
                </button>

                <button
                  onClick={() =>
                    setRunning(false)
                  }
                  className="bg-red-500 hover:bg-red-600 p-3 rounded-xl"
                >
                  <Pause />
                </button>

                <button
                  onClick={
                    resetWorkout
                  }
                  className="bg-orange-500 hover:bg-orange-600 p-3 rounded-xl"
                >
                  <RotateCcw />
                </button>
              </div>

              {/* FINISH BUTTON */}
              <button
                onClick={
                  completeWorkout
                }
                className="mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-2xl font-bold"
              >
                Finish Workout 🏆
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChallengeCard;