"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type CompanyMedia = {
  id: string;
  image_url: string;
  title: string | null;
  alt_text: string | null;
  description: string | null;
  display_order: number;
  is_active: boolean;
};

export default function CompanySlideshow({
  media,
  children,
}: {
  media: CompanyMedia[];
  /** Optional content rendered over the slides (e.g. hero copy + CTAs). */
  children?: React.ReactNode;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeMedia = media
    .filter((item) => item.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  useEffect(() => {
    if (activeMedia.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentIndex((current) =>
        current === activeMedia.length - 1
          ? 0
          : current + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [activeMedia.length]);

  if (activeMedia.length === 0) {
    return null;
  }

  const currentImage = activeMedia[currentIndex];

  return (
    <section className="relative w-full overflow-hidden bg-gray-900 md:flex md:min-h-[min(650px,75vh)] md:items-center">
      {/* Main Image — absolute background layer so the hero can grow with
          its content on phones (buttons never get clipped on Androids). */}
      <div className="absolute inset-0">
        <Image
          key={currentImage.id}
          src={currentImage.image_url}
          alt={
            currentImage.alt_text ||
            currentImage.title ||
            "Regime Energy Services"
          }
          fill
          sizes="100vw"
          // LCP candidate: load the first hero slide with high priority;
          // subsequent slides are swapped client-side by the same element.
          priority={currentIndex === 0}
          className="object-cover"
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-slate-900/20" />
      </div>

      {/* Hero overlay content (homepage headline + actions) */}
      {children && (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
          {children}
        </div>
      )}

      {/* Slide indicators and manual navigation controls are hidden.
          Slides continue to transition automatically. */}
    </section>
  );
}