"use client";

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Rakta Vahini",
    image: "/projects/rakta-vahini.png",
    description:
      "A blood donation platform connecting donors with patients in emergencies.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/rahul06-mr/Rakta-Vahini",
  },
  {
    title: "Task Manager",
    image: "/projects/task-manager.png",
    description:
      "A productivity app with authentication and task management.",
    tech: ["MongoDB", "Express", "React", "Node"],
    github: "https://github.com/yourusername/task-manager",
  },
  {
    title: "Portfolio Website",
    image: "/projects/portfolio.png",
    description:
      "A futuristic animated portfolio built with Next.js.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    github: "https://github.com/rahul06-mr/rahul-portfolio",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 md:px-12 py-20 flex flex-col items-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold mb-14"
      >
        Projects
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full">
        {projects.map((project, index) => (
          <Tilt
            key={index}
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            glareEnable={true}
            glareMaxOpacity={0.2}
            scale={1.02}
            transitionSpeed={1200}
          >
            <motion.div
              whileHover={{
                y: -10,
                boxShadow: "0px 10px 40px rgba(59,130,246,0.35)",
              }}
              className="group relative h-full rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl shadow-lg flex flex-col"
            >
              {/* Glow Border */}
              <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="w-full h-full rounded-3xl bg-black" />
              </div>

              {/* IMAGE */}
              <div className="relative z-10 w-full h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={index === 0}
                />
              </div>

              {/* CONTENT */}
              <div className="relative z-10 p-6 flex flex-col flex-1">
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4 text-sm leading-6 flex-1">
                  {project.description}
                </p>

                {/* TECH BADGES */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs bg-blue-500/20 border border-blue-400/30 text-blue-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* GITHUB BUTTON */}
                <div className="flex justify-center mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}