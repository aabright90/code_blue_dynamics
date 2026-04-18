"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/**
 * AudioToggle — floating BGM control, bottom-left.
 *
 * Browsers block auto-play with sound, so the audio starts paused.
 * On first user interaction the button unmutes and begins playback.
 * Swap /bgm.mp3 in your /public directory to change the track.
 */
export default function AudioToggle() {
  const audioRef               = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ready,     setReady]     = useState(false); // true once audio can play

  /* ── Mount: create audio element ─────────────────────────────── */
  useEffect(() => {
    const audio  = new Audio("/bgm.mp3");
    audio.loop   = true;
    audio.volume = 0.35;
    // Preload so first-click starts instantly
    audio.preload = "auto";
    audio.addEventListener("canplaythrough", () => setReady(true), { once: true });
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  /* ── Toggle ───────────────────────────────────────────────────── */
  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Autoplay policy rejection — silently remain paused
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Mute background audio" : "Play background audio"}
        title={isPlaying ? "Mute BGM" : "Play BGM"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 210, damping: 18 }}
        whileHover={{ scale: 1.10 }}
        whileTap={{   scale: 0.93 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center
                   transition-all duration-300 overflow-hidden"
        style={{
          background: "rgba(9,9,11,0.82)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: isPlaying
            ? "1px solid rgba(0,229,255,0.60)"
            : "1px solid rgba(63,63,70,0.65)",
          boxShadow: isPlaying
            ? "0 0 18px rgba(0,229,255,0.35), 0 0 36px rgba(0,229,255,0.12), inset 0 0 12px rgba(0,229,255,0.06)"
            : "0 4px 20px rgba(0,0,0,0.40)",
        }}
      >
        {/* Animated ring that plays when audio is active */}
        <AnimatePresence>
          {isPlaying && (
            <motion.span
              key="ring"
              className="absolute inset-0 rounded-full"
              initial={{ opacity: 0.6, scale: 0.88 }}
              animate={{ opacity: 0,   scale: 1.45 }}
              exit={{    opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeOut", repeat: Infinity, repeatDelay: 0.3 }}
              style={{ border: "1px solid rgba(0,229,255,0.55)" }}
            />
          )}
        </AnimatePresence>

        {/* Inner glow spot */}
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,229,255,0.10) 0%, transparent 70%)" }}
          />
        )}

        {/* Icon — cross-fade between VolumeX and Volume2 */}
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.span
              key="on"
              initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
              animate={{ opacity: 1, scale: 1,   rotate: 0   }}
              exit={{    opacity: 0, scale: 0.7, rotate:  12  }}
              transition={{ duration: 0.20 }}
            >
              <Volume2
                size={22}
                className="text-cyan-400"
                style={{ filter: "drop-shadow(0 0 6px rgba(0,229,255,0.80))" }}
              />
            </motion.span>
          ) : (
            <motion.span
              key="off"
              initial={{ opacity: 0, scale: 0.7, rotate: 12  }}
              animate={{ opacity: 1, scale: 1,   rotate: 0   }}
              exit={{    opacity: 0, scale: 0.7, rotate: -12  }}
              transition={{ duration: 0.20 }}
            >
              <VolumeX
                size={22}
                className="text-zinc-500"
              />
            </motion.span>
          )}
        </AnimatePresence>

        {/* "not ready" dim overlay */}
        {!ready && (
          <span className="absolute inset-0 rounded-full bg-zinc-950/50 pointer-events-none" />
        )}
      </motion.button>

      {/* Label beneath button — visible on hover via CSS group trick */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="mt-1.5 text-center text-[9px] font-mono tracking-[0.18em] uppercase
                   select-none pointer-events-none"
        style={{ color: isPlaying ? "rgba(0,229,255,0.55)" : "rgba(113,113,122,0.55)" }}
      >
        {isPlaying ? "BGM ON" : "BGM OFF"}
      </motion.p>
    </div>
  );
}
