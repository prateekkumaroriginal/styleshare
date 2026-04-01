import { getStories, getProviders, getItems } from "@/lib/data";
import Stories from "@/components/stories";
import ItemCard from "@/components/designs/d1/item-card";
import { Category } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Design1Home() {
  const stories = getStories();
  const providers = getProviders();
  const items = getItems();

  const categories: Category[] = ["All", "Dresses", "Jackets", "Suits", "Ethnic", "Tops", "Bottoms", "Accessories"];

  return (
    <div className="flex flex-col gap-10">
      
      {/* Hero Stories Section */}
      <section className="border-b border-border/50 pb-6 pt-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between px-4 mb-4">
            <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-wide">
              Style Stories
            </h2>
          </div>
          <Stories 
            stories={stories} 
            providers={providers} 
            items={items}
            avatarClassName="ring-offset-2 ring-offset-background"
          />
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-5xl mx-auto px-4 w-full">
        <Tabs defaultValue="All" className="w-full">
          <div className="flex items-center justify-center md:justify-between border-b border-border/30 pb-4 mb-8">
            <h2 className="hidden md:block font-serif text-3xl font-medium tracking-wide">
              The Collection
            </h2>
            <div className="overflow-x-auto no-scrollbar w-full md:w-auto">
              <TabsList className="bg-transparent gap-6 h-auto p-0 min-w-max">
                {categories.map(cat => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary border-transparent rounded-none px-1 py-2 text-sm uppercase tracking-widest font-medium text-foreground/60 data-[state=active]:text-primary"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          {categories.map(cat => (
            <TabsContent key={cat} value={cat} className="mt-0">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-16">
                {items
                  .filter(item => cat === "All" || item.category === cat)
                  .map(item => (
                  <ItemCard 
                    key={item.id} 
                    item={item} 
                    provider={providers.find(p => p.id === item.providerId)} 
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
      
    </div>
  );
}
