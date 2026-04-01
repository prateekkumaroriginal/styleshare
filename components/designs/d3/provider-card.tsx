import Link from "next/link";
import { Provider, Item } from "@/lib/types";
import { MapPin, Star, ShieldCheck } from "lucide-react";

interface ProviderCardProps {
  provider: Provider;
  items: Item[]; 
}

export default function ProviderCard({ provider, items }: ProviderCardProps) {
  return (
    <div className="group relative bg-[#bae6fd] border-4 border-black p-6 rounded-3xl shadow-[8px_8px_0_0_#000] hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-2 flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Link href={`/${3}/provider/${provider.id}`} className="w-20 h-20 rounded-2xl overflow-hidden bg-white border-4 border-black shadow-[4px_4px_0_0_#000] group-hover:-rotate-6 transition-transform">
            <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
          </Link>
          <div className="flex-1">
            <Link href={`/${3}/provider/${provider.id}`} className="font-sans font-black text-2xl uppercase flex items-center gap-2 text-black hover:text-primary transition-colors">
              {provider.name}
              {provider.verified && <ShieldCheck className="w-6 h-6 text-green-600 fill-white" />}
            </Link>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="flex items-center gap-1 font-bold text-sm bg-yellow-300 border-2 border-black rounded-lg px-2 py-0.5 shadow-[2px_2px_0_0_#000]">
                <MapPin className="w-4 h-4" /> {provider.location} ({provider.distanceKm}km)
              </span>
              <span className="flex items-center gap-1 font-bold text-sm bg-white border-2 border-black rounded-lg px-2 py-0.5 shadow-[2px_2px_0_0_#000]">
                <Star className="w-4 h-4 text-orange-500 fill-orange-500" /> {provider.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="flex divide-x-4 divide-black border-4 border-black bg-white rounded-xl shadow-[4px_4px_0_0_#000] overflow-hidden text-center text-sm font-black uppercase mt-2">
          <div className="flex-1 py-2 bg-pink-200">{provider.totalRentals} Rentals</div>
          <div className="flex-1 py-2 bg-green-200">{items.length} Listed</div>
        </div>
      </div>

      {/* Collection Preview Grid - Staggered */}
      <div className="relative h-40 pt-4 cursor-pointer" title="View Wardrobe">
        {items.slice(0, 3).map((item, idx) => {
          const rotations = ['-rotate-6', 'rotate-0', 'rotate-6'];
          const translation = ['left-0', 'left-1/3', 'right-0'];
          const zIndex = ['z-10', 'z-20', 'z-30'];
          
          return (
          <Link 
            href={`/${3}/item/${item.id}`} 
            key={item.id}
            className={`absolute top-4 ${translation[idx]} ${zIndex[idx]} w-32 h-32 bg-white rounded-xl border-4 border-black shadow-[4px_4px_0_0_#000] ${rotations[idx]} group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-300 ease-spring`}
            style={{ transitionDelay: `${idx * 50}ms` }}
          >
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-full object-cover rounded-xl" 
            />
          </Link>
        )})}
        {items.length === 0 && (
          <div className="h-full flex items-center justify-center bg-white border-4 border-dashed border-black rounded-2xl text-xl font-black uppercase">
            No items yet!
          </div>
        )}
      </div>

      {/* Action */}
      <Link 
        href={`/${3}/provider/${provider.id}`}
        className="mt-6 w-full text-center py-4 text-lg font-black tracking-widest uppercase border-4 border-black bg-primary text-black rounded-2xl shadow-[4px_4px_0_0_#000] hover:translate-y-1 hover:shadow-none transition-all"
      >
        View Wardrobe ⚡
      </Link>
    </div>
  );
}
