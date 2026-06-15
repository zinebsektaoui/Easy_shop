import HeroSection from "@/src/components/HeroSection";
import { products } from "@/src/data/products";
import Image from "next/image";
import { Tag, Eye, ShoppingCart } from "lucide-react";
import Footer from "@/src/components/Footer";

function Hero() {
  const length = products.length;
  
  return (
    <main className="bg-[#0d1117] min-h-screen px-6 py-10">
      <HeroSection />

      {/* Section Header */}
      <div className="mt-12 mb-2">
        <h3 className="text-white text-2xl font-bold">Nos Articles Vedettes</h3>
        <p className="text-white/40 text-sm mt-1">{length} produits disponibles</p>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/10 mb-8" />

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (

          <div
            key={product.name}
            className="bg-[#111827] rounded-2xl overflow-hidden border border-white/5 flex flex-col"
          >
            {/* Image + Category Badge */}
            <div className="relative w-full h-56">
              <Image
                src={product.pic}
                alt={product.name}
                fill
                className="object-cover"
              />
              {/* Category badge */}
              {product.category && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  {product.category}
                </div>
              )}
            </div>

            {/* Card Body */}
            <div className="flex flex-col flex-1 px-5 py-5 gap-4">
              {/* Price */}
              <p className="text-white text-2xl font-bold tracking-wide mt-auto">
                {product.price.toLocaleString("fr-MA")}{" "}
                <span className="text-white/80">DH</span>
              </p>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-colors text-sm font-medium py-2.5 rounded-xl">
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
      <Footer/>
    </main>
  );
}

export default Hero;