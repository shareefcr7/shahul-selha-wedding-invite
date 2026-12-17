"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/config/weddingData";

/** Full-screen sealed envelope gate. Calls onOpen once the guest taps "Open Invitation". */
export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<"sealed" | "opening" | "gone">("sealed");
  const [flapBehind, setFlapBehind] = useState(false); // flap drops behind the card only once it has swung past upright

  useEffect(() => {
    history.scrollRestoration = "manual"; // a reload must not drop guests mid-page behind the envelope
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    document.body.style.overflow = stage === "gone" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  const open = () => {
    if (stage !== "sealed") return;
    window.scrollTo({ top: 0, behavior: "instant" }); // land on the first section
    setStage("opening");
    onOpen(); // start music inside the user gesture
    setTimeout(() => setFlapBehind(true), 450);
    // Flap 0–0.9s, card slides out 0.7–1.8s, then the whole gate lifts away as one opaque sheet (no fading ghosts).
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setStage("gone");
    }, 2100);
  };

  const opening = stage === "opening";

  return (
    <AnimatePresence>
      {stage !== "gone" && (
        <motion.div
          key="envelope"
          className="fixed inset-0 z-50 flex h-dvh flex-col items-center justify-center overflow-hidden px-6"
          style={{ background: "radial-gradient(ellipse at 50% 42%, #fbf8f3 0%, #f3ede2 62%, #e8dfcd 100%)" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* Backdrop: faint eight-point-star lattice (fading toward the centre) + a tall arch framing the envelope */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-accent">
            <defs>
              <pattern id="envelope-stars" width="64" height="64" patternUnits="userSpaceOnUse">
                <g fill="none" stroke="currentColor" strokeWidth="0.6" transform="translate(32 32)">
                  <rect x="-11" y="-11" width="22" height="22" />
                  <rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" />
                </g>
                <path d="M0 32 H10 M54 32 H64 M32 0 V10 M32 54 V64" stroke="currentColor" strokeWidth="0.6" />
              </pattern>
              <radialGradient id="envelope-fade" cx="50%" cy="45%" r="60%">
                <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#fff" stopOpacity="1" />
              </radialGradient>
              <mask id="envelope-mask">
                <rect width="100%" height="100%" fill="url(#envelope-fade)" />
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="url(#envelope-stars)" opacity="0.14" mask="url(#envelope-mask)" />
          </svg>
          <svg
            aria-hidden
            viewBox="0 0 300 400"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[min(92dvh,760px)] -translate-x-1/2 -translate-y-1/2 text-accent opacity-25"
            fill="none"
            stroke="currentColor"
          >
            <path d="M20 400 V170 Q20 50 150 8 Q280 50 280 170 V400" strokeWidth="0.8" />
            <path d="M32 400 V174 Q32 64 150 24 Q268 64 268 174 V400" strokeWidth="0.4" />
          </svg>

          <motion.p
            className="relative mb-10 text-center font-caps text-[10px] tracking-[0.5em] text-accent sm:text-xs"
            animate={{ opacity: opening ? 0 : 1 }}
          >
            You are cordially invited
          </motion.p>

          {/* Envelope (outer wrapper owns the hover lift so it never fights the opening motion) */}
          <motion.div
            whileHover={opening ? undefined : { y: -6 }}
            whileTap={opening ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
          <motion.div
            className="relative aspect-[3/2] w-[min(88vw,460px)]"
            style={{ perspective: 1400 }}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: opening ? 40 : 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Back + inner card */}
            <div className="absolute inset-0 rounded-md bg-[#1a1a1a] shadow-[0_20px_50px_rgba(17,17,17,0.25)]" />
            <motion.div
              className="absolute inset-x-[6%] top-[6%] bottom-[6%] z-[1] flex flex-col items-center justify-center rounded-sm border border-accent/30 bg-cream text-ink"
              animate={{ y: opening ? "-58%" : 0 }}
              transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-arabic text-lg text-accent">{wedding.bismillah}</p>
              <p className="mt-1 font-script text-3xl sm:text-4xl">Shahul & Selha</p>
              <p className="mt-1 font-caps text-[9px] tracking-[0.3em] text-accent">27 · XII · 2026</p>
            </motion.div>

            {/* Front pocket (bottom + side folds) */}
            <div
              className="absolute inset-0 z-[2] rounded-md bg-gradient-to-t from-[#262626] to-[#1c1c1c]"
              style={{ clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)" }}
            />
            <div
              className="pointer-events-none absolute inset-0 z-[2]"
              style={{
                clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)",
                boxShadow: "inset 0 0 0 1px rgba(250,247,242,0.12)",
              }}
            />
            {/* Fine cream edge line */}
            <div className="absolute inset-x-3 bottom-3 z-[2] h-px bg-cream/20" />

            {/* Flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[62%] origin-top"
              style={{ transformStyle: "preserve-3d", zIndex: flapBehind ? 0 : 3 }}
              animate={{ rotateX: opening ? 180 : 0 }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#2b2b2b] to-[#1f1f1f]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  backfaceVisibility: "hidden",
                  filter: "drop-shadow(0 4px 6px rgba(0,0,0,.4))",
                }}
              />
              <div
                className="absolute inset-0 bg-[#151515]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}
              />
            </motion.div>

            {/* Seal glow: soft breathing halo + two slow ripples */}
            {[0, 1.6].map((delay) => (
              <motion.span
                key={delay}
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[62%] z-[9] h-20 w-20 rounded-full border border-[#c9a96a] sm:h-24 sm:w-24"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ scale: 1, opacity: 0 }}
                animate={opening ? { opacity: 0 } : { scale: [1, 1.8], opacity: [0.6, 0] }}
                transition={opening ? { duration: 0.3 } : { duration: 3.2, delay, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[62%] z-[9] h-32 w-32 rounded-full sm:h-40 sm:w-40"
              style={{ x: "-50%", y: "-50%", background: "radial-gradient(circle, rgba(201,169,106,0.45), transparent 65%)" }}
              initial={{ opacity: 0.5 }}
              animate={opening ? { opacity: 0 } : { opacity: [0.35, 0.8, 0.35], scale: [0.95, 1.05, 0.95] }}
              transition={opening ? { duration: 0.3 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Wax seal */}
            <motion.button
              type="button"
              onClick={open}
              aria-label="Open invitation"
              className="absolute left-1/2 top-[62%] z-10 grid h-20 w-20 place-items-center rounded-full sm:h-24 sm:w-24"
              style={{
                x: "-50%",
                y: "-50%",
                background: "radial-gradient(circle at 35% 30%, #c9b07a, #8a6d3b 45%, #5e4a26 90%)",
                boxShadow: "0 6px 16px rgba(0,0,0,.35), inset 0 -3px 8px rgba(40,25,0,.45), inset 0 2px 4px rgba(255,255,255,.35)",
              }}
              animate={opening ? { scale: 0, opacity: 0, rotate: 40 } : { scale: [1, 1.05, 1] }}
              transition={opening ? { duration: 0.5 } : { duration: 2.4, repeat: Infinity }}
              whileHover={opening ? undefined : { scale: 1.1, y: "-56%", transition: { duration: 0.35 } }}
              whileTap={opening ? undefined : { scale: 0.94 }}
            >
              <span className="grid h-[78%] w-[78%] place-items-center rounded-full border border-cream/40">
                <span className="font-script text-2xl text-cream sm:text-3xl">
                  {wedding.monogram}
                </span>
              </span>
            </motion.button>
          </motion.div>
          </motion.div>

          <motion.button
            type="button"
            onClick={open}
            className="btn btn-primary relative mt-10 min-w-[15rem] text-xs tracking-[0.35em] sm:mt-14"
            animate={{ opacity: opening ? 0 : 1, y: opening ? 20 : 0 }}
          >
            Open Invitation
          </motion.button>
          <motion.p className="relative mt-4 font-serif text-sm italic text-ink/80" animate={{ opacity: opening ? 0 : 1 }}>
            Tap the seal to open
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
