"use client";

import { motion } from "framer-motion";
import { MAPS_EMBED, MAPS_LINK, WHATSAPP_LINK, wedding } from "@/config/weddingData";
import { Divider, SectionTitle } from "./Ornaments";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-caps text-[11px] tracking-[0.25em] transition";

export default function VenueDetails() {
  return (
    <section className="bg-cream relative overflow-hidden px-5 py-16 md:py-24">
      <SectionTitle eyebrow="When & Where" title="The Celebration" />

      <div className="relative z-[1] mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
        {/* Details card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1 }}
          className="rounded-2xl border border-ink/15 bg-white shadow-[0_10px_30px_rgba(17,17,17,0.06)]"
        >
          <div className="relative h-full rounded-2xl px-5 py-7 text-center sm:px-8 sm:py-8">
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-xl border border-ink/10" />

            <p className="font-caps text-[10px] tracking-[0.5em] text-accent">{wedding.event}</p>
            <p className="mt-3 font-serif text-xl font-semibold sm:text-2xl">{wedding.dateLabel}</p>
            <p className="mt-1 font-serif text-lg italic text-ink/90">{wedding.timeLabel}</p>

            <Divider className="my-5" />

            <p className="font-script text-4xl leading-tight text-ink">{wedding.venue.name}</p>
            <p className="mt-1 font-serif text-base text-ink/90 sm:text-lg">{wedding.venue.address}</p>

            <a href={`tel:${wedding.phone}`} className={`${btn} mt-5 border border-ink/40 text-ink hover:bg-ink/5`}>
              Call Host
            </a>

            <Divider className="my-5" />

            <p className="font-caps text-[10px] tracking-[0.4em] text-accent">Hosted by</p>
            <p className="mt-2 font-serif text-base sm:text-lg">{wedding.hosts}</p>
            <p className="font-serif italic text-ink/85">{wedding.hostAddress}</p>
            <div className="mt-3 flex items-center justify-center gap-4 font-serif">
              <a href={`tel:${wedding.phone}`} className="underline decoration-accent underline-offset-4">
                {wedding.phoneDisplay}
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the host" className="text-[#1f8f4e]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Map card: framed map on top, venue + action below */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1, delay: 0.15 }}
          className="rounded-2xl border border-ink/15 bg-white shadow-[0_10px_30px_rgba(17,17,17,0.06)]"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-2xl">
            <div className="relative m-3 min-h-[200px] flex-1 overflow-hidden rounded-xl ring-1 ring-ink/15 sm:min-h-[240px]">
              <iframe
                title={`Map to ${wedding.venue.name}`}
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                style={{ filter: "grayscale(35%) contrast(95%)" }}
              />
            </div>
            <div className="px-5 pb-6 pt-2 text-center">
              <p className="font-caps text-[10px] tracking-[0.4em] text-accent">Venue</p>
              <p className="mt-2 font-serif text-xl text-ink">{wedding.venue.name}</p>
              <p className="mt-1 font-serif italic text-ink/85">{wedding.venue.address}</p>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} mt-4 border border-ink bg-ink text-cream hover:bg-ink-soft`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Open in Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
