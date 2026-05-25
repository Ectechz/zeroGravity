"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas").then(m => ({ default: m.HeroCanvas })), {
  ssr: false,
  loading: () => null,
});

const TYPED_WORDS = ["Interfaces.", "Components.", "Experiences.", "Dashboards.", "Futures."];

function TypedText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPED_WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % TYPED_WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex]);

  return (
    <span className="gradient-text-full font-display">
      {displayed}
      <span className="animate-pulse text-[#00f5ff]">|</span>
    </span>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <HeroCanvas />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(176,0,255,0.08) 0%, transparent 70%)" }} />
      </div>

      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 md:px-12 max-w-[1400px] mx-auto pt-[200px] pb-[150px]">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-4 px-8 py-4 rounded-[32px] glass neon-border-cyan mb-20 font-mono text-sm tracking-[0.2em] text-[#00f5ff] uppercase shadow-[0_0_40px_rgba(0,245,255,0.2)]"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00f5ff] animate-pulse" />
          V1.0 PROTOCOL INITIALIZED
          <span className="w-2.5 h-2.5 rounded-full bg-[#00f5ff] animate-pulse" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-[80px] sm:text-[100px] md:text-[140px] lg:text-[160px] font-black leading-[0.85] tracking-tighter mb-12 font-display drop-shadow-2xl">
            <span className="gradient-text-white block">BUILD</span>
            <span className="block mt-4"><TypedText /></span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl md:text-3xl text-white/40 max-w-4xl mx-auto mb-24 font-mono leading-relaxed"
        >
          A premium arsenal of futuristic React UI components — crafted for developers who refuse to build ordinary interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-10"
        >
          <a href="#showcase" className="group relative px-16 py-8 rounded-2xl font-semibold text-black bg-[#00f5ff] overflow-hidden transition-all duration-300 font-mono text-xl tracking-widest uppercase hover:scale-105 shadow-[0_0_60px_rgba(0,245,255,0.6)]">
            <span className="relative z-10 flex items-center gap-4">
              Explore Components
            </span>
          </a>
          <a href="#" className="group px-16 py-8 rounded-2xl font-semibold glass neon-border-cyan text-[#00f5ff] transition-all duration-300 font-mono text-xl tracking-widest uppercase hover:bg-[#00f5ff]/10 hover:scale-105">
            <span className="flex items-center gap-4">
              View Source
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
