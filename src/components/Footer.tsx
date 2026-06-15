import { Monitor } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-[#0d1117] border-t border-white/10 px-0 py-3 mt-13">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-amber-500 rounded-lg p-1.5">
            <Monitor className="text-white w-4 h-4" />
          </div>
          <span className="text-white font-bold text-sm tracking-tight">
            KAZA<span className="text-amber-500">.shop</span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-white/30 text-sm">
          © 2026 KAZA.shop. Tous droits réservés. Mini E-Boutique Démonstration.
        </p>

        {/* Tech stack */}
        <div className="flex items-center gap-2 text-white/20 text-sm font-mono">
          <span>React</span>
          <span>•</span>
          <span>TypeScript</span>
          <span>•</span>
          <span>Tailwind</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
