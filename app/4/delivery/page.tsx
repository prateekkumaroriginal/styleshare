import { getDeliveries, getOrders, getItemById } from "@/lib/data";

export default function Design4DeliveryDashboard() {
  const deliveries = getDeliveries();
  const orders = getOrders();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 bg-zinc-950 min-h-screen">
      
      {/* Network Header */}
      <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-zinc-100 flex items-center gap-4 border-b border-zinc-800 pb-8 mb-12">
        Logistics Mesh
        <span className="text-[10px] font-bold text-indigo-400 bg-indigo-900/20 border border-indigo-500/50 px-3 py-1 -translate-y-4 hidden md:flex items-center gap-2">
           <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div> Node Active
        </span>
      </h1>

      {/* Grid Network Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 mb-16 shadow-xl shadow-black relative z-10">
        
        <div className="bg-zinc-950 border-t-8 border-transparent py-8 px-6 flex flex-col gap-2 group hover:bg-zinc-900 transition-colors">
          <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Unassigned Vectors</span>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold tracking-tighter text-zinc-100 group-hover:text-zinc-500 transition-colors">{deliveries.filter(d => d.status === 'Pending').length}</span>
            <span className="text-xs uppercase font-bold text-zinc-600 truncate border border-zinc-800 py-1 px-2">Awaiting Action</span>
          </div>
        </div>
        
        <div className="bg-zinc-950 border-t-8 border-indigo-600 py-8 px-6 flex flex-col gap-2 relative z-20 shadow-[0_0_30px_rgba(79,70,229,0.1)]">
          <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none"></div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-indigo-400">Mesh Transit LIVE</span>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold tracking-tighter text-zinc-100">{deliveries.filter(d => d.status === 'In Transit').length}</span>
            <span className="text-xs uppercase font-bold text-indigo-400 truncate border border-indigo-500/50 py-1 px-2 bg-indigo-900/30">Monitoring Active</span>
          </div>
        </div>
        
        <div className="bg-zinc-950 border-t-8 border-zinc-800 py-8 px-6 flex flex-col gap-2 group hover:bg-zinc-900 transition-colors">
          <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Resolved Cycles</span>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold tracking-tighter text-zinc-600">{deliveries.filter(d => d.status === 'Completed').length}</span>
            <span className="text-xs uppercase font-bold text-zinc-600 truncate border border-zinc-800 py-1 px-2">Log Closed</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 w-full relative z-0">
        {deliveries.map(delivery => {
          const order = orders.find(o => o.id === delivery.orderId)!;
          const item = getItemById(order.itemId)!;

          return (
            <div key={delivery.id} className="border border-zinc-800 bg-zinc-950 flex flex-col shadow-lg">
              
              <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/40">
                <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest uppercase text-zinc-500">
                   <span className="bg-zinc-950 border border-zinc-800 px-2 py-1 text-zinc-400">Trace: {delivery.id.split('-')[0]}</span>
                   <span className="hidden md:block w-px h-4 bg-zinc-700"></span>
                   <span className={`${delivery.status === 'Pending' ? 'text-yellow-600' : 'text-indigo-400'}`}>SYS_STATE: {delivery.status}</span>
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-700 px-2 flex items-center gap-2">
                   Estim_TTC: <span className="text-zinc-100">{delivery.etaMins}m</span>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row w-full p-0">
                
                {/* Visual Route */}
                <div className="p-8 md:p-12 lg:border-r border-zinc-800 flex flex-col gap-12 w-full lg:w-3/5 relative overflow-hidden group">
                   
                   {/* Background Grid Pattern */}
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px] pointer-events-none opacity-50"></div>
                   
                   <div className="absolute left-[39px] md:left-[55px] top-24 bottom-24 w-px border-l border-dashed border-zinc-700"></div>

                   <div className="flex items-start gap-8 relative z-10 w-full">
                      <div className="w-4 h-4 rounded-full bg-zinc-950 border-4 border-zinc-400 shrink-0 mt-3 md:mt-2"></div>
                      <div className="flex-1 bg-zinc-900/50 border border-zinc-800 p-4 relative backdrop-blur-sm">
                         <span className="absolute top-0 right-0 px-2 py-1 text-[8px] tracking-[0.2em] font-bold text-zinc-600 uppercase border-b border-l border-zinc-800 bg-zinc-950">Origin Node</span>
                         <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase text-zinc-100">{delivery.pickupLocation}</span>
                      </div>
                   </div>

                   <div className="flex items-start gap-8 relative z-10 w-full">
                      <div className="w-4 h-4 rounded-full bg-zinc-950 border-4 border-indigo-500 shrink-0 mt-3 md:mt-2 shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                      <div className="flex-1 bg-zinc-900/50 border border-zinc-800 p-4 relative backdrop-blur-sm">
                         <span className="absolute top-0 right-0 px-2 py-1 text-[8px] tracking-[0.2em] font-bold text-zinc-600 uppercase border-b border-l border-zinc-800 bg-zinc-950">Target Vector</span>
                         <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase text-zinc-100">{delivery.dropoffLocation}</span>
                      </div>
                   </div>
                </div>

                {/* Right Side Info */}
                <div className="w-full lg:w-2/5 flex flex-col border-t lg:border-t-0 border-zinc-800">
                   <div className="flex p-6 border-b border-zinc-800 gap-6 items-center flex-1 bg-zinc-900/20">
                     <div className="w-20 h-24 bg-zinc-900 border border-zinc-700 shrink-0 relative overflow-hidden group/img cursor-crosshair">
                       <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-300" />
                       <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay"></div>
                       <div className="absolute top-1 left-1 w-2 h-2 bg-zinc-950 border border-zinc-700"></div>
                     </div>
                     <div className="flex flex-col gap-2 relative">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Payload Integrity</span>
                        <p className="text-lg font-bold uppercase tracking-tight text-zinc-100 leading-tight line-clamp-2">{item.title}</p>
                        <p className="text-[10px] text-zinc-600 font-mono mt-1">ID: {item.id}</p>
                     </div>
                   </div>

                   <div className="flex w-full">
                     {delivery.status === 'Pending' ? (
                        <button className="w-full bg-indigo-600 text-white font-bold uppercase tracking-widest text-[10px] py-6 hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 group">
                          Accept Contract
                          <div className="w-1.5 h-1.5 bg-white shrink-0 group-hover:-translate-y-1 transition-transform rotate-45"></div>
                        </button>
                     ) : (
                        <button className="w-full bg-zinc-900 border-t md:border-t-0 border-zinc-800 text-zinc-400 font-bold uppercase tracking-widest text-[10px] py-6 hover:bg-zinc-800 hover:text-zinc-100 transition-colors">
                          Close Loop / Deliver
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
