import { getItemById, getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import ItemCard from "@/components/designs/d1/item-card";
import { Zap, Clock, ShieldCheck, MapPin } from "lucide-react";

export default async function Design1ItemDetail(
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
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      {/* Product Section */}
      <div className="flex flex-col md:flex-row gap-10 lg:gap-16">
        
        {/* Left: Image */}
        <div className="w-full md:w-1/2 aspect-4/5 bg-muted relative">
          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold tracking-widest uppercase bg-black text-white mix-blend-multiply">
            {item.status}
          </div>
          {!item.available && (
             <div className="absolute inset-x-0 bottom-0 bg-red-600 text-white text-center py-2 font-bold uppercase tracking-widest text-sm">
                Currently Unavailable
             </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 flex flex-col">
          
          <div className="mb-6 border-b border-border/30 pb-6">
            <h1 className="font-serif text-3xl font-medium tracking-wide mb-2">{item.title}</h1>
            <p className="text-foreground/60 uppercase tracking-widest text-sm mb-6">{item.brand} • {item.category}</p>
            <p className="text-foreground/80 leading-relaxed text-lg">{item.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-y-4 mb-8">
            <div>
              <span className="block text-xs uppercase tracking-widest text-foreground/50 mb-1">Size</span>
              <span className="font-medium text-lg">{item.size}</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-foreground/50 mb-1">Condition</span>
              <span className="font-medium text-lg">{item.condition}</span>
            </div>
          </div>

          <div className="bg-muted/50 p-6 flex flex-col gap-6 mb-8">
            <div className="flex items-start gap-4 pb-6 border-b border-border/50">
              <Zap className="w-6 h-6 text-primary shrink-0" />
              <div>
                <h4 className="font-serif text-lg font-medium">Fast 30-min Delivery</h4>
                <p className="text-sm text-foreground/60 mt-1">Available to your location (within 10km radius).</p>
              </div>
            </div>

            <div className="flex gap-4">
              {item.forRent && (
                <button 
                  disabled={!item.available}
                  className="flex-1 bg-foreground text-background py-4 font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50 flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs uppercase tracking-widest opacity-70">Rent</span>
                  <span className="font-serif text-xl">₹{item.rentPricePerDay}/day</span>
                </button>
              )}
              {item.forSale && (
                <button 
                  disabled={!item.available}
                  className="flex-1 border border-foreground text-foreground py-4 font-medium hover:bg-muted transition-colors disabled:opacity-50 flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs uppercase tracking-widest opacity-70">Buy</span>
                  <span className="font-serif text-xl">₹{item.salePrice}</span>
                </button>
              )}
            </div>
          </div>

          {/* Provider Snippet */}
          {provider && (
            <div className="flex items-center justify-between border border-border p-4 bg-card">
              <div className="flex items-center gap-4">
                <Link href={`/1/provider/${provider.id}`} className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                  <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
                </Link>
                <div>
                  <Link href={`/1/provider/${provider.id}`} className="font-serif text-lg font-medium flex items-center gap-2 hover:text-primary transition-colors">
                    {provider.name}
                    {provider.verified && <ShieldCheck className="w-4 h-4 text-accent" />}
                  </Link>
                  <div className="flex items-center gap-2 text-xs text-foreground/60 mt-1">
                    <MapPin className="w-3 h-3" /> {provider.location} ({provider.distanceKm}km)
                  </div>
                </div>
              </div>
              <Link href={`/1/provider/${provider.id}`} className="text-sm font-medium underline underline-offset-4 decoration-border hover:decoration-primary">
                View all listings →
              </Link>
            </div>
          )}

        </div>
      </div>

      {/* More from provider */}
      {otherItems.length > 0 && (
        <section className="mt-20 border-t border-border pt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl font-medium">More from {provider?.name}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
            {otherItems.slice(0, 4).map(otherItem => (
              <ItemCard key={otherItem.id} item={otherItem} showProvider={false} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
