import { getDeliveries, getOrders, getItemById } from "@/lib/data";

export default function Design2DeliveryDashboard() {
  const deliveries = getDeliveries();
  const orders = getOrders();

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 bg-white min-h-[calc(100vh-80px)] w-full">
      
      {/* Brutalist Typographic Header */}
      <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 mb-16 leading-none">
        Dispatch Operations.
      </h1>

      {/* Minimal Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 border-t border-b border-zinc-200 py-12">
        <div className="flex flex-col gap-2">
          <span className="text-sm uppercase tracking-widest font-medium text-zinc-500">Awaiting Assignment</span>
          <span className="text-6xl font-light tracking-tighter text-zinc-900">{deliveries.filter(d => d.status === 'Pending').length}</span>
        </div>
        <div className="flex flex-col gap-2 relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-200 -ml-4 hidden md:block"></div>
          <span className="text-sm uppercase tracking-widest font-medium text-zinc-900 flex items-center gap-3">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse"></span>
            Active Transit
          </span>
          <span className="text-6xl font-light tracking-tighter text-zinc-900">{deliveries.filter(d => d.status === 'In Transit').length}</span>
        </div>
        <div className="flex flex-col gap-2 relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-200 -ml-4 hidden md:block"></div>
          <span className="text-sm uppercase tracking-widest font-medium text-zinc-500">Fulfilled Today</span>
          <span className="text-6xl font-light tracking-tighter text-zinc-400">{deliveries.filter(d => d.status === 'Completed').length}</span>
        </div>
      </div>

      <div className="flex flex-col gap-24">
        {deliveries.map(delivery => {
          const order = orders.find(o => o.id === delivery.orderId)!;
          const item = getItemById(order.itemId)!;

          return (
            <div key={delivery.id} className="flex flex-col group border-t border-zinc-200 pt-12 relative w-full">
              
              {/* Very minimal header line */}
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold tracking-widest uppercase text-zinc-900">Task {delivery.id.split('-')[0]}</span>
                  <span className="hidden md:inline-block w-8 h-px bg-zinc-300"></span>
                  <span className={`text-xs font-medium tracking-widest uppercase ${delivery.status === 'Pending' ? 'text-zinc-500' : 'text-zinc-900'}`}>
                    {delivery.status}
                  </span>
                </div>
                <div className="text-sm font-medium tracking-wider text-zinc-900 border border-zinc-200 px-4 py-2">
                  ETA: {delivery.etaMins} Min
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-16 md:gap-32 items-start w-full">
                
                {/* Route Diagram Thin */}
                <div className="flex-1 w-full relative flex flex-col gap-8">
                  <div className="absolute left-3 top-4 bottom-4 w-px bg-zinc-200 group-hover:bg-zinc-300 transition-colors"></div>
                  
                  <div className="flex gap-8 relative z-10 items-start">
                    <div className="w-6 h-6 rounded-full border border-zinc-400 bg-white flex shrink-0 mt-1"></div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Origin</span>
                      <p className="text-2xl font-light tracking-tight text-zinc-900">{delivery.pickupLocation}</p>
                    </div>
                  </div>

                  <div className="flex gap-8 relative z-10 items-start">
                    <div className="w-6 h-6 rounded-full border-4 border-zinc-900 bg-white flex shrink-0 mt-1"></div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Destination</span>
                      <p className="text-2xl font-light tracking-tight text-zinc-900">{delivery.dropoffLocation}</p>
                    </div>
                  </div>
                </div>

                {/* Package Info Thin */}
                <div className="w-full md:w-[400px] flex flex-col gap-8 mt-12 md:mt-0 p-8 border border-zinc-100 bg-zinc-50">
                  <div className="w-full aspect-video bg-zinc-100 overflow-hidden relative">
                    <img src={item.imageUrl} className="w-full h-full object-cover grayscale opacity-70" alt="" />
                    <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest font-semibold bg-white px-2 py-1 shadow-sm">
                      {order.type} Order
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                     <p className="text-lg font-medium text-zinc-900 tracking-tight leading-snug line-clamp-2">{item.title}</p>
                     <p className="text-sm text-zinc-500">ID: {item.id.slice(0,8).toUpperCase()}</p>
                  </div>

                  {delivery.status === 'Pending' ? (
                    <button className="w-full bg-zinc-900 text-white py-4 font-semibold tracking-wide text-sm uppercase mt-4 hover:bg-zinc-800 transition-colors">
                      Accept Assignment
                    </button>
                  ) : (
                    <button className="w-full bg-white border border-zinc-200 text-zinc-900 py-4 font-semibold tracking-wide text-sm uppercase mt-4 hover:bg-zinc-50 transition-colors">
                      Confirm Drop-off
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
