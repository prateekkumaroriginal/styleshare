import { getStories, getProviders, getItems } from "@/lib/data";
import Stories from "@/components/stories";
import ItemCard from "@/components/designs/d3/item-card";
import { Category } from "@/lib/types";

export default function Design3Home() {
  const stories = getStories();
  const providers = getProviders();
  const items = getItems();

  const categories: Category[] = ["All", "Dresses", "Jackets", "Suits", "Ethnic", "Tops", "Bottoms", "Accessories"];

  // Colors for category pills
  const bgColors = ["bg-primary", "bg-blue-400", "bg-green-400", "bg-yellow-400", "bg-purple-400", "bg-orange-400", "bg-cyan-400"];

  return (
    <div className="flex flex-col gap-12 bg-white pb-20">
      
      {/* Hero Stories Section */}
      <section className="bg-orange-200 border-b-4 border-black pb-8 pt-8 shadow-[0_8px_0_0_#000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between px-4 mb-6">
            <h2 className="font-sans font-black uppercase text-3xl md:text-5xl text-black drop-shadow-[2px_2px_0_#fff]">
              🔥 Trending Today 🔥
            </h2>
          </div>
          <Stories 
            stories={stories} 
            providers={providers} 
            items={items}
            className="pl-4"
            avatarClassName="border-4 border-black rounded-2xl shadow-[4px_4px_0_0_#000]"
          />
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        
        <div className="mb-12">
          {/* Fun blocky tabs, no shadcn tabs */}
          <div className="flex flex-wrap gap-4 overflow-x-auto no-scrollbar pb-4 pt-4">
            {categories.map((cat, idx) => {
              const bg = bgColors[idx % bgColors.length];
              return (
                <button 
                  key={cat} 
                  className={`px-6 py-3 border-4 border-black text-black font-black uppercase text-lg rounded-2xl shadow-[4px_4px_0_0_#000] hover:translate-y-1 hover:shadow-none transition-all ${idx === 0 ? bg : 'bg-white'}`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Masonry-style Grid with columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {items.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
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
