"use client";

import { motion } from "framer-motion";

export function CinematicFooter() {
  return (
    <footer className="relative bg-[#020209] pt-[150px] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 relative z-10 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div>
            <div className="font-display font-black text-3xl tracking-widest mb-4">
              ZERO<span className="text-[#00f5ff]">GRAVITY</span>
            </div>
            <p className="text-white/40 font-mono text-sm max-w-sm">
              Premium React components for next-generation digital experiences.
            </p>
          </div>

          <div className="flex gap-16 font-mono text-sm uppercase tracking-widest text-white/50">
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:text-white transition-colors">Components</a>
              <a href="#" className="hover:text-white transition-colors">Templates</a>
              <a href="#" className="hover:text-white transition-colors">Documentation</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-white/30 uppercase tracking-widest">
          <div>© 2026 ZeroGravity. All rights reserved.</div>
          <div>BUILT FOR THOSE WHO REFUSE TO BUILD ORDINARY.</div>
        </div>
      </div>
      
      {/* Massive subtle background text */}
      <div className="absolute -bottom-20 inset-x-0 flex justify-center overflow-hidden pointer-events-none opacity-5">
        <h1 className="text-[250px] font-black font-display tracking-tighter whitespace-nowrap">
          ZEROGRAVITY
        </h1>
      </div>
    </footer>
  );
}
