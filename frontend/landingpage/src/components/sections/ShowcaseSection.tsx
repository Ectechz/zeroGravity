"use client";

import { motion } from "framer-motion";

const COMPONENTS = [
  {
    name: "Buttons",
    tag: "Interactive",
    count: 12,
    color: "#00f5ff",
    glow: "rgba(0,245,255,0.15)",
    preview: (
      <div className="flex flex-wrap gap-8 items-center justify-center p-16 h-full">
        <button className="px-8 py-4 bg-[#00f5ff] text-black text-sm font-bold rounded-xl font-mono tracking-widest shadow-[0_0_40px_rgba(0,245,255,0.6)] hover:scale-105 transition-transform">PRIMARY</button>
        <button className="px-8 py-4 border border-[#00f5ff]/50 text-[#00f5ff] text-sm font-mono rounded-xl hover:bg-[#00f5ff]/10 transition-all">OUTLINE</button>
      </div>
    ),
  },
  {
    name: "Cards & Metrics",
    tag: "Containers",
    count: 18,
    color: "#ff00aa",
    glow: "rgba(255,0,170,0.15)",
    preview: (
      <div className="grid grid-cols-2 gap-8 p-12 h-full items-center">
        {[["#00f5ff","Stats","4.2K"], ["#b000ff","Users","12.8K"]].map(([c,l,v]) => (
          <div key={l} className="rounded-2xl p-6 glass transition-all hover:-translate-y-2" style={{borderColor:`${c}40`}}>
            <div className="text-xs font-mono text-white/50 uppercase tracking-widest mb-2">{l}</div>
            <div className="text-3xl font-display font-black" style={{color:c as string, textShadow: `0 0 20px ${c}80`}}>{v}</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Navbars",
    tag: "Navigation",
    count: 8,
    color: "#00ff88",
    glow: "rgba(0,255,136,0.15)",
    preview: (
      <div className="p-12 h-full flex items-center justify-center">
        <div className="w-full glass rounded-2xl px-8 py-6 flex items-center justify-between neon-border-cyan gap-6">
          <span className="font-display font-bold text-xl text-[#00f5ff]">ZG</span>
          <div className="flex gap-6">
            <span className="text-sm font-mono text-white/40">Home</span>
            <span className="text-sm font-mono text-white/40">Docs</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Modals",
    tag: "Overlays",
    count: 7,
    color: "#b000ff",
    glow: "rgba(176,0,255,0.15)",
    preview: (
      <div className="p-16 h-full flex items-center justify-center">
        <div className="glass rounded-xl p-6 w-full neon-border-purple text-center">
          <div className="text-sm font-display font-bold text-[#b000ff] mb-4">CONFIRM ACTION</div>
          <div className="flex gap-4">
            <div className="flex-1 py-3 rounded-lg bg-[#b000ff]/20 text-xs font-mono text-[#b000ff] border border-[#b000ff]/50">YES</div>
            <div className="flex-1 py-3 rounded-lg glass text-xs font-mono text-white/50">NO</div>
          </div>
        </div>
      </div>
    ),
  }
];

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-[100px] relative bg-[#020209]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full bg-gradient-to-tr from-[#00f5ff]/5 to-[#b000ff]/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 relative z-10">
        
        <div className="flex flex-col lg:flex-row justify-between items-end mb-[120px] gap-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-4 font-mono text-sm text-[#00f5ff] tracking-[0.3em] uppercase mb-12 px-6 py-3 rounded-full border border-[#00f5ff]/20 bg-[#00f5ff]/5">
              <span className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
              Component Library
            </div>
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter font-display leading-[0.9]">
              <span className="gradient-text-white block">EVERYTHING</span>
              <span className="text-[#00f5ff] text-glow-cyan block mt-6">YOU NEED.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {COMPONENTS.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[32px] overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 hover:border-[#00f5ff]/50 transition-colors duration-500"
            >
              <div className="h-[350px] relative">
                <div className="absolute inset-0 cyber-grid opacity-10" />
                <div className="relative z-10 h-full w-full">{comp.preview}</div>
              </div>
              <div className="p-8 flex items-center justify-between border-t border-white/10 bg-black/50">
                <div>
                  <h3 className="font-display font-black text-3xl text-white">{comp.name}</h3>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="font-mono text-sm text-white/40 uppercase tracking-widest">{comp.tag}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
