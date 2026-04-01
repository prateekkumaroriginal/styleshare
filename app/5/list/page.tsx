"use client";

import { useState } from "react";
import { ArrowRight, ImagePlus } from "lucide-react";

export default function Design5List() {
  const [forRent, setForRent] = useState(true);
  const [forSale, setForSale] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 pb-32 w-full">
      
      {/* Editorial Header */}
      <h1 className="text-5xl md:text-7xl font-sans font-light tracking-tight leading-none text-stone-800 text-center mb-6 pt-8">
        Consign your archive.
      </h1>
      <p className="text-xl font-serif italic text-stone-500 text-center mb-20 max-w-xl mx-auto">Digitize your local wardrobe. Offer immediate delivery within the radius.</p>

      <form className="flex flex-col gap-12 w-full">
        
        {/* Soft Media Upload */}
        <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col gap-8 relative overflow-hidden group">
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-60"></div>

          <div className="relative z-10 flex flex-col gap-2 border-b border-stone-100 pb-6 mb-2">
             <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Step One</span>
             <h2 className="text-3xl font-light text-stone-800">Visuals</h2>
          </div>
          
          <div className="border border-stone-200 border-dashed rounded-[2rem] bg-stone-50/50 p-16 md:p-24 flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-rose-50/30 hover:border-rose-200 transition-colors">
             <div className="w-20 h-20 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center group-hover:scale-110 group-active:scale-95 transition-transform duration-500">
               <ImagePlus className="w-8 h-8 text-stone-400 drop-shadow-sm" />
             </div>
             <p className="text-xs uppercase font-bold tracking-widest text-stone-400 text-center">Drag to import, or click to browse</p>
          </div>
        </div>

        {/* Ethereal Details */}
        <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col gap-12 relative overflow-hidden">
          
          <div className="flex flex-col gap-2 border-b border-stone-100 pb-6">
             <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Step Two</span>
             <h2 className="text-3xl font-light text-stone-800">Context</h2>
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase font-bold tracking-widest text-stone-400 ml-4">Item Identity</label>
              <input type="text" placeholder="e.g. Silk Drape Midi Dress" className="w-full bg-stone-50 border border-transparent focus:border-stone-200 px-8 py-5 rounded-full outline-none text-stone-800 font-medium placeholder:text-stone-300 transition-all shadow-inner shadow-stone-100/50 text-xl" />
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-4 flex-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-400 ml-4">House / Brand</label>
                <input type="text" placeholder="Designation" className="w-full bg-stone-50 border border-transparent focus:border-stone-200 px-8 py-5 rounded-full outline-none text-stone-800 font-medium placeholder:text-stone-300 transition-all shadow-inner shadow-stone-100/50" />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-400 ml-4">Proportion</label>
                <input type="text" placeholder="Size" className="w-full bg-stone-50 border border-transparent focus:border-stone-200 px-8 py-5 rounded-full outline-none text-stone-800 font-medium placeholder:text-stone-300 transition-all shadow-inner shadow-stone-100/50" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-4 flex-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-400 ml-4">Category</label>
                <select className="w-full bg-stone-50 border border-transparent focus:border-stone-200 px-8 py-5 rounded-full outline-none text-stone-800 font-medium appearance-none shadow-inner shadow-stone-100/50">
                  <option>Dresses</option>
                  <option>Jackets</option>
                  <option>Bottoms</option>
                </select>
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-400 ml-4">State</label>
                <select className="w-full bg-stone-50 border border-transparent focus:border-stone-200 px-8 py-5 rounded-full outline-none text-stone-800 font-medium appearance-none shadow-inner shadow-stone-100/50">
                  <option>Pristine</option>
                  <option>Excellent</option>
                  <option>Loved</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Soft Economics */}
        <div className="bg-rose-50/50 border border-white rounded-[3rem] p-10 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col gap-12 relative overflow-hidden">
          
          <div className="flex flex-col gap-2 border-b border-rose-100 pb-6">
             <span className="text-[10px] font-bold uppercase tracking-widest text-rose-300">Step Three</span>
             <h2 className="text-3xl font-light text-stone-800">Economics</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
             
             {/* RENT PILL */}
             <div className={`flex-1 flex flex-col gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm transition-all duration-500 border border-white hover:shadow-md ${forRent ? 'opacity-100' : 'opacity-60 scale-[0.98]'}`}>
                <label className="flex items-center gap-4 cursor-pointer w-max group">
                   <div className="relative">
                      <input type="checkbox" checked={forRent} onChange={(e) => setForRent(e.target.checked)} className="peer hidden" />
                      <div className="w-8 h-8 rounded-full border-2 border-stone-200 flex items-center justify-center peer-checked:border-rose-400 transition-colors">
                         {forRent && <div className="w-4 h-4 bg-rose-400 rounded-full scale-in"></div>}
                      </div>
                   </div>
                   <span className="text-xl font-serif italic text-stone-800 transition-colors">Listed for Borrowing</span>
                </label>
                <div className={`flex gap-3 w-full bg-stone-50 rounded-full px-6 py-4 items-center transition-all shadow-inner border border-transparent ${forRent ? 'focus-within:border-stone-200 focus-within:bg-white border-stone-100' : 'pointer-events-none opacity-50'}`}>
                   <span className="text-stone-400 text-lg">₹</span>
                   <input type="number" placeholder="Daily Value" className="bg-transparent w-full text-stone-800 outline-none text-lg font-medium placeholder:text-stone-300" />
                </div>
             </div>

             {/* SELL PILL */}
             <div className={`flex-1 flex flex-col gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm transition-all duration-500 border border-white hover:shadow-md ${forSale ? 'opacity-100' : 'opacity-60 scale-[0.98]'}`}>
                <label className="flex items-center gap-4 cursor-pointer w-max group">
                   <div className="relative">
                      <input type="checkbox" checked={forSale} onChange={(e) => setForSale(e.target.checked)} className="peer hidden" />
                      <div className="w-8 h-8 rounded-full border-2 border-stone-200 flex items-center justify-center peer-checked:border-stone-800 transition-colors">
                         {forSale && <div className="w-4 h-4 bg-stone-800 rounded-full scale-in"></div>}
                      </div>
                   </div>
                   <span className="text-xl font-serif italic text-stone-800 transition-colors">Outright Purchase</span>
                </label>
                <div className={`flex gap-3 w-full bg-stone-50 rounded-full px-6 py-4 items-center transition-all shadow-inner border border-transparent ${forSale ? 'focus-within:border-stone-200 focus-within:bg-white border-stone-100' : 'pointer-events-none opacity-50'}`}>
                   <span className="text-stone-400 text-lg">₹</span>
                   <input type="number" placeholder="Total Value" className="bg-transparent w-full text-stone-800 outline-none text-lg font-medium placeholder:text-stone-300" />
                </div>
             </div>

          </div>

          <button type="button" className="mt-8 bg-stone-800 text-white w-full rounded-full py-6 font-medium tracking-wide flex items-center justify-center gap-3 group shadow-xl shadow-stone-800/20 hover:-translate-y-1 hover:shadow-stone-800/30 transition-all text-sm uppercase">
             Publish Curated Addition
             <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform opacity-70" />
          </button>
        </div>

      </form>
    </div>
  );
}
