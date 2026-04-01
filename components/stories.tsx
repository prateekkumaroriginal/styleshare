"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Story, Provider, Item } from "@/lib/types";

interface StoriesProps {
  stories: Story[];
  providers: Provider[];
  items: Item[];
  // Allows customizing the styling per design
  className?: string; 
  avatarClassName?: string;
}

export default function Stories({ stories, providers, items, className = "", avatarClassName = "" }: StoriesProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const PROGRESS_DURATION = 10000; // 10 seconds
  const UPDATE_INTERVAL = 50; // update progress every 50ms

  // Handle auto-advance
  useEffect(() => {
    if (activeIndex === null) {
      setProgress(0);
      return;
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Move to next story
          handleNext();
          return 0;
        }
        return prev + (100 / (PROGRESS_DURATION / UPDATE_INTERVAL));
      });
    }, UPDATE_INTERVAL);

    return () => clearInterval(timer);
  }, [activeIndex]);

  // Pause background scroll when story open
  useEffect(() => {
    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeIndex]);

  const handleNext = () => {
    if (activeIndex === null) return;
    if (activeIndex < stories.length - 1) {
      setActiveIndex(activeIndex + 1);
      setProgress(0);
    } else {
      setActiveIndex(null); // Close if last
    }
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
      setProgress(0);
    }
  };

  const openStory = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const activeStory = activeIndex !== null ? stories[activeIndex] : null;
  const activeProvider = activeStory ? providers.find(p => p.id === activeStory.providerId) : null;
  const activeItem = activeStory ? items.find(i => i.id === activeStory.itemId) : null;

  return (
    <>
      {/* Story Strip */}
      <div className={`overflow-x-auto pb-4 no-scrollbar ${className}`}>
        <div className="flex gap-4 px-4 w-max">
          {stories.map((story, index) => {
            const provider = providers.find(p => p.id === story.providerId);
            return (
              <button 
                key={story.id} 
                className="flex flex-col items-center gap-2 group outline-none"
                onClick={() => openStory(index)}
              >
                <div className={`relative p-[2px] rounded-full bg-linear-to-tr from-primary to-accent transition-transform group-hover:scale-105 ${avatarClassName}`}>
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-background">
                    <img 
                      src={story.thumbnailUrl} 
                      alt={provider?.name || "Story"} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-foreground/80 w-16 truncate text-center">
                  {provider?.name.split(' ')[0]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Fullscreen Player */}
      {activeIndex !== null && activeStory && (
        <div className="fixed inset-0 z-100 bg-black flex flex-col md:p-4 md:items-center justify-center">
          
          <div className="absolute top-4 right-4 z-50">
            <button 
              onClick={() => setActiveIndex(null)}
              className="p-2 bg-black/50 rounded-full text-white hover:bg-black/80 transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative w-full h-full md:max-w-md md:h-[85vh] md:rounded-2xl overflow-hidden bg-zinc-900 shadow-2xl">
            {/* Progress Bars */}
            <div className="absolute top-4 left-0 right-0 px-2 flex gap-1 z-20">
              {stories.map((s, idx) => (
                <div key={s.id} className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden backdrop-blur-sm">
                  <div 
                    className="h-full bg-white transition-all duration-75 ease-linear"
                    style={{ 
                      width: `${idx < activeIndex ? 100 : idx === activeIndex ? progress : 0}%` 
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Header info */}
            <div className="absolute top-8 left-4 right-4 z-20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/50">
                <img src={activeProvider?.avatarUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold text-shadow-sm">{activeProvider?.name}</p>
                <p className="text-white/80 text-xs">Styling the {activeItem?.brand} {activeItem?.category}</p>
              </div>
            </div>

            {/* Media */}
            <img 
              src={activeStory.videoUrl} 
              alt="Story Content"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient for text readability */}
            <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />

            {/* Navigation taps */}
            <div 
              className="absolute inset-y-16 left-0 w-1/3 z-10" 
              onClick={handlePrev}
            />
            <div 
              className="absolute inset-y-16 right-0 w-2/3 z-10" 
              onClick={handleNext}
            />

            {/* Navigation Buttons (Desktop) */}
            <button 
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              className="hidden md:flex absolute top-1/2 -left-16 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 -translate-y-1/2 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="hidden md:flex absolute top-1/2 -right-16 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 -translate-y-1/2 transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* CTA */}
            <div className="absolute bottom-6 left-4 right-4 z-20">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-white font-medium line-clamp-1">{activeItem?.title}</p>
                  <p className="text-white/80 text-sm">
                    {activeItem?.forRent ? `Rent for ₹${activeItem.rentPricePerDay}/day` : ""}
                    {activeItem?.forRent && activeItem?.forSale ? " • " : ""}
                    {activeItem?.forSale ? `Buy for ₹${activeItem.salePrice}` : ""}
                  </p>
                </div>
                <a 
                  href={`/1/item/${activeItem?.id}`}
                  className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-lg hover:bg-white/90 transition-colors"
                >
                  View
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
