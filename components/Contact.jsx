"use client";

import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-12 py-20"
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold mb-10"
      >
        Contact Me
      </motion.h2>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 max-w-xl w-full shadow-[0_0_40px_rgba(59,130,246,0.25)]"
      >
        <p className="text-gray-300 mb-8 text-center text-lg">
          Let’s build something amazing together 🚀
        </p>

        {/* LINKS */}
        <div className="space-y-5 text-gray-200">

          {/* EMAIL */}
          <a
            href="mailto:rahulramesh9731@gmail.com"
            className="flex items-center gap-3 hover:text-blue-400 transition"
          >
            <FiMail className="text-xl text-blue-400" />
            <span>Email Me</span>
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/rahul06-mr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-blue-400 transition"
          >
            <FiGithub className="text-xl text-blue-400" />
            <span>GitHub Profile</span>
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/rahul-m-r-29931725b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-blue-400 transition"
          >
            <FiLinkedin className="text-xl text-blue-400" />
            <span>LinkedIn Profile</span>
          </a>
        </div>

        {/* RESUME BUTTON */}
        <a
          href="/resume.pdf"
          download
          className="mt-10 block w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition font-semibold"
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}