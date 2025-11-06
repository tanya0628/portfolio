// src/components/Projects.jsx
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "🌦 Weather App",
    description:
      "Built a responsive weather app with real-time API integration, error handling, and mobile-friendly UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tanya0628/Weather-App",
    live: "https://rawcdn.githack.com/tanya0628/Weather-App/57a0f2caa6d82d6cbf8db84072b8bd875c4a6e06/index.html",
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "🎬 Netflix UI Clone",
    description:
      "Pixel-perfect Netflix UI replica using HTML, CSS, JavaScript. Focused on responsiveness and hover effects.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tanya0628/-NETFLIX-clone",
    live: "https://rawcdn.githack.com/tanya0628/-NETFLIX-clone/365ecf63d84cc5532264938ddf980de0aee1065e/index.html",
    color: "from-red-500 to-rose-600",
  },
  {
    title: "📝 To-Do List App",
    description:
      "React-based To-Do app with CRUD functionality, local storage & external API integration.",
    tech: ["React", "API", "LocalStorage"],
    github: "#", // share link if available
    live: "#",
    color: "from-yellow-500 to-orange-600",
  },
  {
    title: "🔐 Password Manager (MERN)",
    description:
      "Full-stack Password Manager with React, Tailwind, Express & MongoDB. Clean UI + secure API integration.",
    tech: ["React", "Tailwind", "MongoDB", "Express"],
    github: "https://lnkd.in/gcr-sxue",
    live: "https://lnkd.in/g6N5Zm7Z",
    color: "from-indigo-500 to-purple-600",
  },
  {
    title: "responsive-react-ui",
    description:
      "“Responsive React + Tailwind CSS website interface focused on speed and simplicity.”",
    tech: ["React", "Tailwind"],
    github: "https://github.com/tanya0628/web",
    live: "https://web-cyan-ten-38.vercel.app/",
    color: "from-indigo-500 to-purple-600",
  }
];


const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-gray-800 px-6 py-16"
    >
      <div className="max-w-6xl w-full text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold text-indigo-400 mb-12"
        >
          My Projects
        </motion.h2>

        {/* Project Cards */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-r ${proj.color} p-[1px] rounded-2xl shadow-lg hover:scale-105 transition transform duration-300`}
            >
              <div className="bg-gray-900 rounded-2xl p-6 h-full flex flex-col">
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {proj.title}
                </h3>
                <p className="text-gray-300 text-sm flex-grow">
                  {proj.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 justify-center">
                  {proj.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-800 text-indigo-300 rounded-full text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-5 flex justify-center gap-4">
                  {proj.github !== "#" && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-800 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition"
                    >
                      GitHub
                    </a>
                  )}
                  {proj.live !== "#" && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
