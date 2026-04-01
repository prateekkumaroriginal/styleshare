import { getProviderById, getItemsByProvider } from "@/lib/data";
import { notFound } from "next/navigation";
import ItemCard from "@/components/designs/d1/item-card";
import { ShieldCheck, Star } from "lucide-react";

export default async function Design1ProviderProfile(
  props: {
    params: Promise<{ providerId: string }>;
  }
) {
  const params = await props.params;
  const provider = getProviderById(params.providerId);
  if (!provider) return notFound();

  const items = getItemsByProvider(provider.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-12">
      
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden bg-muted border border-border shrink-0">
          <img src={provider.avatarUrl} alt={provider.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 flex flex-col gap-4 justify-center py-2">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-wide flex items-center justify-center md:justify-start gap-3">
                {provider.name}
                {provider.verified && <ShieldCheck className="w-6 h-6 text-accent" />}
              </h1>
              <p className="text-foreground/60 text-sm mt-1">{provider.location} • {provider.distanceKm}km away</p>
            </div>
            
            <div className="flex gap-3">
              <button className="px-6 py-2 bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors">
                Follow
              </button>
              <button className="px-6 py-2 border border-border font-medium hover:bg-muted transition-colors">
                Message
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-8 mt-2 py-4 border-y border-border/30">
            <div className="text-center">
              <p className="font-serif text-xl font-medium">{provider.rating}</p>
              <p className="text-xs uppercase tracking-widest text-foreground/60 flex items-center gap-1 justify-center"><Star className="w-3 h-3 fill-foreground/60" /> Rating</p>
            </div>
            <div className="text-center border-l border-border/30 pl-8">
              <p className="font-serif text-xl font-medium">{items.length}</p>
              <p className="text-xs uppercase tracking-widest text-foreground/60">Listed</p>
            </div>
            <div className="text-center border-l border-border/30 pl-8">
              <p className="font-serif text-xl font-medium">{provider.totalRentals}</p>
              <p className="text-xs uppercase tracking-widest text-foreground/60">Rentals</p>
            </div>
          </div>
          <p className="text-foreground/80 md:w-3/4">
            Curating vintage and pre-loved modern classics. Fast 30-min delivery available on all items in the 10km radius.
          </p>
        </div>
      </div>

      {/* Wardrobe Grid */}
      <section>
        <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
          <h2 className="font-serif text-2xl font-medium">The Wardrobe</h2>
          {/* Mock Multi-select toggle */}
          <button className="text-sm font-medium underline underline-offset-4 decoration-border hover:decoration-primary transition-colors">
            Select Multiple
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-16">
          {items.map(item => (
            <ItemCard 
              key={item.id} 
              item={item} 
              showProvider={false} 
            />
          ))}
        </div>
      </section>

    </div>
  );
}
