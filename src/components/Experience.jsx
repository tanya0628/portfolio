// src/components/Experience.jsx
 import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Trainee Intern & Student Mentor",
    company: "Arth Institute",
    duration: "Feb 2024 – Present",
    details: [
      "Mentored students in frontend technologies: HTML, CSS, JavaScript, React.",
      "Conducted live coding sessions and hands-on workshops.",
      "Reviewed code, identified bugs, and offered performance-enhancing feedback.",
      "Strengthened communication by simplifying complex frontend concepts for learners.",
    ],
    color: "from-indigo-500 to-purple-600",
  },
  {
    role: "MERN Stack Developer (Training)",
    company: "CETPA, Noida",
    duration: "Feb 2025 (Pursuing)",
    details: [
      "Frontend: React, JavaScript, HTML, CSS , Tailwind",
      "Backend: Node.js, Next js , Express, MongoDB",
      "Focus on full-stack project implementation",
    ],
    color: "from-green-500 to-emerald-600",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black text-gray-200 px-6"
    >
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold text-center text-indigo-400 mb-12"
        >
          Experience
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l-4 border-indigo-500 ml-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12 ml-6"
            >
              {/* Dot */}
              <div
                className={`absolute -left-4 w-8 h-8 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center`}
              >
                <span className="w-3 h-3 bg-white rounded-full"></span>
              </div>

              {/* Content */}
              <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/30 transition duration-300">
                <h3 className="text-2xl font-semibold text-indigo-300">
                  {exp.role}
                </h3>
                <p className="text-gray-400 italic">
                  {exp.company} — {exp.duration}
                </p>
                <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-left">
                  {exp.details.map((point, i) => (
                    <li key={i} className="hover:text-indigo-400 transition">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
