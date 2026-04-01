import { getItemById, getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import ItemCard from "@/components/designs/d4/item-card";

export default async function Design4ItemDetail(
  props: {
    params: Promise<{ itemId: string }>;
  }
) {
  const params = await props.params;
  const item = getItemById(params.itemId);
  if (!item) return notFound();

  const provider = getProviderById(item.providerId);
  const otherItems = getItemsByProvider(item.providerId).filter(i => i.id !== item.id);

  return (
    <div className="flex flex-col max-w-7xl mx-auto px-6 py-12 gap-12 w-full">
      
      {/* Spec DB Extractor Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4 text-[10px] font-bold tracking-widest uppercase text-zinc-500 w-full mb-8">
         <span className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-indigo-500 animate-pulse"></div> Active Matrix Log
         </span>
         <span>Hash: {item.id}</span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-px md:bg-zinc-800 md:border md:border-zinc-800 -mt-12">
        
        {/* Visual Scanner */}
        <div className="bg-zinc-950 flex flex-col items-center justify-center p-0 lg:col-span-2 relative group overflow-hidden border border-zinc-800 md:border-none min-h-[60vh]">
          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 mix-blend-luminosity" />
          
          <div className="absolute inset-0 border-[6px] border-zinc-900 pointer-events-none z-20"></div>
          {/* Target Reticle visual */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-indigo-500/20 rounded-full flex items-center justify-center pointer-events-none opacity-50 z-20">
             <div className="w-2 h-2 bg-indigo-500/50 absolute top-0 -mt-1"></div>
             <div className="w-2 h-2 bg-indigo-500/50 absolute bottom-0 -mb-1"></div>
             <div className="w-2 h-2 bg-indigo-500/50 absolute left-0 -ml-1"></div>
             <div className="w-2 h-2 bg-indigo-500/50 absolute right-0 -mr-1"></div>
             <div className="w-[1px] h-full bg-indigo-500/10 absolute"></div>
             <div className="h-[1px] w-full bg-indigo-500/10 absolute"></div>
          </div>
          
          <div className="absolute bottom-4 left-4 bg-zinc-950 border border-zinc-800 p-2 opacity-80 z-30 flex flex-col gap-1 text-[10px] uppercase font-bold tracking-widest text-zinc-400">
             <span>SYS_SCAN // 100% Match</span>
             <span className="text-zinc-600">X: 204.1 Y: 50.8</span>
          </div>

          {!item.available && (
             <div className="absolute inset-x-0 bottom-0 bg-red-600/90 text-zinc-50 font-bold uppercase tracking-widest text-lg p-3 text-center z-30 backdrop-blur-sm">
                Unavailable // Offline
             </div>
          )}
        </div>

        {/* Console Details Sidebar */}
        <div className="bg-zinc-950 border border-zinc-800 md:border-none flex flex-col md:border-l md:border-zinc-800">
          
          <div className="flex flex-col gap-2 p-6 border-b border-zinc-800 bg-zinc-900/40">
            <div className="flex gap-2">
               <span className="bg-zinc-800 text-zinc-300 text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest">{item.brand}</span>
               <span className="bg-zinc-900 border border-zinc-800 text-zinc-500 text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest">{item.category}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-zinc-100">{item.title}</h1>
            <p className="text-sm font-medium tracking-wide text-zinc-400 mt-4 leading-relaxed line-clamp-4">
              {item.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-px bg-zinc-800 border-b border-zinc-800">
             <div className="bg-zinc-950 p-4 flex flex-col gap-1 text-center">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">Spec Size</span>
                <span className="text-lg font-bold text-zinc-100">{item.size}</span>
             </div>
             <div className="bg-zinc-950 p-4 flex flex-col gap-1 text-center">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">Integrity</span>
                <span className="text-lg font-bold text-zinc-300">{item.condition}</span>
             </div>
          </div>

          <div className="flex flex-col gap-px bg-zinc-800 border-b border-zinc-800">
            {item.forRent && (
              <div className="bg-zinc-950 p-6 flex flex-col gap-4">
                 <div className="flex justify-between items-center w-full">
                   <span className="text-xs font-bold tracking-widest uppercase text-indigo-400">Time-share</span>
                   <span className="text-2xl font-bold text-zinc-100">₹{item.rentPricePerDay}<span className="text-xs text-zinc-500">/DAY</span></span>
                 </div>
                 <button disabled={!item.available} className="w-full bg-indigo-600 text-white font-bold uppercase tracking-widest text-xs py-4 hover:bg-indigo-500 transition-colors disabled:opacity-50">Initiate Lease</button>
              </div>
            )}
            
            {item.forSale && (
              <div className="bg-zinc-950 p-6 flex flex-col gap-4">
                 <div className="flex justify-between items-center w-full">
                   <span className="text-xs font-bold tracking-widest uppercase text-zinc-400">Complete Acquisition</span>
                   <span className="text-xl font-bold text-zinc-100">₹{item.salePrice}</span>
                 </div>
                 <button disabled={!item.available} className="w-full bg-zinc-200 text-zinc-900 border border-zinc-600 font-bold uppercase tracking-widest text-xs py-4 hover:bg-white transition-colors disabled:opacity-50 relative overflow-hidden group">
                   <span className="relative z-10 block">Authorize Purchase</span>
                   <div className="absolute inset-0 w-full h-full bg-zinc-300 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"></div>
                 </button>
              </div>
            )}
          </div>

          <div className="p-6 bg-zinc-900/20 border-b border-zinc-800 flex items-center gap-4">
             <div className="w-12 h-12 bg-zinc-800 border border-zinc-700 shrink-0 relative overflow-hidden">
                <img src={provider?.avatarUrl} className="w-full h-full object-cover grayscale opacity-70" />
             </div>
             <div className="flex flex-col w-full">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Node Operator</span>
                <Link href={`/${4}/provider/${provider?.id}`} className="text-sm font-bold uppercase text-zinc-100 hover:text-indigo-400 transition-colors">{provider?.name}</Link>
             </div>
             <button className="bg-zinc-800 text-zinc-400 font-bold uppercase tracking-widest text-[10px] px-4 py-2 hover:bg-zinc-700 hover:text-zinc-100 border border-zinc-700">Ping</button>
          </div>

        </div>

      </div>

    </div>
  );
}
