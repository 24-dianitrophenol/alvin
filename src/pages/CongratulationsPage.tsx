import { useEffect, useRef, useState } from 'react';
import TypewriterText from '../components/TypewriterText';
import { ALVIN_INFO, type PageView } from '../data/celebrationData';

interface CongratulationsPageProps {
  onNavigate: (page: PageView) => void;
}

export default function CongratulationsPage({ onNavigate }: CongratulationsPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), 60);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          videoEl.muted = false;
          const playPromise = videoEl.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              // Browser requires a user interaction before playing with sound;
              // native controls let the visitor start playback with full audio.
            });
          }
        } else if (!videoEl.paused) {
          videoEl.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  const whatsappHref = `https://wa.me/${ALVIN_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Congratulations CEO Alvin, General Manager Farid & HR Joel! Wishing the Tamu team & the Class of 2026 continued success!'
  )}`;

  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
        {/* HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div
            className={`lg:col-span-7 text-center lg:text-left transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <p className="text-sm sm:text-base font-semibold text-emerald-700 mb-3">
              Wishes from Tamu Billing System to Class of 2026
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.08] tracking-tight mb-5">
              Celebrating{' '}
              <TypewriterText
                text="Alvin"
                className="bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-500 bg-clip-text text-transparent inline-block"
                startDelay={300}
                loop={true}
              />
              <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-slate-700 mt-3">
                Software Engineer &amp; C.E.O, Tamu Billing System
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              Tamu Billing System proudly celebrates our CEO <strong className="text-slate-900">Alvin</strong>,
              alongside General Manager <strong className="text-slate-900">Farid</strong>, HR{' '}
              <strong className="text-slate-900">Joel</strong>, and every member of the{' '}
              <strong className="text-emerald-700">Class of 2026</strong>. Here is to the memories
              we built, the systems we engineered, and the bright chapters ahead.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-700/20 transition-all"
              >
                <span>View Gallery</span>
                <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white border border-emerald-300 hover:border-emerald-500 hover:bg-emerald-50 text-emerald-800 font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all"
              >
                <i className="fa-brands fa-whatsapp text-emerald-600 text-lg" aria-hidden="true" />
                <span>Send Wishes</span>
              </a>
            </div>

            {/* Clean Quick Page Links — Free Font Awesome Icons */}
            <div className="mt-8 pt-7 border-t border-emerald-200/70 flex flex-wrap items-center justify-center lg:justify-start gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => onNavigate('code')}
                className="inline-flex items-center gap-2 hover:text-emerald-700 transition-colors"
              >
                <i className="fa-solid fa-code text-emerald-600" aria-hidden="true" />
                <span>Class of 2026 in Code</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="inline-flex items-center gap-2 hover:text-emerald-700 transition-colors"
              >
                <i className="fa-solid fa-layer-group text-emerald-600" aria-hidden="true" />
                <span>Tamu Tech Systems</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="inline-flex items-center gap-2 hover:text-emerald-700 transition-colors"
              >
                <i className="fa-solid fa-graduation-cap text-emerald-600" aria-hidden="true" />
                <span>Alvin, Farid &amp; Joel</span>
              </button>
            </div>
          </div>

          {/* Right Column: Pure Portrait Occupying Container Completely */}
          <div
            className={`lg:col-span-5 transition-all duration-700 delay-150 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-3 bg-gradient-to-br from-emerald-400/30 via-green-300/20 to-teal-400/30 rounded-[2.5rem] blur-2xl -z-10" />
              <div className="aspect-[4/5] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-950/15 border-4 border-white bg-emerald-100">
                <img
                  src={encodeURI('/images/alvin 2.jpeg')}
                  onError={(e) => {
                    e.currentTarget.src = '/images/optimized/1.jpg';
                  }}
                  alt="Alvin — Software Engineer and C.E.O of Tamu Billing System"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* GRADUATION WEEK FREE SYSTEM OPERATIONS OFFER FROM TAMU BILLING SYSTEM */}
        <section className="rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white p-7 sm:p-11 lg:p-14 shadow-2xl shadow-emerald-950/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-200 text-sm font-semibold">
                <i className="fa-solid fa-gift text-emerald-300 text-base" aria-hidden="true" />
                <span>Graduation Week Celebration Offer — Tamu Billing System</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight">
                Free System Operations for the Entire Graduation Week
              </h2>

              <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed max-w-2xl">
                In celebration of our C.E.O <strong className="text-white">Alvin</strong> and the
                graduating <strong className="text-white">Class of 2026</strong>, Tamu Billing System
                and Tamu Tech are offering completely free system operations throughout graduation
                week. Start early and sign up today on <strong className="text-white">Tamu Billing System</strong> and{' '}
                <strong className="text-white">TamuPOS</strong>.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <a
                href={ALVIN_INFO.tamuBillingSignupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-3 shadow-md transition-all"
              >
                <i className="fa-solid fa-wifi text-emerald-600 text-base" aria-hidden="true" />
                <span>Sign Up — Tamu Billing System</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs text-emerald-600" aria-hidden="true" />
              </a>

              <a
                href={ALVIN_INFO.tamuPosSignupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 rounded-2xl bg-emerald-600/40 hover:bg-emerald-600/60 border border-emerald-300/40 text-white font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-3 transition-all"
              >
                <i className="fa-solid fa-cash-register text-emerald-200 text-base" aria-hidden="true" />
                <span>Sign Up — TamuPOS</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs text-emerald-200" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* THANKFULNESS & PRAISE TO GOD */}
        <section className="relative rounded-[2rem] bg-white/90 border border-emerald-200/80 shadow-xl shadow-emerald-950/5 p-7 sm:p-11 lg:p-14 text-center overflow-hidden">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-48 rounded-full bg-gradient-to-r from-emerald-200/45 via-teal-100/40 to-amber-100/40 blur-3xl" />

          <div className="relative max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-bold tracking-wide mb-5">
              <i className="fa-solid fa-hands-praying text-emerald-600" aria-hidden="true" />
              <span>Gratitude &amp; Thanksgiving to God</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4">
              All Glory to God for{' '}
              <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
                Every Victory
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
              We thank God for His goodness and for everything He has made possible — celebrating
              the success of every graduating student in the{' '}
              <strong className="text-slate-900">Class of 2026</strong>, and giving Him all the
              praise for <strong className="text-emerald-700">Tamu</strong> and every software and
              system we have built.
            </p>

            <blockquote className="rounded-2xl bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 border border-emerald-200/70 px-6 py-5 sm:px-8 sm:py-6">
              <p className="text-base sm:text-lg font-semibold italic text-emerald-950 leading-relaxed">
                &ldquo;I will give thanks to you, LORD, with all my heart; I will tell of all your
                wonderful deeds.&rdquo;
              </p>
              <footer className="mt-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-700">
                — Psalm 9:1
              </footer>
            </blockquote>
          </div>
        </section>

        {/* FEATURED VIDEO AT BOTTOM OF HOME PAGE — TEXT OUTSIDE CURVED CONTAINER */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Alvin{' '}
              <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
                The Voice of Computing
              </span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 bg-gradient-to-br from-emerald-400/30 via-green-300/20 to-teal-400/30 rounded-[2.5rem] blur-2xl -z-10" />
            <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-950/15 border-4 border-white bg-emerald-950">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover block"
              >
                <source src="/20261210_094021.mp4#t=0.1" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        {/* SUBTLE 2026 GRADUATION EMBLEM FOOTER */}
        <footer className="text-center pt-4 pb-6">
          <img
            src="/images/Background.jpg"
            alt="Congrats 2026"
            className="w-36 sm:w-44 h-auto mx-auto object-contain mix-blend-multiply mb-3"
          />
          <p className="text-xl sm:text-2xl font-black bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Class of 2026
          </p>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            Celebration &amp; Wishes from Tamu Billing System — Honoring CEO Alvin, General Manager Farid, HR Joel &amp; Classmates
          </p>
        </footer>
      </div>
    </main>
  );
}
