"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Smartphone, Layers, Server, Cloud, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    id: "01",
    icon: Smartphone,
    title: "React Native Resuscitation",
    tagline: "Mobile Emergency",
    tagColor: "text-red-400 border-red-500/30 bg-red-500/5",
    accent: "text-cyan-400",
    glow: "#00e5ff",
    description:
      "Fixing broken navigation, memory leaks, and botched iOS/Android mobile deployments.",
    symptoms: ["Navigation stacks", "Memory leaks", "Deploy failures", "Store rejections"],
  },
  {
    id: "02",
    icon: Layers,
    title: "React & Frontend Triage",
    tagline: "UI Trauma",
    tagColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
    accent: "text-cyan-400",
    glow: "#00e5ff",
    description:
      "Refactoring messy component trees, fixing state management disasters, and optimizing web performance.",
    symptoms: ["Component chaos", "State hell", "Re-render storms", "Web perf"],
  },
  {
    id: "03",
    icon: Server,
    title: "Node & Ruby Stabilization",
    tagline: "Runtime Trauma",
    tagColor: "text-orange-400 border-orange-500/30 bg-orange-500/5",
    accent: "text-orange-400",
    glow: "#fb923c",
    description:
      "Patching failing backend logic, fixing broken endpoints, and optimizing API response times.",
    symptoms: ["Broken endpoints", "Logic bugs", "Slow APIs", "Runtime errors"],
  },
  {
    id: "04",
    icon: Cloud,
    title: "Cloud Infrastructure Rescue",
    tagline: "Infra Critical",
    tagColor: "text-sky-400 border-sky-500/30 bg-sky-500/5",
    accent: "text-sky-400",
    glow: "#38bdf8",
    description:
      "Untangling poorly configured out-of-the-box cloud systems — Firebase, Supabase, and AWS — to secure your data and restore uptime.",
    symptoms: ["Firebase rules", "Supabase RLS", "AWS misconfig", "Uptime / cost"],
  },
];

const LINE_V: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number) => ({
    scaleX: 1,
    transition: { delay: 0.08 + i * 0.09, duration: 0.48, ease: [0.25, 0, 0, 1] },
  }),
};

const ROW_V: Variants = {
  hidden: { opacity: 0, x: -18 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.11, duration: 0.52, ease: [0.25, 0, 0, 1] },
  }),
};

export default function ServicesMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-56px" });

  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 hud-grid opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.56 }}
          className="mb-14"
        >
          <p className="text-[11px] font-mono tracking-[0.28em] text-cyan-400/65 uppercase mb-3">
            {"// Procedural Catalogue"}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              The Clinic{" "}
              <span className="text-cyan-400 text-glow-cyan">Menu</span>
            </h2>
            <p className="text-[11px] font-mono text-zinc-500 tracking-[0.18em] uppercase sm:text-right max-w-[220px]">
              Tactical interventions · RN to cloud
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div key={svc.id}>
                <motion.div
                  custom={i}
                  variants={LINE_V}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="h-px bg-zinc-800/75 origin-left"
                />

                <motion.div
                  custom={i}
                  variants={ROW_V}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="group relative py-8 px-1 flex flex-col lg:flex-row lg:items-start gap-5 lg:gap-10 hover:bg-zinc-900/28 transition-colors duration-300 rounded-[2px]"
                >
                  <div className="flex items-center gap-4 lg:w-56 shrink-0">
                    <span
                      className="font-mono text-4xl font-black leading-none"
                      style={{ color: "transparent", WebkitTextStroke: `1px ${svc.glow}38` }}
                    >
                      {svc.id}
                    </span>
                    <div
                      className="w-10 h-10 rounded-[2px] flex items-center justify-center shrink-0"
                      style={{ background: `${svc.glow}0f`, border: `1px solid ${svc.glow}2e` }}
                    >
                      <Icon
                        size={17}
                        className={svc.accent}
                        style={{ filter: `drop-shadow(0 0 4px ${svc.glow})` }}
                      />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[1.05rem] font-bold text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                        {svc.title}
                      </h3>
                      <span
                        className={`text-[11px] font-mono tracking-wider px-2 py-0.5 rounded-[2px] border ${svc.tagColor}`}
                      >
                        {svc.tagline}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                      {svc.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {svc.symptoms.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] font-mono text-zinc-500 px-2.5 py-1 rounded-[2px] bg-zinc-900 border border-zinc-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById("dispatch")?.scrollIntoView({ behavior: "smooth" })
                      }
                      className={`flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase ${svc.accent} opacity-0 group-hover:opacity-100 transition-all duration-300 hover:gap-3`}
                    >
                      Dispatch <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.div>
              </div>
            );
          })}

          <motion.div
            custom={SERVICES.length}
            variants={LINE_V}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="h-px bg-zinc-800/75 origin-left"
          />
        </div>
      </div>
    </section>
  );
}
