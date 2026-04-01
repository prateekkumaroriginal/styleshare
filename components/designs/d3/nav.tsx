"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-0 md:px-4 pt-0 md:pt-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Bar */}
        <div className="bg-primary text-black border-4 border-black shadow-[4px_4px_0_0_#000] rounded-t-2xl md:rounded-2xl flex items-center justify-between px-4 h-16 md:h-20 transition-transform relative z-20">
          
          {/* Left: Menu/Search */}
          <div className="flex items-center gap-4 w-1/3">
            <button className="p-2 -ml-2 hover:bg-black hover:text-white rounded-full transition-colors border-2 border-transparent hover:border-black">
              <Menu className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            <button className="hidden md:flex p-2 hover:bg-black hover:text-white rounded-full transition-colors border-2 border-transparent hover:border-black">
              <Search className="w-6 h-6" />
            </button>
          </div>

          {/* Center: Brand */}
          <div className="w-1/3 flex justify-center">
            <Link href="/3" className="font-sans tracking-tighter uppercase font-black text-3xl md:text-5xl text-black drop-shadow-[2px_2px_0_#fff]">
              THREADLY!
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-3 w-1/3">
            <Link href="/3/search" className="p-2 sm:hidden hover:bg-black hover:text-white rounded-xl border-2 border-transparent hover:border-black">
              <Search className="w-5 h-5" />
            </Link>
            <Link href="/3/orders" className="relative p-2 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_#000] hover:translate-y-0.5 hover:shadow-[0_0_0_0_#000] transition-all">
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-yellow-400 border-2 border-black text-[10px] font-black flex items-center justify-center rounded-full">3</span>
            </Link>
            <Link href="/3/profile" className="ml-2 hover:-rotate-6 transition-transform">
              <Avatar className="w-10 h-10 md:w-12 md:h-12 rounded-xl border-4 border-black shadow-[2px_2px_0_0_#000] bg-white">
                <AvatarImage src="https://i.pravatar.cc/150?u=c1" />
                <AvatarFallback className="bg-blue-400 text-black font-black"><User className="w-5 h-5" /></AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>

        {/* Scrolling Marquee / Sub Navigation */}
        <div className="bg-yellow-400 text-black border-x-4 border-b-4 border-black md:rounded-b-2xl shadow-[4px_4px_0_0_#000] h-10 flex items-center overflow-hidden relative -mt-2 z-10 pt-2">
          <div className="animate-marquee whitespace-nowrap flex gap-10 font-black tracking-widest uppercase text-sm">
            <span>⚡ FREE 30-MIN DELIVERY WITHIN 10KM ⚡</span>
            <span>🔥 RENT VINTAGE STREETWEAR 🔥</span>
            <span>✨ SELL YOUR WARDROBE INSTANTLY ✨</span>
            <span>⚡ FREE 30-MIN DELIVERY WITHIN 10KM ⚡</span>
            <span>🔥 RENT VINTAGE STREETWEAR 🔥</span>
            <span>✨ SELL YOUR WARDROBE INSTANTLY ✨</span>
          </div>
        </div>

      </div>

      {/* Tailwind specific custom animation for marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
      `}} />
    </header>
  );
}
