'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProjectMedia } from "@/features/projects/types/projects.types";
import type { CarouselApi } from "@/shared/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/components/ui/carousel";
import { cn } from "@/shared/utils/cn";

interface ProjectCarouselProps {
  readonly items: readonly ProjectMedia[];
}

const CAROUSEL_AUTOPLAY_DELAY_MS = 5000;

export function ProjectCarousel({ items }: ProjectCarouselProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    const handleSelect = () => {
      setActiveIndex(carouselApi.selectedScrollSnap());
    };

    handleSelect();
    carouselApi.on("select", handleSelect);

    return () => {
      carouselApi.off("select", handleSelect);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    carouselApi.scrollTo(0);
    setActiveIndex(0);
  }, [carouselApi, items.length]);

  useEffect(() => {
    if (!carouselApi || items.length <= 1) {
      return;
    }

    const id = window.setInterval(() => {
      if (carouselApi.canScrollNext()) {
        carouselApi.scrollNext();
      } else {
        carouselApi.scrollTo(0);
      }
    }, CAROUSEL_AUTOPLAY_DELAY_MS);

    return () => {
      window.clearInterval(id);
    };
  }, [carouselApi, items.length]);

  return (
    <div className="relative h-full">
      <Carousel
        className="group h-full"
        setApi={setCarouselApi}
        opts={{ loop: true, align: "start" }}
      >
        <CarouselContent className="h-full">
          {items.map((item) => (
            <CarouselItem key={item.src} className="h-full basis-full">
              <div className="relative aspect-video overflow-hidden bg-muted/30">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 520px, (min-width: 768px) 45vw, 90vw"
                  priority={item.priority}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {items.length > 1 ? (
          <>
            <CarouselPrevious
              variant="ghost"
              size="icon"
              className="left-2 rounded-full border border-border bg-background/80 shadow-lg backdrop-blur-sm transition focus-visible:ring-2 focus-visible:ring-ring"
            />
            <CarouselNext
              variant="ghost"
              size="icon"
              className="right-2 rounded-full border border-border bg-background/80 shadow-lg backdrop-blur-sm transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </>
        ) : null}
      </Carousel>
      {items.length > 1 ? (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
          {items.map((item, index) => (
            <span
              key={item.src}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-all",
                index === activeIndex
                  ? "bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.5)]"
                  : "bg-muted-foreground/30"
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
