"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CALENDAR_LINK, wedding } from "@/config/weddingData";
import { SectionTitle } from "./Ornaments";

const target = new Date(wedding.startISO).getTime();

function remaining(now: number) {
  const ms = Math.max(0, target - now);
  return {
    Days: Math.floor(ms / 86_400_000),
    Hours: Math.floor(ms / 3_600_000) % 24,
    Minutes: Math.floor(ms / 60_000) % 60,
    Seconds: Math.floor(ms / 1000) % 60,
  };
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null); // null until mounted → no hydration mismatch

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const parts = remaining(now ?? target);
  const arrived = now !== null && now >= target;

  return (
    <section id="countdown" className="relative overflow-hidden border-y border-ink/10 bg-white px-5 py-16 md:py-24">
      <SectionTitle eyebrow="Counting the moments" title="Until the Celebration" />

      {arrived ? (
        <p className="text-center text-ink font-script text-5xl">Today is the day — Alhamdulillah!</p>
      ) : (
        <div className="relative mx-auto grid max-w-3xl grid-cols-4 gap-2 sm:gap-5">
          {Object.entries(parts).map(([label, value], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: i * 0.12, duration: 0.8 }}
              className="rounded-2xl border border-ink/15 bg-cream"
            >
              <div className="flex aspect-[4/5] flex-col items-center justify-center">
                <motion.span
                  key={value}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-ink font-serif text-3xl font-semibold tabular-nums sm:text-6xl"
                >
                  {now === null ? "--" : String(value).padStart(2, "0")}
                </motion.span>
                <span className="mt-1 font-caps text-[8px] tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.3em]">
                  {label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative mt-10 text-center md:mt-12">
        <p className="font-serif text-lg italic text-ink/90">
          {wedding.dateLabel} · {wedding.timeLabel}
        </p>
        <a
          href={CALENDAR_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 font-caps text-xs tracking-[0.25em] text-cream transition hover:bg-ink-soft"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
          Add to Google Calendar
        </a>
      </div>
    </section>
  );
}
