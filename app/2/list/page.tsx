"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Design2List() {
  const [forRent, setForRent] = useState(true);
  const [forSale, setForSale] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 min-h-[calc(100vh-80px)] flex flex-col">
      
      {/* Header Minimal */}
      <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter text-zinc-900 mb-20 leading-none">
        Catalog a piecewise.
      </h1>

      <form className="flex flex-col gap-24 font-light">
        
        {/* Name input - huge */}
        <div className="flex flex-col gap-8">
          <span className="text-sm font-medium tracking-widest uppercase text-zinc-400">01 — Identity</span>
          <input 
             type="text" 
             placeholder="What item are you adding?" 
             className="w-full bg-transparent border-b border-zinc-300 py-4 focus:outline-none focus:border-zinc-900 transition-colors text-4xl md:text-5xl tracking-tighter placeholder:text-zinc-200" 
          />
        </div>

        {/* Brand & Size - huge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 w-full">
           <div className="flex flex-col gap-8">
             <span className="text-sm font-medium tracking-widest uppercase text-zinc-400">02 — Origin</span>
             <input 
                type="text" 
                placeholder="Brand / Maker" 
                className="w-full bg-transparent border-b border-zinc-300 py-4 focus:outline-none focus:border-zinc-900 transition-colors text-4xl md:text-5xl tracking-tighter placeholder:text-zinc-200" 
             />
           </div>
           
           <div className="flex flex-col gap-8">
             <span className="text-sm font-medium tracking-widest uppercase text-zinc-400">03 — Fit</span>
             <input 
                type="text" 
                placeholder="Size" 
                className="w-full bg-transparent border-b border-zinc-300 py-4 focus:outline-none focus:border-zinc-900 transition-colors text-4xl md:text-5xl tracking-tighter placeholder:text-zinc-200" 
             />
           </div>
        </div>

        {/* Pricing */}
        <div className="flex flex-col gap-12 pt-12 border-t border-zinc-200">
           <span className="text-sm font-medium tracking-widest uppercase text-zinc-400">04 — Value</span>
           
           <div className="flex flex-col gap-8 w-full max-w-lg">
              <label className="flex items-center gap-6 cursor-pointer group">
                 <div className={`w-8 h-8 flex items-center justify-center border transition-colors ${forRent ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300 group-hover:border-zinc-400'}`}>
                    {forRent && <div className="w-2 h-2 bg-white"></div>}
                 </div>
                 <span className={`text-3xl tracking-tighter transition-colors ${forRent ? 'text-zinc-900' : 'text-zinc-400'}`}>Available for Rent</span>
              </label>
              
              {forRent && (
                <div className="flex gap-4 ml-14 items-center">
                   <span className="text-3xl font-light text-zinc-300">₹</span>
                   <input type="number" placeholder="0.00" className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-zinc-900 transition-colors text-4xl tracking-tighter placeholder:text-zinc-200" />
                   <span className="text-xl font-light text-zinc-400">/day</span>
                </div>
              )}
           </div>

           <div className="flex flex-col gap-8 w-full max-w-lg">
              <label className="flex items-center gap-6 cursor-pointer group">
                 <div className={`w-8 h-8 flex items-center justify-center border transition-colors ${forSale ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300 group-hover:border-zinc-400'}`}>
                    {forSale && <div className="w-2 h-2 bg-white"></div>}
                 </div>
                 <span className={`text-3xl tracking-tighter transition-colors ${forSale ? 'text-zinc-900' : 'text-zinc-400'}`}>Available for Purchase</span>
              </label>
              
              {forSale && (
                <div className="flex gap-4 ml-14 items-center">
                   <span className="text-3xl font-light text-zinc-300">₹</span>
                   <input type="number" placeholder="0.00" className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-zinc-900 transition-colors text-4xl tracking-tighter placeholder:text-zinc-200" />
                </div>
              )}
           </div>

        </div>

        {/* Submit Minimal */}
        <div className="pt-24 mt-12 border-t border-zinc-200">
           <button type="button" className="group flex items-center justify-between w-full p-8 border border-zinc-200 hover:bg-zinc-50 transition-colors">
              <span className="text-3xl font-semibold tracking-tighter text-zinc-900">Upload Media & Finalize</span>
              <ArrowRight className="w-8 h-8 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-2 transition-all" />
           </button>
        </div>

      </form>
    </div>
  );
}
