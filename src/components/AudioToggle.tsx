"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const BGM_VOLUME = 0.25;

/**
 * AudioToggle — floating BGM control, bottom-left.
 *
 * Default is playing at 25% volume; we attempt autoplay once the file can play.
 * Many browsers block audible autoplay until a gesture — then the toggle starts it.
 * `playsInline` + real `<audio>` helps iOS Safari; `canplay` clears the dimmer.
 */
export default function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = BGM_VOLUME;

    let autoplayAttempted = false;

    const tryAutoplay = () => {
      if (autoplayAttempted) return;
      autoplayAttempted = true;
      void (async () => {
        audio.volume = BGM_VOLUME;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      })();
    };

    const onCanPlay = () => {
      setReady(true);
      tryAutoplay();
    };

    const onError = () => {
      setReady(true);
      setIsPlaying(false);
      if (process.env.NODE_ENV === "development" && audio.error) {
        console.error("[BGM] failed to load:", audio.error.code, audio.error.message);
      }
    };

    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("canplaythrough", onCanPlay);
    audio.addEventListener("error", onError);
    audio.load();

    return () => {
      audio.removeEventListener("canplay", onCanPlay);
      audio.removeEventListener("canplaythrough", onCanPlay);
      audio.removeEventListener("error", onError);
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.volume = BGM_VOLUME;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      try {
        audio.load();
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Still blocked or decode error — keep UI in "off" state
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Not display:none — some WebKit builds skip loading hidden media */}
      <audio
        ref={audioRef}
        src="/bgm.mp3"
        loop
        preload="auto"
        playsInline
        className="fixed left-0 top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden
      />

      <motion.button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Mute background audio" : "Play background audio"}
        title={isPlaying ? "Mute BGM" : "Play BGM"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 210, damping: 18 }}
        whileHover={{ scale: 1.10 }}
        whileTap={{ scale: 0.93 }}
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
        <AnimatePresence>
          {isPlaying && (
            <motion.span
              key="ring"
              className="absolute inset-0 rounded-full"
              initial={{ opacity: 0.6, scale: 0.88 }}
              animate={{ opacity: 0, scale: 1.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeOut", repeat: Infinity, repeatDelay: 0.3 }}
              style={{ border: "1px solid rgba(0,229,255,0.55)" }}
            />
          )}
        </AnimatePresence>

        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,229,255,0.10) 0%, transparent 70%)" }}
          />
        )}

        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.span
              key="on"
              initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 12 }}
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
              initial={{ opacity: 0, scale: 0.7, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: -12 }}
              transition={{ duration: 0.20 }}
            >
              <VolumeX size={22} className="text-zinc-500" />
            </motion.span>
          )}
        </AnimatePresence>

        {!ready && (
          <span className="absolute inset-0 rounded-full bg-zinc-950/50 pointer-events-none" />
        )}
      </motion.button>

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
