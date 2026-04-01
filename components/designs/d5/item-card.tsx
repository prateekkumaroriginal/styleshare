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
    <div className={`group flex flex-col gap-4 bg-white p-3 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 ${className}`}>
      
      {/* Soft Ethereal Image Box */}
      <Link href={`/${5}/item/${item.id}`} className="block relative aspect-[4/5] overflow-hidden bg-stone-100 rounded-[1.5rem]">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-500"></div>
        
        {/* Elegant Badge */}
        <div className="absolute top-4 left-4 z-10 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase bg-white/80 backdrop-blur-md text-stone-800 rounded-full shadow-sm">
          {item.status}
        </div>
      </Link>

      <div className="flex flex-col gap-1 px-3 pb-3">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-400 mb-1">
           <span>{item.brand}</span>
           <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
           <span>{item.size}</span>
        </div>

        <div className="flex justify-between items-start gap-4">
          <Link href={`/${5}/item/${item.id}`} className="font-serif italic text-lg lg:text-xl text-stone-800 group-hover:text-rose-900 transition-colors line-clamp-1">
            {item.title}
          </Link>
        </div>

        <div className="flex items-center gap-4 mt-2">
           {item.forRent && <span className="text-sm font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-full">Rent: ₹{item.rentPricePerDay}/day</span>}
           {item.forSale && <span className="text-sm font-semibold text-rose-900 bg-rose-50 px-3 py-1 rounded-full shadow-sm border border-rose-100/50">Buy: ₹{item.salePrice}</span>}
        </div>

        {showProvider && provider && (
          <Link href={`/${5}/provider/${provider.id}`} className="flex items-center gap-3 mt-4 pt-4 border-t border-stone-100 hover:opacity-70 transition-opacity">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-stone-100 shadow-sm border border-white">
               <img src={provider.avatarUrl} className="w-full h-full object-cover" />
            </div>
            <span className="text-xs font-medium text-stone-500 uppercase tracking-widest">{provider.name}</span>
          </Link>
        )}
      </div>
      
    </div>
  );
}
