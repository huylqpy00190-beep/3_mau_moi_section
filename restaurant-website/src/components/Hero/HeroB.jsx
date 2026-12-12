import { useEffect, useRef, useState } from 'react';
import { restaurantData } from '../../data/restaurantData';

export default function HeroB() {
  const scrollRef = useRef(null);
  const [floatingOffset, setFloatingOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Parallax scroll effect
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrolled = window.scrollY;
        scrollRef.current.style.transform = `translateY(${scrolled * 0.4}px) scale(${1 + scrolled / 5000})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Floating animation for decorative elements
    let frame = 0;
    const animate = () => {
      frame += 0.01;
      setFloatingOffset({
        x: Math.sin(frame) * 15,
        y: Math.cos(frame * 0.7) * 10,
      });
      requestAnimationFrame(animate);
    };
    animate();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdfbf7 0%, #faf6f0 50%, #f5efe6 100%)' }}
      data-section="Hero"
      data-variant="B"
      aria-labelledby="hero-title-b"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Top ornamental corners */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full blur-3xl opacity-60" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-amber-100 to-transparent rounded-br-full blur-3xl opacity-60" />
        
        {/* Center decorative pattern */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-amber-200/50" 
          style={{ transform: `translate(-50%, -50%) translate(${floatingOffset.x}px, ${floatingOffset.y}px)` }}
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-amber-200/30" 
          style={{ transform: `translate(-50%, -50%) translate(${floatingOffset.x * -0.5}px, ${floatingOffset.y * -0.5}px)` }}
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-amber-300/60"
            style={{
              left: `${10 + (i * 7) % 80}%`,
              top: `${15 + (i * 11) % 70}%`,
              animation: `float ${8 + i % 5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Main content with parallax */}
      <div 
        ref={scrollRef}
        className="relative z-10 px-4 sm:px-6 lg:px-8 w-full max-w-7xl"
      >
        <div className="text-center py-20 md:py-32 relative">
          {/* Decorative top element */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">
                {restaurantData.tagline}
              </span>
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping" style={{ animationDelay: '0.5s' }} />
            </div>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>

          {/* Restaurant name with elegant styling */}
          <div className="mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <span className="inline-block font-serif text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 tracking-tight leading-none relative">
              {restaurantData.name}
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" aria-hidden="true" />
            </span>
          </div>

          {/* Main headline */}
          <h1 
            id="hero-title-b"
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-gray-900 tracking-tight leading-tight mb-8 animate-fade-up"
            style={{ animationDelay: '200ms' }}
          >
            {restaurantData.hero.title}
          </h1>

          {/* Subtitle with elegant styling */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-light max-w-3xl mx-auto mb-12 animate-fade-up" style={{ animationDelay: '300ms' }}>
            {restaurantData.hero.subtitle}
          </p>

          {/* CTA Buttons - Classic style */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '400ms' }}>
            <a
              href="#reservation"
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 text-white font-semibold text-base hover:from-amber-700 hover:to-amber-900 transition-all duration-300 shadow-lg hover:shadow-amber-500/30 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Đặt bàn trải nghiệm
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-900 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto px-10 py-4 rounded-full border-2 border-amber-300 text-amber-700 font-semibold text-base hover:bg-amber-50 hover:border-amber-400 transition-all duration-300"
            >
              Khám phá thực đơn
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6 animate-fade-up" style={{ animationDelay: '500ms' }}>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-amber-100 shadow-sm">
              <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">Đánh giá 4.9/5</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-amber-100 shadow-sm">
              <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 3L9 7V9C9 10.5 7.5 11.5 6 12.5V13H5V20H19V13H18V12.5C16.5 11.5 15 10.5 15 9H21ZM13 15H11V17H13V15ZM19 15H17V17H19V15Z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">Michelin Recommended</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-amber-100 shadow-sm">
              <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">Chứng nhận an toàn thực phẩm</span>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce animate-fade-up" style={{ animationDelay: '700ms' }} aria-hidden="true">
            <div className="w-8 h-14 border-2 border-amber-300 rounded-full flex justify-center pt-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        .animate-fade-up { animation: fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}