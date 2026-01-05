import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navData = [
    {
      id: "home",
      title: "Home",
      path: "#home",
    },
    {
      id: "about",
      title: "About",
      path: "#about",
    },
    {
      id: "skills",
      title: "Skills",
      path: "#skills",
    },
    {
      id: "projects",
      title: "Projects",
      path: "#projects",
    },
    {
      id: "contact",
      title: "Contact",
      path: "#contact",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      navData.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActiveSection(item.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-lg border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            &lt;Udoy Kumar /&gt;
          </span>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navData.map((item) => (
            <motion.a
              key={item.id}
              href={item.path}
              whileHover={{ y: -2 }}
              className={`relative transition-colors ${
                activeSection === item.id
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-cyan-400"
              }`}
            >
              {item.title}

              {activeSection === item.id && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400"
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl text-white"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pb-6 space-y-4 bg-slate-900 border-t border-slate-800"
        >
          {navData.map((item) => (
            <a
              key={item.id}
              href={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={`block transition-colors ${
                activeSection === item.id
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-cyan-400"
              }`}
            >
              {item.title}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
