"use client";

import { useState } from "react";
import { Camera, ImagePlus, Zap } from "lucide-react";

export default function Design3List() {
  const [forRent, setForRent] = useState(true);
  const [forSale, setForSale] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 min-h-screen bg-pink-100">
      
      {/* Brutalist Header */}
      <div className="mb-12 text-center bg-yellow-300 border-4 border-black p-6 rounded-3xl shadow-[8px_8px_0_0_#000] rotate-1">
        <h1 className="font-sans font-black text-5xl tracking-tighter uppercase text-black mb-2 flex justify-center items-center gap-3">
          <Zap className="fill-black w-10 h-10" /> DROP AN ITEM ⚡
        </h1>
        <p className="text-black font-bold text-xl uppercase tracking-widest">Join the 10km hype pool.</p>
      </div>

      <form className="flex flex-col gap-10">
        
        {/* Step 1: Photos */}
        <div className="bg-white border-4 border-black p-8 rounded-3xl shadow-[6px_6px_0_0_#000] relative">
          <div className="absolute -top-6 -left-6 bg-black text-white font-black text-2xl w-12 h-12 flex items-center justify-center rounded-full border-4 border-yellow-400">1</div>
          <h2 className="font-black text-2xl uppercase mb-6 text-black border-b-4 border-black pb-2 inline-block">Flick it 📸</h2>
          
          <div className="border-4 border-dashed border-black p-12 rounded-2xl flex flex-col items-center justify-center gap-4 bg-cyan-100 hover:bg-cyan-200 transition-colors cursor-pointer group shadow-[4px_4px_0_0_#000]">
            <div className="w-20 h-20 rounded-full bg-white border-4 border-black flex flex-col items-center justify-center group-hover:scale-110 group-active:scale-95 transition-transform shadow-[2px_2px_0_0_#000]">
              <ImagePlus className="w-8 h-8 text-black" />
            </div>
            <p className="text-xl font-black uppercase text-black">TAP TO UPLOAD THREADS</p>
          </div>
        </div>

        {/* Step 2: Info */}
        <div className="bg-[#bae6fd] border-4 border-black p-8 rounded-3xl shadow-[6px_6px_0_0_#000] relative rotate-1">
          <div className="absolute -top-6 -right-6 bg-black text-white font-black text-2xl w-12 h-12 flex items-center justify-center rounded-full border-4 border-pink-400">2</div>
          <h2 className="font-black text-2xl uppercase mb-6 text-black border-b-4 border-black pb-2 inline-block">The Specs 📝</h2>
          
          <div className="grid gap-8">
            <div className="flex flex-col gap-3">
              <label className="text-sm uppercase tracking-widest font-black text-black">What is it?</label>
              <input type="text" placeholder="e.g. Vintage Nike Windbreaker" className="w-full bg-white border-4 border-black p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 transition-colors font-black text-2xl placeholder:text-black/30 shadow-[4px_4px_0_0_#000]" />
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-sm uppercase tracking-widest font-black text-black">Brand</label>
                <input type="text" placeholder="e.g. Nike" className="w-full bg-white border-4 border-black p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 font-bold text-xl placeholder:text-black/30 shadow-[4px_4px_0_0_#000]" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-sm uppercase tracking-widest font-black text-black">Size</label>
                <input type="text" placeholder="e.g. XL" className="w-full bg-white border-4 border-black p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 font-bold text-xl placeholder:text-black/30 shadow-[4px_4px_0_0_#000]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-sm uppercase tracking-widest font-black text-black">Category</label>
                <select className="w-full bg-white border-4 border-black p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 font-bold text-xl appearance-none shadow-[4px_4px_0_0_#000]">
                  <option>Jackets 🧥</option>
                  <option>Dresses 👗</option>
                  <option>Sneakers 👟</option>
                </select>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-sm uppercase tracking-widest font-black text-black">Condition</label>
                <select className="w-full bg-white border-4 border-black p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 font-bold text-xl appearance-none shadow-[4px_4px_0_0_#000]">
                  <option>Deadstock 🧊</option>
                  <option>Like New ✨</option>
                  <option>Worn 🎸</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Pricing */}
        <div className="bg-orange-200 border-4 border-black p-8 rounded-3xl shadow-[6px_6px_0_0_#000] relative -rotate-1">
          <div className="absolute -top-6 -left-6 bg-black text-white font-black text-2xl w-12 h-12 flex items-center justify-center rounded-full border-4 border-green-400">3</div>
          <h2 className="font-black text-2xl uppercase mb-6 text-black border-b-4 border-black pb-2 inline-block">The Bag 💰</h2>
          
          <div className="flex flex-col gap-6">
            
            {/* Rent Block */}
            <div className={`border-4 border-black p-6 rounded-2xl transition-all ${forRent ? 'bg-primary shadow-[6px_6px_0_0_#000]' : 'bg-white opacity-50'}`}>
              <label className="flex items-center justify-between cursor-pointer mb-4">
                <div className="font-black uppercase text-2xl">FOR RENT 🔄</div>
                <input type="checkbox" checked={forRent} onChange={(e) => setForRent(e.target.checked)} className="w-8 h-8 accent-black border-4 border-black rounded-lg" />
              </label>

              {forRent && (
                <div className="flex items-center gap-4 bg-white p-2 rounded-xl border-4 border-black shadow-[inset_4px_4px_0_0_rgba(0,0,0,0.1)]">
                  <span className="font-black text-4xl px-4">₹</span>
                  <input type="number" placeholder="Rent Price / Day" className="flex-1 bg-transparent py-2 px-1 focus:outline-none focus:ring-0 text-3xl font-black placeholder:text-xl placeholder:text-black/30" />
                </div>
              )}
            </div>

            {/* Sell Block */}
            <div className={`border-4 border-black p-6 rounded-2xl transition-all ${forSale ? 'bg-blue-300 shadow-[6px_6px_0_0_#000]' : 'bg-white opacity-50'}`}>
              <label className="flex items-center justify-between cursor-pointer mb-4">
                <div className="font-black uppercase text-2xl">FOR SALE 💸</div>
                <input type="checkbox" checked={forSale} onChange={(e) => setForSale(e.target.checked)} className="w-8 h-8 accent-black border-4 border-black rounded-lg" />
              </label>

              {forSale && (
                <div className="flex items-center gap-4 bg-white p-2 rounded-xl border-4 border-black shadow-[inset_4px_4px_0_0_rgba(0,0,0,0.1)]">
                  <span className="font-black text-4xl px-4">₹</span>
                  <input type="number" placeholder="Sale Price" className="flex-1 bg-transparent py-2 px-1 focus:outline-none focus:ring-0 text-3xl font-black placeholder:text-xl placeholder:text-black/30" />
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Submit */}
        <button type="button" className="w-full bg-black text-white py-6 flex items-center justify-center gap-4 font-black text-3xl hover:bg-white hover:text-black border-4 border-black rounded-2xl shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all uppercase tracking-widest mt-8 group">
          <Camera className="w-8 h-8 group-hover:scale-110 transition-transform" />
          <span>GO LIVE! 🚀</span>
        </button>

      </form>
    </div>
  );
}
