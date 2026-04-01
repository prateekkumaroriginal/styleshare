import Link from "next/link";
import { Item, Provider } from "@/lib/types";
import { MapPin } from "lucide-react";

interface ItemCardProps {
  item: Item;
  provider?: Provider;
  className?: string;
  showProvider?: boolean;
}

export default function ItemCard({ item, provider, className = "", showProvider = true }: ItemCardProps) {
  // Random slight rotations for masonry "sticker" effect
  const rotations = ["-rotate-1", "rotate-1", "rotate-2", "-rotate-2", "rotate-0"];
  const randomRotation = rotations[Math.floor(item.id.length % rotations.length)];

  return (
    <div className={`group relative flex flex-col transition-all hover:-translate-y-2 hover:z-10 bg-white border-4 border-black p-3 md:p-4 rounded-2xl shadow-[6px_6px_0_0_#000] hover:shadow-[10px_10px_0_0_#000] ${randomRotation} hover:rotate-0 ${className}`}>
      
      {/* Polaroid Image Container */}
      <Link href={`/${3}/item/${item.id}`} className="block relative aspect-square md:aspect-3/4 overflow-hidden bg-pink-100 rounded-xl border-4 border-black mb-4 group-hover:bg-blue-100 transition-colors">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-all group-hover:scale-110"
        />
        {/* Status Badge */}
        <div className="absolute top-2 left-2 z-10 px-3 py-1 text-sm font-black tracking-widest uppercase bg-yellow-400 text-black border-2 border-black shadow-[2px_2px_0_0_#000] rotate-3">
          {item.status}
        </div>
      </Link>

      {/* Info section feels hand-written/bold */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <Link href={`/${3}/item/${item.id}`} className="font-sans font-black text-xl leading-tight text-black hover:text-primary transition-colors line-clamp-2 uppercase">
            {item.title}
          </Link>
        </div>

        <div className="flex items-center gap-2">
           <span className="bg-blue-300 border-2 border-black px-2 py-0.5 text-xs font-bold uppercase rounded-full shadow-[2px_2px_0_0_#000]">{item.brand}</span>
           <span className="bg-green-300 border-2 border-black px-2 py-0.5 text-xs font-bold uppercase rounded-full shadow-[2px_2px_0_0_#000]">{item.size}</span>
        </div>

        {showProvider && provider && (
          <div className="flex items-center justify-between mt-3 pt-3 border-t-4 border-dashed border-black">
            <Link href={`/${3}/provider/${provider.id}`} className="flex items-center gap-2 group-hover/provider:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-black shadow-[2px_2px_0_0_#000]">
                <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-bold uppercase hover:text-primary transition-colors">
                {provider.name.split(' ')[0]}
              </span>
            </Link>
            <div className="flex items-center gap-1 text-xs font-black bg-black text-white px-2 py-1 rounded-md">
              <MapPin className="w-3 h-3 text-primary" />
              <span>{Math.round(provider.distanceKm * 10) / 10}km</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-y-2 mt-4">
          {item.forRent && (
            <div className="w-full bg-primary text-black border-2 border-black p-2 rounded-xl shadow-[2px_2px_0_0_#000] text-center font-black uppercase text-sm hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all cursor-pointer">
              Rent: ₹{item.rentPricePerDay}/day
            </div>
          )}
          {item.forSale && !item.forRent && (
             <div className="w-full bg-orange-400 text-black border-2 border-black p-2 rounded-xl shadow-[2px_2px_0_0_#000] text-center font-black uppercase text-sm hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] transition-all cursor-pointer">
             Buy: ₹{item.salePrice}
           </div>
          )}
        </div>
      </div>
    </div>
  );
}
