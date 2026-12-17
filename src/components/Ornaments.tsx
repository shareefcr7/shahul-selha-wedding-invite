"use client";

import { motion, useReducedMotion } from "framer-motion";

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
      <path d="M0 6 Q 50 30 100 14 T 200 18 T 300 14 T 400 6" stroke="#7a6234" strokeWidth="0.6" fill="none" opacity="0.7" />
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

/** Classical corner: double hairlines (current text colour) tipped with tiny gold diamonds. Rotate via `flip`. */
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
      stroke="currentColor"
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

/** Gold hairline divider with a centred diamond. `dark` for use on night sections. */
export function Divider({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div className={`mx-auto flex w-full max-w-xs items-center gap-3 ${dark ? "text-gold" : "text-accent"} ${className}`} aria-hidden>
      <div className="hairline flex-1" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current" />
      <div className="hairline flex-1" />
    </div>
  );
}

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function SectionTitle({ eyebrow, title, dark = false }: { eyebrow: string; title: string; dark?: boolean }) {
  return (
    <motion.div
      className="relative mb-8 text-center md:mb-10"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      variants={{ show: { transition: { staggerChildren: 0.15 } } }}
    >
      <motion.p variants={fadeUp} className={`font-caps text-xs tracking-[0.4em] ${dark ? "text-gold" : "text-accent"}`}>
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className={`mt-3 font-script text-5xl sm:text-6xl ${dark ? "text-cream" : "text-ink"}`}>
        {title}
      </motion.h2>
      <motion.div variants={fadeUp}>
        <Divider className="mt-5" dark={dark} />
      </motion.div>
    </motion.div>
  );
}

// Soft oval fade so the backdrop has no hard box edges.
const FEATHER = "radial-gradient(ellipse 62% 60% at 50% 45%, #000 70%, transparent 100%)";

// Lantern positions in the backdrop's 300×400 box: [x, chain length, bob delay (s)]. Fixed values → identical SSR/client markup.
const LANTERNS = [
  [52, 46, 0],
  [150, 22, 1.4],
  [248, 52, 0.7],
] as const;

/**
 * Quiet wedding-hall atmosphere for behind photos: swaying drapes, a maqam arch outline and drifting lanterns.
 * Decorative only (z-0, no pointer events, low opacity); colour comes from the text colour (`dark` → gold, else accent).
 */
export function WeddingBackdrop({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const still = useReducedMotion();
  const sway = (dir: 1 | -1) =>
    still ? undefined : { rotate: [0, 1.6 * dir, 0, -0.8 * dir, 0], transition: { duration: 9, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <svg
      aria-hidden
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute z-0 ${dark ? "text-gold opacity-45" : "text-accent opacity-40"} ${className}`}
      style={{ maskImage: FEATHER, WebkitMaskImage: FEATHER }}
      fill="none"
      stroke="currentColor"
    >
      {/* Maqam arch, double outline (stops above the caption area) */}
      <path d="M58 330 V178 Q58 70 150 34 Q242 70 242 178 V330" strokeWidth="1" />
      <path d="M70 330 V182 Q70 86 150 52 Q230 86 230 182 V330" strokeWidth="0.5" strokeDasharray="2 4" />

      {/* Drapes hinged at the top corners */}
      <motion.g style={{ originX: "0%", originY: "0%" }} animate={sway(1)}>
        <path d="M0 0 H84 C74 70 58 150 30 230 C22 250 10 262 0 268 Z" fill="currentColor" fillOpacity="0.16" strokeWidth="0.6" />
        <path d="M22 0 C20 90 16 170 8 250 M46 0 C42 80 34 160 20 240 M66 0 C60 70 48 150 30 225" strokeWidth="0.5" opacity="0.7" />
      </motion.g>
      <motion.g style={{ originX: "100%", originY: "0%" }} animate={sway(-1)}>
        <path d="M300 0 H216 C226 70 242 150 270 230 C278 250 290 262 300 268 Z" fill="currentColor" fillOpacity="0.16" strokeWidth="0.6" />
        <path d="M278 0 C280 90 284 170 292 250 M254 0 C258 80 266 160 280 240 M234 0 C240 70 252 150 270 225" strokeWidth="0.5" opacity="0.7" />
      </motion.g>
      <path d="M0 0 Q150 26 300 0" strokeWidth="0.8" />

      {/* Lanterns on chains, gently bobbing with a breathing glow */}
      {LANTERNS.map(([x, chain, delay]) => (
        <motion.g
          key={x}
          animate={still ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={`M${x} 0 V${chain}`} strokeWidth="0.5" />
          <motion.circle
            cx={x}
            cy={chain + 15}
            r="16"
            fill="currentColor"
            stroke="none"
            initial={{ opacity: 0.12 }}
            animate={still ? undefined : { opacity: [0.08, 0.22, 0.08] }}
            transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d={`M${x - 5} ${chain + 4} H${x + 5} L${x + 8} ${chain + 12} L${x + 6} ${chain + 24} H${x - 6} L${x - 8} ${chain + 12} Z`} strokeWidth="0.8" />
          <path d={`M${x} ${chain} V${chain + 4} M${x - 3} ${chain + 28} H${x + 3}`} strokeWidth="0.8" />
        </motion.g>
      ))}
    </svg>
  );
}
