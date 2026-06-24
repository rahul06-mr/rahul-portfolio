"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(59,130,246,0.15)]"
      >
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-10"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-gray-300 text-lg leading-8"
        >
          I am <span className="text-blue-400 font-semibold">Rahul M R</span>,
          a graduate in Information Science Engineering from Cambridge Institute
          of Technology.

          <br /><br />

          I specialize in building full-stack web applications using the MERN
          stack and Next.js.

          <br /><br />

          I enjoy turning ideas into real-world digital products with clean UI,
          smooth UX, and scalable backend systems. My focus is on performance,
          responsiveness, and usability.

          <br /><br />

          Currently, I am actively improving my skills in system design,
          backend architecture, and advanced React patterns while building
          production-level projects.
        </motion.p>
      </motion.div>
    </section>
  );
}