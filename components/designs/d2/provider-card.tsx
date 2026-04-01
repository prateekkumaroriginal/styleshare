import Link from "next/link";
import { Provider, Item } from "@/lib/types";

interface ProviderCardProps {
  provider: Provider;
  items: Item[]; 
}

export default function ProviderCard({ provider, items }: ProviderCardProps) {
  return (
    <div className="group flex flex-col md:flex-row items-start md:items-center gap-8 py-12 border-t border-zinc-200">
      
      {/* Avant-Garde Profile Photo */}
      <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 bg-zinc-100 overflow-hidden">
        <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <Link href={`/${2}/provider/${provider.id}`} className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-900 group-hover:text-zinc-500 transition-colors">
          {provider.name}
        </Link>
        <div className="flex flex-wrap items-center gap-6 mt-1 text-sm tracking-wide uppercase text-zinc-500 font-medium">
          <span>{provider.location} — {provider.distanceKm}km</span>
          <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
          <span>{items.length} ARCHIVES</span>
          <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
          <span className="text-zinc-900 border border-zinc-200 px-2 py-0.5">{provider.rating} RATING</span>
        </div>
      </div>

      <div className="hidden lg:flex gap-4">
        {items.slice(0, 3).map(item => (
          <Link href={`/${2}/item/${item.id}`} key={item.id} className="w-20 h-28 bg-zinc-100 overflow-hidden">
             <img src={item.imageUrl} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
        ))}
      </div>
      
    </div>
  );
}
