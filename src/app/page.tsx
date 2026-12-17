"use client";

import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MUSIC_URL } from "@/config/weddingData";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import HeroSection from "@/components/HeroSection";
import Countdown from "@/components/Countdown";
import CouplePortraits from "@/components/CouplePortraits";
import GroupGallery from "@/components/GroupGallery";
import VenueDetails from "@/components/VenueDetails";
import Footer from "@/components/Footer";

function GoldCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return; // phones keep the native touch experience
    setEnabled(true);
    const move = (e: PointerEvent) => (x.set(e.clientX), y.set(e.clientY));
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] h-7 w-7 rounded-full border border-ink/60"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
    />
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  const toggleMusic = (on: boolean) => {
    if (!audio.current) return;
    if (on) audio.current.play().then(() => setPlaying(true), () => setPlaying(false));
    else (audio.current.pause(), setPlaying(false));
  };

  return (
    <main>
      <motion.div
        aria-hidden
        className="bg-ink fixed inset-x-0 top-0 z-[55] h-[2px] origin-left"
        style={{ scaleX: progress }}
      />
      <GoldCursor />

      <EnvelopeIntro
        onOpen={() => {
          setOpened(true);
          toggleMusic(true);
        }}
      />

      {MUSIC_URL && (
        <>
          <audio ref={audio} src={MUSIC_URL} loop preload="none" />
          {opened && (
            <button
              type="button"
              onClick={() => toggleMusic(!playing)}
              aria-label={playing ? "Mute music" : "Play music"}
              className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-ink/30 bg-white/90 shadow-lg backdrop-blur"
            >
              <motion.span
                className="grid h-9 w-9 place-items-center rounded-full"
                style={{ background: "repeating-radial-gradient(#111 0 2px, #222 2px 4px)" }}
                animate={{ rotate: playing ? 360 : 0 }}
                transition={playing ? { duration: 4, repeat: Infinity, ease: "linear" } : { duration: 0.3 }}
              >
                <span className="h-3 w-3 rounded-full bg-accent" />
              </motion.span>
              {!playing && <span className="absolute h-px w-8 rotate-45 bg-ink" />}
            </button>
          )}
        </>
      )}

      <HeroSection start={opened} />
      <Countdown />
      <CouplePortraits />
      <GroupGallery />
      <VenueDetails />
      <Footer />
    </main>
  );
}
