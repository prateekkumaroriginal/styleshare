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
  return (
    <div className={`group relative flex flex-col gap-3 ${className}`}>
      {/* Image Container */}
      <Link href={`/1/item/${item.id}`} className="block relative aspect-3/4 overflow-hidden bg-muted">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Status Badge */}
        <div className="absolute top-2 left-2 z-10 px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-black text-white mix-blend-multiply">
          {item.status}
        </div>
        {/* Quick actions overlay - optional */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>

      {/* Info */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <Link href={`/1/item/${item.id}`} className="font-serif text-lg font-medium leading-tight text-foreground hover:text-primary transition-colors line-clamp-1">
            {item.title}
          </Link>
        </div>

        <p className="text-sm font-medium text-foreground/60 uppercase tracking-wider mt-0.5">
          {item.brand} • {item.size}
        </p>

        {showProvider && provider && (
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
            <Link href={`/1/provider/${provider.id}`} className="flex items-center gap-2 group-hover/provider:opacity-80 transition-opacity focus:outline-none">
              <div className="w-5 h-5 rounded-full overflow-hidden bg-muted">
                <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-medium underline underline-offset-4 decoration-border group-hover:decoration-primary/50 transition-colors">
                {provider.name}
              </span>
            </Link>
            <div className="flex items-center gap-1 text-xs text-foreground/60">
              <MapPin className="w-3 h-3" />
              <span>{Math.round(provider.distanceKm * 10) / 10}km</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
          {item.forRent && (
            <div className="flex flex-col">
              <span className="text-xs text-foreground/60 uppercase tracking-widest">Rent</span>
              <span className="font-serif font-medium text-primary">₹{item.rentPricePerDay}/day</span>
            </div>
          )}
          {item.forSale && (
            <div className="flex flex-col">
              <span className="text-xs text-foreground/60 uppercase tracking-widest">Buy</span>
              <span className="font-serif font-medium text-primary">₹{item.salePrice}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
