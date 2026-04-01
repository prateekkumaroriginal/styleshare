import Nav from "@/components/designs/d1/nav";

export default function Design1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-editorial min-h-screen bg-background text-foreground font-serif selection:bg-primary/20">
      <Nav />
      {/* Editorial look uses serif heading heavily, so making serif the default or selectively applying it.
          We will use font-sans for body and font-serif for headings where appropriate. */}
      <main className="pb-20 pt-20 md:pt-32 font-sans">
        {children}
      </main>
    </div>
  );
}
