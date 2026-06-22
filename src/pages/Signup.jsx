// src/pages/Signup.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  User,
  Mail,
  Lock,
  Dumbbell,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // =============================
  // HANDLE SUBMIT
  // =============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /\S+@\S+\.\S+/;

    // Empty Validation
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password.trim()
    ) {
      return alert("All fields are required");
    }

    // Email Validation
    if (!emailRegex.test(form.email)) {
      return alert("Invalid Email Format");
    }

    // Password Validation
    if (form.password.length < 6) {
      return alert(
        "Password must be at least 6 characters"
      );
    }

    try {
      setLoading(true);

      // Mock success (fetch removed)
      await new Promise((res) => setTimeout(res, 800));

      alert("🔥 Signup Successful");

      setForm({
        name: "",
        email: "",
        password: "",
      });

      navigate("/login");
    } catch (error) {
      console.log("SIGNUP ERROR:", error);
      alert(error.message || "Signup Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
        alt="gym"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-500/20 blur-3xl rounded-full animate-pulse"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full animate-bounce"></div>

      {/* Card */}
      <motion.form
        initial={{
          opacity: 0,
          y: 80,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/10 rounded-[35px] shadow-2xl p-8"
      >

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-5 rounded-3xl shadow-xl">
            <Dumbbell
              className="text-white"
              size={40}
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center text-white">
          Join The Gym
        </h2>

        <p className="text-gray-300 text-center mt-3 mb-8">
          Start your fitness journey 💪🔥
        </p>

        {/* Name */}
        <div className="relative mb-5">
          <User
            className="absolute left-4 top-4 text-red-400"
            size={22}
          />

          <input
            type="text"
            value={form.name}
            placeholder="Full Name"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-red-500"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />
        </div>

        {/* Email */}
        <div className="relative mb-5">
          <Mail
            className="absolute left-4 top-4 text-orange-400"
            size={22}
          />

          <input
            type="email"
            value={form.email}
            placeholder="Email Address"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-orange-500"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />
        </div>

        {/* Password */}
        <div className="relative mb-6">
          <Lock
            className="absolute left-4 top-4 text-yellow-400"
            size={22}
          />

          <input
            type="password"
            value={form.password}
            placeholder="Password"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-yellow-500"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />
        </div>

        {/* Submit */}
        <motion.button
          whileHover={{
            scale: 1.03,
            boxShadow:
              "0px 0px 25px rgb(239,68,68)",
          }}
          whileTap={{
            scale: 0.95,
          }}
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-2xl font-bold text-lg shadow-xl disabled:opacity-50"
        >
          {loading
            ? "Creating..."
            : "Create Account"}
        </motion.button>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <span
            onClick={() =>
              navigate("/login")
            }
            className="text-red-400 cursor-pointer hover:text-orange-400"
          >
            Login
          </span>
        </p>

      </motion.form>
    </div>
  );
}

export default Signup;
