import { getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import ItemCard from "@/components/designs/d4/item-card";

export default async function Design4ProviderProfile(
  props: {
    params: Promise<{ providerId: string }>;
  }
) {
  const params = await props.params;
  const provider = getProviderById(params.providerId);
  if (!provider) return notFound();

  const items = getItemsByProvider(provider.id);

  return (
    <div className="flex flex-col max-w-7xl mx-auto px-6 py-12 gap-12 w-full min-h-screen">
      
      {/* Profile Datacard */}
      <div className="flex flex-col border border-zinc-800 bg-zinc-900/40 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
        
        {/* Banner */}
        <div className="w-full h-24 md:h-32 bg-zinc-950 border-b border-zinc-800 relative overflow-hidden flex items-end p-4">
           {/* Scanline overlay */}
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-40"></div>
           <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-700 bg-zinc-900 px-2 py-1 z-10">ENTITY DETECTED // ID: {provider.id}</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 w-full p-8 -mt-16 md:-mt-12 items-center md:items-start relative z-10">
          
          <div className="w-32 h-32 md:w-48 md:h-48 bg-zinc-800 border-2 border-zinc-950 p-2 shrink-0">
             <div className="w-full h-full bg-zinc-900 relative overflow-hidden">
                <img src={provider.avatarUrl} className="w-full h-full object-cover grayscale opacity-80" />
                <div className="absolute inset-0 bg-indigo-500 mix-blend-overlay opacity-20"></div>
             </div>
          </div>

          <div className="flex-1 flex flex-col gap-4 text-center md:text-left mt-0 md:mt-12 w-full">
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-zinc-100">
               {provider.name}
            </h1>
            
            <p className="text-sm font-medium tracking-wide text-zinc-400 bg-zinc-950 border border-zinc-800 p-4 font-mono leading-relaxed">
               System bio logic: "Curating the definitive streetwear collection within <span className="text-zinc-100">{provider.location}</span> grid coordinates."
            </p>
            
            <div className="flex items-center gap-4 bg-zinc-950 border border-zinc-800 p-2 mt-2 w-max mx-auto md:mx-0">
              <button className="bg-indigo-600 text-white font-bold text-xs uppercase tracking-widest px-6 py-2 hover:bg-indigo-500 transition-colors">Interface</button>
              <button className="bg-zinc-900 text-zinc-300 border border-zinc-700 font-bold text-xs uppercase tracking-widest px-6 py-2 hover:bg-zinc-800 transition-colors">Query Log</button>
            </div>
          </div>

          <div className="w-full md:w-64 grid grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 mt-0 md:mt-12 shrink-0">
             <div className="bg-zinc-950 p-4 flex flex-col gap-1 items-center justify-center text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Rep</span>
                <span className="text-2xl font-bold text-zinc-100">{provider.rating}</span>
             </div>
             <div className="bg-zinc-950 p-4 flex flex-col gap-1 items-center justify-center text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Payloads</span>
                <span className="text-2xl font-bold text-indigo-400">{items.length}</span>
             </div>
             <div className="bg-zinc-950 p-4 flex flex-col gap-1 items-center justify-center text-center col-span-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Executions</span>
                <span className="text-xl font-bold text-zinc-300">{provider.totalRentals} CMPL</span>
             </div>
          </div>
        </div>
      </div>

      {/* Database Grid */}
      <section className="flex flex-col">
        <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-2">
          <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-100 flex gap-2 items-center">
             <Crosshair className="w-5 h-5 text-zinc-500" />
             Active Payloads
          </h2>
          <span className="text-indigo-400 text-[10px] uppercase font-bold bg-indigo-900/30 px-2 py-1 border border-indigo-500/20">LIVE DB</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 p-px shadow-xl shadow-black">
          {items.map((item, idx) => (
            <div key={item.id} className="bg-zinc-950">
               <ItemCard item={item} showProvider={false} className="border-none h-full" />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

// Inline icon since lucide might not be imported top
function Crosshair({ className = "" }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/></svg>
  );
}
