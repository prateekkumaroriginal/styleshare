import { getProviders, getItemsByProvider } from "@/lib/data";
import ProviderCard from "@/components/designs/d3/provider-card";

export default function Design3ProvidersDirectory() {
  const providers = getProviders();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-12 bg-white min-h-[calc(100vh-80px)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-yellow-300 border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0_0_#000]">
        <div>
          <h1 className="font-sans font-black text-4xl md:text-6xl tracking-tighter uppercase text-black drop-shadow-[2px_2px_0_#fff]">
            THE CREATORS ⚡
          </h1>
          <p className="text-black font-bold mt-2 text-xl max-w-lg">
            Discover the most hype local wardrobes within a 10km drop radius. 📦
          </p>
        </div>
        
        {/* Mock Filters - Brutalist */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto mt-6 md:mt-0">
          <select className="bg-white border-4 border-black font-black uppercase py-3 px-4 rounded-xl shadow-[4px_4px_0_0_#000] focus:outline-none hover:bg-blue-200 transition-colors">
            <option>All Locations 🗺️</option>
            <option>Koramangala 📍</option>
            <option>Indiranagar 📍</option>
          </select>
          <select className="bg-white border-4 border-black font-black uppercase py-3 px-4 rounded-xl shadow-[4px_4px_0_0_#000] focus:outline-none hover:bg-pink-200 transition-colors">
            <option>Sort: MVP First 🏆</option>
            <option>Top Rated 🌟</option>
            <option>Most Items 📦</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid lg:grid-cols-2 gap-10">
        {providers.map(provider => (
          <ProviderCard 
            key={provider.id} 
            provider={provider} 
            items={getItemsByProvider(provider.id)} 
          />
        ))}
      </div>

    </div>
  );
}
