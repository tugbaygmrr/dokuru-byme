"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Plus, Check } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Doodle from "./Doodle";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { add } = useCart();
  const reduce = useReducedMotion();
  const [liked, setLiked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const tilt = index % 2 === 0 ? -2.5 : 2.5;
  const onText = product.onDark ? "text-cream" : "text-ink";
  const onTextSoft = product.onDark ? "text-cream/80" : "text-ink/70";

  const handleAdd = () => {
    add(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const heartButton = (
    <button
      type="button"
      onClick={() => setLiked((v) => !v)}
      aria-label={liked ? "Favorilerden çıkar" : "Favorilere ekle"}
      aria-pressed={liked}
      className="rounded-full border-[3px] border-ink bg-white p-2 text-ink shadow-sticker transition-transform hover:scale-110 active:scale-95"
    >
      <Heart size={16} strokeWidth={2.5} className={liked ? "fill-punch text-punch" : ""} />
    </button>
  );

  return (
    <motion.article
      style={{ backgroundColor: product.bg }}
      initial={{ rotate: reduce ? 0 : tilt }}
      whileHover={reduce ? undefined : { rotate: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border-[3px] border-ink p-5 shadow-pop"
    >
      {product.photo ? (
        /* Fotoğraf başlığı: kartın üstünü tamamen kaplayan kare görsel */
        <div className="relative z-10 -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-[25px]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={900}
            height={900}
            className="aspect-square w-full border-b-[3px] border-ink object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Görsel üzerine mod sticker + kalp */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="chip bg-white/85 text-xs">{product.mood}</span>
            {heartButton}
          </div>
        </div>
      ) : (
        <>
          {/* Arka plan dekor parçaları */}
          <Image
            src={product.piece}
            alt=""
            aria-hidden="true"
            width={120}
            height={130}
            className="pointer-events-none absolute -right-6 -top-6 w-24 rotate-12 opacity-30 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6"
          />

          {/* Üst satır: mod sticker + kalp */}
          <div className="relative z-10 flex items-start justify-between">
            <span className="chip bg-white/85 text-xs">{product.mood}</span>
            {heartButton}
          </div>

          {/* Paket görseli (SVG cutout) */}
          <div className="relative z-10 my-4 flex justify-center">
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={360}
              height={460}
              className="h-44 w-auto drop-shadow-[5px_7px_0_rgba(27,21,18,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-52"
            />
          </div>
        </>
      )}

      {/* Metin */}
      <div className="relative z-10 mt-auto">
        <div className="flex items-center gap-2">
          <h3 className={`font-display text-2xl font-bold ${onText}`}>{product.name}</h3>
          <Doodle type="sparkle" color={product.onDark ? "#FFF4DA" : "#1B1512"} className="h-4 w-4" />
        </div>
        <p className={`mt-1 min-h-[2.5rem] font-body text-sm font-semibold ${onTextSoft}`}>
          {product.tagline}
        </p>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className={`font-display text-2xl font-bold ${onText}`}>{formatPrice(product.price)}</p>
            <p className={`font-body text-xs font-semibold ${onTextSoft}`}>{product.grams} g · çıtır</p>
          </div>
          <span className="chip bg-ink text-xs text-cream shadow-none">{product.sticker}</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-white py-3 font-display text-base font-semibold text-ink shadow-sticker transition-all hover:-translate-y-0.5 hover:shadow-pop active:translate-y-0"
        >
          {justAdded ? (
            <>
              <Check size={18} strokeWidth={3} className="text-lime" /> Sepete eklendi!
            </>
          ) : (
            <>
              <Plus size={18} strokeWidth={3} /> Sepete At
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
