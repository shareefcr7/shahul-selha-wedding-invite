"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BRIDE_SINGLE_IMAGE, GROOM_SINGLE_IMAGE, wedding } from "@/config/weddingData";
import { Divider, SectionTitle, WeddingBackdrop } from "./Ornaments";

const ease = [0.22, 1, 0.36, 1] as const;

/** One leaf of the double door: cream panel with an inset hairline moulding, hinged on its outer edge. */
function Door({ side, delay }: { side: "left" | "right"; delay: number }) {
  const left = side === "left";
  return (
    <motion.div
      aria-hidden
      className={`absolute inset-y-0 ${left ? "left-0 origin-left border-r" : "right-0 origin-right border-l"} z-10 w-1/2 border-ink/25 bg-cream`}
      style={{ backfaceVisibility: "hidden" }}
      variants={{
        hidden: { rotateY: 0 },
        show: { rotateY: left ? -105 : 105, transition: { delay: delay + 0.5, duration: 1.8, ease: [0.65, 0, 0.35, 1] } },
      }}
    >
      <div className={`absolute inset-x-3 bottom-4 top-[38%] border border-ink/20 ${left ? "rounded-tr-[40%]" : "rounded-tl-[40%]"}`} />
      <span className={`absolute top-[62%] h-2 w-2 rounded-full bg-accent ${left ? "right-2" : "left-2"}`} />
    </motion.div>
  );
}

function ArchPortrait({
  src,
  role,
  name,
  detail,
  delay,
}: {
  src: string;
  role: string;
  name: string;
  detail: string;
  delay: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]); // photo drifts inside the arch
  const frameY = useTransform(scrollYProgress, [0, 1], [20, -20]); // frame drifts against the scroll

  return (
    <motion.figure
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { delay, duration: 1, ease } } }}
      whileHover={{ y: -6 }}
      className="group mx-auto w-full max-w-[17rem] text-center sm:max-w-[19rem]"
    >
      <motion.div className="relative will-change-transform" style={{ y: frameY }}>
        <WeddingBackdrop className="-left-16 -top-10 h-[calc(100%+5rem)] w-[calc(100%+8rem)]" />
        {/* Arch: ink hairline, cream gap, inner hairline */}
        <div className="relative z-10 rounded-t-full bg-silk border border-ink/70 p-2 shadow-[0_16px_40px_rgba(17,17,17,0.10)]">
          <div
            className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-ink/20 bg-cream"
            style={{ perspective: 900 }}
          >
            <motion.div style={{ y }} className="absolute inset-x-0 top-0 -bottom-[8%]">
              <Image
                src={src}
                alt={name}
                fill
                loading="eager"
                sizes="(max-width: 768px) 90vw, 320px"
                className="object-cover object-top transition-transform duration-[1.6s] ease-out group-hover:scale-105"
              />
            </motion.div>
            <Door side="left" delay={delay} />
            <Door side="right" delay={delay} />
          </div>
        </div>
      </motion.div>

      <figcaption className="mt-6">
        <p className="font-caps text-[10px] tracking-[0.5em] text-accent">{role}</p>
        <h3 className="mt-2 font-script text-[2.75rem] leading-tight text-ink sm:text-5xl">{name}</h3>
        <Divider className="my-4 max-w-[10rem]" />
        <p className="mx-auto max-w-[16rem] font-serif text-base italic leading-snug text-ink/85">{detail}</p>
      </figcaption>
    </motion.figure>
  );
}

export default function CouplePortraits() {
  return (
    <section className="relative overflow-hidden bg-silk px-6 py-12 md:py-20">
      <SectionTitle eyebrow="The Blessed Union" title="Bride & Groom" />
      <div className="relative mx-auto grid max-w-4xl items-start gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
        <ArchPortrait src={GROOM_SINGLE_IMAGE} role="The Groom" name={wedding.groom.name} detail={wedding.groom.detail} delay={0} />
        <div className="flex items-center justify-center md:mt-48">
          <span className="font-script text-5xl text-accent md:text-7xl">&</span>
        </div>
        <ArchPortrait src={BRIDE_SINGLE_IMAGE} role="The Bride" name={wedding.bride.name} detail={wedding.bride.detail} delay={0.2} />
      </div>
    </section>
  );
}
