import Link from "next/link";
import { Provider, Item } from "@/lib/types";
import { MapPin, Star, ShieldCheck } from "lucide-react";

interface ProviderCardProps {
  provider: Provider;
  items: Item[]; // Top 3 items for preview
}

export default function ProviderCard({ provider, items }: ProviderCardProps) {
  return (
    <div className="group border border-border bg-card p-6 flex flex-col gap-6 transition-all hover:border-black/20 hover:shadow-sm">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <Link href={`/1/provider/${provider.id}`} className="w-16 h-16 rounded-full overflow-hidden bg-muted border border-border/50 group-hover:border-primary/50 transition-colors">
            <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
          </Link>
          <div>
            <Link href={`/1/provider/${provider.id}`} className="font-serif text-xl font-medium flex items-center gap-2 hover:text-primary transition-colors">
              {provider.name}
              {provider.verified && <ShieldCheck className="w-5 h-5 text-accent" />}
            </Link>
            <div className="flex items-center gap-4 text-sm text-foreground/60 mt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {provider.location} ({provider.distanceKm}km)
              </span>
              <span className="flex items-center gap-1 text-primary">
                <Star className="w-4 h-4 fill-primary" /> {provider.rating}
              </span>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-end text-sm text-foreground/60 font-medium">
          <span>{provider.totalRentals} Rentals</span>
          <span>{items.length} Items Listed</span>
        </div>
      </div>

      {/* Collection Preview Grid */}
      <div className="grid grid-cols-3 gap-2 h-32 md:h-48 overflow-hidden">
        {items.slice(0, 3).map((item, idx) => (
          <Link 
            href={`/1/item/${item.id}`} 
            key={item.id}
            className={`block relative w-full h-full bg-muted ${idx === 2 ? 'hidden sm:block' : ''}`}
          >
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-full object-cover mix-blend-multiply hover:opacity-90 transition-opacity" 
            />
          </Link>
        ))}
        {items.length === 0 && (
          <div className="col-span-3 h-full flex items-center justify-center bg-muted text-sm text-foreground/50 border border-dashed border-border">
            No items listed yet
          </div>
        )}
      </div>

      {/* Action */}
      <Link 
        href={`/1/provider/${provider.id}`}
        className="text-center py-3 text-sm font-medium tracking-widest uppercase border border-border hover:bg-black hover:text-white transition-colors"
      >
        View Full Wardrobe
      </Link>
    </div>
  );
}
