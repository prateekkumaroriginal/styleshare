import Nav from "@/components/designs/d4/nav";

export default function Design4Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-urban min-h-screen bg-zinc-950 text-zinc-300 font-mono text-sm selection:bg-indigo-600 selection:text-white pb-24 md:pb-0 md:pt-20">
      
      {/* Top Header - Mock Status Bar for Technical feel */}
      <div className="fixed top-0 left-0 right-0 h-8 bg-zinc-900 border-b border-zinc-800 z-40 hidden md:flex items-center justify-between px-4 text-[10px] uppercase tracking-widest text-zinc-500">
         <span>SYS.OP // THREADLY V.1</span>
         <span>[ STATUS: ACTIVE DROP ZONE ]</span>
         <span>SECURE CONNECTION</span>
      </div>

      <Nav />
      
      <main className="w-full overflow-hidden bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]">
        {children}
      </main>

    </div>
  );
}
