"use client";

import { getItemsByProvider, getProviderById } from "@/lib/data";
import { User, ShieldCheck } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Design5Profile() {
  const provider = getProviderById("p1")!;
  const initialItems = getItemsByProvider("p1");
  const [items, setItems] = useState(initialItems);

  const toggleAvailability = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  return (
    <div className="w-full flex flex-col gap-12 pb-32 pt-8">
      
      {/* Identity Bento Set */}
      <div className="flex flex-col lg:flex-row gap-8 w-full">
        
        {/* Core Identity Blob */}
        <div className="w-full lg:w-1/3 bg-white p-10 lg:p-14 rounded-[4rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-center text-center gap-6 relative overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
           <div className="absolute -top-32 -left-32 w-80 h-80 bg-stone-50 rounded-full blur-3xl opacity-80 pointer-events-none"></div>
           
           <div className="w-32 h-32 rounded-full overflow-hidden border-8 border-white bg-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative z-10 group-hover:scale-105 transition-transform duration-500">
             <img src={provider.avatarUrl} className="w-full h-full object-cover" />
           </div>
           
           <div className="relative z-10 flex flex-col gap-2 w-full mt-2">
              <h1 className="text-4xl font-serif italic text-stone-800 tracking-tight flex items-center justify-center gap-3">
                 {provider.name}
              </h1>
              <p className="text-sm font-light uppercase tracking-widest text-stone-400">{provider.location} • Drops {provider.distanceKm}km out</p>
           </div>
           
           <Link href={`/${5}/list`} className="w-full mt-auto relative z-10 bg-stone-800 text-white hover:bg-rose-900 transition-colors py-5 rounded-full shadow-lg shadow-stone-800/10 font-medium text-xs tracking-widest uppercase hover:-translate-y-1">
              Add to Archive +
           </Link>
        </div>

        {/* Floating KPI Panel */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
           
           <div className="bg-white rounded-[3rem] p-10 flex flex-col justify-center shadow-[0_8px_30px_rgb(0,0,0,0.02)] relative overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all border border-stone-50">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 bg-stone-50 border border-stone-100 w-max px-4 py-1.5 rounded-full shadow-sm mb-6 relative z-10">Lifetime Value</span>
              <span className="text-5xl lg:text-6xl font-light tracking-tighter text-stone-800 relative z-10 group-hover:-translate-y-1 transition-transform">
                 <span className="text-3xl text-stone-400 -ml-1">₹</span>14,000
              </span>
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-rose-50 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
           </div>

           <div className="flex flex-col gap-8 w-full">
              <div className="bg-rose-50/50 rounded-[3rem] p-10 flex flex-col justify-center shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-white flex-1 relative overflow-hidden hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-2">Active Entities</span>
                 <span className="text-4xl lg:text-5xl font-serif italic text-stone-800">{items.length} Pieces</span>
              </div>
              <div className="bg-stone-50 rounded-[3rem] p-10 flex flex-col justify-center shadow-inner border border-stone-100 flex-1 hover:bg-stone-100 transition-colors">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-2">Total Distributions</span>
                 <span className="text-4xl font-light text-stone-800 tracking-tight">45 Delivered</span>
              </div>
           </div>
        </div>

      </div>

      <div className="flex flex-col w-full">
        
        {/* Soft Control Strip */}
        <div className="flex items-center justify-between mb-8 ml-4">
           <h2 className="text-3xl font-light text-stone-800 tracking-tight">Your Wardrobe Database</h2>
           <span className="text-xs uppercase font-bold tracking-widest text-stone-400 bg-white border border-stone-200 px-6 py-3 rounded-full shadow-sm cursor-pointer hover:bg-stone-50 transition-colors">Sort: Newest</span>
        </div>

        {/* Bento List */}
        <div className="flex flex-col gap-6">
          {items.map(item => (
            <div key={item.id} className={`group bg-white rounded-[3rem] p-6 lg:p-8 flex flex-col md:flex-row shadow-[0_8px_30px_rgb(0,0,0,0.02)] border transition-all duration-500 hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] ${item.available ? 'border-stone-50' : 'border-stone-200/50 bg-stone-50/50'}`}>
              
              <div className="flex flex-row md:flex-row items-center w-full md:w-3/5 gap-6 lg:gap-8">
                <Link href={`/${5}/item/${item.id}`} className="w-24 md:w-32 aspect-[3/4] rounded-[2rem] overflow-hidden bg-stone-100 shrink-0 shadow-inner group-hover:-translate-y-1 transition-transform">
                   <img src={item.imageUrl} alt={item.title} className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 ${item.available ? '' : 'grayscale opacity-70'}`} />
                </Link>
                <div className="flex flex-col gap-2">
                   <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 bg-stone-50 border border-stone-100 rounded-full px-3 py-1 w-max shadow-sm">{item.category}</span>
                   <Link href={`/${5}/item/${item.id}`} className="text-xl md:text-2xl lg:text-3xl font-serif italic text-stone-800 hover:text-rose-900 transition-colors line-clamp-1 mt-1">{item.title}</Link>
                   
                   <div className="flex gap-3 mt-3 opacity-90">
                     {item.forRent && <span className="text-[10px] font-bold uppercase text-stone-500 bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-full shadow-sm">Borrow ₹{item.rentPricePerDay}</span>}
                     {item.forSale && <span className="text-[10px] font-bold uppercase text-rose-500 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full shadow-sm">Sell ₹{item.salePrice}</span>}
                   </div>
                </div>
              </div>

              <div className="flex-1 flex flex-row items-center justify-end gap-6 w-full pt-8 md:pt-0 border-t border-stone-100 md:border-t-0 mt-6 md:mt-0">
                 
                 <div className="flex flex-col gap-1 items-center md:items-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Visibility</span>
                    <span className={`text-xs font-serif italic tracking-wide px-4 py-1.5 rounded-full shadow-sm border ${item.available ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-stone-100 text-stone-500 border-stone-200'}`}>
                       {item.available ? 'Public' : 'Hidden'}
                    </span>
                 </div>

                 {/* Soft pill toggle */}
                 <button 
                    onClick={() => toggleAvailability(item.id)}
                    className={`h-12 w-20 rounded-full shadow-inner border relative transition-all duration-300 ${item.available ? 'bg-stone-50 border-stone-200' : 'bg-stone-200 border-stone-300'}`}
                 >
                    <div className={`absolute top-1 bottom-1 w-10 bg-white rounded-full shadow-md transition-all duration-300 ease-spring ${item.available ? 'left-9 border border-stone-100' : 'left-1 border border-stone-200'}`}></div>
                 </button>

              </div>
              
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
