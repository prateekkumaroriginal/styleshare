"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Left: Menu/Search */}
        <div className="flex items-center gap-4 w-1/3">
          <button className="p-2 -ml-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded-full transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          <button className="p-2 text-foreground/80 hover:text-foreground hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Brand */}
        <div className="w-1/3 flex justify-center">
          <Link href="/1" className="font-serif text-2xl tracking-widest font-bold uppercase text-foreground">
            Threadly.
          </Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-3 w-1/3">
          <Link href="/1/search" className="p-2 sm:hidden text-foreground/80 hover:text-foreground">
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/1/orders" className="relative p-2 text-foreground/80 hover:text-foreground">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
          </Link>
          <Link href="/1/profile" className="ml-2">
            <Avatar className="w-8 h-8 rounded-full border border-border">
              <AvatarImage src="https://i.pravatar.cc/150?u=c1" />
              <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
            </Avatar>
          </Link>
        </div>

      </div>

      {/* Sub Navigation */}
      <div className="hidden md:flex justify-center border-t border-border/30 bg-background/95">
        <div className="flex items-center gap-8 py-2 text-sm text-foreground/70 font-medium">
          <Link href="/1" className={`hover:text-primary transition-colors ${pathname === '/1' ? 'text-primary' : ''}`}>New In</Link>
          <Link href="/1/providers" className={`hover:text-primary transition-colors ${pathname === '/1/providers' ? 'text-primary' : ''}`}>Designers & Curators</Link>
          <Link href="/1" className="hover:text-primary transition-colors">Rentals</Link>
          <Link href="/1" className="hover:text-primary transition-colors">Resale</Link>
          <Link href="/1/delivery" className={`hover:text-primary transition-colors ${pathname === '/1/delivery' ? 'text-primary' : ''}`}>Delivery</Link>
        </div>
      </div>
    </header>
  );
}
