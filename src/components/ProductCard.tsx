"use client";
import { Tag, Eye, ShoppingCart, X, Monitor } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { products } from "../data/products";

type Product = (typeof products)[0];

function ProductCard() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.name}
            className="bg-[#111827] rounded-2xl overflow-hidden border border-white/5 flex flex-col"
          >
            <div className="relative w-full h-56">
              <Image
                src={product.pic}
                alt={product.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                {product.category}
              </div>
            </div>

            <div className="flex flex-col flex-1 px-5 py-5 gap-4">
              <p className="text-white font-semibold text-base">
                {product.name}
              </p>
              <p className="text-white text-2xl font-bold tracking-wide">
                {product.price.toLocaleString("fr-MA")}{" "}
                <span className="text-white/80">DH</span>
              </p>

              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => setSelected(product)}
                  className="flex-1 flex items-center justify-center gap-2 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-colors text-sm font-medium py-2.5 rounded-xl"
                >
                  <Eye className="w-4 h-4" />
                  Voir détails
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 transition-colors text-black text-sm font-semibold py-2.5 rounded-xl">
                  <ShoppingCart className="w-4 h-4" />
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#111827] rounded-2xl border border-white/10 w-full max-w-md overflow-hidden shadow-2xl"
            // onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="relative w-full h-56">
              <Image
                src={selected.pic}
                alt={selected.name}
                fill
                className="object-cover"
              />
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              {/* Category badge */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                {selected.category}
              </div>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 flex flex-col gap-4">
              <div>
                <h2 className="text-white text-xl font-bold">
                  {selected.name}
                </h2>
                <p className="text-white/50 text-sm mt-1 leading-relaxed">
                  {selected.description}
                </p>
              </div>

              <p className="text-amber-400 text-3xl font-bold tracking-wide">
                {selected.price}
                <span className="text-white/60 text-xl">DH</span>
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelected(null)}
                  className="flex-1 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-colors text-sm font-medium py-2.5 rounded-xl"
                >
                  Fermer
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 transition-colors text-black text-sm font-semibold py-2.5 rounded-xl">
                  <ShoppingCart className="w-4 h-4" />
                  Ajouter au panier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;
