import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Dumbbell,
  X,
  Sparkles,
  Bot,
  Mic,
} from "lucide-react";

function SearchBar({ search, setSearch }) {
  // STATES
  const [aiThinking, setAiThinking] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isListening, setIsListening] = useState(false);

  // AI Suggestions
  const fitnessSuggestions = [
    "🔥 Try HIIT workout today",
    "💪 Chest workout for strength",
    "🏃 Cardio challenge for fat loss",
    "🧘 Stretching improves recovery",
    "⚡ 15-minute intense workout",
    "🥗 Protein-rich diet tips",
    "🏋️ Full body gym workout",
    "😴 Sleep boosts muscle growth",
    "🚴 Cycling challenge this week",
    "🔥 Burn calories with burpees",
  ];

  // Generate Suggestions
  const generateSuggestions = () => {
    const randomSuggestions = [...fitnessSuggestions]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    setSuggestions(randomSuggestions);
  };

  // HANDLE TEXT SEARCH
  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim() !== "") {
      setAiThinking(true);

      generateSuggestions();

      setTimeout(() => {
        setAiThinking(false);
      }, 2000);
    } else {
      setAiThinking(false);
      setSuggestions([]);
    }
  };

  // HANDLE VOICE SEARCH
  const startVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.start();

    setIsListening(true);
    setAiThinking(true);

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setSearch(transcript);

      generateSuggestions();

      setTimeout(() => {
        setAiThinking(false);
      }, 2500);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  // CLICK SUGGESTION ACTION
  const handleSuggestionClick = (item) => {
    setSearch(item);

    // Optional Extra AI Effect
    setAiThinking(true);

    setTimeout(() => {
      setAiThinking(false);
    }, 1500);
  };

  // CLEAR SEARCH
  const clearSearch = () => {
    setSearch("");
    setSuggestions([]);
    setAiThinking(false);
  };

  return (
    <div className="w-full relative">
      {/* SEARCH BAR */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full"
      >
        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 blur-2xl rounded-3xl"></div>

        {/* CONTAINER */}
        <div className="relative flex items-center backdrop-blur-xl bg-black/60 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

          {/* DUMBBELL */}
          <div className="px-5">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            >
              <Dumbbell
                className="text-red-500"
                size={26}
              />
            </motion.div>
          </div>

          {/* INPUT */}
          <input
            type="text"
            placeholder="Search fitness challenge..."
            value={search}
            onChange={handleSearch}
            className="w-full bg-transparent text-white placeholder:text-gray-400 py-5 px-2 outline-none text-lg font-medium"
          />

          {/* GEMINI THINKING */}
          <AnimatePresence>
            {aiThinking && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 px-3"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "linear",
                  }}
                >
                  <Sparkles
                    className="text-yellow-400"
                    size={20}
                  />
                </motion.div>

                <p className="text-cyan-300 text-xs font-semibold whitespace-nowrap">
                  Gemini AI Thinking...
                </p>

                <motion.div
                  animate={{
                    y: [0, -3, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                  }}
                >
                  <Bot
                    className="text-cyan-400"
                    size={18}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* VOICE BUTTON */}
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={startVoiceSearch}
            className={`mx-2 p-3 rounded-full transition-all duration-300 ${
              isListening
                ? "bg-red-500 animate-pulse"
                : "bg-cyan-500 hover:bg-cyan-600"
            }`}
          >
            <Mic
              className="text-white"
              size={18}
            />
          </motion.button>

          {/* SEARCH ICON */}
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="px-4"
          >
            <Search
              className="text-orange-400"
              size={24}
            />
          </motion.div>

          {/* CLEAR */}
          {search && (
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={clearSearch}
              className="mr-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg"
            >
              <X size={18} />
            </motion.button>
          )}
        </div>

        {/* BOTTOM TEXT */}
        <motion.p
          key={search}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-400 mt-3 ml-3 text-sm"
        >
          {search
            ? `Gemini AI searching for "${search}" 🔥`
            : "Find your next fitness challenge 🔥"}
        </motion.p>
      </motion.div>

      {/* AI SUGGESTIONS */}
      <AnimatePresence>
        {suggestions.length > 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 20,
            }}
            className="mt-5 bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-5 shadow-2xl"
          >
            {/* HEADER */}
            <div className="flex items-center gap-2 mb-4">
              <Sparkles
                className="text-yellow-400"
                size={20}
              />

              <h3 className="text-cyan-300 font-bold">
                Gemini AI Suggestions
              </h3>
            </div>

            {/* SUGGESTIONS */}
            <div className="space-y-3">
              {suggestions.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.2,
                  }}

                  // CLICK ACTION
                  onClick={() =>
                    handleSuggestionClick(item)
                  }

                  className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 cursor-pointer"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchBar;