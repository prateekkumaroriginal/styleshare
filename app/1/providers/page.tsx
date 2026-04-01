import { getProviders, getItemsByProvider } from "@/lib/data";
import ProviderCard from "@/components/designs/d1/provider-card";

export default function Design1ProvidersDirectory() {
  const providers = getProviders();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border/50 pb-6">
        <div>
          <h1 className="font-serif text-4xl tracking-wide font-medium">Designers & Curators</h1>
          <p className="text-foreground/60 mt-2 font-medium">Discover local wardrobes within a 10km radius.</p>
        </div>
        
        {/* Mock Filters */}
        <div className="flex gap-4">
          <select className="bg-transparent border-b border-border text-sm font-medium py-1 px-2 focus:outline-none">
            <option>All Locations</option>
            <option>Koramangala</option>
            <option>Indiranagar</option>
          </select>
          <select className="bg-transparent border-b border-border text-sm font-medium py-1 px-2 focus:outline-none">
            <option>Sort: Nearest</option>
            <option>Top Rated</option>
            <option>Most Items</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-8">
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
