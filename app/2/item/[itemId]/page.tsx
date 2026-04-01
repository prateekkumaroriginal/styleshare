import { getItemById, getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import ItemCard from "@/components/designs/d2/item-card";

export default async function Design2ItemDetail(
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
    <div className="flex flex-col w-full">
      
      {/* Product Section - Full Bleed Split */}
      <div className="flex flex-col md:flex-row w-full min-h-[85vh]">
        
        {/* Left: Giant Image */}
        <div className="w-full md:w-[55%] bg-zinc-100 flex items-center justify-center p-0 md:p-12 relative">
          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover md:object-contain drop-shadow-2xl" />
          {!item.available && (
             <div className="absolute top-12 left-12 px-6 py-2 bg-red-600 text-white font-medium uppercase tracking-[0.2em] text-sm">
                Unavailable
             </div>
          )}
        </div>

        {/* Right: Sparse Details */}
        <div className="w-full md:w-[45%] flex flex-col px-8 md:px-24 py-16 md:py-32 bg-white">
          
          <div className="mb-20">
             <h3 className="text-sm font-semibold tracking-widest uppercase text-zinc-400 mb-6">{item.brand} — {item.category}</h3>
             <h1 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-none mb-10 text-zinc-900">{item.title}</h1>
             <p className="text-xl md:text-2xl font-light text-zinc-600 leading-relaxed mb-12">{item.description}</p>
             
             <div className="h-px bg-zinc-200 w-full mb-12"></div>
             
             <ul className="flex flex-col gap-6 text-lg">
                <li className="flex justify-between items-center text-zinc-500">
                   <span>Size</span>
                   <span className="font-medium text-zinc-900">{item.size}</span>
                </li>
                <li className="flex justify-between items-center text-zinc-500">
                   <span>Condition</span>
                   <span className="font-medium text-zinc-900">{item.condition}</span>
                </li>
                <li className="flex justify-between items-center text-zinc-500">
                   <span>Availability</span>
                   <span className="font-medium text-zinc-900">30-min Local Drop</span>
                </li>
             </ul>
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            {item.forRent && (
              <button 
                disabled={!item.available}
                className="w-full bg-emerald-800 text-white py-6 font-medium tracking-wide hover:bg-emerald-900 transition-colors disabled:opacity-50 text-xl"
              >
                Rent Archive • ₹{item.rentPricePerDay}/day
              </button>
            )}
            {item.forSale && (
              <button 
                disabled={!item.available}
                className="w-full border border-zinc-200 text-zinc-900 py-6 font-medium tracking-wide hover:bg-zinc-50 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-xl"
              >
                Purchase Outright — ₹{item.salePrice}
              </button>
            )}
          </div>
          
        </div>
      </div>

      {/* Provider Details - Very minimal */}
      {provider && (
        <section className="px-6 md:px-24 py-32 border-t border-zinc-200 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex items-center gap-8">
               <div className="w-20 h-20 bg-zinc-100 overflow-hidden rounded-full">
                  <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover grayscale" />
               </div>
               <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-400">Curator</span>
                  <Link href={`/${2}/provider/${provider.id}`} className="text-3xl font-semibold tracking-tighter text-zinc-900 hover:text-zinc-500 transition-colors">
                     {provider.name}
                  </Link>
                  <span className="text-sm font-medium text-zinc-500 mt-1">{provider.location} — {provider.distanceKm}km away</span>
               </div>
            </div>
            
            <Link href={`/${2}/provider/${provider.id}`} className="border-b border-zinc-900 pb-1 text-sm font-semibold tracking-widest uppercase hover:text-zinc-500 hover:border-zinc-500 transition-colors">
               Explore Collection
            </Link>
        </section>
      )}

      {/* Related Archive */}
      {otherItems.length > 0 && (
        <section className="px-6 md:px-24 pb-32">
          <h2 className="text-3xl font-semibold tracking-tighter text-zinc-900 mb-16">Also Cataloged</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-16">
            {otherItems.slice(0, 4).map(otherItem => (
              <ItemCard key={otherItem.id} item={otherItem} showProvider={false} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
