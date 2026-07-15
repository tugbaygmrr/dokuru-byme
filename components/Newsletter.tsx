"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PartyPopper, Send } from "lucide-react";
import Reveal from "./Reveal";
import Doodle from "./Doodle";

export default function Newsletter() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError("Geçerli bir e-posta yazar mısın?");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section className="relative overflow-hidden bg-cream px-4 py-20 sm:px-6" aria-labelledby="bulten-baslik">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          {/* Meyve suyu etiketi görünümlü büyük sticker */}
          <div className="relative rounded-[40px] border-[3px] border-ink bg-sunny p-8 shadow-chonk sm:p-12">
            {/* köşe doodle'ları */}
            <Doodle type="star" color="#1B1512" className="absolute left-6 top-6 h-8 w-8 animate-wobble motion-reduce:animate-none" />
            <Doodle type="burst" color="#FF4D3D" className="absolute right-8 top-10 h-10 w-10" />
            <Doodle type="squiggle" color="#FF5C93" className="absolute bottom-8 left-10 h-10 w-10" />

            <div className="relative mx-auto max-w-xl text-center">
              <span className="chip mb-4 bg-white text-sm">
                <PartyPopper size={16} strokeWidth={2.5} className="text-tangerine" /> Kulübe özel
              </span>
              <h2 id="bulten-baslik" className="section-title text-ink">
                İNDİRİMLERİ
                <br />
                ÇITIR ÇITIR YAKALA.
              </h2>
              <p className="mx-auto mt-4 max-w-md font-body text-lg font-semibold text-ink/75">
                Yeni tatlar, sınırlı kutular ve sticker haberleri direkt kutuna gelsin.
              </p>

              {done ? (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="mt-8 rounded-2xl border-[3px] border-ink bg-lime px-6 py-5 font-display text-xl font-bold text-ink shadow-pop"
                >
                  🎉 Kulüptesin! İlk sticker haberleri yolda.
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mt-8">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      E-posta adresi
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="cıtır@dokuru.tr"
                      aria-invalid={!!error}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      className="w-full rounded-full border-[3px] border-ink bg-white px-5 py-3.5 font-body text-lg font-semibold text-ink placeholder:text-ink/40"
                    />
                    <button type="submit" className="btn-ink shrink-0 justify-center">
                      Kulübe Katıl
                      <Send size={18} strokeWidth={2.5} />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="mt-2 font-body font-semibold text-punch" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              )}

              <p className="mt-4 font-hand text-xl text-ink/60">Spam yok, sadece çıtırtı.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
