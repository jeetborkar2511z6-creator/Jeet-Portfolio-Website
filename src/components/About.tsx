"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        ".about-element",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-screen py-20 px-4 md:px-20 flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-background/80" />
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black_40%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Profile Card */}
        <div className="about-element relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
          <div className="glass-panel relative p-8 rounded-3xl flex flex-col items-center text-center space-y-6">
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-neon-cyan/50 box-glow-cyan"
            >
              <Image
                src="/profile.jpeg"
                alt="Jeet Borkar"
                fill
                className="object-cover object-top"
              />
            </motion.div>
            <h2 className="text-3xl font-bold text-white text-glow-blue uppercase">
              Identity Initialized
            </h2>
            <p className="text-gray-300 font-light text-lg">
              I build futuristic digital experiences, modern websites, and AI-powered interfaces.
            </p>
          </div>
        </div>

        {/* AI Journey Timeline */}
        <div className="space-y-8">
          <h3 className="about-element text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow-purple uppercase mb-12">
            System Logs // AI Journey
          </h3>

          {[
            { year: "Phase 1", event: "Learning design" },
            { year: "Phase 2", event: "Building web projects" },
            { year: "Phase 3", event: "Working with AI tools" },
            { year: "Phase 4", event: "Creating modern portfolio systems" },
          ].map((item, index) => (
            <div key={index} className="about-element relative pl-8 border-l-2 border-neon-blue/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-neon-blue box-glow-cyan" />
              <div className="glass p-6 rounded-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                <span className="text-neon-cyan font-mono text-sm block mb-2">
                  &gt; {item.year}
                </span>
                <p className="text-xl text-white font-light">{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
