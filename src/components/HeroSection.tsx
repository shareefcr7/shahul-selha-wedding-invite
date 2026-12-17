"use client";

import { motion } from "framer-motion";
import { wedding } from "@/config/weddingData";
import { Divider, FloralCorner, Garland, fadeUp } from "./Ornaments";

export default function HeroSection({ start }: { start: boolean }) {
  return (
    <section className="bg-cream relative flex min-h-dvh items-center justify-center overflow-hidden px-6 pb-28 pt-28 sm:pb-32 sm:pt-36">
      <Garland />
      <FloralCorner className="left-7 top-7 sm:left-12 sm:top-12" />
      <FloralCorner className="right-7 top-7 sm:right-12 sm:top-12" flip="scaleX(-1)" />
      <FloralCorner className="bottom-7 left-7 sm:bottom-12 sm:left-12" flip="scaleY(-1)" />
      <FloralCorner className="bottom-7 right-7 sm:bottom-12 sm:right-12" flip="scale(-1,-1)" />

      {/* Double hairline frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-sm border border-ink/25 sm:inset-8" />
      <div aria-hidden className="pointer-events-none absolute inset-6 rounded-sm border border-ink/10 sm:inset-10" />

      {start && (
        <motion.div
          className="relative z-10 mx-auto max-w-2xl text-center"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.22, delayChildren: 2.2 } } }}
        >
          {/* Bismillah: stroke draws on, then fills in ink */}
          <svg viewBox="0 0 600 120" className="mx-auto w-full max-w-[18rem] overflow-visible sm:max-w-md" role="img" aria-label="Bismillah">
            <text
              x="300"
              y="80"
              textAnchor="middle"
              direction="rtl"
              className="stroke-reveal font-arabic"
              fontSize="58"
              fill="#111111"
              stroke="#111111"
              strokeWidth="0.8"
            >
              {wedding.bismillah}
            </text>
          </svg>

          <motion.div variants={fadeUp}>
            <Divider className="my-6" />
          </motion.div>

          <motion.p variants={fadeUp} className="font-caps text-xs tracking-[0.2em] text-ink sm:text-base sm:tracking-[0.25em]">
            {wedding.hosts}
          </motion.p>

          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-lg font-serif text-base italic sm:mt-5 sm:text-xl leading-relaxed text-ink/90">
            {wedding.invitationLine}
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, scale: 0.85, filter: "blur(8px)" },
              show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-6 font-script leading-none sm:mt-8"
          >
            <span className="text-ink block py-2 text-[clamp(2.75rem,13vw,6rem)]">{wedding.groom.name}</span>
            <span className="my-1 block font-serif text-2xl italic text-accent sm:text-3xl">with</span>
            <span className="text-ink block py-2 text-[clamp(2.75rem,13vw,6rem)]">{wedding.bride.name}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-3 font-serif text-base italic text-ink/85">
            {wedding.bride.detail}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 sm:mt-8">
            <Divider className="mb-5" />
            <p className="font-serif text-xl font-semibold text-ink sm:text-3xl">{wedding.dateLabel}</p>
            <p className="mt-2 font-caps text-[11px] tracking-[0.35em] text-accent">
              {wedding.event} · {wedding.timeLabel}
            </p>
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#countdown"
            className="mt-8 inline-flex flex-col sm:mt-12 items-center gap-2 font-caps text-[10px] tracking-[0.4em] text-accent"
          >
            Scroll
            <motion.span
              className="block h-10 w-px bg-gradient-to-b from-ink to-transparent"
              animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.a>
        </motion.div>
      )}
    </section>
  );
}
