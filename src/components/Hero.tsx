"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ChevronDown, Stethoscope, ShieldCheck,
  PlaneTakeoff, HeartPulse,
} from "lucide-react";

/* ── Animation variants ─────────────────────────────────────────── */
const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.11, duration: 0.62, ease: [0.25, 0, 0, 1] },
  }),
};

/* ── Credential badges displayed above profile ──────────────────── */
const CREDS = [
  { icon: PlaneTakeoff, label: "USAF Aeromedical Evac Tech", color: "text-cyan-400", glow: "rgba(0,229,255,0.18)" },
  { icon: HeartPulse,   label: "Civilian EMT",               color: "text-red-400",  glow: "rgba(244,63,94,0.18)"  },
];

/* ── Hero stats ─────────────────────────────────────────────────── */
const STATS = [
  { value: "1.5M+", label: "Lines Shipped" },
  { value: "4×",    label: "AI Velocity"   },
  { value: "Multi", label: "Stack Triage"  },
];

export default function Hero() {

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden hud-grid"
    >
      {/* Scanline */}
      <div className="scanline" />

      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -top-48 -left-48 w-[640px] h-[640px]
                      bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -right-24 w-[560px] h-[560px]
                      bg-cyan-500/4 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">

        {/* ── Two-column grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-start lg:items-center">

          {/* ── LEFT — copy ────────────────────────────────────────── */}
          <div className="flex flex-col gap-6 lg:max-w-[540px]">

            {/* Status badge */}
            <motion.div custom={0} variants={FADE_UP} initial="hidden" animate="show"
              className="flex items-center gap-2 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full
                                 rounded-full bg-lime-400 opacity-70" />
                <span className="relative rounded-full h-2 w-2 bg-lime-400"
                      style={{ boxShadow: "0 0 8px #a3e635" }} />
              </span>
              <span className="text-[11px] font-mono tracking-[0.22em] text-lime-400 uppercase">
                Emergency Services — Standing By
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 custom={1} variants={FADE_UP} initial="hidden" animate="show"
              className="text-[2.6rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.8rem]
                         font-black leading-[1.06] tracking-tight">
              High-Velocity{" "}
              <span className="text-cyan-400 text-glow-cyan">Code Surgery.</span>
            </motion.h1>

            {/* Sub-tagline */}
            <motion.p custom={2} variants={FADE_UP} initial="hidden" animate="show"
              className="text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase
                         text-cyan-200/80 leading-none">
              Your emergency services for pre &amp; post-production apps
            </motion.p>

            {/* Mission & founder background */}
            <motion.div custom={3} variants={FADE_UP} initial="hidden" animate="show"
              className="flex flex-col gap-3 text-zinc-400 text-base sm:text-[17px] leading-relaxed">
              <p className="text-[11px] font-mono tracking-[0.22em] text-cyan-400/80 uppercase">
                {"// The Mission & My Background"}
              </p>
              <p>
                I&apos;m a Senior{" "}
                <span className="text-zinc-200 font-semibold">React / React Native</span>{" "}
                developer and{" "}
                <span className="text-zinc-200 font-semibold">mobile deployment specialist</span>.
                Crucially, before engineering, I served in the Air Force as an{" "}
                <span className="text-zinc-200 font-semibold">Aeromedical Evacuation Technician</span>{" "}
                and as a civilian{" "}
                <span className="text-zinc-200 font-semibold">EMT</span>. I position Code Blue Dynamics as an{" "}
                <span className="text-cyan-300/90 font-semibold">&ldquo;Emergency Services&rdquo;</span>{" "}
                provider for pre- and post-production apps. That military / medical emergency
                response protocol maps directly to flatlining software — specifically rescuing
                botched{" "}
                <span className="text-zinc-200 font-semibold">React / React Native</span>{" "}
                frontends, stabilizing{" "}
                <span className="text-zinc-200 font-semibold">Node</span> and{" "}
                <span className="text-zinc-200 font-semibold">Ruby</span> backends, and untangling
                messy <span className="text-zinc-200 font-semibold">cloud infrastructure</span>.
              </p>
            </motion.div>

            {/* Guarantee line */}
            <motion.p custom={4} variants={FADE_UP} initial="hidden" animate="show"
              className="pl-3 border-l-2 border-lime-400/60 text-sm sm:text-base
                         text-zinc-300 leading-relaxed">
              I stop work when the outcome is to{" "}
              <span className="text-lime-400 font-semibold text-glow-acid">
                your satisfaction
              </span>
              {" "}— not when the clock runs out.
            </motion.p>

            {/* CTAs */}
            <motion.div custom={5} variants={FADE_UP} initial="hidden" animate="show"
              className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => scrollTo("dispatch")}
                className="group relative px-7 py-3.5 font-bold text-sm text-zinc-950
                           bg-cyan-400 rounded-[2px] overflow-hidden
                           hover:bg-cyan-300 active:scale-[0.98] transition-all duration-200
                           tracking-wide"
                style={{ boxShadow: "0 0 22px rgba(0,229,255,0.45), 0 0 44px rgba(0,229,255,0.18)" }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Stethoscope size={15} />
                  Request a Triage
                </span>
                <span className="absolute inset-0 bg-white/25 -translate-x-full skew-x-12
                                 group-hover:translate-x-full transition-transform duration-500" />
              </button>

              <button
                onClick={() => scrollTo("loadout")}
                className="px-7 py-3.5 font-semibold text-sm text-zinc-300
                           border border-zinc-700 rounded-[2px]
                           hover:border-zinc-500 hover:text-white
                           transition-all duration-200 tracking-wide
                           flex items-center justify-center gap-2"
              >
                <ShieldCheck size={15} className="text-cyan-400" />
                View The Loadout
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div custom={6} variants={FADE_UP} initial="hidden" animate="show"
              className="flex gap-8 pt-4 border-t border-zinc-800/60">
              {STATS.map(s => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <span className="text-[1.6rem] font-black text-cyan-400"
                        style={{ textShadow: "0 0 16px rgba(0,229,255,0.55)" }}>
                    {s.value}
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.18em] text-zinc-500 uppercase">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT — portrait ─────────────────────────────────── */}
          <motion.div
            id="architect"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ delay: 0.28, duration: 0.72, ease: [0.25, 0, 0, 1] }}
            className="flex justify-center lg:justify-end"
          >
            {/* Portrait frame — fixed responsive dimensions */}
            <div className="relative portrait-frame shrink-0">

              {/* Ambient glow behind frame */}
              <div className="absolute -inset-6 pointer-events-none"
                   style={{ background: "radial-gradient(ellipse at center, rgba(0,229,255,0.10) 0%, transparent 70%)" }} />

              {/* Corner brackets */}
              {[
                "top-0    left-0  border-t-2 border-l-2",
                "top-0    right-0 border-t-2 border-r-2",
                "bottom-0 left-0  border-b-2 border-l-2",
                "bottom-0 right-0 border-b-2 border-r-2",
              ].map((cls, i) => (
                <span key={i}
                      className={`absolute w-7 h-7 border-cyan-400 ${cls}`}
                      style={{ boxShadow: "0 0 10px rgba(0,229,255,0.70)" }} />
              ))}

              {/* HUD label — top */}
              <div className="absolute -top-6 inset-x-0 flex justify-center pointer-events-none">
                <span className="font-mono text-[10px] text-cyan-400/65 tracking-[0.25em] uppercase">
                  ── Operator ID: CBD-001 ──
                </span>
              </div>

              {/* Photo container — fills the full inset, image anchored to top */}
              <div
                className="absolute inset-3 clip-hud overflow-hidden bg-zinc-900"
                style={{
                  border: "1px solid rgba(0,229,255,0.40)",
                  boxShadow: "inset 0 0 50px rgba(0,229,255,0.06), 0 0 36px rgba(0,229,255,0.16)",
                }}
              >
                {/* Image fills entire container, anchored top-center */}
                <Image
                  src="/profile.png"
                  alt="The Architect — Code Blue Dynamics"
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
                  className="object-cover object-[center_top]"
                  style={{ filter: "grayscale(0.15) contrast(1.10) saturate(0.90) brightness(0.98)" }}
                  priority
                />

                {/* Subtle cyan tint overlay */}
                <div className="absolute inset-0 pointer-events-none z-10"
                     style={{ background: "linear-gradient(135deg, rgba(0,229,255,0.04) 0%, transparent 55%)" }} />

                {/* Credential badges — overlaid bottom-left inside the photo */}
                <div className="absolute bottom-3 left-3 z-20 flex flex-col gap-1.5">
                  {CREDS.map(({ icon: Icon, label, color, glow }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-[2px]"
                      style={{
                        background: "rgba(9,9,11,0.88)",
                        border: `1px solid ${glow.replace("0.18","0.35")}`,
                        backdropFilter: "blur(12px)",
                      }}
                    >
                      <Icon size={11} className={color}
                            style={{ filter: `drop-shadow(0 0 4px ${glow})` }} />
                      <span className={`text-[10px] font-mono tracking-wider ${color} uppercase leading-none`}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* ARCHITECT badge — bottom right */}
                <div className="absolute bottom-3 right-3 z-20
                                px-2 py-1 rounded-[2px]
                                bg-zinc-950/88 border border-cyan-500/25 backdrop-blur-sm">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase">
                    Architect
                  </span>
                </div>

                {/* Inset cyan ring */}
                <div className="absolute inset-0 ring-1 ring-inset ring-cyan-400/15 pointer-events-none z-20" />
              </div>

              {/* HUD label — bottom */}
              <div className="absolute -bottom-6 inset-x-0 flex justify-center pointer-events-none">
                <span className="font-mono text-[10px] text-lime-400/65 tracking-[0.22em] uppercase
                                 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 inline-block"
                        style={{ boxShadow: "0 0 6px #a3e635" }} />
                  Status: Active
                </span>
              </div>

              {/* Floating skill badges */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
                className="absolute -right-3 top-[28%] glass rounded-[2px]
                           px-3 py-1.5 text-[11px] font-mono text-cyan-400 tracking-wide"
                style={{ boxShadow: "0 0 14px rgba(0,229,255,0.12)" }}
              >
                Multi-stack ◆
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.6 }}
                className="absolute -left-3 top-[55%] glass rounded-[2px]
                           px-3 py-1.5 text-[11px] font-mono text-lime-400 tracking-wide"
                style={{ boxShadow: "0 0 14px rgba(163,230,53,0.10)" }}
              >
                ◆ AI-augmented
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Scroll cue ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => scrollTo("loadout")}
            className="flex flex-col items-center gap-1 text-zinc-600
                       hover:text-cyan-400 transition-colors group"
          >
            <span className="text-[10px] font-mono tracking-[0.22em] uppercase">Scroll</span>
            <ChevronDown size={15} className="animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
