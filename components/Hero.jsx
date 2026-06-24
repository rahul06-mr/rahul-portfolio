"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-4 md:px-8 pt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div className="order-1 text-center md:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl md:text-3xl text-blue-400 mb-4"
          >
            Hello, I'm
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-8xl font-bold mb-4 md:mb-6"
          >
            Rahul M R
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl sm:text-3xl md:text-5xl mb-6 md:mb-8"
          >
            <span className="text-blue-500 font-bold">Full Stack</span>{" "}
            Developer
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-300 text-base sm:text-lg md:text-xl leading-7 md:leading-9 mb-8 max-w-xl mx-auto md:mx-0"
          >
            I build modern, scalable and AI-powered web applications
            that create real-world impact.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="px-6 md:px-8 py-3 md:py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition text-center"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="px-6 md:px-8 py-3 md:py-4 rounded-xl border border-white/20 hover:bg-white/10 transition text-center"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="order-2 relative flex justify-center"
        >
          <div className="absolute w-[250px] h-[250px] md:w-[500px] md:h-[500px] rounded-full bg-blue-500/20 blur-3xl" />

          <Image
            src="/robot.png"
            alt="AI Robot"
            width={420}
            height={420}
            priority
            className="relative z-10 w-[220px] sm:w-[300px] md:w-[420px] h-auto object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}