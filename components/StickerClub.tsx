"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clubStickers, stickerPacks } from "@/data/site";
import Reveal from "./Reveal";
import Doodle from "./Doodle";

const TARGET = 12;

export default function StickerClub() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const collected = clubStickers.filter((s) => s.collected).length;
  const pct = Math.round((collected / TARGET) * 100);

  const scrollByDir = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section
      id="sticker-kulubu"
      className="grain relative overflow-hidden bg-grape px-4 py-20 text-cream sm:px-6"
      aria-labelledby="sticker-baslik"
    >
      {/* nokta dokusu */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(#FFF4DA 2px, transparent 2px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <span className="chip mb-4 bg-sunny text-ink">
            <Doodle type="star" color="#1B1512" className="h-4 w-4" /> Sticker Kulübü
          </span>
          <h2 id="sticker-baslik" className="section-title">
            PAKETİ AÇ.
            <br />
            <span className="text-sunny">STICKER’I KAP.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-lg font-semibold text-cream/80">
            Her kutudan farklı bir sticker paketi çıkar. Koleksiyonu topla, arkadaşınla takas et,
            hepsini tamamla.
          </p>
        </Reveal>

        {/* Sticker paketleri carousel */}
        <div className="relative mt-12">
          {/* Ok butonları */}
          <button
            type="button"
            onClick={() => scrollByDir(-1)}
            aria-label="Önceki paketler"
            className="absolute -left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border-[3px] border-ink bg-cream p-3 text-ink shadow-pop transition-transform hover:scale-110 active:scale-95 sm:flex"
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => scrollByDir(1)}
            aria-label="Sonraki paketler"
            className="absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border-[3px] border-ink bg-cream p-3 text-ink shadow-pop transition-transform hover:scale-110 active:scale-95 sm:flex"
          >
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-4 sm:gap-6"
          >
            {stickerPacks.map((pack) => (
              <motion.div
                key={pack.name}
                style={{ rotate: pack.rotate }}
                whileHover={reduce ? undefined : { rotate: 0, y: -8, scale: 1.03, zIndex: 10 }}
                transition={{ type: "spring", stiffness: 240, damping: 16 }}
                className="relative w-[78%] shrink-0 snap-center overflow-hidden rounded-[26px] border-[3px] border-ink bg-white shadow-pop sm:w-[46%] lg:w-[31%]"
              >
                <Image
                  src={pack.src}
                  alt={`${pack.name} dokuru çıkartma paketi`}
                  width={900}
                  height={900}
                  className="block aspect-square w-full object-contain"
                />
              </motion.div>
            ))}
          </div>

          <p className="mt-2 text-center font-hand text-xl text-cream/70 sm:hidden">← kaydır, hepsini gör →</p>
        </div>

        {/* İlerleme göstergesi */}
        <Reveal className="mx-auto mt-10 max-w-xl rounded-3xl border-[3px] border-ink bg-cream p-6 text-ink shadow-pop">
          <div className="flex items-center justify-between font-display font-bold">
            <span>Koleksiyonun</span>
            <span>
              {collected}/{TARGET} sticker
            </span>
          </div>
          <div
            className="mt-3 h-5 w-full overflow-hidden rounded-full border-[3px] border-ink bg-white"
            role="progressbar"
            aria-valuenow={collected}
            aria-valuemin={0}
            aria-valuemax={TARGET}
            aria-label="Sticker koleksiyonu ilerlemesi"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-tangerine to-bubble"
            />
          </div>
          <p className="mt-3 font-body font-semibold text-ink/70">
            12 stickerı tamamla, sürpriz kutuyu kap. 🎁
          </p>
        </Reveal>
      </div>
    </section>
  );
}
