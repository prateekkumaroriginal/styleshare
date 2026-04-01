"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-24 flex items-center justify-between">
        
        {/* Left: Brand */}
        <Link href="/2" className="text-xl md:text-2xl font-semibold tracking-tighter text-zinc-900">
          Threadly.
        </Link>
        
        {/* Center: Minimal Links (Desktop) */}
        <div className="hidden md:flex items-center gap-12 text-sm font-medium tracking-wide text-zinc-500">
          <Link href="/2" className="hover:text-zinc-900 transition-colors">Catalog</Link>
          <Link href="/2/providers" className="hover:text-zinc-900 transition-colors">Curators</Link>
          <Link href="/2/list" className="hover:text-zinc-900 transition-colors">Sell</Link>
          <Link href="/2/profile" className="hover:text-zinc-900 transition-colors">Account</Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6 text-zinc-900">
          <Link href="/2/search" className="p-2 -mr-2 hover:opacity-50 transition-opacity">
            <Search className="w-5 h-5 font-light stroke-[1.5]" />
          </Link>
          <Link href="/2/orders" className="text-sm font-semibold tracking-wide hover:opacity-50 transition-opacity hidden sm:block">
            Cart (3)
          </Link>
          <button className="p-2 -mr-2 md:hidden hover:opacity-50 transition-opacity">
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

      </div>
    </header>
  );
}
