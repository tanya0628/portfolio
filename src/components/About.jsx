// src/components/About.jsx
import React from "react";
import  { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black text-gray-200 px-6"
    >
      <div className="max-w-5xl text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold text-indigo-400 mb-6"
        >
          About Me
        </motion.h2>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
          className="text-lg leading-relaxed text-gray-300 max-w-3xl mx-auto"
        >
          Hello! 👋 I’m{" "}
          <span className="text-indigo-400 font-semibold">Your Name</span>, a
          passionate{" "}
          <span className="text-indigo-300">Full-Stack Web Developer</span>. I
          love creating modern, responsive, and user-friendly applications using
          the <span className="text-indigo-300">MERN stack</span>.  
          I also bring ideas to life with{" "}
          <span className="text-indigo-300">Adobe XD, Photoshop, and Canva</span>
          .
        </motion.p>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {/* Frontend */}
          {["HTML", "CSS", "JavaScript", "DOM", "Tailwind CSS", "Next.js"].map(
            (skill, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md hover:scale-105 hover:shadow-indigo-500/50 transition transform duration-300"
              >
                <span className="text-lg font-semibold">{skill}</span>
              </div>
            )
          )}

          {/* Backend */}
          {["Node.js", "Express", "MongoDB"].map((skill, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 shadow-md hover:scale-105 hover:shadow-green-500/50 transition transform duration-300"
            >
              <span className="text-lg font-semibold">{skill}</span>
            </div>
          ))}

          {/* Tools */}
          {["Git", "WordPress"].map((skill, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-600 shadow-md hover:scale-105 hover:shadow-yellow-400/50 transition transform duration-300"
            >
              <span className="text-lg font-semibold">{skill}</span>
            </div>
          ))}

          {/* Design */}
          {["Adobe XD", "Photoshop", "Canva"].map((skill, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 shadow-md hover:scale-105 hover:shadow-pink-500/50 transition transform duration-300"
            >
              <span className="text-lg font-semibold">{skill}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
