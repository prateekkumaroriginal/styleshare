import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const designs = [
    {
      id: "1",
      name: "Editorial Luxe",
      description: "Magazine-style, warm amber, elegant typography",
      color: "bg-amber-100 dark:bg-amber-900/30",
    },
    {
      id: "2",
      name: "Neo Minimal",
      description: "Forest green, crisp lines, generous whitespace",
      color: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      id: "3",
      name: "Vibrant Pop",
      description: "Coral pink, bold shapes, playful gradients",
      color: "bg-rose-100 dark:bg-rose-900/30",
    },
    {
      id: "4",
      name: "Urban Streetwear",
      description: "Electric indigo, high contrast, sharp edges",
      color: "bg-indigo-100 dark:bg-indigo-900/30",
    },
    {
      id: "5",
      name: "Soft Elegance",
      description: "Dusty rose, rounded corners, soft shadows",
      color: "bg-pink-100 dark:bg-pink-900/30",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen items-center py-20 px-4 bg-zinc-50 dark:bg-zinc-950 font-sans">
      <div className="w-full max-w-3xl space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome to Threadly
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            A hyperlocal clothing rental & resale marketplace. Choose a design variation below to explore the prototype.
          </p>
        </div>

        <div className="grid gap-4">
          {designs.map((design) => (
            <Link
              key={design.id}
              href={`/${design.id}`}
              className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center font-bold text-lg ${design.color} text-zinc-900 dark:text-zinc-100`}
                  >
                    /{design.id}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                      {design.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {design.description}
                    </p>
                  </div>
                </div>
                <div className="text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300">
                  <ArrowRight className="h-6 w-6" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
