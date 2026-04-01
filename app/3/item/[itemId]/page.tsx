import { getItemById, getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import ItemCard from "@/components/designs/d3/item-card";
import { Zap, Clock, ShieldCheck, MapPin } from "lucide-react";

export default async function Design3ItemDetail(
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
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white min-h-[calc(100vh-80px)]">
      
      {/* Product Section - Brutalist Split Layout */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
        
        {/* Left: Huge images (Scrollable if multiple) */}
        <div className="w-full lg:w-3/5 flex flex-col gap-8">
          
          {/* Main Image Block */}
          <div className="w-full aspect-square md:aspect-[4/5] bg-pink-100 border-8 border-black shadow-[8px_8px_0_0_#000] rounded-3xl overflow-hidden relative group">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-6 left-6 z-10 px-4 py-2 text-xl font-black tracking-widest uppercase bg-yellow-400 text-black border-4 border-black shadow-[4px_4px_0_0_#000] rotate-2">
              {item.status}
            </div>
            {!item.available && (
               <div className="absolute inset-x-0 bottom-0 bg-red-600 text-white text-center py-4 border-t-8 border-black font-black uppercase tracking-widest text-2xl">
                  SOLD OUT / RENTED 🚨
               </div>
            )}
          </div>

          {/* Details below image area */}
          <div className="border-4 border-black p-8 rounded-3xl shadow-[4px_4px_0_0_#000] bg-cyan-100">
            <h2 className="font-sans font-black text-3xl uppercase mb-4 underline decoration-4 underline-offset-4">The Description</h2>
            <p className="text-black font-bold text-xl leading-relaxed">{item.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 pb-12">
            <div className="bg-yellow-200 border-4 border-black rounded-3xl p-6 shadow-[4px_4px_0_0_#000] -rotate-1 hover:rotate-1 transition-transform">
              <span className="block font-black uppercase tracking-widest text-black/60 mb-2">SIZE</span>
              <span className="font-sans font-black text-4xl">{item.size}</span>
            </div>
            <div className="bg-green-200 border-4 border-black rounded-3xl p-6 shadow-[4px_4px_0_0_#000] rotate-1 hover:-rotate-1 transition-transform">
              <span className="block font-black uppercase tracking-widest text-black/60 mb-2">CONDITION</span>
              <span className="font-sans font-black text-4xl">{item.condition}</span>
            </div>
          </div>
        </div>

        {/* Right: Sticky Action Sidebar */}
        <div className="w-full lg:w-2/5 relative">
          <div className="sticky top-28 flex flex-col gap-8">
            
            <div className="bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0_0_#000]">
              <h1 className="font-sans font-black text-4xl md:text-5xl uppercase tracking-tighter mb-4">{item.title}</h1>
              
              <div className="flex gap-3 mb-8">
                <span className="bg-black text-white font-bold uppercase px-3 py-1 rounded-lg border-2 border-black">{item.brand}</span>
                <span className="bg-pink-300 text-black font-bold uppercase px-3 py-1 rounded-lg border-2 border-black">{item.category}</span>
              </div>

              {/* Delivery Banner */}
              <div className="bg-yellow-400 border-4 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] flex items-center gap-4 mb-8 -rotate-1 hover:rotate-1 transition-transform">
                <Zap className="w-10 h-10 text-black fill-white shrink-0" />
                <div>
                  <h4 className="font-sans font-black text-xl uppercase">30-MIN DROP ⚡</h4>
                  <p className="font-bold text-black/80">Available within 10km radius.</p>
                </div>
              </div>

              {/* Rent / Buy Actions */}
              <div className="flex flex-col gap-4">
                {item.forRent && (
                  <button 
                    disabled={!item.available}
                    className="w-full bg-primary text-black border-4 border-black py-6 rounded-2xl shadow-[6px_6px_0_0_#000] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#000] transition-all disabled:opacity-50 flex flex-col items-center justify-center gap-1 active:bg-orange-600"
                  >
                    <span className="font-black uppercase tracking-widest opacity-80">RENT IT</span>
                    <span className="font-sans font-black text-5xl">₹{item.rentPricePerDay}<span className="text-xl">/DAY</span></span>
                  </button>
                )}
                {item.forSale && (
                  <button 
                    disabled={!item.available}
                    className="w-full bg-blue-400 text-black border-4 border-black py-6 rounded-2xl shadow-[6px_6px_0_0_#000] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#000] transition-all disabled:opacity-50 flex flex-col items-center justify-center gap-1 active:bg-blue-600"
                  >
                    <span className="font-black uppercase tracking-widest opacity-80">BUY IT OUTRIGHT</span>
                    <span className="font-sans font-black text-5xl">₹{item.salePrice}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Provider Snippet */}
            {provider && (
              <div className="flex flex-col items-center border-4 border-black p-6 bg-[#bae6fd] rounded-3xl shadow-[6px_6px_0_0_#000] rotate-1 group">
                <div className="flex items-center gap-4 w-full">
                  <Link href={`/${3}/provider/${provider.id}`} className="w-16 h-16 rounded-full overflow-hidden border-4 border-black shadow-[2px_2px_0_0_#000] group-hover:-rotate-12 transition-transform bg-white">
                    <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1">
                    <Link href={`/${3}/provider/${provider.id}`} className="font-sans font-black text-2xl uppercase flex items-center gap-2 text-black hover:text-white transition-colors">
                      {provider.name}
                      {provider.verified && <ShieldCheck className="w-5 h-5 text-green-600 fill-white" />}
                    </Link>
                    <div className="flex items-center gap-2 font-bold text-black border-2 border-black bg-white rounded-lg px-2 py-0.5 mt-1 w-max">
                      <MapPin className="w-4 h-4" /> {provider.location} ({provider.distanceKm}km)
                    </div>
                  </div>
                </div>
                <Link href={`/${3}/provider/${provider.id}`} className="mt-4 w-full text-center bg-white text-black font-black uppercase border-4 border-black py-2 rounded-xl shadow-[2px_2px_0_0_#000] hover:bg-black hover:text-white transition-colors">
                  VIEW FULL WARDROBE 🚀
                </Link>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* More from provider - Staggered Grid */}
      {otherItems.length > 0 && (
        <section className="mt-24 border-t-8 border-black pt-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-sans font-black text-4xl uppercase inline-block bg-yellow-300 border-4 border-black px-6 py-2 rounded-2xl shadow-[4px_4px_0_0_#000] rotate-1">
              ALSO FROM {provider?.name.split(' ')[0]} 👇
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {otherItems.slice(0, 4).map((otherItem, idx) => (
              <div key={otherItem.id} className={idx % 2 === 0 ? "mt-4" : "mt-0"}>
                <ItemCard item={otherItem} showProvider={false} />
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
