import { useEffect, useState } from 'react';
import { ArrowRight, Heart, Award, Zap } from 'lucide-react';
import FlowerAnimation from '../components/FlowerAnimation';
import ParticleSystem from '../components/ParticleSystem';
import TypewriterText from '../components/TypewriterText';

interface CongratulationsPageProps {
  setCurrentPage: (page: 'congratulations' | 'photos') => void;
}

export default function CongratulationsPage({ setCurrentPage }: CongratulationsPageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-12 px-6 relative overflow-hidden flex flex-col items-center justify-center">
      <ParticleSystem />
      <FlowerAnimation />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center flex-grow">
        
        {/* Left Column: Text Content */}
        <div 
          className={`text-center md:text-left transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg mb-8 shadow-sm">
             <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
             <span className="text-sm font-bold text-orange-800 tracking-wider uppercase">Congratulations!</span>
             <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] mb-6">
            Celebrating
            <br />
              <TypewriterText 
              text={`Engineer Watmon Shafik`}
              className="bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 bg-clip-text text-transparent inline-block mt-0 whitespace-pre-wrap" 
              startDelay={500}
              loop={true}
            />
            <br />
            <span className="text-2xl md:text-4xl font-bold text-gray-700 mt-2 block opacity-0 animate-[fadeIn_1s_ease-out_2.5s_forwards]">
              Electrical Engineer.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl mx-auto md:mx-0">
            Today, we celebrate not just your achievements, but the passion and commitment you bring to every project. Your innovative solutions and unwavering dedication have made a lasting impact.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <button 
              onClick={() => setCurrentPage('photos')}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-bold flex items-center gap-2 hover:from-orange-600 hover:to-rose-600 transition-all hover:scale-105 shadow-xl"
            >
              View Gallery <ArrowRight size={20} />
            </button>
            <a 
              href="https://wa.me/256703328539?text=Congratulations%20Engineer%20Watmon%20Shafik!%20%F0%9F%8E%89"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white border-2 border-green-500 text-green-600 rounded-full font-bold flex items-center gap-2 hover:bg-green-50 transition-all hover:scale-105 shadow-sm"
            >
              <Heart size={20} className="fill-current" /> Send Wishes
            </a>
          </div>
        </div>

        {/* Right Column: Image & Abstract Background */}
        <div 
          className={`relative transition-all duration-1000 delay-300 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}
        >
          {/* Abstract Blob Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-orange-100 to-rose-200 rounded-[3rem] transform rotate-3 scale-90 md:scale-105 z-0 blur-xl opacity-60 animate-pulse duration-[4s]"></div>
          
          <div className="relative z-10">
             {/* Main Image */}
             <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-[6px] border-white max-w-lg mx-auto">
               <img 
                 src="/images/9.jpg" 
                 alt="Engineer Watmon Shafik" 
                 className="w-full h-auto max-h-[550px] object-cover object-top transform transition-transform hover:scale-105 duration-700" 
               />
             </div>

             {/* Floating Badges */}
             <div className="absolute -top-6 right-4 md:-right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
               <div className="bg-green-100 p-2 rounded-full">
                 <Award className="text-green-600" size={24} />
               </div>
               <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">Award</p>
                  <p className="text-sm font-bold text-gray-900">Electrical Engineer</p>
               </div>
             </div>

             <div className="absolute -bottom-8 left-4 md:-left-4 bg-gray-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="bg-orange-500 p-2 rounded-full">
                  <Zap className="text-white" size={20} />
                </div>
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase">Skill</p>
                   <p className="text-sm font-bold">Innovation</p>
                </div>
             </div>
          </div>
        </div>

      </div>

      {/* Footer Image */}
      <div className="mt-12 w-full text-center relative z-10">
        <img 
          src="/images/Background.png" 
          alt="Celebration Background" 
          className="w-32 md:w-48 h-auto mx-auto object-contain mb-2 opacity-80"
        />
        <p className="text-xl md:text-3xl font-black text-gray-900 tracking-wide">
          Graduate class of 2025
        </p>
      </div>
    </div>
  );
}
