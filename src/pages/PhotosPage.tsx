import { useState } from 'react';
import ImageCarousel from '../components/ImageCarousel';
import AnimatedBorder from '../components/AnimatedBorder';

export default function PhotosPage() {
  const [isVisible, setIsVisible] = useState(false);

  setTimeout(() => setIsVisible(true), 100);

  const images = [
    { url: '/images/9.jpg', title: 'Celebration 9', description: '' },
    { url: '/images/8.jpg', title: 'Celebration 8', description: '' },
    { url: '/images/12.jpg', title: 'Celebration 12', description: '' },
    { url: '/images/13.jpg', title: 'Celebration 13', description: '' },
    { url: '/images/10.jpg', title: 'Celebration 10', description: '' },
    { url: '/images/3.jpg', title: 'Celebration 3', description: '' },
    { url: '/images/1.jpg', title: 'Celebration 1', description: '' },
    { url: '/images/2.jpg', title: 'Celebration 2', description: '' },
    { url: '/images/4.jpg', title: 'Celebration 4', description: '' },
    { url: '/images/5.jpg', title: 'Celebration 5', description: '' },
    { url: '/images/6.jpg', title: 'Celebration 6', description: '' },
    { url: '/images/7.jpg', title: 'Celebration 7', description: '' },
    { url: '/images/11.jpg', title: 'Celebration 11', description: '' },
    { url: '/images/14.jpg', title: 'Celebration 14', description: '' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            Celebrating Moments
          </h1>
          <p className="text-2xl text-gray-700 font-semibold">
            A visual journey of success and inspiration
          </p>
        </div>

        <ImageCarousel images={images} />

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-300 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <AnimatedBorder containerClassName="max-w-3xl mx-auto">
             <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl">
                <p className="text-2xl font-semibold text-gray-800 leading-relaxed">
                  Each moment captured here represents a step forward in your remarkable journey.
                  Your achievements shine brightly, inspiring everyone around you!
                </p>
             </div>
          </AnimatedBorder>
        </div>
      </div>
    </div>
  );
}
