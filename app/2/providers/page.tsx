import { getProviders, getItemsByProvider } from "@/lib/data";
import ProviderCard from "@/components/designs/d2/provider-card";

export default function Design2ProvidersDirectory() {
  const providers = getProviders();

  return (
    <div className="px-6 md:px-12 w-full flex flex-col gap-12">
      
      {/* Header */}
      <h1 className="text-[10vw] leading-none font-bold tracking-tighter text-zinc-900 mb-8 -ml-2">
        Curators
      </h1>
      
      <div className="flex items-center gap-12 text-sm uppercase tracking-widest font-medium text-zinc-500 mb-8 border-b border-zinc-200 pb-12">
        <span className="text-zinc-900 border-b-2 border-zinc-900 pb-1">All Index</span>
        <button className="hover:text-zinc-900 transition-colors">Distance</button>
        <button className="hover:text-zinc-900 transition-colors">Influence</button>
      </div>

      {/* Extreme Minimal List */}
      <div className="flex flex-col">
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
