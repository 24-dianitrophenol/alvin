import { useState, useEffect, useCallback } from 'react';
import type { GalleryPhoto } from '../data/celebrationData';

interface ImageCarouselProps {
  images: GalleryPhoto[];
  onOpenLightbox?: (photo: GalleryPhoto) => void;
}

export default function ImageCarousel({ images, onOpenLightbox }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = window.setInterval(nextSlide, 4500);
    return () => window.clearInterval(interval);
  }, [nextSlide, images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  if (!images.length) return null;

  return (
    <div className="w-full">
      {/* Pure Edge-to-Edge Slider Container — Zero Text Overlays */}
      <div className="relative w-full h-[54vh] sm:h-[65vh] md:h-[74vh] min-h-[320px] max-h-[720px] rounded-3xl overflow-hidden shadow-xl shadow-emerald-950/15 bg-emerald-950/10 select-none">
        {images.map((image, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={image.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={image.url}
                onError={(e) => {
                  if (image.fallbackUrl && e.currentTarget.src !== image.fallbackUrl) {
                    e.currentTarget.src = image.fallbackUrl;
                  }
                }}
                alt={image.alt}
                onClick={() => onOpenLightbox?.(image)}
                className="w-full h-full object-cover object-top cursor-zoom-in"
              />
            </div>
          );
        })}

        {/* Free Font Awesome Navigation Icons (No Shape/Box Containers) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous photo"
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2 text-white/90 hover:text-white transition-transform hover:scale-110 focus:outline-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
        >
          <i className="fa-solid fa-chevron-left text-2xl sm:text-3xl" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next photo"
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2 text-white/90 hover:text-white transition-transform hover:scale-110 focus:outline-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
        >
          <i className="fa-solid fa-chevron-right text-2xl sm:text-3xl" aria-hidden="true" />
        </button>
      </div>

      {/* Minimal Green-Gradient Dots */}
      <div className="flex justify-center items-center gap-2 mt-5">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'w-9 bg-gradient-to-r from-emerald-700 via-emerald-500 to-teal-500'
                : 'w-2.5 bg-emerald-200 hover:bg-emerald-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
