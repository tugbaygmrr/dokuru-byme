import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import Doodle from "./Doodle";

export default function ProductGrid() {
  return (
    <section
      id="urunler"
      className="grain relative z-10 -mt-6 rounded-t-[48px] border-t-[3px] border-ink bg-sunny px-4 pb-24 pt-16 sm:px-6"
      aria-labelledby="urunler-baslik"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 text-center">
          <span className="chip mb-4 bg-white">
            <Doodle type="sun" color="#FF8A3D" className="h-4 w-4" /> Bugün ruh halin?
          </span>
          <h2 id="urunler-baslik" className="section-title text-ink">
            Bugün Hangi Moddasın?
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-lg font-semibold text-ink/75">
            Modunu seç, çıtırtını kap.
          </p>
        </Reveal>

        {/* Mobilde yatay kaydırma, masaüstünde grid */}
        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal
              as="li"
              key={product.id}
              delay={i * 0.06}
              className="min-w-[78%] snap-center sm:min-w-0"
            >
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </ul>

        <p className="mt-6 text-center font-hand text-xl text-ink/70 sm:hidden">
          ← kaydır, hepsini gör →
        </p>
      </div>
    </section>
  );
}
