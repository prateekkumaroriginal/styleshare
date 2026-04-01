import { getOrders, getItemById, getProviderById } from "@/lib/data";
import Link from "next/link";
import { Package, Truck, Check, RefreshCcw } from "lucide-react";

export default function Design3Orders() {
  const orders = getOrders();

  const getStatusBanner = (status: string) => {
    switch (status) {
      case "Confirmed": return "bg-primary text-black";
      case "Picked Up": return "bg-blue-400 text-black";
      case "Delivered": return "bg-green-400 text-black";
      case "Returned": return "bg-purple-300 text-black";
      default: return "bg-yellow-300 text-black";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 bg-zinc-50 min-h-screen pb-20">
      
      <div className="mb-12 bg-white border-4 border-black p-6 rounded-3xl shadow-[6px_6px_0_0_#000] -rotate-1 inline-block">
        <h1 className="font-sans font-black text-5xl uppercase text-black mb-2">MY STUBS 🎫</h1>
        <p className="text-black font-bold text-xl uppercase tracking-widest">Track your active drops & grabs.</p>
      </div>

      <div className="flex flex-col gap-10">
        {orders.map(order => {
          const item = getItemById(order.itemId)!;
          const provider = getProviderById(order.providerId)!;
          const bannerClass = getStatusBanner(order.status);

          return (
            <div key={order.id} className="group relative flex border-4 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0_0_#000] bg-white hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#000] transition-all">
              
              {/* Ticket Left Side (main info) */}
              <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
                
                <Link href={`/${3}/item/${item.id}`} className="w-32 h-32 md:w-40 md:h-40 bg-pink-100 shrink-0 border-4 border-black shadow-[4px_4px_0_0_#000] rounded-xl overflow-hidden -rotate-2 group-hover:rotate-0 transition-transform">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover mix-blend-multiply" />
                </Link>
                
                <div className="flex flex-col flex-1 w-full text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                    <span className="px-3 py-1 bg-black text-white text-xs font-black tracking-widest uppercase rounded-lg border-2 border-black">
                      {order.type}
                    </span>
                    <span className="text-sm text-black font-bold bg-yellow-300 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_#000]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <Link href={`/${3}/item/${item.id}`} className="font-sans font-black text-3xl hover:underline decoration-4 underline-offset-4 line-clamp-2 uppercase">
                    {item.title}
                  </Link>
                  <p className="text-sm font-bold bg-cyan-200 border-2 border-black px-2 py-1 rounded-md mt-2 w-max mx-auto md:mx-0 shadow-[2px_2px_0_0_#000]">
                    SELLER: {provider.name.split(' ')[0]}
                  </p>
                  
                  <div className="mt-6 flex flex-wrap gap-4 items-end justify-center md:justify-start">
                    <span className="font-black text-4xl">₹{order.totalAmount}</span>
                    {order.type === 'RENT' && <span className="font-bold text-xl uppercase mb-1">/ {order.rentDays} DAYS ⌛</span>}
                  </div>
                </div>
              </div>

              {/* Ticket Perforation dividing line */}
              <div className="hidden md:flex flex-col justify-center border-l-4 border-black border-dashed bg-zinc-100 w-6 items-center overflow-hidden">
                 {/* Fake perforation circles */}
                 {Array.from({length: 12}).map((_, i) => (
                   <div key={i} className="w-4 h-4 bg-zinc-50 rounded-full border-4 border-black -ml-6 my-1"></div>
                 ))}
              </div>

              {/* Ticket Right Side (stub with status) */}
              <div className={`w-full md:w-64 border-t-4 md:border-t-0 md:border-l-4 border-black flex flex-col items-center justify-center p-6 ${bannerClass}`}>
                <div className="w-full text-center border-4 border-black bg-white rounded-2xl p-4 shadow-[4px_4px_0_0_#000] rotate-2">
                  <span className="text-xs uppercase tracking-widest text-black/60 font-black block mb-1">CURRENT STATUS</span>
                  <span className="font-black text-2xl text-black uppercase">{order.status}</span>
                </div>
                
                <div className="mt-8 mx-auto w-full max-w-[150px] opacity-80 mix-blend-multiply flex flex-col gap-1">
                   {/* Fake Barcode SVG */}
                   <svg width="100%" height="40" preserveAspectRatio="none">
                      <rect x="0" width="4" height="40" fill="#000"/>
                      <rect x="6" width="2" height="40" fill="#000"/>
                      <rect x="12" width="8" height="40" fill="#000"/>
                      <rect x="24" width="2" height="40" fill="#000"/>
                      <rect x="28" width="10" height="40" fill="#000"/>
                      <rect x="42" width="6" height="40" fill="#000"/>
                      <rect x="52" width="2" height="40" fill="#000"/>
                      <rect x="58" width="12" height="40" fill="#000"/>
                      <rect x="74" width="4" height="40" fill="#000"/>
                      <rect x="82" width="6" height="40" fill="#000"/>
                      <rect x="92" width="8" height="40" fill="#000"/>
                   </svg>
                   <p className="font-mono text-center text-xs tracking-[0.2em] font-bold text-black">{order.id.slice(0, 10).toUpperCase()}</p>
                </div>
                
                <div className="mt-8 w-full">
                  {order.status === "Delivered" && order.type === "RENT" ? (
                    <button className="w-full py-3 bg-black text-white font-black uppercase rounded-xl border-4 border-white shadow-[4px_4px_0_0_#000] hover:bg-white hover:text-black hover:border-black transition-colors">
                      END RENTAL ↩️
                    </button>
                  ) : (
                    <button className="w-full py-3 bg-transparent text-black border-4 border-black font-black uppercase rounded-xl hover:bg-black hover:text-white transition-colors">
                      LIVE TRACK 📍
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
