"use client";

import Link from "next/link";
import { Search, User, Menu, Flame, Compass, Package } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 md:bottom-6 left-0 right-0 z-50 flex justify-center px-0 md:px-4">
      
      {/* Floating Pill Nav */}
      <div className="bg-zinc-900 border-t md:border border-zinc-700 md:rounded-full shadow-2xl shadow-indigo-500/10 flex items-center justify-between w-full md:w-max px-6 py-4 md:py-3 gap-8 backdrop-blur-xl bg-opacity-90">
        
        <Link href="/4" className="text-zinc-500 hover:text-indigo-400 transition-colors flex flex-col items-center gap-1 group">
           <Compass className="w-6 h-6 group-hover:fill-indigo-400/20" />
           <span className="text-[10px] uppercase tracking-widest hidden md:block mt-1">Discover</span>
        </Link>
        
        <Link href="/4/providers" className="text-zinc-500 hover:text-indigo-400 transition-colors flex flex-col items-center gap-1 group">
           <Flame className="w-6 h-6 group-hover:fill-indigo-400/20" />
           <span className="text-[10px] uppercase tracking-widest hidden md:block mt-1">Curators</span>
        </Link>

        {/* Center Primary Action */}
        <Link href="/4/list" className="bg-indigo-600 text-white rounded-full p-4 md:-mx-2 md:-my-6 border-[6px] border-zinc-950 shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-all hover:scale-110 active:scale-95">
           <Package className="w-6 h-6" />
        </Link>
        
        <Link href="/4/orders" className="text-zinc-500 hover:text-indigo-400 transition-colors flex flex-col items-center gap-1 group relative">
           <Menu className="w-6 h-6" />
           <span className="absolute -top-1 -right-2 w-4 h-4 bg-indigo-500 text-white text-[9px] flex items-center justify-center rounded-sm">3</span>
           <span className="text-[10px] uppercase tracking-widest hidden md:block mt-1">Database</span>
        </Link>

        <Link href="/4/profile" className="text-zinc-500 hover:text-indigo-400 transition-colors flex flex-col items-center gap-1 group">
           <User className="w-6 h-6 group-hover:fill-indigo-400/20" />
           <span className="text-[10px] uppercase tracking-widest hidden md:block mt-1">Sys.Usr</span>
        </Link>

      </div>
    </div>
  );
}
