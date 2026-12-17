"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/config/weddingData";

/** Full-screen sealed envelope gate. Calls onOpen once the guest taps "Open Invitation". */
export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<"sealed" | "opening" | "gone">("sealed");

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
    setTimeout(() => setStage("gone"), 2600);
  };

  const opening = stage === "opening";

  return (
    <AnimatePresence>
      {stage !== "gone" && (
        <motion.div
          key="envelope"
          className="bg-cream fixed inset-0 z-50 flex h-dvh flex-col items-center justify-center overflow-hidden px-6"
          exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <motion.p
            className="mb-10 text-center font-caps text-[10px] tracking-[0.5em] text-accent sm:text-xs"
            animate={{ opacity: opening ? 0 : 1 }}
          >
            You are cordially invited
          </motion.p>

          {/* Envelope */}
          <motion.div
            className="relative aspect-[3/2] w-[min(88vw,460px)]"
            style={{ perspective: 1400 }}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: opening ? 60 : 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Back + inner card */}
            <div className="absolute inset-0 rounded-md bg-[#1a1a1a] shadow-[0_20px_50px_rgba(17,17,17,0.25)]" />
            <motion.div
              className="absolute inset-x-[6%] top-[6%] bottom-[6%] z-[1] flex flex-col items-center justify-center rounded-sm border border-ink/20 bg-white text-ink"
              animate={{ y: opening ? "-55%" : 0 }}
              transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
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
              style={{ transformStyle: "preserve-3d", zIndex: opening ? 0 : 3 }}
              animate={{ rotateX: opening ? 180 : 0 }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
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

          <motion.button
            type="button"
            onClick={open}
            className="mt-12 rounded-full border border-ink bg-ink px-8 py-3 font-caps text-xs tracking-[0.35em] text-cream transition hover:-translate-y-0.5 hover:bg-ink-soft sm:mt-14"
            animate={{ opacity: opening ? 0 : 1, y: opening ? 20 : 0 }}
          >
            Open Invitation
          </motion.button>
          <motion.p className="mt-4 font-serif text-sm italic text-ink/75" animate={{ opacity: opening ? 0 : 1 }}>
            Tap the seal to open
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
