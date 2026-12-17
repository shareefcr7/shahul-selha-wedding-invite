"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { COUPLE_GROUP_IMAGES } from "@/config/weddingData";
import { SectionTitle, WeddingBackdrop } from "./Ornaments";

function TiltCard({ src, index, onOpen }: { src: string; index: number; onOpen: () => void }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]); // vertical parallax inside the frame
  const from = index % 2 === 0 ? -80 : 80; // alternate cards slide in from left / right

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Open photo ${index + 1}`}
      initial={{ opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ delay: (index % 3) * 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group mb-5 block w-full break-inside-avoid last:mb-0 rounded-md border border-gold/30 bg-cream p-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-shadow hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <motion.div layoutId={`photo-${index}`} className="relative overflow-hidden rounded-sm">
        <motion.div style={{ y: imgY, scale: 1.1 }} className="will-change-transform">
          <Image
            src={src}
            alt={`Cherished moment ${index + 1}`}
            width={720}
            height={960}
            loading="eager"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </motion.div>
      </motion.div>
    </motion.button>
  );
}

export default function GroupGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = COUPLE_GROUP_IMAGES.length;
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + n) % n));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="relative overflow-hidden bg-night px-5 py-12 text-cream md:py-20">
      <SectionTitle eyebrow="Our story in frames" title="Cherished Moments" dark />

      <div className={`relative mx-auto ${n === 1 ? "max-w-sm" : n === 2 ? "max-w-2xl" : "max-w-4xl"}`}>
      <WeddingBackdrop dark className="-left-16 -top-10 h-[calc(100%+5rem)] w-[calc(100%+8rem)]" />
      <div className={`relative z-10 gap-5 ${n === 1 ? "" : n === 2 ? "columns-1 sm:columns-2" : "columns-1 sm:columns-2 lg:columns-3"}`}>
        {COUPLE_GROUP_IMAGES.map((src, i) => (
          <TiltCard key={src + i} src={src} index={i} onOpen={() => setOpen(i)} />
        ))}
      </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-cream/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              layoutId={`photo-${open}`}
              className="relative max-h-[85dvh] rounded-md border border-ink/10 bg-cream p-2 shadow-[0_20px_60px_rgba(17,17,17,0.18)]"
              onClick={(e) => e.stopPropagation()}
              drag={n > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 80) step(info.offset.x < 0 ? 1 : -1);
              }}
            >
              <Image
                src={COUPLE_GROUP_IMAGES[open]}
                alt={`Cherished moment ${open + 1}`}
                width={1080}
                height={1440}
                sizes="100vw"
                className="h-auto max-h-[85dvh] w-auto rounded-sm object-contain"
                draggable={false}
              />
            </motion.div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-ink/60 text-2xl text-ink"
            >
              ×
            </button>
            {n > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => (e.stopPropagation(), step(-1))}
                  className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink/60 text-xl text-ink sm:grid"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => (e.stopPropagation(), step(1))}
                  className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink/60 text-xl text-ink sm:grid"
                >
                  ›
                </button>
                <p className="absolute bottom-5 font-caps text-xs tracking-[0.3em] text-accent">
                  {open + 1} / {n} · swipe
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
