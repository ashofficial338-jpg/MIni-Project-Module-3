import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Crown,
  Trophy,
  Flame,
  Heart,
  ThumbsUp,
  Medal,
  ArrowUp,
  Dumbbell,
  CheckCircle,
} from "lucide-react";

function Leaderboard() {

  // USER WORKOUT DATA
  const [leaders, setLeaders] = useState([
    {
      id: 1,
      name: "Rahul",
      points: 120,
      reaction: 0,
      completed: 2,
    },

    {
      id: 2,
      name: "Priya",
      points: 110,
      reaction: 0,
      completed: 1,
    },

    {
      id: 3,
      name: "Arjun",
      points: 95,
      reaction: 0,
      completed: 0,
    },
  ]);

  // WORKOUT STATUS
  const [workoutFinished, setWorkoutFinished] =
    useState(false);

  // CURRENT USER
  const currentUser = "Rahul";

  // BOOST FUNCTION
  const giveReaction = (id) => {

    let updatedLeaders = leaders.map((leader) =>
      leader.id === id
        ? {
            ...leader,
            reaction: leader.reaction + 1,
            points: leader.points + 10,
          }
        : leader
    );

    // SORT POSITIONS
    updatedLeaders.sort(
      (a, b) => b.points - a.points
    );

    setLeaders([...updatedLeaders]);
  };

  // COMPLETE WORKOUT
  const finishWorkout = () => {

    setWorkoutFinished(true);

    let updatedLeaders = leaders.map((leader) =>
      leader.name === currentUser
        ? {
            ...leader,
            points: leader.points + 50,
            completed: leader.completed + 1,
          }
        : leader
    );

    // SORT POSITIONS
    updatedLeaders.sort(
      (a, b) => b.points - a.points
    );

    setLeaders(updatedLeaders);

    // AUTO HIDE MESSAGE
    setTimeout(() => {
      setWorkoutFinished(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">

      {/* GLOW */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500 opacity-20 blur-3xl rounded-full animate-bounce"></div>

      {/* MAIN CARD */}
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: 0.7,
        }}

        className="relative z-10 w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8"
      >

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div className="flex items-center gap-3">
            <Crown
              className="text-yellow-400"
              size={40}
            />

            <h2 className="text-4xl font-bold text-white">
              Fitness Leaderboard
            </h2>
          </div>

          {/* FINISH WORKOUT BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.05,
            }}

            whileTap={{
              scale: 0.9,
            }}

            onClick={finishWorkout}

            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold shadow-lg"
          >
            <Dumbbell size={18} />

            Finish Workout
          </motion.button>
        </div>

        {/* SUCCESS MESSAGE */}
        <AnimatePresence>
          {workoutFinished && (
            <motion.div
              initial={{
                opacity: 0,
                y: -20,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              exit={{
                opacity: 0,
              }}

              className="mb-5 bg-green-500/20 border border-green-500 rounded-2xl p-4 flex items-center gap-3"
            >
              <CheckCircle
                className="text-green-400"
                size={24}
              />

              <div>
                <h3 className="text-green-400 font-bold">
                  Workout Completed 🔥
                </h3>

                <p className="text-sm text-gray-300">
                  +50 points added to leaderboard
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LEADER LIST */}
        <div className="space-y-5">

          <AnimatePresence>
            {leaders.map((leader, index) => (
              <motion.div
                key={leader.id}

                layout

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                exit={{
                  opacity: 0,
                }}

                transition={{
                  duration: 0.5,
                  type: "spring",
                }}

                whileHover={{
                  scale: 1.03,
                  y: -5,
                }}

                className="bg-black/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-lg"
              >

                {/* LEFT */}
                <div className="flex items-center gap-4">

                  {/* RANK */}
                  <motion.div
                    key={index}

                    initial={{
                      scale: 0.7,
                    }}

                    animate={{
                      scale: 1,
                    }}

                    className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold shadow-lg ${
                      index === 0
                        ? "bg-yellow-400 text-black"
                        : index === 1
                        ? "bg-gray-300 text-black"
                        : "bg-orange-500 text-white"
                    }`}
                  >
                    {index + 1}
                  </motion.div>

                  {/* USER */}
                  <div>

                    <h3 className="text-2xl font-semibold text-white flex items-center gap-2">

                      {leader.name}

                      {index === 0 && (
                        <Trophy
                          className="text-yellow-400"
                          size={22}
                        />
                      )}

                      {index === 1 && (
                        <Medal
                          className="text-gray-300"
                          size={22}
                        />
                      )}

                      {index === 2 && (
                        <Flame
                          className="text-orange-400"
                          size={22}
                        />
                      )}

                    </h3>

                    {/* POINTS */}
                    <motion.p
                      key={leader.points}

                      initial={{
                        scale: 1.2,
                        color: "#22c55e",
                      }}

                      animate={{
                        scale: 1,
                        color: "#d1d5db",
                      }}

                      className="mt-1"
                    >
                      {leader.points} Fitness Points
                    </motion.p>

                    {/* COMPLETED */}
                    <p className="text-cyan-400 text-sm mt-1">
                      🏋️ Workouts Completed :
                      {" "}
                      {leader.completed}
                    </p>

                    {/* REACTIONS */}
                    <div className="flex items-center gap-2 mt-2">

                      <Heart
                        className="text-pink-500"
                        size={18}
                      />

                      <span className="text-white">
                        {leader.reaction} Reactions
                      </span>

                    </div>
                  </div>
                </div>

                {/* BOOST BUTTON */}
                <motion.button
                  whileHover={{
                    scale: 1.1,

                    boxShadow:
                      "0px 0px 20px rgb(239,68,68)",
                  }}

                  whileTap={{
                    scale: 0.9,
                  }}

                  onClick={() =>
                    giveReaction(leader.id)
                  }

                  className="cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold"
                >
                  <ArrowUp size={18} />

                  <ThumbsUp size={20} />

                  Boost
                </motion.button>

              </motion.div>
            ))}
          </AnimatePresence>

        </div>

        {/* FOOTER */}
        <motion.div
          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          transition={{
            delay: 1,
          }}

          className="mt-8 text-center text-gray-400 text-sm"
        >
          Finish workouts to gain points & climb leaderboard 🚀
        </motion.div>

      </motion.div>
    </div>
  );
}

export default Leaderboard;