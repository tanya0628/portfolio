// src/components/Home.jsx
import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-black text-white text-center px-6"
    >
      {/* Animated Intro Text */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl sm:text-6xl font-bold"
      >
        Hi, I’m <span className="text-indigo-400">Tanya Chauhan</span>
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg sm:text-2xl mt-4 text-gray-300"
      >
        A Passionate <span className="text-indigo-400">Web Developer</span>
      </motion.h2>

      {/* Call-to-Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-8 flex gap-4"
      >
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-full shadow-lg transition"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-indigo-400 hover:bg-indigo-400 hover:text-black rounded-full transition"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
};

export default Home;
