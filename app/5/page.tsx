import { getStories, getProviders, getItems } from "@/lib/data";
import ItemCard from "@/components/designs/d5/item-card";
import { Category } from "@/lib/types";
import Link from "next/link";
import { Play } from "lucide-react";

export default function Design5Home() {
  const stories = getStories();
  const providers = getProviders();
  const items = getItems();

  const categories: Category[] = ["All", "Dresses", "Jackets", "Suits", "Ethnic", "Accessories"];

  return (
    <div className="flex flex-col gap-12 w-full pb-32">
      
      {/* Bento Layout Header */}
      <h1 className="text-4xl md:text-5xl lg:text-7xl font-light text-stone-800 tracking-tight leading-tight text-center md:text-left pt-8 max-w-4xl mx-auto md:mx-0">
         Discover pieces sourced from local wardrobes.
      </h1>

      {/* Hero Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 w-full h-auto md:h-[600px]">
        
        {/* Main large bento block */}
        <div className="md:col-span-2 md:row-span-2 rounded-[3rem] bg-stone-100 overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.04)] group flex items-end p-8 md:p-12 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-700 min-h-[400px]">
           <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200" alt="Editorial" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
           <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
           
           <div className="relative z-10 flex flex-col gap-2 w-full md:max-w-md">
              <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-stone-800 w-max shadow-sm mb-2">Curator Spotlight</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif italic text-white tracking-wide">The Automne Collection</h2>
              <p className="text-stone-200 mt-2 font-light">Ethereal layers curated by Elena V. Hand-delivered in 30 minutes.</p>
           </div>
        </div>

        {/* Small bento block 1 - Top right */}
        <div className="rounded-[2.5rem] bg-rose-50 overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 flex flex-col justify-between group h-[300px] md:h-auto hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all">
           <div className="bg-white p-4 rounded-3xl self-start shadow-sm shadow-rose-900/5 hover:-translate-y-1 transition-transform">
              <Play className="w-8 h-8 text-rose-500 fill-rose-100" />
           </div>
           
           <div className="flex flex-col gap-1 relative z-10">
              <span className="text-sm uppercase tracking-widest font-semibold text-rose-300">New Drops</span>
              <h3 className="text-2xl font-serif italic text-rose-950">Watch Stylists Edit</h3>
           </div>
        </div>

        {/* Small bento block 2 - Bottom right */}
        <div className="rounded-[2.5rem] bg-stone-100 overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.04)] group h-[300px] md:h-auto hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all">
           <img src="https://images.unsplash.com/photo-1434389678369-182cb2079040?q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000" />
           <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
           <div className="absolute inset-x-4 bottom-4 bg-white/90 backdrop-blur-md p-6 rounded-[2rem] flex items-center justify-between">
              <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">Discover</span>
                 <span className="text-lg font-serif italic text-stone-800">Vintage Knits</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center border border-stone-200 hover:bg-white transition-colors">
                 <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.1584 3.13508C6.35985 2.95662 6.668 2.97505 6.84646 3.1765L10.8465 7.6765C11.0097 7.86068 11.0097 8.13932 10.8465 8.3235L6.84646 12.8235C6.668 13.0249 6.35985 13.0434 6.1584 12.8649C5.95696 12.6865 5.93853 12.3783 6.11699 12.1769L9.771 8L6.11699 3.82313C5.93853 3.62168 5.95696 3.31353 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
              </button>
           </div>
        </div>

      </section>

      {/* Main Grid - Floating Bento logic */}
      <section className="w-full mt-12 bg-white rounded-[4rem] p-6 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
        
        {/* Soft Fluid Category Pills */}
        <div className="flex overflow-x-auto no-scrollbar gap-3 pb-12 items-center">
          {categories.map((cat, idx) => (
            <button 
              key={cat} 
              className={`px-6 py-3 text-xs tracking-widest uppercase transition-all whitespace-nowrap rounded-full shrink-0
                ${idx === 0 ? 'bg-rose-100 text-rose-900 font-semibold shadow-sm' : 'bg-transparent text-stone-500 hover:bg-stone-50 hover:text-stone-800'}`}
            >
              {cat}
            </button>
          ))}
          <div className="h-px bg-stone-100 flex-1 min-w-[100px] ml-4"></div>
          <button className="text-[10px] font-bold uppercase tracking-widest text-stone-400 border border-stone-200 rounded-full px-4 py-2 hover:bg-stone-50 shrink-0">
             Filter
          </button>
        </div>

        {/* The Float Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <ItemCard 
              key={item.id}
              item={item} 
              provider={providers.find(p => p.id === item.providerId)} 
            />
          ))}
        </div>

      </section>
      
    </div>
  );
}
