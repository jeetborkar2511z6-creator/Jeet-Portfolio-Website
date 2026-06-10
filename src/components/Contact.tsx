"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [typedText, setTypedText] = useState("");
  const fullText = "> SYSTEM READY\n> CONNECT WITH JEET\n> BUILDING THE FUTURE";
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 80%",
        onEnter: () => {
          let i = 0;
          const typingInterval = setInterval(() => {
            setTypedText(fullText.substring(0, i));
            i++;
            if (i > fullText.length) {
              clearInterval(typingInterval);
            }
          }, 50);
        },
        once: true,
      });
    }
  }, []);

  return (
    <section ref={containerRef} id="contact" className="relative min-h-screen py-24 px-4 flex items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(176,38,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(176,38,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_10%,transparent_100%)]" />

      <div className="relative z-10 w-full max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold text-center text-white mb-12 text-glow-purple uppercase tracking-widest">
          Establish Link
        </h2>

        {/* Terminal UI */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="glass-panel p-1 rounded-2xl bg-black/80 border border-neon-blue/30 shadow-[0_0_30px_rgba(0,243,255,0.1)] overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="bg-neon-blue/10 px-4 py-2 flex items-center gap-2 border-b border-neon-blue/20">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-4 text-xs font-mono text-neon-blue/70 uppercase">sys_comms.exe</span>
          </div>

          {/* Terminal Body */}
          <div className="p-8 space-y-8 font-mono">
            <div className="min-h-[100px] whitespace-pre-wrap text-neon-cyan/80 text-sm md:text-base">
              {typedText}
              <span className="animate-pulse bg-neon-cyan w-2 h-5 inline-block align-middle ml-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {[
                { name: "EMAIL", href: "mailto:jeetborkar25@gmail.com" },
                { name: "GITHUB", href: "https://github.com/jeetborkar2511z6-creator/jacj.git" },
                { name: "LINKEDIN", href: "https://www.linkedin.com/in/jeet-borkar-2a538a382" },
                { name: "PORTFOLIO DOWNLOAD", href: "/portfolio.pdf" },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  download={link.name === "PORTFOLIO DOWNLOAD" ? "Jeet_Borkar_Portfolio.pdf" : undefined}
                  className="w-full py-4 bg-transparent border border-neon-cyan text-neon-cyan text-center hover:bg-neon-cyan hover:text-black font-bold uppercase tracking-widest transition-all duration-300 relative overflow-hidden group shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] block"
                >
                  <span className="relative z-10">{link.name}_</span>
                  <div className="absolute inset-0 bg-neon-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </a>
              ))}
            </div>

            {/* QR Code Section */}
            <div className="mt-12 flex flex-col items-center justify-center border-t border-neon-blue/20 pt-8">
              <p className="text-neon-cyan/70 text-sm mb-4 uppercase tracking-widest font-mono">Scan to access Live Terminal</p>
              <img 
                src="/qrcode.png.png" 
                alt="Website QR Code" 
                className="w-32 h-32 border-2 border-neon-blue p-1 rounded-md shadow-[0_0_15px_rgba(0,243,255,0.3)] bg-white" 
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
