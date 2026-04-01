import { getOrders, getItemById, getProviderById } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Design2Orders() {
  const orders = getOrders();

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 bg-white min-h-[calc(100vh-80px)]">
      
      {/* Minimal Header */}
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-900 mb-20 border-b border-zinc-200 pb-8">
        Transaction Archive
      </h1>

      {/* Extreme Minimal Table View */}
      <div className="flex flex-col border-t border-zinc-200 mt-12 w-full overflow-x-auto">
        
        {/* Table Header */}
        <div className="min-w-[800px] flex items-center py-4 border-b border-zinc-200 text-xs font-medium uppercase tracking-widest text-zinc-400">
          <div className="w-1/4">Order No.</div>
          <div className="w-1/4">Artifact</div>
          <div className="w-1/6">Date</div>
          <div className="w-1/6">Amount</div>
          <div className="w-1/6 text-right">Status</div>
        </div>

        {/* Rows */}
        {orders.map(order => {
          const item = getItemById(order.itemId)!;
          
          return (
            <div key={order.id} className="min-w-[800px] group flex items-center py-6 border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
              
              {/* ID & Type */}
              <div className="w-1/4 flex flex-col gap-1 pr-4">
                <span className="text-sm font-semibold tracking-wide text-zinc-900">{order.id.slice(0, 10).toUpperCase()}</span>
                <span className="text-xs uppercase tracking-widest text-zinc-400">{order.type}</span>
              </div>
              
              {/* Item Info */}
              <div className="w-1/4 flex items-center gap-4 pr-4">
                <div className="w-10 h-14 bg-zinc-100 shrink-0 relative overflow-hidden">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                </div>
                <Link href={`/${2}/item/${item.id}`} className="text-sm font-medium text-zinc-900 hover:text-zinc-500 transition-colors line-clamp-1">
                  {item.title}
                </Link>
              </div>

              {/* Date */}
              <div className="w-1/6 text-sm text-zinc-600">
                {new Date(order.createdAt).toLocaleDateString(undefined, {
                  month: 'short', day: 'numeric', year: 'numeric'
                })}
              </div>

              {/* Amount */}
              <div className="w-1/6 flex flex-col gap-1">
                <span className="text-sm font-semibold text-zinc-900">₹{order.totalAmount}</span>
                {order.type === 'RENT' && <span className="text-xs font-medium text-zinc-400">for {order.rentDays} days</span>}
              </div>

              {/* Status */}
              <div className="w-1/6 flex items-center justify-end gap-6 text-right">
                <span className={`text-xs font-medium uppercase tracking-widest ${order.status === 'Delivered' ? 'text-zinc-400' : 'text-zinc-900'}`}>
                  {order.status}
                </span>
                
                <button className="text-zinc-300 group-hover:text-zinc-900 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
