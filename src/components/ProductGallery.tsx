import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  Lang,
  PRODUCTS,
  ProductCategoryKey,
  UI_COPY,
} from "../data/translations";
import { ResilientImage } from "./ResilientImage";

interface ProductGalleryProps {
  lang: Lang;
  onSelectProductForQuote: (productTitle: string) => void;
}

export function ProductGallery({
  lang,
  onSelectProductForQuote,
}: ProductGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryKey>("all");

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="products" className="py-20 lg:py-28 bg-[#F8F7F4] text-zinc-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-zinc-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6A2F] mb-3">
              {UI_COPY.products.kicker[lang]}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 text-balance leading-[1.1]">
              {UI_COPY.products.title[lang]}
            </h2>
            <p className="mt-4 text-base text-zinc-600 leading-relaxed max-w-xl">
              {UI_COPY.products.subtitle[lang]}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={UI_COPY.products.title[lang]}
          className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-200/70 rounded-lg w-full lg:w-fit"
        >
          {UI_COPY.products.filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(filter.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B3B] ${
                  isActive
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-700 hover:text-zinc-950"
                }`}
              >
                {filter.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Uniform 2-Column Balanced Shirt Lookbook Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full bg-zinc-100 overflow-hidden border-b border-zinc-200">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt[lang]}
                  fallbackTitle={product.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                    <span className="font-mono tabular-nums font-medium text-[#8A6A2F]">
                      {product.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{product.subtitle[lang]}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-950 tracking-tight">
                    {product.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                    {product.description[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 space-y-4">
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {product.specs[lang]}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProductForQuote(product.title[lang])}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-[#8A6A2F] transition-colors whitespace-nowrap"
                  >
                    <span>{UI_COPY.products.cardCta[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
