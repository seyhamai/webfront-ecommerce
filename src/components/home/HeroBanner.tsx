"use client";
import { useEffect, useState } from "react";
import { getBanners } from "@/services/slider.service";
import type { Slider } from "@/types/slider";
import ButtonX from "@/components/ui/ButtonX";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
export default function HeroBanner() {
  const [banners, setBanners] = useState<Slider[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadBanners() {
      try {
        const data = await getBanners();

        if (!cancelled) {
          setBanners(data);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load banners.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBanners();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (banners.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 10000);

    return () => window.clearInterval(timer);
  }, [banners.length]);

  if (loading) {
    return (
      <section className="flex min-h-[570px] items-center justify-center bg-[#f2f0f1]">
        <p className="text-gray-600">Loading collection...</p>
      </section>
    );
  }

  if (error || banners.length === 0) {
    return (
      <section className="flex min-h-[400px] items-center justify-center bg-[#f2f0f1] px-6">
        <p className="text-center text-gray-600">
          {error || "No banners available."}
        </p>
      </section>
    );
  }

  const slide = banners[activeIndex];

  const previousSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + banners.length) % banners.length,
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % banners.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#f2f0f1]">
      <div className="relative mx-auto max-w-[1240px]">
        {/* Background image: large screens only */}
        <div
          key={slide.id}
          className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:block"
          style={{ backgroundImage: `url("${slide.image_url}")` }}
          role="img"
          aria-label={slide.title ?? "banner"}
        />

        {/* Gradient: large screens only */}
        {/* <div className="absolute inset-0 hidden bg-gradient-to-r from-[#f2f0f1] from-15% via-[#f2f0f1]/95 via-40% to-transparent to-80% md:block" /> */}

        {/* Text content */}
        <div className="relative z-10 flex flex-col items-start justify-start px-3 pt-5 pb-5 sm:px-15 sm:pt-10 md:min-h-[610px] md:justify-center md:px-10 md:pt-0 md:pb-16 lg:px-20">
          <p className="mb-3 text-xs font-semibold tracking-widest text-gray-500 lg:text-white/80">
            {slide.subtitle}
          </p>

          <h1 className="max-w-[620px] text-3xl font-black leading-[0.98] tracking-tight text-black sm:text-4xl lg:text-5xl lg:text-white xl:text-6xl">
            {slide.title}
          </h1>

          <Link href="/products">
            <ButtonX variant="primary" size="lg" className="mt-5 min-w-[160px]">
              {slide.link_url ?? "Shop Now"}
            </ButtonX>
          </Link>

          {/* Mobile image */}
          <div className="mt-3 h-[220px] w-full overflow-hidden rounded-xl sm:h-[300px] md:hidden">
            <img
              src={slide.image_url ?? "/images/banner-placeholder.png"}
              alt={slide.title ?? "banner"}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {banners.length > 1 && (
          <>
            {/* Arrows: hidden on mobile, visible from md */}
            <ButtonX
              variant="ghost"
              iconOnly
              onClick={previousSlide}
              aria-label="Previous banner"
              className="!hidden md:!inline-flex absolute  left-2 top-1/2 z-20 -translate-y-1/2 rounded-full"
            >
              <FiChevronLeft size={30} />
            </ButtonX>

            <ButtonX
              variant="ghost"
              iconOnly
              onClick={nextSlide}
              aria-label="Next banner"
              className="hidden! md:inline-flex! absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full "
            >
              <FiChevronRight size={30} />
            </ButtonX>

            {/* Dots: hidden on mobile, visible from md */}
            <div className="!hidden md:!flex absolute bottom-3 left-1/2 z-20 -translate-x-1/2 gap-2 md:bottom-5">
              {banners.map((banner, index) => (
                <button
                  key={banner.id}
                  type="button"
                  aria-label={`Go to banner ${index + 1}`}
                  aria-current={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === index ? "w-7 bg-black" : "w-2.5 bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
