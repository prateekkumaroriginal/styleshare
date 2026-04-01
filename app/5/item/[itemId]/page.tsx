import { getItemById, getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import ItemCard from "@/components/designs/d5/item-card";

export default async function Design5ItemDetail(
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
    <div className="flex flex-col w-full pb-32">
      
      {/* Product Section - Soft Split Bento */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative w-full pt-6">
        
        {/* Left: Giant Image Bento */}
        <div className="w-full lg:w-[60%] flex flex-col gap-6">
          <div className="w-full bg-stone-100 rounded-[3rem] overflow-hidden p-8 flex items-center justify-center relative shadow-[0_8px_30px_rgb(0,0,0,0.02)] min-h-[60vh] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all duration-700 group">
             <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
             <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-700"></div>
             
             {!item.available && (
                <div className="absolute inset-0 bg-white/40 backdrop-blur-md flex items-center justify-center z-20">
                   <div className="bg-white/80 px-8 py-3 rounded-full text-stone-800 font-medium tracking-widest uppercase shadow-xl shadow-stone-900/5">
                      No Longer Available
                   </div>
                </div>
             )}
          </div>
        </div>

        {/* Right: Soft Details Bento */}
        <div className="w-full lg:w-[40%] flex flex-col gap-6">
          
          <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col gap-8 flex-1">
             <div className="flex flex-col gap-3">
               <div className="flex items-center gap-3">
                 <span className="bg-stone-50 border border-stone-100 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-stone-500 shadow-sm">{item.brand}</span>
                 <span className="text-stone-300">•</span>
                 <span className="bg-rose-50 border border-white px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-rose-400 shadow-sm">{item.category}</span>
               </div>
               
               <h1 className="text-4xl lg:text-5xl font-serif italic text-stone-800 leading-tight mt-2">{item.title}</h1>
             </div>

             <div className="w-full h-px bg-stone-100"></div>

             <p className="text-stone-500 font-light leading-relaxed text-lg">
               {item.description}
             </p>

             <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-stone-50 rounded-3xl p-6 text-center shadow-inner border border-stone-100">
                   <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Tagged Size</span>
                   <p className="text-2xl font-serif italic text-stone-800 mt-1">{item.size}</p>
                </div>
                <div className="bg-stone-50 rounded-3xl p-6 text-center shadow-inner border border-stone-100">
                   <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Condition</span>
                   <p className="text-2xl font-serif text-stone-800 mt-1">{item.condition}</p>
                </div>
             </div>
          </div>

          {/* Pricing Action Bento */}
          <div className="bg-rose-50 border border-white p-4 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col gap-4">
            {item.forRent && (
              <button 
                disabled={!item.available}
                className="w-full bg-white text-stone-800 rounded-[2rem] py-6 shadow-sm hover:shadow-md transition-all disabled:opacity-50 hover:-translate-y-1 flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Borrow Standard</span>
                <span className="text-2xl font-light text-stone-800 tracking-tight leading-none">₹{item.rentPricePerDay}<span className="text-sm font-medium text-stone-400">/day</span></span>
              </button>
            )}
            {item.forSale && (
              <button 
                disabled={!item.available}
                className="w-full bg-stone-800 text-white rounded-[2rem] py-6 shadow-xl shadow-stone-800/10 hover:shadow-stone-800/20 transition-all disabled:opacity-50 hover:-translate-y-1 flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Purchase Permanent</span>
                <span className="text-2xl font-light tracking-tight leading-none">₹{item.salePrice}</span>
              </button>
            )}
            
            <p className="text-[10px] font-bold tracking-widest uppercase text-rose-400 text-center mt-2 px-6">Available for immediate drop within 30m</p>
          </div>

        </div>
      </div>

      {/* Elegant Curator Block */}
      {provider && (
        <section className="mt-8 bg-white p-12 lg:p-16 rounded-[4rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col md:flex-row items-center justify-between gap-12 group hover:shadow-[0_20px_40px_rgb(0,0,0,0.05)] transition-all duration-700 cursor-pointer">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
               <div className="w-24 h-24 bg-stone-100 overflow-hidden rounded-[2rem] shadow-sm transform group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-500">
                  <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
               </div>
               <div className="flex flex-col gap-2 mt-1">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-stone-400">Sourced & Managed By</span>
                  <Link href={`/${5}/provider/${provider.id}`} className="text-3xl lg:text-4xl font-serif italic text-stone-800 hover:text-rose-900 transition-colors">
                     {provider.name}
                  </Link>
                  <span className="text-sm font-medium text-stone-500 mt-2 bg-stone-50 px-4 py-1.5 rounded-full w-max mx-auto md:mx-0 shadow-sm border border-stone-100">{provider.location} • Drops {provider.distanceKm}km Out</span>
               </div>
            </div>
            
            <Link href={`/${5}/provider/${provider.id}`} className="hidden md:flex text-sm font-medium tracking-wide text-stone-500 bg-white border border-stone-200 px-8 py-4 rounded-full shadow-sm hover:shadow-md hover:bg-stone-50 hover:-translate-y-1 transition-all">
               View Full Archive
            </Link>
        </section>
      )}

      {/* Soft Ethereal Related Items */}
      {otherItems.length > 0 && (
        <section className="mt-32 w-full pt-16 border-t border-stone-200">
          <div className="flex flex-col items-center justify-center mb-16 px-4">
             <span className="w-12 h-px bg-stone-300 mb-6"></span>
             <h2 className="text-4xl font-light text-stone-800 text-center">More from the Closet</h2>
             <span className="w-12 h-px bg-stone-300 mt-6 md:hidden"></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {otherItems.slice(0, 4).map(otherItem => (
              <ItemCard key={otherItem.id} item={otherItem} showProvider={false} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
