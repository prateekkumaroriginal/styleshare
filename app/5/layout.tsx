import Nav from "@/components/designs/d5/nav";

export default function Design5Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-soft min-h-screen bg-[#fafaf9] text-stone-800 font-sans tracking-wide selection:bg-rose-200 selection:text-stone-900 overflow-x-hidden">
      
      {/* 
        Soft Elegance relies on floating elements and fluid spacing. 
      */}
      <Nav />
      
      <main className="pb-32 pt-32 md:pt-40 font-sans w-full max-w-7xl mx-auto px-4 md:px-8">
        {children}
      </main>

    </div>
  );
}
