import Link from "next/link";
import { Provider, Item } from "@/lib/types";

interface ProviderCardProps {
  provider: Provider;
  items: Item[]; 
}

export default function ProviderCard({ provider, items }: ProviderCardProps) {
  return (
    <div className="group flex flex-col bg-zinc-950 border border-zinc-800 hover:border-indigo-500 transition-colors">
      
      {/* Spec Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800 bg-zinc-900 text-[10px] text-zinc-500 tracking-widest uppercase font-bold">
         <span>Entity: {provider.id}</span>
         {provider.verified ? (
           <span className="text-emerald-500">AUTH. CONFIRMED</span>
         ) : (
           <span className="text-yellow-600">UNVERIFIED</span>
         )}
      </div>

      <div className="flex p-6 gap-6 items-start">
        {/* Avatar Terminal */}
        <div className="w-24 h-24 shrink-0 bg-zinc-900 border border-zinc-700 p-1 relative">
          <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300" />
          <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30 mix-blend-overlay"></div>
          
          <div className="absolute top-0 right-0 w-2 h-2 bg-zinc-950"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-zinc-950"></div>
        </div>

        {/* Data Stream */}
        <div className="flex flex-col flex-1 w-full gap-3">
          <Link href={`/${4}/provider/${provider.id}`} className="text-xl md:text-2xl font-bold uppercase tracking-tighter text-zinc-100 group-hover:text-indigo-400 transition-colors">
            {provider.name}
          </Link>
          
          <div className="grid grid-cols-2 gap-4 text-xs font-bold uppercase tracking-widest text-zinc-500 mt-2">
             <div className="flex flex-col gap-1">
               <span className="text-[10px] text-zinc-600 border-b border-zinc-800 pb-1 mb-1">Sector</span>
               <span className="text-zinc-300">{provider.location}</span>
             </div>
             <div className="flex flex-col gap-1">
               <span className="text-[10px] text-zinc-600 border-b border-zinc-800 pb-1 mb-1">Proximity</span>
               <span className="text-indigo-400">{provider.distanceKm}KM DETECTED</span>
             </div>
             <div className="flex flex-col gap-1">
               <span className="text-[10px] text-zinc-600 border-b border-zinc-800 pb-1 mb-1">Reputation</span>
               <span className="text-zinc-300">{provider.rating} / 5.0</span>
             </div>
             <div className="flex flex-col gap-1">
               <span className="text-[10px] text-zinc-600 border-b border-zinc-800 pb-1 mb-1">Volume</span>
               <span className="text-zinc-300">{items.length} ACTIVE // {provider.totalRentals} CMPL</span>
             </div>
          </div>
        </div>
      </div>

      {/* Database Snippet */}
      <div className="px-6 pb-6 pt-2 w-full">
         <div className="border border-zinc-800 bg-zinc-900/50 p-2 flex gap-2 overflow-hidden items-center group-hover:border-indigo-500/50 transition-colors">
           <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-2 whitespace-nowrap">Extract:</span>
           {items.length === 0 ? (
             <span className="text-xs text-zinc-500 w-full italic">No payload available.</span>
           ) : (
             <div className="flex gap-2 overflow-x-auto no-scrollbar mask-gradient-right">
                {items.slice(0, 4).map(item => (
                  <Link href={`/${4}/item/${item.id}`} key={item.id} className="w-12 h-16 bg-zinc-800 shrink-0 border border-zinc-700 hover:border-indigo-400 transition-colors">
                    <img src={item.imageUrl} className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100" />
                  </Link>
                ))}
             </div>
           )}
         </div>
      </div>
      
    </div>
  );
}
