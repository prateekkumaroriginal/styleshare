import Link from "next/link";
import { Provider, Item } from "@/lib/types";

interface ProviderCardProps {
  provider: Provider;
  items: Item[]; 
}

export default function ProviderCard({ provider, items }: ProviderCardProps) {
  return (
    <div className="group flex flex-col bg-white rounded-[3rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all duration-500">
      
      {/* Curator Header Blob */}
      <div className="flex flex-col bg-stone-50 rounded-[2.5rem] p-6 pb-8 h-full">
         
         <div className="flex justify-between items-start mb-6">
            <Link href={`/${5}/provider/${provider.id}`} className="w-24 h-24 shrink-0 bg-stone-200 overflow-hidden rounded-[2rem] shadow-sm transform group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-500">
               <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
            </Link>
            <div className="bg-white shadow-sm border border-stone-100 rounded-full px-4 py-1.5 flex gap-2 items-center text-[10px] font-bold uppercase tracking-widest text-stone-500">
               {provider.distanceKm}km <span className="w-1 h-1 bg-rose-400 rounded-full"></span> {provider.location}
            </div>
         </div>

         <div className="flex flex-col gap-2 flex-1 pt-2">
            <Link href={`/${5}/provider/${provider.id}`} className="text-3xl font-serif italic text-stone-800 hover:text-rose-900 transition-colors">
               {provider.name}
            </Link>
            
            <p className="text-sm font-light text-stone-500 leading-relaxed mb-6">
               Curating soft vintage layers, designer accessories, and minimalist silhouettes.
            </p>

            <div className="flex items-center gap-4 mt-auto">
               <div className="flex flex-col">
                 <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-1">Items</span>
                 <span className="text-lg text-stone-800">{items.length}</span>
               </div>
               <div className="w-px h-8 bg-stone-200"></div>
               <div className="flex flex-col">
                 <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-1">Rating</span>
                 <span className="text-lg text-stone-800">{provider.rating}</span>
               </div>
               <div className="w-px h-8 bg-stone-200 hidden sm:block"></div>
               <div className="flex flex-col hidden sm:flex">
                 <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-1">Status</span>
                 <span className="text-lg text-emerald-600 font-serif italic">Verified</span>
               </div>
            </div>
         </div>
      </div>

      {/* Floating Preview Gallery */}
      <div className="flex gap-4 p-4 mt-2 justify-center">
        {items.slice(0, 3).map((item, idx) => (
          <Link href={`/${5}/item/${item.id}`} key={item.id} className="w-full flex-1 aspect-[3/4] bg-stone-100 overflow-hidden rounded-3xl shadow-sm border border-stone-50 group-hover:-translate-y-2 transition-transform duration-500" style={{ transitionDelay: `${idx * 100}ms` }}>
             <img src={item.imageUrl} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
        ))}
      </div>
      
    </div>
  );
}
