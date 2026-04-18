"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

/** Vietnam (+84): national 076… → wa.me uses 84 without the leading 0 after country code. */
const WA_HREF = "https://wa.me/84763713571";

export default function WhatsAppWidget() {
  const [tip,       setTip]       = useState(false);
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* ── Tooltip ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {tip && !dismissed && (
          <motion.div
            key="wa-tip"
            initial={{ opacity: 0, x: 10, scale: 0.94 }}
            animate={{ opacity: 1, x: 0,  scale: 1    }}
            exit={{    opacity: 0, x: 10, scale: 0.94 }}
            transition={{ duration: 0.18 }}
            className="relative flex items-start gap-3 max-w-[210px] px-4 py-3 rounded-[2px]"
            style={{
              background: "rgba(9,9,11,0.96)",
              border: "1px solid rgba(0,229,255,0.20)",
              boxShadow: "0 0 20px rgba(0,229,255,0.10), 0 8px 32px rgba(0,0,0,0.55)",
            }}
          >
            {/* Arrow tail */}
            <span
              className="absolute -bottom-[7px] right-5 w-3 h-3 rotate-45"
              style={{
                background: "rgba(9,9,11,0.96)",
                borderRight: "1px solid rgba(0,229,255,0.20)",
                borderBottom: "1px solid rgba(0,229,255,0.20)",
              }}
            />
            <div className="flex flex-col gap-0.5 flex-1">
              <p className="text-xs font-bold text-zinc-100">Diagnostic Comms</p>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Direct line — no bots, no queues.
              </p>
              <p className="text-[11px] text-cyan-400 font-mono mt-0.5">◆ WhatsApp</p>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="text-zinc-600 hover:text-zinc-300 transition-colors shrink-0 mt-0.5"
              aria-label="Dismiss"
            >
              <X size={11} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB ───────────────────────────────────────────────────── */}
      <motion.a
        href={WA_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp — Diagnostic Comms"
        onMouseEnter={() => setTip(true)}
        onMouseLeave={() => setTip(false)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 210, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{   scale: 0.94 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
          boxShadow: "0 0 24px rgba(37,211,102,0.48), 0 4px 20px rgba(0,0,0,0.42)",
        }}
      >
        <span className="absolute inset-0 rounded-full pulse-ring" />
        <MessageCircle size={26} className="text-white"
                       style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.28))" }} />
        {/* Online dot */}
        <span
          className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-lime-300 border-2 border-zinc-950"
          style={{ boxShadow: "0 0 6px #a3e635" }}
        />
      </motion.a>
    </div>
  );
}
