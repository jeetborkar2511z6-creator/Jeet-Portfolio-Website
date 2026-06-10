"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "AI Portfolio Website",
    description: "An advanced anti-gravity portfolio with holographic UI and 3D scenes.",
    tech: ["Next.js", "Three.js", "GSAP"],
  },
  {
    title: "Student Record System",
    description: "A comprehensive digital platform for managing academic data efficiently.",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Smart Dashboard UI",
    description: "Futuristic control panel for real-time analytics and system monitoring.",
    tech: ["React", "Tailwind", "Firebase"],
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        ".project-card",
        { y: 50, opacity: 0, rotationX: 45 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }
  }, []);

  return (
    <section ref={containerRef} id="projects" className="relative min-h-screen py-24 px-4">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center text-white mb-4 text-glow-purple uppercase tracking-wider">
          Simulated Realities
        </h2>
        <p className="text-center text-neon-cyan font-mono mb-16">
          &gt; ACCESSING PROJECT ARCHIVES...
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1000px]">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
              className="project-card relative group transform-gpu"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Holographic Border Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-neon-blue via-transparent to-neon-purple rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-sm" />
              
              <div className="glass-panel relative h-full p-8 rounded-2xl flex flex-col justify-between overflow-hidden">
                {/* Animated scanline */}
                <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan/50 opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite]" />

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold text-white text-glow-blue uppercase">
                      {project.title}
                    </h3>
                    <ExternalLink className="text-neon-cyan w-6 h-6 hover:text-white cursor-pointer transition-colors" />
                  </div>
                  <p className="text-gray-400 font-light mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-mono text-neon-blue border border-neon-blue/30 rounded-full bg-neon-blue/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-2 text-sm font-bold text-black bg-neon-cyan hover:bg-white px-4 py-2 rounded-lg transition-colors w-full justify-center shadow-[0_0_15px_rgba(0,255,255,0.5)]">
                    <Play className="w-4 h-4 fill-current" />
                    INITIATE DEMO
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
