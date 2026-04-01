import Link from "next/link";
import { Item, Provider } from "@/lib/types";

interface ItemCardProps {
  item: Item;
  provider?: Provider;
  className?: string;
  showProvider?: boolean;
}

export default function ItemCard({ item, provider, className = "", showProvider = true }: ItemCardProps) {
  return (
    <div className={`group flex flex-col gap-4 ${className}`}>
      
      {/* Edge-to-Edge Image Container, no borders */}
      <Link href={`/${2}/item/${item.id}`} className="block relative aspect-[3/4] overflow-hidden bg-zinc-50">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105"
        />
        
        {/* Extremely subtle badge */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase bg-white/90 backdrop-blur-sm text-zinc-900">
          {item.status}
        </div>
      </Link>

      {/* Info section - high whitespace, thin fonts */}
      <div className="flex flex-col gap-1 px-1">
        <div className="flex justify-between items-start gap-4">
          <Link href={`/${2}/item/${item.id}`} className="font-semibold text-lg leading-tight text-zinc-900 group-hover:opacity-70 transition-opacity line-clamp-1">
            {item.title}
          </Link>
          
          <div className="flex flex-col items-end shrink-0">
            {item.forSale && <span className="text-sm text-zinc-900">₹{item.salePrice}</span>}
            {item.forRent && <span className="text-sm font-medium text-emerald-700">₹{item.rentPricePerDay}/day</span>}
          </div>
        </div>

        <p className="text-sm text-zinc-500 mb-2">
          {item.brand} — {item.size}
        </p>

        {showProvider && provider && (
          <Link href={`/${2}/provider/${provider.id}`} className="inline-flex items-center gap-3 mt-1 hover:opacity-70 transition-opacity w-max">
            <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">Curated By</span>
            <span className="text-sm font-medium text-zinc-900">{provider.name}</span>
          </Link>
        )}
      </div>
      
    </div>
  );
}
