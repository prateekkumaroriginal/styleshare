import Link from "next/link";
import { Item, Provider } from "@/lib/types";
import { Copyleft } from "lucide-react";

interface ItemCardProps {
  item: Item;
  provider?: Provider;
  className?: string;
  showProvider?: boolean;
}

export default function ItemCard({ item, provider, className = "", showProvider = true }: ItemCardProps) {
  return (
    <div className={`group flex flex-col bg-zinc-900 border border-zinc-800 hover:border-indigo-500 transition-colors ${className}`}>
      
      {/* Spec Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800 bg-zinc-950 text-[10px] text-zinc-500 tracking-widest uppercase">
         <span>ID: {item.id.slice(0, 8)}</span>
         <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-indigo-500 animate-pulse"></div> SYS/ACTV</span>
      </div>

      <Link href={`/${4}/item/${item.id}`} className="block relative aspect-square overflow-hidden bg-zinc-800">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover mix-blend-luminosity opacity-70 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-300"
        />
        
        {/* Faux Barcode overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-50 mix-blend-overlay pointer-events-none"></div>
      </Link>

      <div className="flex flex-col p-4 gap-4">
        
        <div className="flex flex-col gap-1">
          <Link href={`/${4}/item/${item.id}`} className="font-bold text-base uppercase text-zinc-100 group-hover:text-indigo-400 transition-colors line-clamp-1">
            {item.title}
          </Link>
          <div className="flex items-center gap-2 text-xs text-zinc-500 uppercase">
             <span>[{item.brand}]</span>
             <span>//</span>
             <span>SZ: {item.size}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950 p-2 border border-zinc-800/50 uppercase">
           <span>Pricing // </span>
           {item.forRent && <span className="text-indigo-400">R: ₹{item.rentPricePerDay}/D</span>}
           {item.forSale && <span className="text-zinc-100">S: ₹{item.salePrice}</span>}
        </div>

        {showProvider && provider && (
          <Link href={`/${4}/provider/${provider.id}`} className="flex items-center gap-3 mt-2 pt-4 border-t border-zinc-800 group-hover/prov:opacity-80 transition-opacity w-full">
            <span className="text-[10px] font-bold text-zinc-600 bg-zinc-950 px-2 py-1 uppercase tracking-widest shrink-0">Source</span>
            <span className="text-xs font-bold text-zinc-300 uppercase truncate">{provider.name}</span>
            <span className="text-[10px] text-zinc-500 ml-auto shrink-0">{provider.distanceKm}KM</span>
          </Link>
        )}
      </div>
      
    </div>
  );
}
