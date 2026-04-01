import { getDeliveries, getOrders, getItemById } from "@/lib/data";
import { Navigation, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function Design3DeliveryDashboard() {
  const deliveries = getDeliveries();
  const orders = getOrders();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 bg-[#fdf2f8] min-h-[calc(100vh-80px)]">
      
      {/* 8-BIT Brutalist Header */}
      <h1 className="font-sans font-black text-6xl text-center uppercase text-black drop-shadow-[4px_4px_0_#fff] mb-12">
        DISPATCH 🕹️
      </h1>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-3 gap-6 mb-12">
        <div className="flex flex-col justify-center items-center text-center p-6 bg-yellow-300 border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] rotate-2 hover:-rotate-1 transition-transform">
          <Clock className="w-8 h-8 text-black mb-2 fill-white" />
          <span className="font-sans font-black text-5xl">{deliveries.filter(d => d.status === 'Pending').length}</span>
          <span className="font-black uppercase tracking-widest text-black/80 mt-2 bg-white px-3 py-1 border-2 border-black rounded-md">WAITING</span>
        </div>
        <div className="flex flex-col justify-center items-center text-center p-6 bg-blue-400 text-white border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] hover:translate-y-1 hover:shadow-none transition-all cursor-pointer">
          <Navigation className="w-8 h-8 mb-2 fill-yellow-400 text-black stroke-[3]" />
          <span className="font-sans font-black text-5xl text-black drop-shadow-[2px_2px_0_#fff]">{deliveries.filter(d => d.status === 'In Transit').length}</span>
          <span className="font-black uppercase tracking-widest text-black mt-2 bg-yellow-400 px-3 py-1 border-2 border-black rounded-md">TRANSIT 🚚</span>
        </div>
        <div className="flex flex-col justify-center items-center text-center p-6 bg-green-400 border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] -rotate-2 hover:rotate-1 transition-transform">
          <CheckCircle2 className="w-8 h-8 text-black mb-2 fill-white stroke-[3]" />
          <span className="font-sans font-black text-5xl">{deliveries.filter(d => d.status === 'Completed').length}</span>
          <span className="font-black uppercase tracking-widest text-black/80 mt-2 bg-white px-3 py-1 border-2 border-black rounded-md">DONE ✅</span>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {deliveries.map(delivery => {
          const order = orders.find(o => o.id === delivery.orderId)!;
          const item = getItemById(order.itemId)!;

          return (
            <div key={delivery.id} className="border-4 border-black rounded-3xl bg-white shadow-[8px_8px_0_0_#000] overflow-hidden">
              <div className="p-4 bg-orange-200 flex flex-wrap items-center justify-between border-b-4 border-black gap-4">
                <div className="flex items-center gap-4">
                  <span className="px-4 py-2 bg-black text-white text-sm font-black uppercase rounded-lg border-2 border-transparent shadow-[4px_4px_0_0_#facc15]">
                    ETA: {delivery.etaMins}M ⏳
                  </span>
                  <span className="text-xl font-black bg-white px-3 py-1 border-4 border-black rounded-xl">#{delivery.id.split('-')[0]}</span>
                </div>
                <span className={`text-xl font-black px-6 py-2 border-4 border-black shadow-[4px_4px_0_0_#000] rotate-2 ${delivery.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-300 text-black'}`}>
                  {delivery.status.toUpperCase()}
                </span>
              </div>
              
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:border-r-4 border-black flex flex-col gap-10 relative bg-[#bae6fd]">
                  
                  {/* Route Timeline Line */}
                  <div className="absolute left-[54px] top-16 bottom-16 w-2 bg-black opacity-20"></div>

                  {/* Pickup */}
                  <div className="flex gap-6 relative z-10 items-center">
                    <div className="w-16 h-16 rounded-2xl bg-white border-4 border-black flex items-center justify-center shrink-0 shadow-[4px_4px_0_0_#000]">
                      <div className="text-3xl">🏠</div>
                    </div>
                    <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] flex-1">
                      <span className="text-sm font-black uppercase text-black/50 block">PICKUP ZONE</span>
                      <p className="font-sans font-black text-2xl uppercase line-clamp-1">{delivery.pickupLocation}</p>
                    </div>
                  </div>

                  {/* Dropoff */}
                  <div className="flex gap-6 relative z-10 items-center">
                    <div className="w-16 h-16 rounded-2xl bg-black border-4 border-yellow-400 flex items-center justify-center shrink-0 shadow-[4px_4px_0_0_#000]">
                      <MapPin className="w-8 h-8 text-yellow-400" />
                    </div>
                    <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] flex-1">
                      <span className="text-sm font-black uppercase text-black/50 block">DROP ZONE</span>
                      <p className="font-sans font-black text-2xl uppercase line-clamp-1">{delivery.dropoffLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between border-t-4 md:border-none border-black bg-pink-100">
                  <div className="flex items-center gap-6 mb-8 bg-white border-4 border-black p-4 rounded-3xl shadow-[4px_4px_0_0_#000]">
                    <div className="w-24 h-24 bg-yellow-200 shrink-0 border-4 border-black rounded-2xl overflow-hidden rotate-2">
                      <img src={item.imageUrl} className="w-full h-full object-cover mix-blend-multiply" alt="" />
                    </div>
                    <div>
                      <span className="text-sm font-black bg-black text-white px-2 py-1 rounded-lg uppercase block w-max mb-2 border-2 border-black">THE PACKAGE 📦</span>
                      <p className="font-black text-xl uppercase leading-tight line-clamp-2">{item.title}</p>
                    </div>
                  </div>

                  {delivery.status === 'Pending' ? (
                    <button className="w-full bg-primary text-black py-6 border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] font-black text-2xl hover:translate-y-2 hover:shadow-[0px_0px_0_0_#000] hover:bg-black hover:text-white transition-all uppercase tracking-widest">
                      ACCEPT BOOST 🚀
                    </button>
                  ) : (
                    <button className="w-full bg-white text-black py-6 border-4 border-black rounded-2xl shadow-[6px_6px_0_0_#000] font-black text-2xl hover:translate-y-2 hover:shadow-[0px_0px_0_0_#000] hover:bg-green-400 transition-all uppercase tracking-widest">
                      SLAM DELIVERED ✅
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
