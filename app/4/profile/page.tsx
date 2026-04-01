"use client";

import { getItemsByProvider, getProviderById } from "@/lib/data";
import { User, ShieldCheck } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import ItemCard from "@/components/designs/d4/item-card";

export default function Design4Profile() {
  const provider = getProviderById("p1")!;
  const initialItems = getItemsByProvider("p1");
  const [items, setItems] = useState(initialItems);

  const toggleAvailability = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col bg-zinc-950 min-h-screen">
      
      {/* Sys.User Identity Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-12">
        <span className="text-xl font-bold uppercase tracking-widest text-zinc-100 flex items-center gap-4">
           <User className="w-6 h-6 text-zinc-500" />
           System Identity
        </span>
        <span className="text-[10px] font-bold text-indigo-400 bg-indigo-900/30 border border-indigo-500/50 px-3 py-1 uppercase tracking-widest">
           SESSION: ACTIVE
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 border border-zinc-800 bg-zinc-900/20 mb-16 relative overflow-hidden group hover:border-zinc-700 transition-colors">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.1)_0%,transparent_70%)] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Core ID Box */}
        <div className="w-full lg:w-[400px] bg-zinc-950 p-8 border-r border-zinc-800 flex flex-col justify-between shrink-0 relative z-10">
           <div className="flex flex-col gap-6 w-full items-start mb-12">
             <div className="w-24 h-24 bg-zinc-900 border border-zinc-700 p-1 relative">
                <img src={provider.avatarUrl} className="w-full h-full object-cover grayscale opacity-80" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-50"></div>
             </div>
             
             <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold uppercase tracking-tighter text-zinc-100 flex items-center gap-3 w-full border-b border-zinc-800 pb-2">
                  {provider.name}
                  <ShieldCheck className="w-6 h-6 text-emerald-500 ml-auto hidden sm:block" />
                </h1>
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 truncate mt-1">EM: {provider.email}</span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">LOC: {provider.location} // RAD_10KM</span>
             </div>
           </div>

           <Link href={`/${4}/list`} className="w-full bg-indigo-600 text-white hover:bg-indigo-500 transition-colors py-4 text-center font-bold text-xs uppercase tracking-widest">
              DEPLOY NEW PAYLOAD
           </Link>
        </div>

        {/* Global Financial Metrics */}
        <div className="flex-1 flex flex-col p-8 relative z-10 justify-center gap-12">
            <h2 className="text-[10px] uppercase font-bold tracking-widest text-zinc-600 border-b border-zinc-800 pb-2 w-full">Aggregated Metrics Extracted</h2>
            
            <div className="flex flex-col md:flex-row gap-8 w-full items-center md:items-start divide-y md:divide-y-0 md:divide-x divide-zinc-800">
               <div className="flex flex-col gap-2 w-full text-center md:text-left md:pl-0">
                  <span className="text-xs uppercase font-bold tracking-widest text-zinc-500">Gross Cap Accrued</span>
                  <span className="text-5xl font-bold uppercase tracking-tighter text-zinc-100">₹14,000</span>
               </div>
               
               <div className="flex flex-col gap-2 w-full text-center md:text-left pt-6 md:pt-0 md:pl-8">
                  <span className="text-xs uppercase font-bold tracking-widest text-zinc-500">Available Nodes</span>
                  <span className="text-5xl font-bold uppercase tracking-tighter text-indigo-400">{items.length} ACTIVE</span>
               </div>
               
               <div className="flex flex-col gap-2 w-full text-center md:text-left pt-6 md:pt-0 md:pl-8">
                  <span className="text-xs uppercase font-bold tracking-widest text-zinc-500">Network Volume</span>
                  <span className="text-5xl font-bold uppercase tracking-tighter text-zinc-300">45 CMPL</span>
               </div>
            </div>
        </div>

      </div>

      <div className="flex flex-col w-full relative z-20">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 py-3 px-4 w-full">
           <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Inventory Matrix Array</h2>
           <span className="text-[10px] font-mono tracking-widest text-zinc-600 border border-zinc-700 px-2 py-0.5">FILTER: ALL</span>
        </div>

        {/* Console Grid */}
        <div className="flex flex-col gap-px bg-zinc-800 border-x border-b border-zinc-800">
          {items.map(item => (
            <div key={item.id} className="group bg-zinc-950 flex flex-col md:flex-row hover:bg-zinc-900 transition-colors border-l-4 border-transparent hover:border-indigo-500">
              
              <div className="flex w-full md:w-auto p-4 md:p-6 items-center gap-6 border-b md:border-b-0 border-zinc-800 md:border-r">
                <Link href={`/${4}/item/${item.id}`} className="w-20 h-24 bg-zinc-900 border border-zinc-700 shrink-0 relative overflow-hidden group/img cursor-crosshair hidden sm:block">
                   <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-300" />
                   <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay"></div>
                </Link>
                <div className="flex flex-col gap-1 pr-4">
                   <Link href={`/${4}/item/${item.id}`} className="text-lg md:text-xl font-bold uppercase tracking-tight text-zinc-100 hover:text-indigo-400 transition-colors line-clamp-1">{item.title}</Link>
                   <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Category: {item.category}</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col md:flex-row items-center border-b md:border-b-0 border-zinc-800 gap-0 h-full">
                 <div className="w-full md:w-1/2 flex flex-col gap-1 px-6 py-4 md:border-r border-zinc-800 h-full justify-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-1">Assessed Value</span>
                    <div className="flex gap-4">
                      {item.forRent && <span className="text-xs font-bold uppercase text-zinc-300 border border-zinc-700 bg-zinc-900 px-2 py-0.5 w-max">R: ₹{item.rentPricePerDay}/D</span>}
                      {item.forSale && <span className="text-xs font-bold uppercase text-indigo-400 border border-indigo-500/50 bg-indigo-900/10 px-2 py-0.5 w-max">S: ₹{item.salePrice}</span>}
                    </div>
                 </div>

                 <div className="w-full md:w-1/2 flex flex-col gap-2 px-6 py-4 h-full justify-center bg-zinc-900/30">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Live Status</span>
                       <span className={`text-[10px] font-bold uppercase tracking-widest ${item.available ? 'text-emerald-500' : 'text-zinc-500'}`}>{item.available ? 'Active' : 'Offline'}</span>
                    </div>
                    {/* Console Toggle */}
                    <button 
                       onClick={() => toggleAvailability(item.id)}
                       className={`w-full py-2 border text-[10px] font-bold uppercase tracking-widest transition-colors outline-none focus:outline-none ${item.available ? 'border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white' : 'border-indigo-500/50 bg-indigo-900/20 text-indigo-400 hover:bg-indigo-600 hover:text-white'}`}
                    >
                       {item.available ? '> Halt Execution' : '> Resume Deploy'}
                    </button>
                 </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
