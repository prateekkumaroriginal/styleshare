import { getProviders, getItemsByProvider } from "@/lib/data";
import ProviderCard from "@/components/designs/d4/provider-card";

export default function Design4ProvidersDirectory() {
  const providers = getProviders();

  return (
    <div className="max-w-5xl mx-auto px-6 w-full flex flex-col gap-6 my-12 hidden-scrollbar min-h-screen">
      
      {/* HUD Header */}
      <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter text-zinc-100 flex items-center gap-4 border-b border-zinc-800 pb-8">
        <div className="w-1.5 h-8 bg-indigo-500 hidden md:block"></div>
        Curator Entities
        <span className="text-[10px] bg-zinc-900 border border-zinc-700 px-3 py-1 text-indigo-400 tracking-widest translate-y-1">ACTV: {providers.length}</span>
      </h1>
      
      <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-4 bg-zinc-900/50 p-2 border border-zinc-800">
        <span className="text-zinc-300 bg-zinc-950 px-2 border border-zinc-700">Sort: Proxy_Dist</span>
        <button className="hover:text-indigo-400 transition-colors">Vol_High</button>
        <button className="hover:text-indigo-400 transition-colors">Rep_Rate</button>
      </div>

      {/* Terminal Grid */}
      <div className="grid md:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 p-px">
        {providers.map(provider => (
          <div key={provider.id} className="bg-zinc-950">
            <ProviderCard 
              provider={provider} 
              items={getItemsByProvider(provider.id)} 
            />
          </div>
        ))}
      </div>

    </div>
  );
}
