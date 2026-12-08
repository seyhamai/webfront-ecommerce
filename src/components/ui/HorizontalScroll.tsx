"use client";

import React, { useEffect, useRef, type ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type HorizontalScrollProps = {
  children: ReactNode;
  showArrows?: boolean;
  className?: string;
  contentClassName?: string;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
};

export default function HorizontalScroll({
  children,
  showArrows = false,
  className = "",
  contentClassName = "",
  activeIndex = 0,
  onActiveIndexChange,
}: HorizontalScrollProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  // Synchronize scroll position when activeIndex changes externally (thumbnail click)
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const childrenArray = Array.from(slider.children) as HTMLElement[];
    const targetItem = childrenArray[activeIndex];
    if (!targetItem) return;

    // Mark as programmatic scroll so handleScroll ignores intermediate events
    isScrollingRef.current = true;

    slider.scrollTo({
      left: targetItem.offsetLeft,
      behavior: "smooth",
    });

    // Reset lock after animation completes
    const timer = setTimeout(() => {
      isScrollingRef.current = false;
    }, 400);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  const scrollToIndex = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const childrenArray = Array.from(slider.children) as HTMLElement[];
    const maxIndex = childrenArray.length - 1;
    const nextIndex = Math.max(0, Math.min(index, maxIndex));
    const targetItem = childrenArray[nextIndex];

    if (targetItem) {
      isScrollingRef.current = true;
      slider.scrollTo({
        left: targetItem.offsetLeft,
        behavior: "smooth",
      });
      onActiveIndexChange?.(nextIndex);

      setTimeout(() => {
        isScrollingRef.current = false;
      }, 400);
    }
  };

  const handleScroll = () => {
    // Ignore scroll events triggered by programmatic scrolling/thumbnails
    if (isScrollingRef.current) return;

    const slider = sliderRef.current;
    if (!slider || !onActiveIndexChange) return;

    const sliderLeft = slider.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Infinity;

    Array.from(slider.children).forEach((child, index) => {
      const distance = Math.abs(
        (child as HTMLElement).getBoundingClientRect().left - sliderLeft,
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      onActiveIndexChange(closestIndex);
    }
  };

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div
        ref={sliderRef}
        onScroll={handleScroll}
        className={`flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full ${contentClassName}`}
      >
        {React.Children.map(children, (child, index) => (
          <div key={index} className="w-full shrink-0 snap-start">
            {child}
          </div>
        ))}
      </div>

      {showArrows && (
        <>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-black shadow-md disabled:opacity-30 cursor-pointer"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex >= React.Children.count(children) - 1}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-black shadow-md disabled:opacity-30 cursor-pointer"
          >
            <FiChevronRight />
          </button>
        </>
      )}
    </div>
  );
}
