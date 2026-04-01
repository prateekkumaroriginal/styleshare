import { getDeliveries, getOrders, getItemById } from "@/lib/data";
import { Navigation, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function Design1DeliveryDashboard() {
  const deliveries = getDeliveries();
  const orders = getOrders();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Dashboard Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10 border-b border-border/50 pb-8">
        <div className="flex flex-col justify-center items-center text-center p-6 bg-muted/30 border border-border/30">
          <Clock className="w-6 h-6 text-accent mb-2" />
          <span className="font-serif text-3xl">{deliveries.filter(d => d.status === 'Pending').length}</span>
          <span className="text-xs uppercase tracking-widest text-foreground/60 mt-2">Pending</span>
        </div>
        <div className="flex flex-col justify-center items-center text-center p-6 bg-black text-white">
          <Navigation className="w-6 h-6 mb-2" />
          <span className="font-serif text-3xl">{deliveries.filter(d => d.status === 'In Transit').length}</span>
          <span className="text-xs uppercase tracking-widest text-white/60 mt-2">In Transit</span>
        </div>
        <div className="flex flex-col justify-center items-center text-center p-6 bg-muted/30 border border-border/30">
          <CheckCircle2 className="w-6 h-6 text-green-600 mb-2" />
          <span className="font-serif text-3xl">{deliveries.filter(d => d.status === 'Completed').length}</span>
          <span className="text-xs uppercase tracking-widest text-foreground/60 mt-2">Completed</span>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-2xl font-medium tracking-wide">Active Queue</h2>
      </div>

      <div className="flex flex-col gap-6">
        {deliveries.map(delivery => {
          const order = orders.find(o => o.id === delivery.orderId)!;
          const item = getItemById(order.itemId)!;

          return (
            <div key={delivery.id} className="border border-border bg-card overflow-hidden">
              <div className="p-4 bg-muted/30 flex items-center justify-between border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-black text-white text-[10px] uppercase tracking-widest font-bold">ETA: {delivery.etaMins}m</span>
                  <span className="text-sm font-medium ml-2">ID: #{delivery.id}</span>
                </div>
                <span className={`text-sm font-medium px-3 py-1 border rounded-full ${delivery.status === 'Pending' ? 'bg-accent/10 text-accent border-accent/20' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'}`}>
                  {delivery.status}
                </span>
              </div>
              
              <div className="grid md:grid-cols-2">
                <div className="p-6 md:border-r border-border/50 flex flex-col gap-6 relative">
                  
                  {/* Route Timeline Line */}
                  <div className="absolute left-[39px] top-12 bottom-12 w-px bg-border"></div>

                  {/* Pickup */}
                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center shrink-0">
                      <div className="w-3 h-3 rounded-full bg-accent"></div>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-foreground/50">Pickup</span>
                      <p className="font-serif text-lg font-medium">{delivery.pickupLocation}</p>
                      <p className="text-sm text-foreground/60 font-medium">From Provider</p>
                    </div>
                  </div>

                  {/* Dropoff */}
                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-primary text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-foreground/50">Drop off</span>
                      <p className="font-serif text-lg font-medium">{delivery.dropoffLocation}</p>
                      <p className="text-sm text-foreground/60 font-medium">To Customer</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between border-t md:border-none border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-muted shrink-0 border border-border">
                      <img src={item.imageUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-foreground/50 block mb-1">Item delivering</span>
                      <p className="font-medium line-clamp-1">{item.title}</p>
                    </div>
                  </div>

                  {delivery.status === 'Pending' ? (
                    <button className="w-full bg-black text-white py-4 font-medium hover:bg-black/90 transition-colors uppercase tracking-widest text-sm">
                      Accept & Navigate
                    </button>
                  ) : (
                    <button className="w-full border-2 border-black bg-transparent text-black py-4 font-medium hover:bg-black hover:text-white transition-colors uppercase tracking-widest text-sm">
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
