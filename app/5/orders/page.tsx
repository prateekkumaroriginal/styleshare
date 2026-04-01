import { getOrders, getItemById, getProviderById } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Design5Orders() {
  const orders = getOrders();

  return (
    <div className="w-full flex flex-col gap-12 pb-32 pt-8">
      
      {/* Soft Header */}
      <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-8">
         <span className="bg-white border border-stone-100 px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-stone-400 shadow-sm mb-6">Archive Tracker</span>
         <h1 className="text-4xl md:text-5xl font-light text-stone-800 tracking-tight leading-tight">
           Your Personal Order History
         </h1>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
        {orders.map(order => {
          const item = getItemById(order.itemId)!;
          const provider = getProviderById(order.providerId)!;

          return (
            <div key={order.id} className="bg-white rounded-[2.5rem] p-6 lg:p-8 flex flex-col md:flex-row gap-8 items-center shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-stone-50 hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all duration-500 group">
              
              {/* Soft Image Box */}
              <Link href={`/${5}/item/${item.id}`} className="w-full md:w-32 aspect-square bg-stone-100 rounded-[2rem] overflow-hidden shrink-0 shadow-inner group-hover:-translate-y-1 transition-transform">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </Link>
              
              {/* Fluid Details */}
              <div className="flex flex-col gap-2 flex-1 w-full mt-2 md:mt-0">
                 <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 bg-stone-50 border border-stone-100 px-3 py-1 rounded-full shadow-sm">ID: {order.id.slice(0, 8)}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border shadow-sm ${order.type === 'RENT' ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-stone-50 border-stone-100 text-stone-500'}`}>
                      {order.type} {order.type === 'RENT' && `${order.rentDays} Days`}
                    </span>
                 </div>

                 <Link href={`/${5}/item/${item.id}`} className="text-2xl font-serif italic text-stone-800 hover:text-rose-900 transition-colors mt-1">
                    {item.title}
                 </Link>
                 
                 <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs uppercase font-medium tracking-widest text-stone-400">Curator:</span>
                    <Link href={`/${5}/provider/${provider.id}`} className="text-sm font-semibold text-stone-600 hover:text-stone-900 transition-colors uppercase tracking-wide">
                      {provider.name}
                    </Link>
                 </div>
              </div>

              {/* Status Pill */}
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t border-stone-100 md:border-t-0 md:border-l md:border-stone-100 pt-6 md:pt-0 pl-0 md:pl-8 h-full w-full md:w-auto">
                 <div className="flex flex-col items-start md:items-end">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 mb-1">State</span>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm border ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-stone-50 text-stone-600 border-stone-200'}`}>
                      {order.status}
                    </span>
                 </div>
                 
                 <div className="flex flex-col items-end mt-4">
                    <span className="text-2xl font-light tracking-tight text-stone-800">
                      <span className="text-sm text-stone-400">₹</span>{order.totalAmount}
                    </span>
                 </div>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
