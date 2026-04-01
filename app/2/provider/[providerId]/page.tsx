import { getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import ItemCard from "@/components/designs/d2/item-card";

export default async function Design2ProviderProfile(
  props: {
    params: Promise<{ providerId: string }>;
  }
) {
  const params = await props.params;
  const provider = getProviderById(params.providerId);
  if (!provider) return notFound();

  const items = getItemsByProvider(provider.id);

  return (
    <div className="flex flex-col gap-32 px-6 md:px-12 w-full">
      
      {/* Profile Header Minimal */}
      <div className="flex flex-col gap-16 border-b border-zinc-200 pb-20">
        
        <h1 className="text-[8vw] md:text-[10vw] leading-none font-bold tracking-tighter text-zinc-900 -ml-2">
          {provider.name}.
        </h1>
        
        <div className="flex flex-col md:flex-row gap-16 md:gap-32 w-full">
          <div className="w-full md:w-1/3 aspect-[3/4] bg-zinc-100">
             <img src={provider.avatarUrl} className="w-full h-full object-cover grayscale" />
          </div>

          <div className="flex-1 flex flex-col gap-8 justify-center max-w-2xl">
            <h2 className="text-sm font-semibold tracking-widest uppercase text-zinc-400">Identity</h2>
            <p className="text-2xl md:text-4xl font-light text-zinc-900 leading-snug">
               Curating the definitive vintage and pre-loved collection. Operating out of <span className="font-semibold">{provider.location}</span>.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8 mt-4 border-t border-zinc-200">
               <div className="flex flex-col gap-1">
                 <span className="text-sm font-medium uppercase tracking-widest text-zinc-400">Score</span>
                 <span className="text-3xl font-semibold tracking-tighter">{provider.rating}</span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-sm font-medium uppercase tracking-widest text-zinc-400">Archive</span>
                 <span className="text-3xl font-semibold tracking-tighter">{items.length} Pieces</span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-sm font-medium uppercase tracking-widest text-zinc-400">Deliveries</span>
                 <span className="text-3xl font-semibold tracking-tighter">{provider.totalRentals}</span>
               </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button className="bg-zinc-900 text-white font-medium px-8 py-4 w-max hover:bg-zinc-800 transition-colors">Inquire</button>
            </div>
          </div>
        </div>
      </div>

      {/* Wardrobe Grid */}
      <section>
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-2xl font-semibold tracking-tighter text-zinc-900">Archive Index</h2>
          <span className="text-zinc-400 text-sm uppercase tracking-widest font-medium">01 - {items.length}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-24">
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
