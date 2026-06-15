import { Sparkles } from "lucide-react";

function HeroSection() {
  return (
    <div>
      <section className="relative w-[90%] max-w-7xl bg-[#0d1117] overflow-hidden rounded-3xl mx-auto my-6 border border-blue-900/40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-amber-900/20 pointer-events-none" />
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-72 h-72 bg-blue-800/20 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 py-12">
          <div className="flex items-center gap-2 bg-[#1a1f2e] border border-white/10 text-amber-400 text-sm font-semibold px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4" />
            Collection Printemps 2026
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight max-w-3xl mb-6">
            Le Futur de la <span className="text-amber-400">Technologie</span> à
            <br />
            Votre Portée
          </h1>

          <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed">
            Parcourez notre catalogue exclusif de produits électroniques,
            d'ordinateurs haut de gamme et d'accessoires audio de pointe pour
            équiper votre quotidien.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HeroSection;
