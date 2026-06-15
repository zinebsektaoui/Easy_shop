import HeroSection from "@/src/components/HeroSection";
import { products } from "@/src/data/products";
import Footer from "@/src/components/Footer";
import ProductCard from "@/src/components/ProductCard";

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
        <ProductCard/>
      {/* Product Grid */}
      
      <Footer/>
    </main>
  );
}

export default Hero;