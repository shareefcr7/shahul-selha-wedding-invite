"use client";

import { motion } from "framer-motion";

/** Fine ink swag with small diamonds and a central eight-point star, along the top edge. */
export function Garland({ className = "" }: { className?: string }) {
  const nodes = [50, 100, 150, 250, 300, 350];
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 400 44"
      preserveAspectRatio="xMidYMin meet"
      className={`pointer-events-none absolute inset-x-0 top-0 mx-auto h-auto w-full max-w-3xl ${className}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.6, ease: "easeOut" }}
    >
      <path d="M0 6 Q 50 30 100 14 T 200 18 T 300 14 T 400 6" stroke="#111" strokeWidth="0.6" fill="none" opacity="0.5" />
      {nodes.map((x) => {
        const y = x % 100 === 0 ? 14 : 22;
        return <rect key={x} x={x - 1.5} y={y - 1.5} width="3" height="3" fill="#7a6234" transform={`rotate(45 ${x} ${y})`} />;
      })}
      <g transform="translate(200 24)" fill="none" stroke="#7a6234" strokeWidth="0.6">
        <rect x="-6" y="-6" width="12" height="12" />
        <rect x="-6" y="-6" width="12" height="12" transform="rotate(45)" />
        <circle r="1.6" fill="#7a6234" stroke="none" />
      </g>
    </motion.svg>
  );
}

/** Classical corner: double ink hairlines tipped with tiny diamonds. Rotate via `flip`. */
export function FloralCorner({ className = "", flip = "" }: { className?: string; flip?: string }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute w-14 sm:w-20 md:w-24 ${className}`}
      style={{ transform: flip }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.7 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: "easeOut" }}
      fill="none"
      stroke="#111"
      strokeLinecap="round"
    >
      <path d="M2 2 H100 M2 2 V100" strokeWidth="0.8" />
      <path d="M9 9 H62 M9 9 V62" strokeWidth="0.5" opacity="0.5" />
      <rect x="-2.5" y="-2.5" width="5" height="5" transform="translate(2 2) rotate(45)" fill="#7a6234" stroke="none" />
      <rect x="-2" y="-2" width="4" height="4" transform="translate(100 2) rotate(45)" fill="#7a6234" stroke="none" />
      <rect x="-2" y="-2" width="4" height="4" transform="translate(2 100) rotate(45)" fill="#7a6234" stroke="none" />
    </motion.svg>
  );
}

/** Hairline divider with a centred diamond. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto flex w-full max-w-xs items-center gap-3 ${className}`} aria-hidden>
      <div className="hairline flex-1" />
      <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
      <div className="hairline flex-1" />
    </div>
  );
}

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      className="relative mb-10 text-center md:mb-12"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      variants={{ show: { transition: { staggerChildren: 0.15 } } }}
    >
      <motion.p variants={fadeUp} className="font-caps text-xs tracking-[0.4em] text-accent">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="mt-3 font-script text-5xl text-ink sm:text-6xl">
        {title}
      </motion.h2>
      <motion.div variants={fadeUp}>
        <Divider className="mt-5" />
      </motion.div>
    </motion.div>
  );
}
