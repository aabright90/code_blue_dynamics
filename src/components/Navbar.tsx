"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Radio } from "lucide-react";

const NAV_LINKS = [
  { label: "The Architect", href: "#architect" },
  { label: "The Loadout",   href: "#loadout"   },
  { label: "Dispatch",      href: "#dispatch"   },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.25, 0, 0, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-[0_1px_0_rgba(0,229,255,0.10)]" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">

          {/* ── Logo ──────────────────────────────────────────────── */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group shrink-0"
          >
            {/* Pulsing cyan dot */}
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-55" />
              <span className="relative rounded-full h-2.5 w-2.5 bg-cyan-400"
                    style={{ boxShadow: "0 0 10px #00e5ff, 0 0 20px rgba(0,229,255,0.3)" }} />
            </span>
            <span className="font-black text-[15px] tracking-tight text-zinc-100
                             group-hover:text-white transition-colors leading-none">
              Code Blue{" "}
              <span className="text-cyan-400" style={{ textShadow: "0 0 16px rgba(0,229,255,0.6)" }}>
                Dynamics
              </span>
            </span>
          </button>

          {/* ── Desktop nav ───────────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="relative text-sm font-medium tracking-wide text-zinc-400
                           hover:text-cyan-400 transition-colors duration-200 group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-cyan-400
                                 group-hover:w-full transition-all duration-300" />
              </button>
            ))}

            {/* CTA */}
            <button
              onClick={() => scrollTo("#dispatch")}
              className="relative px-5 py-2 text-sm font-bold tracking-wide text-cyan-400
                         border border-cyan-500/45 rounded-[2px] overflow-hidden
                         hover:text-zinc-950 hover:bg-cyan-400 hover:border-cyan-400
                         transition-all duration-200 group"
              style={{ boxShadow: "0 0 14px rgba(0,229,255,0.15)" }}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Radio size={13} />
                Initialize Triage
              </span>
            </button>
          </div>

          {/* ── Mobile hamburger ──────────────────────────────────── */}
          <button
            className="md:hidden p-1.5 text-zinc-400 hover:text-cyan-400 transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile drawer ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0  }}
            exit={{    opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 z-40 glass border-b border-cyan-500/10"
          >
            <div className="flex flex-col px-6 py-5 gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="text-left text-sm font-medium text-zinc-300
                             hover:text-cyan-400 transition-colors py-3
                             border-b border-zinc-800/50 last:border-0"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("#dispatch")}
                className="mt-3 w-full flex items-center justify-center gap-2 py-3
                           text-sm font-bold text-cyan-400 border border-cyan-500/45
                           rounded-[2px] hover:bg-cyan-400/10 transition-colors tracking-wide"
              >
                <Radio size={13} />
                Initialize Triage
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
