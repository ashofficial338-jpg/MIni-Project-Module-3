import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { challenges } from "../services/api";
import ChallengeCard from "../components/ChallengeCard";
import SearchBar from "../components/SearchBar";
import VoiceSearch from "../components/VoiceSearch";
import Leaderboard from "../components/Leaderboard";
import ProgressTracker from "../components/ProgressTracker";

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [data, setData] = useState(challenges);

  // Auto Availability Change
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item) => ({
          ...item,
          available: Math.random() > 0.5,
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Filter
  const filtered = data.filter((item) => {
    const searchMatch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" ||
      item.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="bg-black min-h-screen text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <div className="relative h-screen flex items-center justify-center">
        
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
          alt="gym"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Glow */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-20 right-20 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full"></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            FITNESS TRACKER
          </h1>

          <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
            Push your limits, track your workouts,
            burn calories, and become the strongest
            version of yourself 💪🔥
          </p>

          {/* Search */}
          <div className="mt-10 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <SearchBar
              search={search}
              setSearch={setSearch}
            />

            <VoiceSearch setSearch={setSearch} />
          </div>

          {/* Category */}
          <div className="mt-6">
            <select
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="bg-white/10 border border-white/10 px-6 py-4 rounded-2xl text-white outline-none cursor-pointer backdrop-blur-lg"
            >
              <option className="text-black">
                All
              </option>

              <option className="text-black">
                Bar-workout
              </option>

              <option className="text-black">
                Strength
              </option>

              <option className="text-black">
                Yoga
              </option>
            </select>
          </div>
        </motion.div>
      </div>

      {/* WORKOUT SECTION */}
      <div className="px-6 md:px-14 py-20">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="text-5xl font-bold">
            Popular Workouts
          </h2>

          <p className="text-gray-400 mt-4">
            Choose your challenge and start your
            transformation journey 🔥
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
            />
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="px-6 md:px-14 py-20 bg-gradient-to-b from-black to-zinc-900">
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid md:grid-cols-2 gap-10"
        >
          {/* Leaderboard */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4">
            <Leaderboard />
          </div>

          {/* Progress */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4">
            <ProgressTracker />
          </div>
        </motion.div>
      </div>

      {/* MOTIVATION SECTION */}
      <div className="relative py-24 text-center overflow-hidden">
        
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
          alt="fitness"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/75"></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold">
            NO PAIN
            <span className="text-red-500">
              {" "}
              NO GAIN
            </span>
          </h1>

          <p className="text-gray-300 mt-6 text-xl max-w-2xl mx-auto">
            Every workout counts. Every drop of sweat
            builds a stronger version of you.
          </p>

          <button className="mt-10 cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 px-10 py-4 rounded-2xl text-xl font-bold shadow-2xl hover:scale-105 transition">
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;