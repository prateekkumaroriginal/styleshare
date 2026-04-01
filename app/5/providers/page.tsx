import { getProviders, getItemsByProvider } from "@/lib/data";
import ProviderCard from "@/components/designs/d5/provider-card";

export default function Design5ProvidersDirectory() {
  const providers = getProviders();

  return (
    <div className="w-full flex flex-col gap-12 pb-32">
      
      {/* Soft Ethereal Header */}
      <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 pt-8">
         <div className="text-center md:text-left">
           <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-stone-800 tracking-tight leading-tight">
             Our Curators,
           </h1>
           <p className="text-xl md:text-2xl font-serif italic text-stone-500 mt-2">
             The minds behind the archives. Local delivery under 30 minutes.
           </p>
         </div>
         
         {/* Elegant Pill filters */}
         <div className="flex bg-white rounded-full p-2 shadow-sm border border-stone-100">
           <button className="px-6 py-2 rounded-full bg-stone-50 text-xs font-semibold uppercase tracking-widest text-stone-800 shadow-sm border border-stone-100">All</button>
           <button className="px-6 py-2 rounded-full bg-transparent text-xs font-semibold uppercase tracking-widest text-stone-400 hover:text-stone-800 hover:bg-stone-50/50 transition-colors">Distance</button>
           <button className="px-6 py-2 rounded-full bg-transparent text-xs font-semibold uppercase tracking-widest text-stone-400 hover:text-stone-800 hover:bg-stone-50/50 transition-colors">Rating</button>
         </div>
      </div>

      {/* Cloud-like Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
