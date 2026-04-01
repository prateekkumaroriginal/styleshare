import { getDeliveries, getOrders, getItemById } from "@/lib/data";
import { Check, Clock, Package } from "lucide-react";

export default function Design5DeliveryDashboard() {
  const deliveries = getDeliveries();
  const orders = getOrders();

  return (
    <div className="w-full flex flex-col gap-12 pb-32 pt-8">
      
      {/* Soft Header */}
      <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-4">
         <span className="bg-white border border-stone-100 px-6 py-2 rounded-full text-[10px] font-bold tracking-widest text-rose-500 uppercase shadow-sm mb-6 flex items-center gap-2">
           <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse"></div> Live Courier Network
         </span>
         <h1 className="text-4xl md:text-5xl font-light text-stone-800 tracking-tight leading-tight">
           Dispatch Monitor
         </h1>
      </div>

      {/* Cloud KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full mb-12">
        
        <div className="bg-white rounded-[3rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-stone-50 flex flex-col items-center justify-center gap-2 relative overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
          <div className="absolute top-4 right-6 text-stone-100 group-hover:text-stone-200 transition-colors"><Clock className="w-24 h-24" /></div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 relative z-10 bg-white/50 px-2 rounded-full">Initiating</span>
          <span className="text-6xl font-serif italic text-stone-800 relative z-10">{deliveries.filter(d => d.status === 'Pending').length}</span>
        </div>
        
        <div className="bg-rose-50/50 rounded-[3rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-white flex flex-col items-center justify-center gap-2 relative overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
          <div className="absolute top-4 right-6 text-white group-hover:text-rose-100 transition-colors"><Package className="w-24 h-24" /></div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-rose-400 relative z-10 bg-white/50 px-2 rounded-full">In Transit</span>
          <span className="text-6xl font-serif italic text-stone-800 relative z-10">{deliveries.filter(d => d.status === 'In Transit').length}</span>
        </div>
        
        <div className="bg-white rounded-[3rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-stone-50 flex flex-col items-center justify-center gap-2 relative overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
          <div className="absolute top-4 right-6 text-stone-100 group-hover:text-stone-200 transition-colors"><Check className="w-24 h-24" /></div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 relative z-10 bg-white/50 px-2 rounded-full">Fulfilled</span>
          <span className="text-6xl font-serif italic text-stone-800 relative z-10">{deliveries.filter(d => d.status === 'Completed').length}</span>
        </div>
      </div>

      <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto">
        {deliveries.map(delivery => {
          const order = orders.find(o => o.id === delivery.orderId)!;
          const item = getItemById(order.itemId)!;

          return (
            <div key={delivery.id} className="bg-white rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-stone-50 flex flex-col overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all">
              
              <div className="flex items-center justify-between px-8 py-5 border-b border-stone-50 bg-stone-50/30">
                <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest uppercase text-stone-500">
                   <span className="bg-white shadow-sm border border-stone-100 rounded-full px-4 py-1.5 flex gap-2 items-center">
                     Track: {delivery.id.split('-')[0]}
                   </span>
                   <span className={`px-3 py-1 rounded-full ${delivery.status === 'Pending' ? 'bg-rose-50 text-rose-500' : 'bg-stone-100 text-stone-600'}`}>{delivery.status}</span>
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-stone-400 hidden md:flex items-center gap-2">
                   Estim Time: <span className="text-stone-800">{delivery.etaMins} Min</span>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row w-full p-6 lg:p-8 gap-8">
                
                {/* Visual Route */}
                <div className="flex flex-col gap-6 w-full lg:w-1/2 relative bg-stone-50 rounded-[2.5rem] p-8 shadow-inner border border-stone-100">
                   
                   <div className="absolute left-[59px] top-20 bottom-16 w-[3px] bg-stone-200 rounded-full"></div>

                   <div className="flex items-center gap-8 relative z-10 w-full group/loc">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm border-4 border-stone-200 shrink-0 mt-1 flex items-center justify-center text-stone-300 font-bold group-hover/loc:border-stone-400 transition-colors">A</div>
                      <div className="flex flex-col gap-1 w-full bg-white p-4 rounded-3xl shadow-sm border border-stone-50">
                         <span className="text-[10px] tracking-widest font-bold uppercase text-stone-400">Pickup Coordinate</span>
                         <span className="text-xl font-serif italic text-stone-800 leading-tight">{delivery.pickupLocation}</span>
                      </div>
                   </div>

                   <div className="flex items-center gap-8 relative z-10 w-full group/loc mt-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-[0_0_15px_rgba(244,63,94,0.3)] border-4 border-rose-300 shrink-0 mt-1 flex items-center justify-center text-rose-400 font-bold group-hover/loc:border-rose-400 transition-colors">B</div>
                      <div className="flex flex-col gap-1 w-full bg-white p-4 rounded-3xl shadow-sm border border-stone-50">
                         <span className="text-[10px] tracking-widest font-bold uppercase text-stone-400">Drop Coordinate</span>
                         <span className="text-xl font-serif italic text-stone-800 leading-tight">{delivery.dropoffLocation}</span>
                      </div>
                   </div>
                </div>

                {/* Right Side Info */}
                <div className="w-full lg:w-1/2 flex flex-col md:flex-row gap-6">
                   <div className="w-full md:w-40 aspect-[3/4] md:aspect-auto h-full bg-stone-100 rounded-[2rem] overflow-hidden rotate-0 md:-rotate-2 group-hover:rotate-0 transition-transform duration-700 shadow-sm border border-stone-100">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                   </div>
                   
                   <div className="flex flex-col justify-between py-2 flex-1 pt-6 md:pt-2">
                     <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 bg-stone-50 px-3 py-1.5 rounded-full w-max border border-stone-100 shadow-sm">Manifest: {item.category}</span>
                        <p className="text-2xl font-light text-stone-800 tracking-tight leading-tight line-clamp-2 mt-2">{item.title}</p>
                     </div>
                     
                     {delivery.status === 'Pending' ? (
                        <button className="w-full bg-stone-800 text-white font-medium text-xs tracking-widest uppercase py-4 rounded-full mt-8 shadow-lg shadow-stone-800/20 hover:bg-rose-900 transition-colors hover:-translate-y-1">
                          Accept Package
                        </button>
                     ) : (
                        <button className="w-full bg-stone-100 text-stone-600 border border-stone-200 font-medium text-xs tracking-widest uppercase py-4 rounded-full mt-8 hover:bg-white hover:shadow-sm transition-colors hover:-translate-y-1">
                          Confirm Delivery
                        </button>
                     )}
                   </div>
                </div>

              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
