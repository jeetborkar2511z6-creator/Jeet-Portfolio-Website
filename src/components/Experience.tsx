"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Web design and frontend development",
    company: "Core Foundation",
    period: "Phase 1",
    desc: "Crafting modern, responsive user interfaces with a focus on immersive aesthetics.",
  },
  {
    role: "AI tool integration",
    company: "Advanced Systems",
    period: "Phase 2",
    desc: "Implementing advanced AI models into digital products to enhance functionality.",
  },
  {
    role: "Portfolio and dashboard design",
    company: "Digital Realities",
    period: "Phase 3",
    desc: "Building highly interactive, 3D-powered dashboards and premium portfolios.",
  },
  {
    role: "Academic project building",
    company: "Research & Dev",
    period: "Phase 4",
    desc: "Developing innovative software solutions for complex academic requirements.",
  },
];

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && lineRef.current) {
      // Animate the line drawing down
      gsap.fromTo(
        lineRef.current,
        { height: 0 },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );

      // Animate the items fading in
      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            },
          }
        );
      });
    }
  }, []);

  return (
    <section id="experience" className="relative min-h-screen py-24 px-4 bg-black/50">
      <div className="max-w-5xl mx-auto" ref={containerRef}>
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-20 text-glow-blue uppercase">
          Operational History
        </h2>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-neon-blue/20">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 w-full bg-neon-cyan box-glow-cyan"
            />
          </div>

          <div className="space-y-24">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className={`exp-item relative flex items-center justify-between w-full ${
                  idx % 2 === 0 ? "flex-row-reverse" : ""
                }`}
              >
                {/* Center Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-4 border-neon-cyan box-glow-cyan z-10" />

                {/* Content */}
                <div className="w-[45%]">
                  <div className="glass-panel p-6 rounded-2xl relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue to-transparent opacity-0 group-hover:opacity-50 transition duration-500 rounded-2xl blur-sm -z-10" />
                    <span className="text-neon-purple font-mono text-sm mb-2 block">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-1 uppercase">
                      {exp.role}
                    </h3>
                    <h4 className="text-neon-cyan mb-4">{exp.company}</h4>
                    <p className="text-gray-400 font-light">{exp.desc}</p>
                  </div>
                </div>
                <div className="w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
