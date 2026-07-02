"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [zooming, setZooming] = useState(false);

  return (
    <div className="flex gap-4">
      <div className="hidden flex-col gap-3 md:flex">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-16 overflow-hidden border transition-colors",
              active === i ? "border-ink" : "border-line"
            )}
          >
            <Image src={img.url} alt={img.alt} fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>

      <div
        className="relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden bg-surface"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setZoomPos({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        onMouseEnter={() => setZooming(true)}
        onMouseLeave={() => setZooming(false)}
      >
        <Image
          src={images[active].url}
          alt={images[active].alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300"
          style={{
            transform: zooming ? "scale(1.7)" : "scale(1)",
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
          }}
        />
      </div>
    </div>
  );
}
