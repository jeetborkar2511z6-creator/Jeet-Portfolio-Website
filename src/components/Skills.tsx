"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SkillSpheres = dynamic(() => import("./canvas/SkillSpheres"), {
  ssr: false,
});

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section id="skills" className="relative min-h-screen py-20 overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple text-glow-blue uppercase mb-10"
        >
          Tech Arsenal
        </h2>
        <p className="text-center text-neon-cyan font-mono text-lg mb-16 tracking-widest">
          &gt; SCANNING CAPABILITIES...
        </p>

        {/* 3D Canvas */}
        <SkillSpheres />
      </div>
    </section>
  );
}
