import { getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import ItemCard from "@/components/designs/d3/item-card";
import { ShieldCheck, Star, Zap } from "lucide-react";

export default async function Design3ProviderProfile(
  props: {
    params: Promise<{ providerId: string }>;
  }
) {
  const params = await props.params;
  const provider = getProviderById(params.providerId);
  if (!provider) return notFound();

  const items = getItemsByProvider(provider.id);

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-12 bg-[#fdf2f8] min-h-screen">
      
      {/* Brutalist Profile Header */}
      <div className="relative bg-orange-200 border-b-8 border-black pt-16 pb-12 px-4 shadow-[0_12px_0_0_#000] overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-300 border-8 border-black rounded-full mix-blend-multiply opacity-50 blur-xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">
          
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden bg-white border-8 border-black shadow-[8px_8px_0_0_#000] shrink-0 rotate-[-4deg] hover:rotate-4 transition-transform z-20">
            <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover grayscale mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all" />
          </div>
          
          <div className="flex-1 flex flex-col gap-6 items-center md:items-start text-center md:text-left pt-4">
            
            <div className="bg-white border-4 border-black px-6 py-2 rounded-2xl shadow-[4px_4px_0_0_#000] rotate-2">
              <h1 className="font-sans font-black text-4xl md:text-6xl tracking-tighter uppercase flex items-center justify-center md:justify-start gap-3 text-black">
                {provider.name}
                {provider.verified && <ShieldCheck className="w-8 h-8 text-green-500 fill-white" />}
              </h1>
            </div>

            <p className="text-black font-bold text-xl bg-cyan-200 border-4 border-black px-4 py-1 rounded-xl shadow-[4px_4px_0_0_#000] -rotate-1 inline-block">
              {provider.location} • {provider.distanceKm}km DROP ZONE
            </p>
            
            <div className="flex gap-4 w-full md:w-auto mt-2">
              <button className="flex-1 md:flex-none px-8 py-3 bg-primary text-black font-black uppercase text-xl border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:-translate-y-1 hover:shadow-none transition-all hover:bg-white active:bg-primary">
                FOLLOW
              </button>
              <button className="flex-1 md:flex-none px-8 py-3 bg-white text-black font-black uppercase text-xl border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:-translate-y-1 hover:shadow-none transition-all active:bg-black active:text-white">
                MESSAGE
              </button>
            </div>
            
            <p className="text-black/80 font-bold text-lg md:max-w-xl bg-white/50 backdrop-blur-sm p-4 rounded-xl border-2 border-black border-dashed mt-2">
              Curating vintage drop classics. Fast 30-min delivery available inside the area code! ⚡📦
            </p>

          </div>
        </div>
      </div>

      {/* Floating Stats */}
      <div className="max-w-5xl mx-auto w-full px-4 -mt-16 relative z-30">
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_#000] flex-1 text-center rotate-1 hover:-rotate-1 transition-transform cursor-crosshair">
            <p className="font-sans font-black text-5xl text-black">{provider.rating}</p>
            <p className="font-bold uppercase text-black flex justify-center items-center gap-1 mt-1"><Star className="w-5 h-5 fill-black" /> RATING</p>
          </div>
          <div className="bg-pink-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_#000] flex-1 text-center -rotate-2 hover:rotate-1 transition-transform cursor-crosshair">
            <p className="font-sans font-black text-5xl text-black">{items.length}</p>
            <p className="font-bold uppercase text-black flex justify-center items-center gap-1 mt-1"><Zap className="w-5 h-5 fill-black" /> LISTED</p>
          </div>
          <div className="bg-green-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0_0_#000] flex-1 text-center rotate-2 hover:-rotate-2 transition-transform cursor-crosshair">
            <p className="font-sans font-black text-5xl text-black">{provider.totalRentals}</p>
            <p className="font-bold uppercase text-black flex justify-center items-center gap-1 mt-1">RENTALS</p>
          </div>
        </div>
      </div>

      {/* Wardrobe Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full py-12">
        <div className="flex items-center justify-between border-b-8 border-black pb-6 mb-12">
          <h2 className="font-sans font-black text-4xl uppercase bg-white border-4 border-black px-6 py-2 rounded-2xl shadow-[4px_4px_0_0_#000] -rotate-1">
            WARDROBE STASH 🎒
          </h2>
          <button className="text-lg font-black uppercase bg-black text-white px-6 py-2 rounded-xl border-4 border-black shadow-[4px_4px_0_0_#000] hover:bg-white hover:text-black transition-all">
            MULTI-SELECT
          </button>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {items.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <ItemCard 
                item={item} 
                showProvider={false} 
              />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
