"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, Send, CheckCircle, AlertCircle } from "lucide-react";

type FormState = "idle" | "sending" | "sent" | "error";

const EMPTY = { callSign: "", techStack: "", symptoms: "" };

export default function Dispatch() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-56px" });

  const [state, setState] = useState<FormState>("idle");
  const [form,  setForm]  = useState(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setErrorMessage(null);
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const callSign = form.callSign.trim();
    const techStack = form.techStack.trim();
    const symptoms = form.symptoms.trim();

    if (!callSign || !techStack || !symptoms) {
      setState("error");
      setErrorMessage("Call sign, tech stack, and symptoms cannot be empty or whitespace only.");
      return;
    }

    setState("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callSign: form.callSign,
          techStack: form.techStack,
          symptoms: form.symptoms,
          honeypot,
          sourceRoute: typeof window !== "undefined" ? window.location.pathname : "/",
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        setState("error");
        setErrorMessage(
          typeof payload.error === "string" && payload.error
            ? payload.error
            : "Transmission failed — try again or use the WhatsApp channel below.",
        );
        return;
      }

      setForm(EMPTY);
      setHoneypot("");
      setState("sent");
    } catch {
      setState("error");
      setErrorMessage("Network error — check your connection and try again.");
    }
  };

  const input =
    `w-full bg-zinc-900/85 border border-zinc-700/55 rounded-[2px]
     px-4 py-3 text-sm text-zinc-100 font-mono placeholder-zinc-600
     focus:outline-none focus:border-cyan-500/65 focus:ring-1 focus:ring-cyan-500/25
     transition-all duration-200`;

  return (
    <section id="dispatch" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 hud-grid opacity-35 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20
                      bg-gradient-to-b from-transparent to-cyan-500/40" />
      <div className="absolute -bottom-36 left-1/2 -translate-x-1/2
                      w-[560px] h-[360px] bg-cyan-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.56 }}
          className="text-center mb-12"
        >
          <p className="text-[11px] font-mono tracking-[0.28em] text-cyan-400/65 uppercase mb-3">
            {"// Incoming Transmission"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Is your app{" "}
            <span className="text-red-400 text-glow-red">flatlining?</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
            Describe the patient. Vitals assessed and response issued within{" "}
            <span className="text-cyan-400 font-semibold">24 hours</span>.
          </p>
        </motion.div>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.62, delay: 0.10 }}
          className="relative rounded-[2px] overflow-hidden"
          style={{
            background: "rgba(9,9,11,0.92)",
            border: "1px solid rgba(0,229,255,0.14)",
            boxShadow: "0 0 44px rgba(0,229,255,0.05), inset 0 1px 0 rgba(0,229,255,0.08)",
          }}
        >
          {/* Mac-style title bar */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-b"
            style={{ borderColor: "rgba(0,229,255,0.09)", background: "rgba(0,229,255,0.025)" }}
          >
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-lime-500/70" />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Terminal size={12} className="text-cyan-400/55" />
              <span className="text-[11px] font-mono text-zinc-500 tracking-wider">
                cbd-dispatch — triage-intake v2.3
              </span>
            </div>
            <span className="ml-auto text-[11px] font-mono text-zinc-600">
              <span className="text-lime-400">●</span> Secure
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {state === "sent" ? (

              /* ── Success ─────────────────────────────────── */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-12 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(163,230,53,0.10)", border: "1px solid rgba(163,230,53,0.30)" }}
                >
                  <CheckCircle size={32} className="text-lime-400"
                               style={{ filter: "drop-shadow(0 0 8px #a3e635)" }} />
                </div>
                <div>
                  <p className="font-bold text-zinc-100 text-lg mb-1">Transmission Received.</p>
                  <p className="text-sm text-zinc-400 font-mono">
                    Routed to secure terminal.{" "}
                    <span className="text-cyan-400">Standby for response.</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                  setState("idle");
                  setForm(EMPTY);
                  setHoneypot("");
                  setErrorMessage(null);
                }}
                  className="mt-1 text-xs font-mono text-zinc-500 hover:text-cyan-400
                             transition-colors underline underline-offset-2"
                >
                  Submit another case
                </button>
              </motion.div>

            ) : (

              /* ── Form ────────────────────────────────────── */
              <form onSubmit={handleSubmit} className="relative flex flex-col gap-5">
                <p className="font-mono text-xs text-zinc-500">
                  <span className="text-cyan-400">$</span>{" "}
                  initiating-triage-protocol
                  <span className="blink text-cyan-400 ml-0.5">_</span>
                </p>

                {/* Call Sign */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono text-zinc-500 tracking-wider uppercase">
                    <span className="text-cyan-400/55">──</span> Call Sign (Name)
                  </label>
                  <input
                    type="text"
                    name="callSign"
                    value={form.callSign}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Jordan Lee"
                    className={input}
                  />
                </div>

                {/* Tech Stack */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono text-zinc-500 tracking-wider uppercase">
                    <span className="text-cyan-400/55">──</span> Tech Stack
                  </label>
                  <input
                    type="text"
                    name="techStack"
                    value={form.techStack}
                    onChange={handleChange}
                    required
                    placeholder="e.g. React Native / PHP / .NET / Java / Node"
                    className={input}
                  />
                </div>

                {/* Symptoms */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono text-zinc-500 tracking-wider uppercase">
                    <span className="text-cyan-400/55">──</span> Describe The Symptoms
                  </label>
                  <textarea
                    name="symptoms"
                    value={form.symptoms}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Crashes, outages, bad deploys, offshore handoff mess, legacy debt… give me the full clinical picture."
                    className={`${input} resize-none`}
                  />
                </div>

                {/* Honeypot — leave blank */}
                <div
                  className="absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
                  style={{ clip: "rect(0, 0, 0, 0)" }}
                  aria-hidden="true"
                >
                  <label htmlFor="dispatch-company-site">Company website</label>
                  <input
                    id="dispatch-company-site"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={e => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Security note */}
                <p className="text-[11px] font-mono text-zinc-600 flex items-center gap-1.5">
                  <span className="text-lime-400">▸</span>
                  Submissions route directly to my secure terminal. No CRM. No spam.
                </p>

                {/* Error */}
                {state === "error" && (
                  <div className="flex items-center gap-2 text-xs text-red-400 font-mono
                                  bg-red-500/5 border border-red-500/20 rounded-[2px] px-3 py-2">
                    <AlertCircle size={12} />
                    <span>
                      {errorMessage ??
                        "Transmission failed — try the WhatsApp channel below."}
                    </span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="group relative w-full py-3.5 flex items-center justify-center gap-2
                             font-bold text-sm text-zinc-950 bg-cyan-400 rounded-[2px]
                             hover:bg-cyan-300 active:scale-[0.99]
                             transition-all duration-200 disabled:opacity-65
                             disabled:cursor-not-allowed tracking-wide overflow-hidden"
                  style={{ boxShadow: "0 0 22px rgba(0,229,255,0.38)" }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {state === "sending" ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-zinc-950/40
                                         border-t-zinc-950 rounded-full animate-spin" />
                        Transmitting…
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Send to Secure Terminal
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-white/22 -translate-x-full skew-x-12
                                   group-hover:translate-x-full transition-transform duration-500" />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Footer strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-16 pt-8 border-t border-zinc-800/55
                     flex flex-col sm:flex-row items-center justify-between
                     gap-4 text-[11px] font-mono text-zinc-600"
        >
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400"
                  style={{ boxShadow: "0 0 6px #00e5ff" }} />
            <span>Code Blue Dynamics © {new Date().getFullYear()}</span>
          </div>
          <span className="tracking-[0.18em] uppercase text-zinc-700 text-center sm:text-right">
            Emergency Services · Multi-stack capable
          </span>
        </motion.div>
      </div>
    </section>
  );
}
