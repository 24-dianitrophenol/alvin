import { useState, useEffect, useCallback } from 'react';
import ImageCarousel from '../components/ImageCarousel';
import { GALLERY_PHOTOS, SLIDER_PHOTOS, type GalleryPhoto } from '../data/celebrationData';

export default function PhotosPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleOpenFromSlider = (photo: GalleryPhoto) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.url === photo.url);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const activeLightboxPhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-2">
            Class of 2026{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Alvin (CEO), Farid (General Manager), Joel (HR) &amp; Class of 2026 graduation memories.
          </p>
        </div>

        {/* Pure-Image Featured Slider (Zero Text Inside Container) */}
        <section className="mb-12 sm:mb-14">
          <ImageCarousel images={SLIDER_PHOTOS} onOpenLightbox={handleOpenFromSlider} />
        </section>

        {/* Pure-Image Full Gallery Grid — Photos Only Occupying Container Completely */}
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {GALLERY_PHOTOS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo ${index + 1}`}
                className="group relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-emerald-100 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <img
                  src={photo.url}
                  onError={(e) => {
                    if (photo.fallbackUrl && e.currentTarget.src !== photo.fallbackUrl) {
                      e.currentTarget.src = photo.fallbackUrl;
                    }
                  }}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Minimal Fullscreen Lightbox — Pure Photo + Free Font Awesome Controls */}
      {activeLightboxPhoto && (
        <div
          className="fixed inset-0 z-[10000] bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close"
            className="absolute top-4 right-5 sm:top-6 sm:right-7 p-2 text-white/85 hover:text-white transition-colors"
          >
            <i className="fa-solid fa-xmark text-3xl" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2 text-white/85 hover:text-white transition-transform hover:scale-110"
          >
            <i className="fa-solid fa-chevron-left text-2xl sm:text-3xl" aria-hidden="true" />
          </button>

          <img
            src={activeLightboxPhoto.url}
            onError={(e) => {
              if (
                activeLightboxPhoto.fallbackUrl &&
                e.currentTarget.src !== activeLightboxPhoto.fallbackUrl
              ) {
                e.currentTarget.src = activeLightboxPhoto.fallbackUrl;
              }
            }}
            alt={activeLightboxPhoto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2 text-white/85 hover:text-white transition-transform hover:scale-110"
          >
            <i className="fa-solid fa-chevron-right text-2xl sm:text-3xl" aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}
