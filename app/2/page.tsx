import { getStories, getProviders, getItems } from "@/lib/data";
import ItemCard from "@/components/designs/d2/item-card";
import { Category } from "@/lib/types";

export default function Design2Home() {
  const stories = getStories();
  const providers = getProviders();
  const items = getItems();

  const categories: Category[] = ["All", "Dresses", "Jackets", "Suits", "Ethnic", "Tops", "Bottoms", "Accessories"];

  return (
    <div className="flex flex-col gap-32">
      
      {/* Hero Stories Section - Reimagined as a minimal list instead of circular avatars */}
      <section className="px-6 md:px-12">
        <h1 className="text-[12vw] leading-none font-bold tracking-tighter text-zinc-900 mb-12 -ml-2">
          New Arrivals
        </h1>
        <div className="flex flex-col gap-6 w-full max-w-4xl">
          <p className="text-xl md:text-3xl font-light text-zinc-500 max-w-2xl leading-normal">
            A curated selection of the season's most sought-after pieces. Available for immediate dispatch.
          </p>
          <div className="flex flex-wrap gap-4 pt-6">
             <button className="px-8 py-4 bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors">
               Explore Collection
             </button>
             <button className="px-8 py-4 bg-transparent border border-zinc-200 text-zinc-900 font-medium hover:bg-zinc-50 transition-colors">
               View Curators
             </button>
          </div>
        </div>
      </section>

      {/* Main Grid - Asymmetrical feeling */}
      <section className="px-6 md:px-12 w-full">
        
        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap gap-x-12 gap-y-4 border-t border-zinc-200 pt-8 pb-16">
          {categories.map((cat, idx) => (
            <button 
              key={cat} 
              className={`text-sm tracking-widest uppercase transition-opacity ${idx === 0 ? 'text-zinc-900 font-bold' : 'text-zinc-400 hover:text-zinc-700 font-medium'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-24">
          {items.map((item, idx) => (
             // Stagger items visually to break the basic row grid
            <div key={item.id} className={idx % 2 === 0 ? "lg:mt-0" : "lg:mt-20"}>
              <ItemCard 
                item={item} 
                provider={providers.find(p => p.id === item.providerId)} 
              />
            </div>
          ))}
        </div>

      </section>
      
    </div>
  );
}
