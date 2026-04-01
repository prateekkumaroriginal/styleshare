"use client";

import Link from "next/link";
import { Search, User, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      
      {/* Floating Glass Pill */}
      <header className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full px-6 py-3 flex items-center justify-between gap-8 md:gap-16 pointer-events-auto transition-all hover:bg-white/80">
        
        {/* Left: Brand */}
        <Link href="/5" className="text-xl font-serif italic tracking-wider text-rose-900 hover:opacity-70 transition-opacity">
          Threadly
        </Link>
        
        {/* Center: Delicate Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-stone-500">
          <Link href="/5" className="hover:text-rose-900 transition-colors">Discover</Link>
          <Link href="/5/providers" className="hover:text-rose-900 transition-colors">Curators</Link>
          <Link href="/5/list" className="hover:text-rose-900 transition-colors">Consign</Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-5 text-stone-600">
          <Link href="/5/search" className="hover:text-rose-900 transition-colors">
            <Search className="w-5 h-5 stroke-[1.5]" />
          </Link>
          <Link href="/5/orders" className="hover:text-rose-900 transition-colors relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-rose-400 text-white text-[9px] font-bold flex items-center justify-center rounded-full shadow-sm">3</span>
          </Link>
          <Link href="/5/profile" className="hover:text-rose-900 transition-colors">
            <User className="w-5 h-5 stroke-[1.5]" />
          </Link>
        </div>

      </header>
    </div>
  );
}
