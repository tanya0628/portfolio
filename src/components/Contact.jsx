import React from "react";
// src/components/Contact.jsx
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-gray-800 px-6"
    >
      <div className="max-w-4xl w-full text-center text-gray-200">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold text-indigo-400 mb-6"
        >
          Contact Me
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
          className="text-lg text-gray-400 mb-10"
        >
          I’d love to hear from you! Whether you have a question, project idea, or just want to connect — feel free to reach out.
        </motion.p>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900/60 p-8 rounded-2xl shadow-lg space-y-6 max-w-xl mx-auto"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-indigo-400/40 transition transform hover:scale-105 duration-300"
          >
            Send Message 🚀
          </button>
        </motion.form>

        {/* Extra: Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center gap-6"
        >
          <a
            href="https://github.com/tanya0628"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-indigo-400 text-2xl transition"
          >
            🌐 GitHub
          </a>
          <a
            href="https://linkedin.com/in/tanya-chauhan-a92031300"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-indigo-400 text-2xl transition"
          >
            💼 LinkedIn
          </a>
          <a
            href="mailto:your.emailtanyachauhan0628@gmail.com"
            className="text-gray-400 hover:text-indigo-400 text-2xl transition"
          >
            ✉️ Email
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
