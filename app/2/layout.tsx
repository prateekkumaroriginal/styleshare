import Nav from "@/components/designs/d2/nav";

export default function Design2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-minimal min-h-screen bg-white text-zinc-900 font-sans tracking-tight selection:bg-black selection:text-white">
      <Nav />
      {/* 
        Neo Minimal uses extreme whitespace. 
        pt-32 gives the minimal nav plenty of breathing room.
      */}
      <main className="pb-32 pt-32 font-sans w-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
