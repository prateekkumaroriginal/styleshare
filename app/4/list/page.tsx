"use client";

import { useState } from "react";

export default function Design4List() {
  const [forRent, setForRent] = useState(true);
  const [forSale, setForSale] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Console Header */}
      <h1 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter text-zinc-100 mb-2 border-b-2 border-zinc-800 pb-4 w-full flex items-center justify-between">
         <span>Initialize Entry</span>
         <span className="text-[10px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 px-3 py-1 tracking-widest font-mono">SECURE POSTING</span>
      </h1>
      <p className="font-mono text-[10px] text-zinc-500 mb-12 uppercase tracking-widest">Execute addition to the decentralized wardrobe database.</p>

      <div className="bg-zinc-950 border border-zinc-800 flex flex-col">
        
        {/* Module 1: Media Array */}
        <div className="p-8 border-b border-zinc-800 flex flex-col gap-6 relative">
          <div className="absolute top-0 right-8 px-2 py-1 bg-zinc-900 border-x border-b border-zinc-800 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">MOD_1: PAYLOAD</div>
          <label className="text-xs uppercase font-bold tracking-widest text-zinc-500 block mb-2">Primary Visual Media</label>
          <div className="border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col items-center justify-center gap-4 hover:bg-zinc-900 transition-colors cursor-crosshair">
             <div className="w-16 h-16 border border-indigo-500/50 flex flex-col items-center justify-center relative">
                <span className="text-2xl font-light text-indigo-400">+</span>
                <div className="absolute top-0 left-0 w-1 h-1 bg-indigo-500"></div>
                <div className="absolute bottom-0 right-0 w-1 h-1 bg-indigo-500"></div>
             </div>
             <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Execute Media Upload</p>
          </div>
        </div>

        {/* Module 2: Specifications */}
        <div className="p-8 border-b border-zinc-800 flex flex-col gap-6 relative">
          <div className="absolute top-0 right-8 px-2 py-1 bg-zinc-900 border-x border-b border-zinc-800 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">MOD_2: ARGS</div>
          
          <div className="flex flex-col gap-2 w-full mt-4">
            <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Designation / Title</label>
            <input type="text" placeholder="Enter string..." className="w-full bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase placeholder:text-zinc-600 transition-colors" />
          </div>

          <div className="grid grid-cols-2 gap-6 w-full mt-2">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Manufacturer</label>
              <input type="text" placeholder="Enter string..." className="w-full bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase placeholder:text-zinc-600 transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Spec Size</label>
              <input type="text" placeholder="Enter value..." className="w-full bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase placeholder:text-zinc-600 transition-colors" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6 w-full mt-2">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Classification</label>
              <select className="w-full bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase appearance-none cursor-pointer">
                <option>Outerwear</option>
                <option>Footwear</option>
                <option>Base Layer</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Integrity Status</label>
              <select className="w-full bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase appearance-none cursor-pointer">
                <option>Pristine [100%]</option>
                <option>Minor Wear [85%]</option>
                <option>Degraded [60%]</option>
              </select>
            </div>
          </div>

        </div>

        {/* Module 3: Exchange Parameters */}
        <div className="p-8 flex flex-col gap-6 relative bg-zinc-900/20">
          <div className="absolute top-0 right-8 px-2 py-1 bg-zinc-900 border-x border-b border-zinc-800 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">MOD_3: ECONOMICS</div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-4">
             {/* RENT */}
             <div className="flex flex-col gap-4 border border-zinc-800 bg-zinc-950 p-6 relative group overflow-hidden">
               {forRent && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>}
               
               <label className="flex items-center gap-4 cursor-pointer">
                 <input type="checkbox" checked={forRent} onChange={(e) => setForRent(e.target.checked)} className="peer hidden" />
                 <div className="w-5 h-5 border border-zinc-600 flex items-center justify-center bg-zinc-900 peer-checked:border-indigo-500 transition-all">
                    {forRent && <div className="w-3 h-3 bg-indigo-500"></div>}
                 </div>
                 <span className={`text-sm font-bold uppercase tracking-widest ${forRent ? 'text-zinc-100' : 'text-zinc-500'}`}>Authorize Lease</span>
               </label>
               
               <div className={`mt-2 flex gap-2 w-full transition-opacity ${forRent ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                 <div className="bg-zinc-900 border border-zinc-800 flex items-center justify-center px-4 font-bold text-zinc-500">₹</div>
                 <input type="number" placeholder="Value/Day" className="flex-1 bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase placeholder:text-zinc-600 transition-colors" />
               </div>
             </div>

             {/* SALE */}
             <div className="flex flex-col gap-4 border border-zinc-800 bg-zinc-950 p-6 relative group overflow-hidden">
               {forSale && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>}
               
               <label className="flex items-center gap-4 cursor-pointer">
                 <input type="checkbox" checked={forSale} onChange={(e) => setForSale(e.target.checked)} className="peer hidden" />
                 <div className="w-5 h-5 border border-zinc-600 flex items-center justify-center bg-zinc-900 peer-checked:border-indigo-500 transition-all">
                    {forSale && <div className="w-3 h-3 bg-indigo-500"></div>}
                 </div>
                 <span className={`text-sm font-bold uppercase tracking-widest ${forSale ? 'text-zinc-100' : 'text-zinc-500'}`}>Authorize Transfer</span>
               </label>
               
               <div className={`mt-2 flex gap-2 w-full transition-opacity ${forSale ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                 <div className="bg-zinc-900 border border-zinc-800 flex items-center justify-center px-4 font-bold text-zinc-500">₹</div>
                 <input type="number" placeholder="Total Value" className="flex-1 bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-indigo-500 text-zinc-100 p-3 font-mono text-sm uppercase placeholder:text-zinc-600 transition-colors" />
               </div>
             </div>
          </div>

          <div className="mt-8">
             <button type="button" className="w-full bg-indigo-600 text-zinc-100 font-bold uppercase tracking-widest text-sm py-5 hover:bg-indigo-500 transition-colors shadow-lg shadow-black flex items-center justify-center gap-4 group">
               Deploy Sequence
               <div className="w-1.5 h-1.5 bg-white shrink-0 group-hover:scale-x-0 group-hover:rotate-180 transition-all rotate-45"></div>
             </button>
          </div>

        </div>

      </div>
    </div>
  );
}
