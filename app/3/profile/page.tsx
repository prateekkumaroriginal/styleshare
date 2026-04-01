"use client";

import { getItemsByProvider, getProviderById } from "@/lib/data";
import { User, Settings, ArrowRight, Eye, Tag, CreditCard } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import Link from "next/link";

export default function Design3Profile() {
  const provider = getProviderById("p1")!;
  const initialItems = getItemsByProvider("p1");
  const [items, setItems] = useState(initialItems);

  const toggleAvailability = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-[#fdf2f8] min-h-[calc(100vh-80px)]">
      
      {/* Brutalist Header Area */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0_0_#000] mb-12">
        <Avatar className="w-40 h-40 border-8 border-black shadow-[4px_4px_0_0_#000] -rotate-3 hover:rotate-3 transition-transform bg-primary">
          <AvatarImage src={provider.avatarUrl} className="mix-blend-multiply" />
          <AvatarFallback className="text-6xl font-black text-white"><User className="w-16 h-16"/></AvatarFallback>
        </Avatar>
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="font-sans text-5xl md:text-7xl font-black uppercase mb-2 bg-yellow-300 px-4 py-1 border-4 border-black rounded-2xl shadow-[4px_4px_0_0_#000] inline-block -rotate-1">
            {provider.name}
          </h1>
          <p className="text-xl font-bold uppercase tracking-widest text-black/60 mb-8 bg-cyan-100 px-3 py-1 border-2 border-black rounded-lg">{provider.email}</p>
          
          <div className="flex flex-col md:flex-row gap-6 w-full mt-2">
            <div className="bg-green-300 border-4 border-black p-6 rounded-3xl shadow-[6px_6px_0_0_#000] flex-1 rotate-1 hover:-translate-y-1 transition-transform cursor-pointer">
              <span className="block font-black text-black/60 mb-2 uppercase border-b-4 border-black pb-2">HYPE EARNINGS 💰</span>
              <span className="font-sans text-6xl font-black text-black">₹14K</span>
            </div>
            <div className="bg-pink-300 border-4 border-black p-6 rounded-3xl shadow-[6px_6px_0_0_#000] flex-1 -rotate-2 hover:-translate-y-1 transition-transform cursor-pointer">
              <span className="block font-black text-black/60 mb-2 uppercase border-b-4 border-black pb-2">ACTIVE DROPS 📦</span>
              <span className="font-sans text-6xl font-black text-black">{items.length}</span>
            </div>
          </div>
        </div>
        <button className="hidden md:flex p-4 bg-black text-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_#fff] hover:bg-white hover:text-black transition-colors rotate-6">
          <Settings className="w-8 h-8" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Sidebar Menu */}
        <div className="w-full lg:w-72 flex flex-col gap-4 shrink-0">
          <button className="flex items-center justify-between text-left p-6 bg-yellow-300 font-black text-xl uppercase border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-all">
            <div className="flex items-center gap-4">
              <span className="bg-black text-white p-2 rounded-xl border-2 border-transparent"><Tag className="w-6 h-6" /></span>
              <span>WARDROBE</span>
            </div>
            <ArrowRight className="w-6 h-6 text-black" />
          </button>
          
          <button className="flex items-center justify-between text-left p-6 bg-white font-black text-xl uppercase border-4 border-black rounded-2xl shadow-[4px_4px_0_0_#000] hover:bg-cyan-100 hover:shadow-[6px_6px_0_0_#000] transition-all">
            <div className="flex items-center gap-4">
              <span className="bg-white text-black p-2 rounded-xl border-2 border-black"><CreditCard className="w-6 h-6" /></span>
              <span>PAYOUTS</span>
            </div>
          </button>
          
          <button className="flex items-center justify-between text-left p-6 bg-white font-black text-xl uppercase border-4 border-black rounded-2xl shadow-[4px_4px_0_0_#000] hover:bg-orange-100 hover:shadow-[6px_6px_0_0_#000] transition-all">
            <div className="flex items-center gap-4">
              <span className="bg-white text-black p-2 rounded-xl border-2 border-black"><Settings className="w-6 h-6" /></span>
              <span>SETTINGS</span>
            </div>
          </button>
          
          <Link href={`/${3}/list`} className="mt-8 w-full bg-primary text-black py-6 font-black text-2xl text-center uppercase border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] hover:translate-y-1 hover:shadow-none hover:bg-black hover:text-white transition-all">
            + NEW DROP 🚀
          </Link>
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8 bg-black text-white px-8 py-4 border-4 border-black rounded-2xl shadow-[4px_4px_0_0_#facc15] -rotate-1">
            <h2 className="font-sans font-black text-3xl uppercase">MANAGE LISTINGS 🗃️</h2>
          </div>

          <div className="flex flex-col gap-6">
            {items.map((item, idx) => (
              <div key={item.id} className="group border-4 border-black bg-white p-6 rounded-3xl flex flex-col md:flex-row gap-6 shadow-[6px_6px_0_0_#000] hover:-rotate-1 hover:shadow-[8px_8px_0_0_#000] transition-all">
                
                <div className="w-32 h-40 bg-pink-100 shrink-0 relative border-4 border-black rounded-2xl overflow-hidden shadow-[2px_2px_0_0_#000] rotate-2 group-hover:rotate-0 transition-transform">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform" />
                  {!item.available && <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"><span className="text-white font-black text-xl rotate-45 border-4 border-white p-1">HIDDEN</span></div>}
                </div>

                <div className="flex-1 flex flex-col justify-between py-2">
                  <div>
                    <h3 className="font-sans text-3xl font-black uppercase mb-3 line-clamp-1">{item.title}</h3>
                    <p className="font-bold uppercase tracking-widest text-black mb-4 bg-yellow-300 border-2 border-black px-3 py-1 rounded-xl w-max shadow-[2px_2px_0_0_#000]">{item.category}</p>
                    <div className="flex gap-4 font-sans text-xl font-black">
                      {item.forRent && <span className="bg-primary border-2 border-black text-black px-4 py-2 rounded-xl shadow-[2px_2px_0_0_#000]">RENT: ₹{item.rentPricePerDay}/DAY</span>}
                      {item.forSale && <span className="bg-blue-300 border-2 border-black text-black px-4 py-2 rounded-xl shadow-[2px_2px_0_0_#000]">BUY: ₹{item.salePrice}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 mt-6 border-t-4 border-black border-dashed gap-6">
                    <div className="flex items-center gap-4 bg-zinc-100 border-4 border-black px-4 py-2 rounded-2xl shadow-[inner_4px_4px_0_0_rgba(0,0,0,0.1)]">
                      <Switch 
                        checked={item.available} 
                        onCheckedChange={() => toggleAvailability(item.id)}
                        className="data-[state=checked]:bg-green-400 border-2 border-black w-14 h-8"
                      />
                      <span className="text-xl font-black uppercase text-black">
                        {item.available ? "LIVE 🟢" : "PAUSED 🔴"}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <Link href={`/${3}/item/${item.id}`} className="bg-white border-4 border-black p-3 hover:bg-black hover:text-white transition-colors rounded-xl shadow-[2px_2px_0_0_#000] hover:translate-y-1 hover:shadow-none" title="View Item">
                        <Eye className="w-6 h-6" />
                      </Link>
                      <button className="flex-1 font-black text-xl uppercase bg-white text-black border-4 border-black py-3 px-6 rounded-xl hover:bg-primary transition-colors shadow-[2px_2px_0_0_#000] hover:translate-y-1 hover:shadow-none">
                        EDIT 🖍️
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
