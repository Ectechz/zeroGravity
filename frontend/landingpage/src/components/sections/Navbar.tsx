"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 py-4 px-6 md:px-12 pointer-events-none">
      <div className="max-w-[1600px] mx-auto w-full">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between glass px-8 py-4 rounded-2xl pointer-events-auto border border-white/10"
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded bg-[#00f5ff]/20 border border-[#00f5ff]/50 flex items-center justify-center neon-border-cyan group-hover:bg-[#00f5ff]/40 transition-colors">
              <div className="w-2 h-2 bg-[#00f5ff] rounded-full animate-pulse" />
            </div>
            <span className="font-display font-black text-xl tracking-wider text-white">ZERO<span className="text-[#00f5ff]">GRAVITY</span></span>
          </a>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest text-white/50">
            {["Components", "Features", "Pricing", "Docs"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-6">
            <a href="#" className="hidden md:block font-mono text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors">Sign In</a>
            <a href="#" className="px-6 py-2 rounded-lg bg-[#00f5ff] text-black font-mono text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform" style={{ boxShadow: "0 0 20px rgba(0,245,255,0.4)" }}>
              Get Started
            </a>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}
