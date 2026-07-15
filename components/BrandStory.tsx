"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { storyFeatures } from "@/data/site";
import Reveal from "./Reveal";
import Doodle from "./Doodle";

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  // GSAP yalnızca gelişmiş scroll animasyonu için: yakın plan görsel scrub parallax.
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !imageRef.current) return;

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: 6 },
          {
            scale: 1,
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        if (badgeRef.current) {
          gsap.to(badgeRef.current, {
            rotate: 18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }, sectionRef);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <section
      id="hikaye"
      ref={sectionRef}
      className="grain relative overflow-hidden border-y-[3px] border-ink bg-gradient-to-br from-tangerine via-punch to-bubble px-4 py-20 text-cream sm:px-6"
      aria-labelledby="hikaye-baslik"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Görsel */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[36px] border-[3px] border-ink shadow-chonk">
            <div ref={imageRef} className="will-change-transform">
              <Image
                src="/images/story/basket.jpg"
                alt="Bisiklet sepetinde dokuru dondurularak kurutulmuş meyve kutuları ve taze meyveler"
                width={1300}
                height={975}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div
            ref={badgeRef}
            className="absolute -bottom-6 -right-4 flex h-28 w-28 rotate-6 items-center justify-center rounded-full border-[3px] border-ink bg-sunny text-center shadow-pop sm:h-32 sm:w-32"
          >
            <span className="font-display text-sm font-bold leading-tight text-ink">
              SUYU
              <br />
              ALINDI
              <br />
              ÇITIRTISI
              <br />
              KALDI
            </span>
          </div>
        </Reveal>

        {/* Metin */}
        <div>
          <Reveal>
            <span className="chip mb-5 bg-white text-ink">
              <Doodle type="heart" color="#FF4D3D" className="h-4 w-4" /> Hikâyemiz
            </span>
            <h2 id="hikaye-baslik" className="section-title">
              MEYVEYE BİRAZ
              <br />
              <span className="text-sunny">EĞLENCE KATTIK.</span>
            </h2>
            <p className="mt-5 max-w-lg font-body text-lg font-semibold text-cream/90">
              Biz meyvelerin sadece sağlıklı olmakla yetinmemesi gerektiğini düşündük. Onları
              dondurduk, suyunu aldık, çıtırtısını bıraktık. Sonra renkli paketlere ve koleksiyonluk
              stickerlara koyduk.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {storyFeatures.map((feature, i) => (
              <Reveal as="li" key={feature.title} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-3xl border-[3px] border-ink bg-cream p-4 text-ink shadow-sticker">
                  <span
                    className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl border-[3px] border-ink text-2xl"
                    style={{ backgroundColor: feature.color }}
                    aria-hidden="true"
                  >
                    {feature.emoji}
                  </span>
                  <h3 className="font-display text-lg font-bold">{feature.title}</h3>
                  <p className="mt-1 font-body text-sm font-semibold text-ink/70">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
