import { getOrders, getItemById, getProviderById } from "@/lib/data";
import Link from "next/link";
import { Copyleft } from "lucide-react";

export default function Design4Orders() {
  const orders = getOrders();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 bg-zinc-950 min-h-screen">
      
      {/* HUD Header */}
      <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter text-zinc-100 flex items-center gap-4 mb-2">
        <div className="w-1.5 h-8 bg-zinc-600 hidden md:block"></div>
        Transaction Manifest
      </h1>
      <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-8 flex items-center justify-between w-full">
         <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-indigo-500 animate-pulse"></div> DB Connection Secure</span>
         <span>Hash: TRANSACT_v1.0.4</span>
      </div>

      <div className="flex flex-col gap-px bg-zinc-800 border-x border-b border-zinc-800 shadow-xl mt-12 w-full shadow-black">
        {orders.map(order => {
          const item = getItemById(order.itemId)!;
          const provider = getProviderById(order.providerId)!;

          return (
            <div key={order.id} className="group relative flex flex-col md:flex-row border-t border-zinc-500 bg-zinc-950 hover:bg-zinc-900 transition-colors">
              
              {/* Row Left: Core Info */}
              <div className="w-full md:w-1/3 flex p-6 md:p-8 border-b md:border-b-0 md:border-r border-zinc-800 gap-6 items-center">
                <Link href={`/${4}/item/${item.id}`} className="w-20 h-24 bg-zinc-900 border border-zinc-700 shrink-0 relative overflow-hidden group/img">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-300" />
                  <div className="absolute inset-0 bg-indigo-500/20 mix-blend-overlay"></div>
                </Link>
                <div className="flex flex-col gap-2">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 bg-zinc-900 px-2 w-max border border-zinc-800">SEQ: {order.id.slice(0, 8)}</span>
                   <Link href={`/${4}/item/${item.id}`} className="text-sm font-bold uppercase text-zinc-100 hover:text-indigo-400 transition-colors line-clamp-1">
                      {item.title}
                   </Link>
                   <span className="text-xs uppercase font-bold tracking-widest text-zinc-600">NODE: {provider.name.split(' ')[0]}</span>
                </div>
              </div>

              {/* Row Center: Data */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-y-4 p-6 md:p-8 bg-zinc-900/10 items-center border-b md:border-b-0 border-zinc-800">
                 
                 <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 w-full mb-1">Execution</span>
                    <span className={`text-xs font-bold uppercase px-2 py-1 w-max border ${order.type === 'RENT' ? 'bg-indigo-900/30 text-indigo-400 border-indigo-500/50' : 'bg-transparent text-zinc-300 border-zinc-700'}`}>
                      {order.type} {order.type === 'RENT' && `[${order.rentDays}D]`}
                    </span>
                 </div>

                 <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 w-full mb-1">Time_Hash</span>
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                 </div>

                 <div className="flex flex-col gap-1 col-span-2 md:col-span-1 border-t md:border-t-0 border-zinc-800 pt-4 md:pt-0 mt-4 md:mt-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 w-full mb-1">Value Transferred</span>
                    <span className="text-xl font-bold uppercase text-zinc-100 font-sans tracking-tighter">
                      <span className="text-zinc-500 font-mono text-[10px] mr-1 relative -top-1">₹</span>{order.totalAmount}
                    </span>
                 </div>

              </div>

              {/* Row Right: Status Vector */}
              <div className="w-full md:w-1/4 p-6 md:p-8 flex flex-col md:border-l border-zinc-800 relative justify-center bg-zinc-900/50">
                 <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Vector State</span>
                    <span className={`text-xs font-bold uppercase tracking-widest ${order.status === 'Delivered' ? 'text-emerald-500' : 'text-yellow-600'}`}>{order.status}</span>
                 </div>
                 
                 <div className="w-full bg-zinc-950 border border-zinc-800 h-2 mb-6">
                    <div className={`h-full ${order.status === 'Delivered' ? 'w-full bg-emerald-500' : 'w-2/3 bg-yellow-600 animate-pulse'}`}></div>
                 </div>

                 <button className="bg-transparent border border-zinc-700 text-[10px] text-zinc-300 hover:text-white hover:border-zinc-500 hover:bg-zinc-800 uppercase font-bold tracking-widest w-full py-2 transition-colors">
                    Access Trace Log
                 </button>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
