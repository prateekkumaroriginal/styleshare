"use client";

import { getItemsByProvider, getProviderById } from "@/lib/data";
import { User, Settings, ArrowRight, Eye, Tag, CreditCard } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import Link from "next/link";

export default function Design1Profile() {
  const provider = getProviderById("p1")!;
  const initialItems = getItemsByProvider("p1");
  const [items, setItems] = useState(initialItems);

  const toggleAvailability = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Header Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-border/50 pb-10 mb-10">
        <Avatar className="w-32 h-32 border border-border">
          <AvatarImage src={provider.avatarUrl} />
          <AvatarFallback className="text-4xl"><User /></AvatarFallback>
        </Avatar>
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="font-serif text-4xl font-medium mb-1">{provider.name}</h1>
          <p className="text-sm uppercase tracking-widest text-foreground/60 mb-6">{provider.email}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
            <div className="border border-border p-4 bg-muted/30">
              <span className="block text-xs uppercase tracking-widest text-foreground/60 mb-1">Total Earned</span>
              <span className="font-serif text-xl font-medium text-primary">₹14,500</span>
            </div>
            <div className="border border-border p-4 bg-muted/30">
              <span className="block text-xs uppercase tracking-widest text-foreground/60 mb-1">Items Listed</span>
              <span className="font-serif text-xl font-medium">{items.length}</span>
            </div>
          </div>
        </div>
        <button className="hidden md:flex p-3 border border-border rounded-full hover:bg-muted transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Left Sidebar Menu */}
        <div className="w-full md:w-64 flex flex-col gap-2 shrink-0">
          <button className="flex items-center justify-between text-left p-3 bg-muted font-medium border border-border/50">
            <div className="flex items-center gap-3">
              <Tag className="w-4 h-4 text-primary" />
              <span>My Wardrobe</span>
            </div>
            <ArrowRight className="w-4 h-4 text-foreground/50" />
          </button>
          <button className="flex items-center justify-between text-left p-3 hover:bg-muted/50 font-medium transition-colors border border-transparent hover:border-border/50">
            <div className="flex items-center gap-3 text-foreground/80">
              <CreditCard className="w-4 h-4" />
              <span>Earnings</span>
            </div>
          </button>
          <button className="flex items-center justify-between text-left p-3 hover:bg-muted/50 font-medium transition-colors border border-transparent hover:border-border/50">
            <div className="flex items-center gap-3 text-foreground/80">
              <User className="w-4 h-4" />
              <span>Settings</span>
            </div>
          </button>
          
          <Link href="/1/list" className="mt-4 w-full bg-foreground text-background py-3 font-medium text-center uppercase tracking-widest text-xs hover:bg-foreground/90 transition-colors">
            + Add New Item
          </Link>
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-medium">Manage Listings</h2>
          </div>

          <div className="flex flex-col gap-4">
            {items.map(item => (
              <div key={item.id} className="group border border-border bg-card p-4 flex gap-4 transition-all hover:border-primary/30 hover:shadow-sm">
                
                <div className="w-20 h-28 bg-muted shrink-0 relative border border-border/50 overflow-hidden">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  {!item.available && <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />}
                </div>

                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="font-serif text-lg font-medium leading-tight mb-1">{item.title}</h3>
                    <p className="text-xs uppercase tracking-widest text-foreground/50 mb-2">{item.category}</p>
                    <div className="flex gap-4 font-serif text-sm">
                      {item.forRent && <span>Rent: ₹{item.rentPricePerDay}/day</span>}
                      {item.forSale && <span>Buy: ₹{item.salePrice}</span>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-auto">
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={item.available} 
                        onCheckedChange={() => toggleAvailability(item.id)}
                        className="data-[state=checked]:bg-primary"
                      />
                      <span className="text-sm font-medium text-foreground/80">
                        {item.available ? "Live" : "Hidden"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link href={`/1/item/${item.id}`} className="p-2 border border-border/50 hover:bg-muted transition-colors rounded-full" title="View Item">
                        <Eye className="w-4 h-4 text-foreground/70" />
                      </Link>
                      <button className="text-sm underline underline-offset-4 decoration-border hover:decoration-primary font-medium">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
