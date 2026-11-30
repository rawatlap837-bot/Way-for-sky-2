import { useEffect, useRef, useState } from "react";
import Section from "../components/Section.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

// Only the files that really exist in public/campus-optimized
const imageFiles = [
  "WhatsApp Image 2026-11-23 at 4.03.49 PM.webp",
  "WhatsApp Image 2026-11-23 at 4.03.50 PM.webp",
  "WhatsApp Image 2026-11-23 at 4.03.50 PM (1).webp",
  "WhatsApp Image 2026-11-23 at 4.03.50 PM (2).webp",
  "WhatsApp Image 2026-11-23 at 4.03.51 PM.webp",
  "WhatsApp Image 2026-11-23 at 4.03.51 PM (2).webp",
  "WhatsApp Image 2026-11-23 at 4.03.52 PM (2).webp",
  "WhatsApp Image 2026-11-23 at 4.03.53 PM.webp",
  "WhatsApp Image 2026-11-23 at 4.03.53 PM (1).webp",
  "WhatsApp Image 2026-11-23 at 4.08.42 PM (2).webp",
];

// encodeURI makes the spaces in the file names safe for the browser
const campusImages = imageFiles.map((name) =>
  encodeURI(`/campus-optimized/${name}`)
);

const AUTOPLAY_MS = 4500;

// Campus photo slider (id="campus").
function Campus() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const thumbsRef = useRef(null);
  const total = campusImages.length;

  function goTo(index) {
    setActiveIndex((index + total) % total);
  }

  // Auto-play: moves to the next slide, stops while the user interacts
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, total]);

  // Keep the active thumbnail centered in the thumbnail strip
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[activeIndex];
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeIndex]);

  // Swipe support for mobile
  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  }

  function handleTouchEnd(e) {
    if (touchStartX.current !== null) {
      const diff = e.changedTouches[0].clientX - touchStartX.current;
      if (diff < -50) goTo(activeIndex + 1);
      if (diff > 50) goTo(activeIndex - 1);
    }
    touchStartX.current = null;
    setIsPaused(false);
  }

  // Arrow keys when the slider is focused
  function handleKeyDown(e) {
    if (e.key === "ArrowRight") goTo(activeIndex + 1);
    if (e.key === "ArrowLeft") goTo(activeIndex - 1);
  }

  return (
    <Section id="campus" className="border-y border-[#173956] bg-[#071D36] text-white">
      <SectionHeading
        className="mb-10"
        eyebrow="Inside the Academy"
        title="A learning space built around aviation."
        text="Give students and parents a closer look at the classroom environment, learning tools and the way lessons are delivered."
        light
      />

      {/* Main slider */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="WayForSky Academy campus photos"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative h-[320px] overflow-hidden rounded-3xl bg-[#0b2a49] shadow-card outline-none sm:h-[440px] lg:h-[540px]"
      >
        {campusImages.map((image, index) => (
          <div
            key={image}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
          >
            {/* Blurred copy fills the empty sides */}
            <img
              src={image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />

            {/* Full photo, nothing cropped */}
            <img
              src={image}
              alt={`WayForSky Academy campus view ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              className="relative h-full w-full object-contain"
            />
          </div>
        ))}

        {/* Previous / Next buttons */}
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-[#071D36] shadow-lg transition hover:bg-white sm:left-5 sm:h-12 sm:w-12"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-[#071D36] shadow-lg transition hover:bg-white sm:right-5 sm:h-12 sm:w-12"
        >
          ›
        </button>

        {/* Slide counter */}
        <span className="absolute right-4 top-4 z-20 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          {activeIndex + 1} / {total}
        </span>

        {/* Caption + dots */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent px-5 pb-4 pt-14 sm:px-8 sm:pb-6">
          <strong className="text-base sm:text-xl">WayForSky Aviation Academy</strong>
          <span className="text-xs text-[#d7e4ef]">
            Classroom environment · Digital learning · DGCA subject preparation
          </span>

          <div className="mt-1 flex gap-1.5">
            {campusImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to photo ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div
        ref={thumbsRef}
        className="relative mt-4 flex gap-2 overflow-x-auto pb-2 sm:gap-3"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {campusImages.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show photo ${index + 1}`}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${index === activeIndex
                ? "border-white opacity-100"
                : "border-transparent opacity-50 hover:opacity-90"
              }`}
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </Section>
  );
}

export default Campus;