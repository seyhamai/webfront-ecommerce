"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface SliderProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  showArrows?: boolean;
}

export default function Slider({
  children,
  className = "",
  contentClassName = "",
  showArrows = true,
}: SliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    setCanScrollLeft(slider.scrollLeft > 0);
    setCanScrollRight(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1,
    );
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    updateArrows();

    const observer = new ResizeObserver(updateArrows);
    observer.observe(slider);

    return () => observer.disconnect();
  }, [updateArrows, children]);

  const scroll = (direction: "left" | "right") => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollBy({
      left:
        direction === "right"
          ? slider.clientWidth * 0.8
          : -slider.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div className={`relative min-w-0 ${className}`}>
      {showArrows && canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md"
        >
          <FiChevronLeft />
        </button>
      )}

      <div
        ref={sliderRef}
        onScroll={updateArrows}
        className={`flex min-w-0 gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide ${contentClassName}`}
      >
        {children}
      </div>

      {showArrows && canScrollRight && (
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md"
        >
          <FiChevronRight />
        </button>
      )}
    </div>
  );
}
