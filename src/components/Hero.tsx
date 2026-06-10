"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);

  useEffect(() => {
    // Animations
    if (textRef.current) {
      gsap.fromTo(
        textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          delay: 0.5,
        }
      );
    }

    // Handle audio autoplay policy
    if (videoRef.current) {
      videoRef.current.muted = false; // Try unmuted
      const playPromise = videoRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay with sound was blocked by the browser.
          // Mute the video to allow it to play, and update the button state.
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play();
          }
          setIsAudioEnabled(false);
        });
      }
    }
  }, []);

  const toggleAudio = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsAudioEnabled(!videoRef.current.muted);
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
      </div>

      {/* Floating Particles Overlay */}
      <div className="absolute inset-0 z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse pointer-events-none" />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-20 flex flex-col items-center text-center space-y-6 px-4"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Holographic Ring effect behind text */}
          <div className="absolute -inset-10 bg-neon-blue/20 rounded-full blur-[80px] pointer-events-none" />
          
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tighter text-glow-blue uppercase">
            Jeet Borkar
          </h1>
        </motion.div>

        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-xl md:text-2xl font-light text-neon-cyan max-w-2xl text-glow-blue uppercase tracking-widest"
        >
          AI Developer <span className="text-white/50">•</span> Creative Designer{" "}
          <span className="text-white/50">•</span> Future Builder
        </motion.p>
      </div>

      {/* Audio Toggle Button in Corner */}
      <button 
        onClick={toggleAudio}
        className="absolute bottom-8 right-8 z-30 flex items-center justify-center gap-2 px-4 py-2 glass-panel rounded-full text-neon-blue hover:text-neon-cyan hover:box-glow-cyan transition-all duration-300"
      >
        {isAudioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        <span className="font-medium tracking-widest text-xs uppercase hidden sm:inline-block">
          {isAudioEnabled ? "Mute" : "Sound"}
        </span>
      </button>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-32 h-32 border border-neon-blue/30 rounded-full blur-sm"
      />
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-neon-purple/20 rounded-full blur-md"
      />
    </section>
  );
}
