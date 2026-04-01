import Nav from "@/components/designs/d3/nav";

export default function Design3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-vibrant min-h-screen bg-background text-foreground font-sans font-bold text-foreground/80 selection:bg-primary/20">
      
      {/* Brutalist Frame effect (optional, border around entire page) */}
      <div className="min-h-screen border-x-4 border-black/0 md:px-4">
        <Nav />
        {/* We use pt-28 to clear the giant nav marquee */}
        <main className="pb-20 pt-32 md:pt-40 font-sans max-w-7xl mx-auto bg-white min-h-[calc(100vh-80px)] border-x-4 border-b-4 border-black shadow-[8px_8px_0_0_#000] rounded-b-3xl overflow-hidden">
          {children}
        </main>
      </div>

    </div>
  );
}
