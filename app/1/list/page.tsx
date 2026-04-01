"use client";

import { useState } from "react";
import { Camera, ImagePlus } from "lucide-react";

export default function Design1List() {
  const [forRent, setForRent] = useState(true);
  const [forSale, setForSale] = useState(false);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="font-serif text-3xl font-medium tracking-wide mb-2">List an Item</h1>
        <p className="text-foreground/60 text-sm">Join the 10km hyperlocal wardrobe pool.</p>
      </div>

      <form className="flex flex-col gap-8">
        
        {/* Photo Upload */}
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Item Photos</label>
          <div className="border-2 border-dashed border-border p-12 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-muted/50 transition-colors cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-muted flex flex-col items-center justify-center group-hover:scale-110 transition-transform">
              <ImagePlus className="w-6 h-6 text-foreground/50" />
            </div>
            <p className="text-sm font-medium text-foreground/80">Tap to upload photos</p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Title</label>
            <input type="text" placeholder="e.g. Vintage Levi's Denim Jacket" className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg placeholder:text-foreground/30" />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Description</label>
            <textarea placeholder="Describe the item, fit, and any details..." rows={3} className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg placeholder:text-foreground/30 resize-none"></textarea>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Category</label>
            <select className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg text-foreground/80 appearance-none">
              <option>Dresses</option>
              <option>Jackets</option>
              <option>Suits</option>
              <option>Ethnic</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Size</label>
            <input type="text" placeholder="e.g. M, 40, Free Size" className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg placeholder:text-foreground/30" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Brand</label>
            <input type="text" placeholder="e.g. Zara" className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg placeholder:text-foreground/30" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-medium text-foreground/60">Condition</label>
            <select className="w-full bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary transition-colors font-medium text-lg text-foreground/80 appearance-none">
              <option>Like New</option>
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
            </select>
          </div>
        </div>

        {/* Pricing Options */}
        <div className="bg-muted p-6 flex flex-col gap-6">
          <h3 className="font-serif text-xl font-medium">Availability</h3>
          
          <div className="flex flex-col gap-4">
            {/* Rent Toggle */}
            <label className="flex items-center justify-between cursor-pointer border-b border-border/50 pb-4">
              <div>
                <span className="block font-medium">For Rent</span>
                <span className="text-sm text-foreground/60">Earn per day</span>
              </div>
              <input type="checkbox" checked={forRent} onChange={(e) => setForRent(e.target.checked)} className="w-5 h-5 accent-foreground" />
            </label>

            {forRent && (
              <div className="flex items-center gap-4 ml-6 pl-4 border-l-2 border-primary/20">
                <span className="font-serif text-xl text-foreground/50">₹</span>
                <input type="number" placeholder="Rent Price per Day" className="flex-1 bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary text-xl font-serif placeholder:font-sans placeholder:text-sm" />
              </div>
            )}
            
            {/* Sell Toggle */}
            <label className="flex items-center justify-between cursor-pointer pt-2">
              <div>
                <span className="block font-medium">For Sale</span>
                <span className="text-sm text-foreground/60">One-time purchase</span>
              </div>
              <input type="checkbox" checked={forSale} onChange={(e) => setForSale(e.target.checked)} className="w-5 h-5 accent-foreground" />
            </label>

            {forSale && (
              <div className="flex items-center gap-4 ml-6 pl-4 border-l-2 border-primary/20">
                <span className="font-serif text-xl text-foreground/50">₹</span>
                <input type="number" placeholder="Sale Price" className="flex-1 bg-transparent border-b border-border py-2 px-1 focus:outline-none focus:border-primary text-xl font-serif placeholder:font-sans placeholder:text-sm" />
              </div>
            )}
          </div>
        </div>

        <button type="button" className="w-full bg-foreground text-background py-4 flex items-center justify-center gap-2 font-medium hover:bg-foreground/90 transition-colors mt-4">
          <Camera className="w-5 h-5" />
          <span>Publish Listing</span>
        </button>

      </form>
    </div>
  );
}
