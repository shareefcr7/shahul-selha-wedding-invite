"use client";

import { motion } from "framer-motion";
import { wedding } from "@/config/weddingData";
import { Divider, FloralCorner, SectionTitle, fadeUp } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night px-6 pb-12 pt-12 text-center text-cream md:pb-16 md:pt-20">
      <FloralCorner className="text-gold bottom-5 left-5 sm:bottom-8 sm:left-8" flip="scaleY(-1)" />
      <FloralCorner className="text-gold bottom-5 right-5 sm:bottom-8 sm:right-8" flip="scale(-1,-1)" />

      <SectionTitle eyebrow="With love from" title="Sharing the Happiness" dark />

      <motion.ul
        className="relative mx-auto flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
      >
        {wedding.sharingHappiness.map((name) => (
          <motion.li key={name} variants={fadeUp} className="font-serif text-2xl italic text-cream/90 sm:text-3xl">
            {name}
          </motion.li>
        ))}
      </motion.ul>

      <motion.div
        className="relative mt-12 md:mt-16"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-arabic text-gold text-6xl leading-relaxed sm:text-7xl" dir="rtl" lang="ar">
          {wedding.inshaAllah}
        </p>
        <p className="mt-2 font-script text-4xl text-cream">Insha&apos;Allah</p>
        <Divider className="my-8" dark />
        <p className="font-caps text-xs tracking-[0.4em] text-gold">
          {wedding.groom.name} · {wedding.bride.name}
        </p>
        <p className="mt-2 font-serif italic text-cream/85">{wedding.dateLabel}</p>
      </motion.div>
    </footer>
  );
}
