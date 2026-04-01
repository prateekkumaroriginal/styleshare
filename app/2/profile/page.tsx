"use client";

import { getItemsByProvider, getProviderById } from "@/lib/data";
import { User, Settings, ArrowRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Design2Profile() {
  const provider = getProviderById("p1")!;
  const initialItems = getItemsByProvider("p1");
  const [items, setItems] = useState(initialItems);

  const toggleAvailability = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 min-h-[calc(100vh-80px)] w-full flex flex-col md:flex-row gap-16 md:gap-32">
      
      {/* Left Axis - Control / Identity */}
      <div className="w-full md:w-1/3 flex flex-col gap-16">
        
        <div className="flex flex-col gap-6">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-zinc-100 mb-4">
             <img src={provider.avatarUrl} className="w-full h-full object-cover grayscale" />
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-900 leading-none">
            {provider.name}.
          </h1>
          <p className="text-sm font-medium tracking-widest uppercase text-zinc-500">{provider.email}</p>
          
          <div className="flex flex-col gap-6 w-full pt-8 mt-4 border-t border-zinc-200">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Total Capital</span>
              <span className="text-4xl font-light text-zinc-900">₹14,000</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Active Pieces</span>
              <span className="text-4xl font-light text-zinc-900">{items.length}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-px bg-zinc-200 border border-zinc-200 w-full shrink-0">
          <button className="flex items-center justify-between p-6 bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors">
            <span>Archive Index</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button className="flex items-center justify-between p-6 bg-white text-zinc-900 font-medium hover:bg-zinc-50 transition-colors">
            <span>Financials</span>
          </button>
          
          <button className="flex items-center justify-between p-6 bg-white text-zinc-900 font-medium hover:bg-zinc-50 transition-colors">
            <span>Configuration</span>
          </button>
          
          <Link href={`/${2}/list`} className="flex items-center justify-center w-full p-6 bg-zinc-50 text-zinc-900 font-medium tracking-wide hover:bg-zinc-100 transition-all uppercase border-t border-zinc-200 mt-[1px]">
            Mint New Artifact +
          </Link>
        </div>

      </div>

      {/* Right Axis - Collection Logic */}
      <div className="flex-1 flex flex-col pt-12 md:pt-0 border-t border-zinc-200 md:border-none">
        
        <div className="hidden border-l border-zinc-200 h-full absolute top-24 bottom-24 left-[35%]"></div>

        <div className="flex items-center justify-between mb-16 px-4 py-2 border border-zinc-200 w-max text-xs uppercase tracking-widest font-semibold text-zinc-500">
          Catalog Status 
        </div>

        <div className="flex flex-col gap-px bg-zinc-200 border border-zinc-200">
          {items.map((item, idx) => (
            <div key={item.id} className="group flex flex-col md:flex-row gap-6 p-6 md:p-8 bg-white hover:bg-zinc-50 transition-colors items-center w-full">
              
              <div className="w-20 h-28 shrink-0 bg-zinc-100 relative overflow-hidden hidden md:block">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                {!item.available && <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>}
              </div>

              <div className="flex-1 flex flex-col w-full px-2">
                 <h3 className="text-2xl font-semibold tracking-tighter mb-1 leading-tight text-zinc-900">{item.title}</h3>
                 <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-6">{item.category}</p>
                 
                 <div className="flex items-center justify-between w-full border-t border-zinc-100 pt-4 mt-auto">
                    <div className="flex gap-4 text-sm font-medium">
                      {item.forRent && <span className="text-zinc-500">Rent: ₹{item.rentPricePerDay}/d</span>}
                      {item.forSale && <span className="text-zinc-900">Sale: ₹{item.salePrice}</span>}
                    </div>
                 </div>
              </div>

              <div className="w-full md:w-32 flex flex-col md:items-end justify-between self-stretch mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-none border-zinc-100">
                 
                 <button 
                   onClick={() => toggleAvailability(item.id)}
                   className={`text-xs uppercase tracking-widest font-semibold px-3 py-1 border transition-colors ${item.available ? 'border-zinc-300 hover:border-zinc-900 text-zinc-900' : 'border-zinc-200 bg-zinc-100 text-zinc-400'}`}
                 >
                   {item.available ? 'Active' : 'Paused'}
                 </button>

                 <div className="flex gap-4 mt-auto">
                    <button className="text-sm font-medium text-zinc-400 hover:text-zinc-900 transition-colors underline decoration-zinc-300 underline-offset-4">
                       Edit
                    </button>
                    <Link href={`/${2}/item/${item.id}`} className="text-sm font-medium text-zinc-900 hover:text-zinc-500 transition-colors underline decoration-zinc-300 underline-offset-4">
                       View
                    </Link>
                 </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
