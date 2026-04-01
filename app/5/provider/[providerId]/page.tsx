import { getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import ItemCard from "@/components/designs/d5/item-card";

export default async function Design5ProviderProfile(
  props: {
    params: Promise<{ providerId: string }>;
  }
) {
  const params = await props.params;
  const provider = getProviderById(params.providerId);
  if (!provider) return notFound();

  const items = getItemsByProvider(provider.id);

  return (
    <div className="flex flex-col w-full pb-32">
      
      {/* Profile Soft Layout */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 w-full pt-8">
        
        {/* Editorial Photo */}
        <div className="w-full lg:w-1/3 aspect-[3/4] bg-stone-100 rounded-[3rem] overflow-hidden shadow-[0_20px_40px_rgb(0,0,0,0.06)] relative border-8 border-white group">
           <img src={provider.avatarUrl} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-60"></div>
           <div className="absolute bottom-8 left-0 right-0 text-center">
              <span className="text-white font-serif italic text-3xl drop-shadow-lg">{provider.name}</span>
           </div>
        </div>

        {/* Floating Bio Bento */}
        <div className="flex-1 flex flex-col gap-6 w-full py-4 lg:py-16">
          
          <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col gap-6 relative overflow-hidden">
             
             {/* Decorative soft blob */}
             <div className="absolute -top-32 -right-32 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-60"></div>
             
             <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-stone-400 relative z-10">
                <span>Location Profile</span>
                <span className="text-stone-300">•</span>
                <span className="text-rose-400">{provider.distanceKm}km DROP RADIUS</span>
             </div>

             <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-stone-800 leading-tight relative z-10">
                "{provider.location} native curating timeless staples with an emphasis on structure and silhouette."
             </h1>
             
             <div className="flex items-center gap-4 mt-8 relative z-10">
               <button className="bg-stone-800 text-white font-medium text-sm tracking-wide px-8 py-4 rounded-full shadow-lg shadow-stone-800/20 hover:bg-rose-900 transition-colors">
                  Inquire Now
               </button>
               <button className="bg-stone-50 text-stone-600 border border-stone-100 font-medium text-sm tracking-wide px-8 py-4 rounded-full shadow-sm hover:bg-white hover:text-stone-900 transition-colors">
                  View Credentials
               </button>
             </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
             <div className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Score</span>
                <span className="text-4xl font-serif italic text-stone-800">{provider.rating}</span>
             </div>
             <div className="bg-rose-50 p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-center justify-center gap-2 text-center border border-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400">Archive Size</span>
                <span className="text-4xl font-serif italic text-stone-800">{items.length}</span>
             </div>
             <div className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Fulfilled</span>
                <span className="text-4xl font-serif italic text-stone-800">{provider.totalRentals}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Collection Float */}
      <section className="mt-24">
        <div className="flex items-end justify-between mb-12 border-b border-stone-200 pb-8">
           <div>
              <h2 className="text-4xl font-light text-stone-800">The Collection</h2>
              <p className="text-lg font-serif italic text-stone-500 mt-2">Ready for immediate local drop-off.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map(item => (
            <ItemCard 
              key={item.id} 
              item={item} 
              showProvider={false} 
            />
          ))}
        </div>
      </section>

    </div>
  );
}
