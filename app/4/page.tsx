import { getStories, getProviders, getItems } from "@/lib/data";
import ItemCard from "@/components/designs/d4/item-card";
import { Category } from "@/lib/types";

export default function Design4Home() {
  const stories = getStories();
  const providers = getProviders();
  const items = getItems();

  const categories: Category[] = ["All", "Jackets", "Tops", "Bottoms", "Accessories"];

  return (
    <div className="flex flex-col gap-0">
      
      {/* Hero Stories Section - Reimagined as a radar UI */}
      <section className="border-b border-zinc-800 bg-zinc-950 py-12 md:py-16 relative overflow-hidden">
        {/* Radar effect bg */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-zinc-800/50 rounded-full flex items-center justify-center opacity-30 select-none pointer-events-none">
           <div className="w-[600px] h-[600px] border border-zinc-800/50 rounded-full flex items-center justify-center">
              <div className="w-[400px] h-[400px] border border-zinc-800/50 rounded-full"></div>
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 relative z-10">
          <div className="flex items-end justify-between uppercase tracking-widest text-[10px] text-zinc-500 mb-6">
             <span className="flex gap-2 items-center"><div className="w-2 h-2 bg-indigo-500 animate-pulse"></div> Active Radar</span>
             <span>Found: {stories.length} Signals</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-zinc-100 mt-2 mb-10 w-full border-l-4 border-indigo-500 pl-4 bg-gradient-to-r from-indigo-500/10 to-transparent py-2">
            Local Drop_Zone
          </h1>

          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 pt-4 w-full">
             {stories.map((story) => {
               const provider = providers.find(p => p.id === story.providerId)!;
               return (
                 <div key={story.id} className="relative w-32 h-32 md:w-48 md:h-48 shrink-0 bg-zinc-900 border border-zinc-800 p-1 group cursor-crosshair">
                   <div className="w-full h-full relative overflow-hidden bg-zinc-800">
                     <img src={story.thumbnailUrl} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 object-top" />
                     <div className="absolute inset-0 border border-indigo-500/0 group-hover:border-indigo-500/100 z-10 transition-colors"></div>
                   </div>
                   <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-zinc-950 border border-zinc-800 px-3 py-1 text-[10px] uppercase font-bold text-zinc-300 w-max truncate shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                     {provider.name.split(' ')[0]}
                   </div>
                 </div>
               )
             })}
          </div>
        </div>
      </section>

      {/* Main Grid - Terminal style horizontal rails */}
      <section className="bg-zinc-900 border-b border-zinc-800">
        
        {/* Terminal Category Tabs */}
        <div className="flex border-b border-zinc-800 overflow-x-auto no-scrollbar bg-zinc-950">
          {categories.map((cat, idx) => (
            <button 
              key={cat} 
              className={`px-8 py-4 text-xs tracking-widest uppercase border-r border-zinc-800 transition-colors whitespace-nowrap shrink-0 ${idx === 0 ? 'bg-indigo-600/10 text-indigo-400 font-bold border-b-2 border-b-indigo-500' : 'text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300'}`}
            >
              [ {cat} ]
            </button>
          ))}
        </div>

        {/* Sneaker-drop horizontal rails */}
        <div className="flex flex-col">
           {/* Section 1 */}
           <div className="flex flex-col py-10 px-6 max-w-7xl mx-auto w-full border-b border-zinc-800">
             <div className="flex items-center justify-between uppercase tracking-widest text-[10px] mb-8 w-full border-b border-zinc-800/50 pb-2">
                <span className="text-zinc-300 font-bold">Latest Acquisition // {new Date().toLocaleDateString()}</span>
                <span className="text-zinc-600 cursor-pointer hover:text-zinc-300">View All_</span>
             </div>
             
             <div className="flex overflow-x-auto gap-6 no-scrollbar pb-6 pr-6 -mr-6 pl-1">
                {items.map((item) => (
                    <div key={item.id} className="w-64 md:w-80 shrink-0 shadow-lg shadow-black/50">
                      <ItemCard 
                        item={item} 
                        provider={providers.find(p => p.id === item.providerId)} 
                      />
                    </div>
                ))}
             </div>
           </div>

           {/* Section 2 */}
           <div className="flex flex-col py-10 px-6 max-w-7xl mx-auto w-full pb-32">
             <div className="flex items-center justify-between uppercase tracking-widest text-[10px] mb-8 w-full border-b border-zinc-800/50 pb-2">
                <span className="text-indigo-400 font-bold flex gap-2"><div className="w-1.5 h-1.5 bg-indigo-500 animate-pulse mt-1"></div> Trending Locales</span>
                <span className="text-zinc-600 cursor-pointer hover:text-zinc-300">Run Query_</span>
             </div>
             
             <div className="flex overflow-x-auto gap-6 no-scrollbar pb-6 pr-6 -mr-6 pl-1">
                {/* Reversing list to simulate different category */}
                {[...items].reverse().map((item) => (
                    <div key={item.id} className="w-64 md:w-80 shrink-0 shadow-lg shadow-black/50">
                      <ItemCard 
                        item={item} 
                        provider={providers.find(p => p.id === item.providerId)} 
                      />
                    </div>
                ))}
             </div>
           </div>

        </div>

      </section>
      
    </div>
  );
}
