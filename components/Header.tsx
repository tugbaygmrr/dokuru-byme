"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { navLinks } from "@/data/site";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, lastAdded } = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menü açıkken arka plan kaydırmasını kilitle
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b-[3px] border-ink bg-cream/85 backdrop-blur-md"
          : "border-b-[3px] border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <a href="#top" className="flex items-center" aria-label="dokuru market ana sayfa">
          <Image
            src="/images/logo.png"
            alt="dokuru market"
            width={464}
            height={96}
            priority
            className={`h-8 w-auto transition-all duration-300 sm:h-10 ${
              scrolled ? "" : "drop-shadow-[0_1px_6px_rgba(27,21,18,0.18)]"
            }`}
          />
        </a>

        {/* Masaüstü menü */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-4 py-2 font-display text-[0.95rem] font-semibold tracking-tight transition-all duration-200 ${
                  scrolled
                    ? "text-ink hover:bg-ink hover:text-cream"
                    : "text-ink [text-shadow:0_1px_8px_rgba(255,244,218,0.95)] hover:bg-ink/10"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Aksiyonlar */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Ara"
            className="rounded-full border-[3px] border-ink bg-white p-2.5 text-ink shadow-sticker transition-transform hover:-translate-y-0.5"
          >
            <Search size={18} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            aria-label="Hesabım"
            className="hidden rounded-full border-[3px] border-ink bg-white p-2.5 text-ink shadow-sticker transition-transform hover:-translate-y-0.5 sm:block"
          >
            <User size={18} strokeWidth={2.5} />
          </button>

          {/* Sepet + rozet */}
          <button
            type="button"
            aria-label={`Sepet, ${count} ürün`}
            className="relative rounded-full border-[3px] border-ink bg-sunny p-2.5 text-ink shadow-sticker transition-transform hover:-translate-y-0.5"
          >
            <ShoppingBag size={18} strokeWidth={2.5} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={`${count}-${lastAdded}`}
                  initial={reduce ? { opacity: 0 } : { scale: 0 }}
                  animate={reduce ? { opacity: 1 } : { scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-ink bg-bubble px-1 font-display text-xs font-bold text-cream"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full border-[3px] border-ink bg-white p-2.5 text-ink shadow-sticker transition-transform hover:-translate-y-0.5 lg:hidden"
          >
            {menuOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>
      </nav>

      {/* Mobil menü paneli */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t-[3px] border-ink bg-cream px-4 pb-6 pt-2 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl border-[3px] border-ink bg-white px-5 py-3 font-display text-lg font-semibold shadow-sticker"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
