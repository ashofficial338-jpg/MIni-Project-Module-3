import { useState } from "react";
import { motion } from "framer-motion";
import { Mic } from "lucide-react";

function VoiceSearch({ setSearch }) {
  const [listening, setListening] = useState(false);

  const handleVoice = () => {
    const recognition =
      new window.webkitSpeechRecognition();

    recognition.lang = "en-US";
    recognition.start();

    setListening(true);

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setSearch(transcript);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return (
    <motion.button
      whileHover={{
        scale: 1.1,
        boxShadow: "0px 0px 20px rgb(239,68,68)",
      }}
      whileTap={{ scale: 0.9 }}
      onClick={handleVoice}
      className={`relative flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 ${
        listening
          ? "bg-red-500 animate-pulse"
          : "bg-gradient-to-r from-red-500 to-orange-500"
      }`}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-full bg-red-500 opacity-30 blur-xl"></div>

      {/* Mic Icon */}
      <Mic
        size={30}
        className="text-white relative z-10"
      />
    </motion.button>
  );
}

export default VoiceSearch;