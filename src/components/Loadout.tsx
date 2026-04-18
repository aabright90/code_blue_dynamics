"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Brain, Zap, Cloud } from "lucide-react";

const CARDS = [
  {
    icon: Brain,
    title: "The Architect",
    tag: "Triage Protocol",
    tagColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
    iconColor: "text-cyan-400",
    iconBg:    "rgba(0,229,255,0.12)",
    iconBorder:"rgba(0,229,255,0.35)",
    glowColor: "rgba(0,229,255,0.18)",
    topLine:   "rgba(0,229,255,0.70)",
    body: "Senior React / React Native developer and mobile deployment specialist — boots-on-ground USAF Aeromedical Evac and civilian EMT before engineering. Same triage protocol: assess the blast radius, stop the bleeding, stabilize the stack, save the patient.",
    footer: "React · React Native · Mobile deploy",
  },
  {
    icon: Zap,
    title: "AI Heavy-Lifting",
    tag: "4× Execution",
    tagColor: "text-yellow-400 border-yellow-500/30 bg-yellow-500/5",
    iconColor: "text-yellow-400",
    iconBg:    "rgba(250,204,21,0.12)",
    iconBorder:"rgba(250,204,21,0.35)",
    glowColor: "rgba(250,204,21,0.16)",
    topLine:   "rgba(250,204,21,0.70)",
    body: "AI does the heavy lifting. Cursor, Copilot, and custom LLM workflows give me ~4× execution speed. Deep refactors, memory-leak extraction, and logic bypasses across any stack the patient brings through the OR.",
    footer: "Cursor · Copilot · Custom LLMs",
  },
  {
    icon: Cloud,
    title: "Backend & Cloud Rescue",
    tag: "Infra Trauma",
    tagColor: "text-sky-400 border-sky-500/30 bg-sky-500/5",
    iconColor: "text-sky-400",
    iconBg:    "rgba(56,189,248,0.12)",
    iconBorder:"rgba(56,189,248,0.35)",
    glowColor: "rgba(56,189,248,0.16)",
    topLine:   "rgba(56,189,248,0.70)",
    body: "Beyond the mobile frontend, I execute trauma surgery on failing Node.js and Ruby servers. I also specialize in untangling and optimizing out-of-the-box cloud architectures — AWS, Firebase, and Supabase — to stop the bleeding and cut costs.",
    footer: "Node · Ruby · AWS · Firebase · Supabase",
  },
];

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.14, duration: 0.62, ease: [0.25, 0, 0, 1] },
  }),
};

export default function Loadout() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-72px" });

  return (
    <section id="loadout" className="relative py-28 overflow-hidden">
      {/* Section divider drop-line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20
                      bg-gradient-to-b from-transparent to-cyan-500/35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.58 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-mono tracking-[0.28em] text-cyan-400/65 uppercase mb-3">
            {"// Surgical Workflow"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            The{" "}
            <span className="text-cyan-400 text-glow-cyan">Loadout</span>
          </h2>
          <p className="mt-3 text-zinc-500 text-sm max-w-sm mx-auto leading-relaxed">
            How a Code Blue engagement runs — first incision to stable discharge.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                variants={CARD_VARIANTS}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                whileHover={{ y: -5, transition: { duration: 0.18 } }}
                className="relative group rounded-[2px] overflow-hidden flex flex-col"
                style={{
                  background: "rgba(17,17,19,0.70)",
                  border: "1px solid rgba(63,63,70,0.55)",
                  backdropFilter: "blur(14px)",
                }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 inset-x-0 h-px"
                     style={{ background: `linear-gradient(90deg,transparent,${card.topLine},transparent)` }} />

                {/* Hover glow inset */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                                transition-opacity duration-300 pointer-events-none rounded-[2px]"
                     style={{ boxShadow: `inset 0 0 0 1px ${card.glowColor}, 0 0 28px ${card.glowColor}` }} />

                <div className="p-6 sm:p-7 flex flex-col gap-5 flex-1">

                  {/* Icon + tag */}
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-[2px] flex items-center justify-center shrink-0"
                         style={{ background: card.iconBg, border: `1px solid ${card.iconBorder}` }}>
                      <Icon size={20} className={card.iconColor}
                            style={{ filter: `drop-shadow(0 0 5px ${card.iconBg})` }} />
                    </div>
                    <span className={`text-[11px] font-mono tracking-wider px-2 py-1
                                     rounded-[2px] border ${card.tagColor}`}>
                      {card.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-zinc-100 tracking-tight leading-tight">
                    {card.title}
                  </h3>

                  {/* Body */}
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {card.body}
                  </p>

                  {/* Footer */}
                  <div className="pt-4 border-t border-zinc-800/55">
                    <p className="text-[11px] font-mono text-zinc-600 tracking-wide">
                      {card.footer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
