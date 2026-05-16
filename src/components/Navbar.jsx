import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Dumbbell,
  Heart,
  Home,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Check Login User
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("currentUser");

    // instant redirect (no reload)
    navigate("/login", { replace: true });
  };

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: <Home size={18} />,
    },
    {
      name: "Favorites",
      path: "/favorites",
      icon: <Heart size={18} />,
    },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-white/10 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-2xl shadow-lg">
            <Dumbbell className="text-white" size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">
              Fitness Tracker
            </h1>
            <p className="text-xs text-gray-400">
              Train Hard • Stay Strong
            </p>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-4">

          {/* Links */}
          {navLinks.map((link) => {
            const active = location.pathname === link.path;

            return (
              <Link key={link.name} to={link.path}>
                <motion.div
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-medium transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </motion.div>
              </Link>
            );
          })}

          {/* Auth Buttons */}
          {currentUser ? (
            <motion.button
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium shadow-lg"
            >
              <LogOut size={18} />
              Logout
            </motion.button>
          ) : (
            <>
              <Link to="/login">
                <motion.div
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl text-gray-300 hover:bg-white/10 hover:text-white"
                >
                  <LogIn size={18} />
                  Login
                </motion.div>
              </Link>

              <Link to="/signup">
                <motion.div
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                >
                  <UserPlus size={18} />
                  Signup
                </motion.div>
              </Link>
            </>
          )}
        </div>

        {/* Mobile */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden bg-white/10 p-3 rounded-xl border border-white/10 text-white"
        >
          ☰
        </motion.button>
      </div>
    </motion.nav>
  );
}

export default Navbar;