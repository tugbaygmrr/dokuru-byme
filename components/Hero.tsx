"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Instagram, Music2, Share2, Leaf, Cherry, Sun } from "lucide-react";

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Music2, label: "TikTok" },
  { icon: Share2, label: "Paylaş" },
];

const features = [
  { icon: Leaf, label: "Katkısız" },
  { icon: Cherry, label: "Gerçek Meyve" },
  { icon: Sun, label: "Dört Mevsim Lezzet" },
];

const CREAM = "#FFF4E4";
const RED = "#E93445";

interface Slide {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  img: string;
  text: string;
  cta: string;
  titleShadow: string;
  wave: string;
}

const slides: Slide[] = [
  {
    id: "cilek",
    name: "Çilek",
    emoji: "🍓",
    desc: "Çilek sadece yaz meyvesi mi? Dört mevsim çıtır çıtır tadını çıkar. Tek başına ya da karışık kutuda — katkısız, gerçek meyve.",
    img: "/images/hero/cilek-bg.jpg",
    text: "#FFF4E4",
    cta: "#B31F4F",
    titleShadow: "0 2px 0 rgba(179,31,79,0.45), 0 18px 40px rgba(120,10,45,0.45)",
    wave: "#D1595D",
  },
  {
    id: "mango",
    name: "Mango",
    emoji: "🥭",
    desc: "Güneşi paketledik. Tropik mango cipsi — çıtır çıtır, katkısız. Tek başına ya da karışık kutuda dört mevsim keyfi.",
    img: "/images/hero/mango-bg.jpg",
    text: "#6B2E00",
    cta: "#C2410C",
    titleShadow: "0 2px 0 rgba(255,244,228,0.6), 0 16px 34px rgba(150,80,0,0.28)",
    wave: "#FAB628",
  },
  {
    id: "muz",
    name: "Muz",
    emoji: "🍌",
    desc: "Kahvenin yanına gelen en iyi fikir. Çıtır muz cipsi — sade, gerçek, katkısız. Dört mevsim atıştırmalık.",
    img: "/images/hero/muz-bg.jpg",
    text: "#5A4A00",
    cta: "#3F7A35",
    titleShadow: "0 2px 0 rgba(255,244,228,0.6), 0 16px 34px rgba(150,120,0,0.28)",
    wave: "#FCCC4A",
  },
  {
    id: "incir",
    name: "İncir",
    emoji: "💜",
    desc: "Bahçenin en tatlı, en çıtır hali. Dondurularak kurutulmuş incir cipsi — katkısız, gerçek meyve, dört mevsim keyfi.",
    img: "/images/hero/incir-bg.jpg",
    text: "#FFF4E4",
    cta: "#5B1F6E",
    titleShadow: "0 2px 0 rgba(60,20,80,0.5), 0 16px 36px rgba(60,10,70,0.45)",
    wave: "#BB53AD",
  },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);

  const slide = slides[index];
  const paginate = (d: number) => setState([(index + d + slides.length) % slides.length, d]);
  const goTo = (i: number) => setState([i, i > index ? 1 : -1]);

  const variants = {
    enter: (d: number) => ({ x: reduce ? "0%" : d >= 0 ? "100%" : "-100%", opacity: reduce ? 0 : 1 }),
    center: { x: "0%", opacity: 1 },
    exit: (d: number) => ({ x: reduce ? "0%" : d >= 0 ? "-100%" : "100%", opacity: reduce ? 0 : 1 }),
  };

  return (
    <section id="top" className="grain relative overflow-hidden">
      {/* SLIDER */}
      <div className="relative h-[74vh] min-h-[560px] overflow-hidden">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={slide.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.45, 0, 0.15, 1] }}
            className="absolute inset-0"
          >
            {/* Arka plan görseli (tüm görseller aynı boyut & çerçeveleme) */}
            <Image
              src={slide.img}
              alt={`dokuru ${slide.name} dondurularak kurutulmuş atıştırmalık`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[62%_center]"
            />

            {/* İçerik — SOL */}
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 pb-14 pt-20 sm:px-6" style={{ color: slide.text }}>
              <div className="max-w-xl">
                <span
                  className="inline-flex items-center gap-2 rounded-full border-2 bg-white/15 px-4 py-1.5 font-hero text-xs font-bold uppercase tracking-[0.28em] backdrop-blur-sm"
                  style={{ borderColor: `${slide.text}66` }}
                >
                  Meyve <span aria-hidden="true">{slide.emoji}</span>
                </span>

                <h1
                  className="mt-4 text-[3.6rem] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl xl:text-8xl"
                  style={{ textShadow: slide.titleShadow, fontFamily: "var(--font-heading), var(--font-display), sans-serif" }}
                >
                  {slide.name}
                </h1>

                <p className="mt-6 max-w-md font-body text-lg font-semibold leading-relaxed" style={{ opacity: 0.95 }}>
                  {slide.desc}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <motion.a
                    href="#urunler"
                    whileHover={reduce ? undefined : { y: -4 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="group inline-flex items-center gap-2.5 rounded-full px-9 py-4 font-hero text-base font-bold uppercase tracking-wide text-cream shadow-[0_14px_30px_-8px_rgba(90,40,10,0.6)]"
                    style={{ backgroundColor: slide.cta }}
                  >
                    Hemen Al
                    <ArrowRight size={20} strokeWidth={2.75} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </motion.a>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  {socials.map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="rounded-full border-2 p-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                      style={{ borderColor: `${slide.text}66`, color: slide.text }}
                    >
                      <Icon size={18} strokeWidth={2.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Ok butonları */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="Önceki çeşit"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 bg-white/25 p-2.5 backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 sm:left-5 sm:p-3"
          style={{ borderColor: `${slide.text}88`, color: slide.text }}
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="Sonraki çeşit"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 bg-white/25 p-2.5 backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 sm:right-5 sm:p-3"
          style={{ borderColor: `${slide.text}88`, color: slide.text }}
        >
          <ChevronRight size={24} strokeWidth={2.5} />
        </button>

        {/* Noktalar */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${s.name} çeşidi`}
              aria-current={i === index}
              className="h-2.5 rounded-full transition-all duration-300"
              style={{ width: i === index ? 28 : 10, backgroundColor: i === index ? slide.text : `${slide.text}70` }}
            />
          ))}
        </div>
      </div>

      {/* Krem dalga geçişi + özellikler */}
      <div className="relative z-10">
        <div style={{ backgroundColor: CREAM }}>
          <ul className="mx-auto grid max-w-5xl gap-4 px-5 pb-12 pt-2 sm:grid-cols-3 sm:px-6">
            {features.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + 0.1 * i, duration: 0.5 }}
                className="flex items-center justify-center gap-3 rounded-2xl px-4 py-3 text-ink"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2" style={{ borderColor: RED, color: RED }}>
                  <Icon size={20} strokeWidth={2.4} />
                </span>
                <span className="font-hero text-sm font-bold uppercase tracking-wide sm:text-base">{label}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
