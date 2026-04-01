import { getOrders, getItemById, getProviderById } from "@/lib/data";
import Link from "next/link";
import { Package, Truck, Check, RefreshCcw } from "lucide-react";

export default function Design1Orders() {
  const orders = getOrders();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed": return <Package className="w-5 h-5 text-accent" />;
      case "Picked Up": return <Truck className="w-5 h-5 text-blue-500" />;
      case "Delivered": return <Check className="w-5 h-5 text-green-600" />;
      case "Returned": return <RefreshCcw className="w-5 h-5 text-foreground/50" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-medium tracking-wide mb-2">My Orders</h1>
        <p className="text-foreground/60 text-sm">Track active deliveries and rentals.</p>
      </div>

      <div className="flex flex-col gap-6">
        {orders.map(order => {
          const item = getItemById(order.itemId)!;
          const provider = getProviderById(order.providerId)!;

          return (
            <div key={order.id} className="border border-border p-6 bg-card flex flex-col md:flex-row gap-6 md:items-center justify-between group">
              
              {/* Left Item Info */}
              <div className="flex items-center gap-6">
                <Link href={`/1/item/${item.id}`} className="w-24 h-32 bg-muted shrink-0 overflow-hidden border border-border">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </Link>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-muted text-[10px] font-bold tracking-widest uppercase border border-border/50">
                      {order.type}
                    </span>
                    <span className="text-xs text-foreground/50 font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <Link href={`/1/item/${item.id}`} className="font-serif text-xl font-medium hover:text-primary transition-colors line-clamp-1">
                    {item.title}
                  </Link>
                  <p className="text-xs uppercase tracking-widest text-foreground/50 mt-1 mb-3">From {provider.name}</p>
                  
                  <div className="font-serif font-medium text-lg">
                    ₹{order.totalAmount}
                    {order.type === 'RENT' && <span className="text-sm font-sans text-foreground/60 ml-1">for {order.rentDays} days</span>}
                  </div>
                </div>
              </div>

              {/* Right Status */}
              <div className="flex flex-col md:items-end gap-4 border-t border-border/30 md:border-none pt-4 md:pt-0 pointer-events-none">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-muted/50">
                    {getStatusIcon(order.status)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-foreground/50">Status</span>
                    <span className="font-medium">{order.status}</span>
                  </div>
                </div>
                
                {order.status === "Delivered" && order.type === "RENT" ? (
                  <button className="text-sm font-medium underline underline-offset-4 decoration-border hover:decoration-primary pointer-events-auto">
                    Request Pickup Drop
                  </button>
                ) : (
                  <Link href="#" className="text-sm font-medium underline underline-offset-4 decoration-border hover:decoration-primary pointer-events-auto">
                    Track Live Flow →
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>

    </div>
  );
}
