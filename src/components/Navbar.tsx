"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Home, Monitor } from "lucide-react";

function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/home", label: "Catalogue", icon: Home },
    { href: "/cart", label: "Panier", icon: ShoppingCart },
  ];

  return (
    <nav className="w-full bg-[#0d1117] border-b border-blue-900/40 px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-amber-500 rounded-lg p-1.5">
          <Monitor className="text-white w-5 h-5" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">
          KAZA<span className="text-amber-500">.shop</span>
        </span>
      </div>

      {/* Nav links */}
      <ul className="flex items-center gap-2">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-amber-600 hover:bg-amber-500 text-white"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
