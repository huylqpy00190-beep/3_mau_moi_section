import { useEffect, useRef } from 'react';
import { restaurantData } from '../../data/restaurantData';

export default function HeroA() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrolled = window.scrollY;
        scrollRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
        scrollRef.current.style.opacity = 1 - scrolled / 800;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
      data-section="Hero"
      data-variant="A"
      aria-labelledby="hero-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gray-100/50 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gray-100/50 blur-3xl" />
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      {/* Parallax content */}
      <div 
        ref={scrollRef}
        className="relative z-10 px-4 sm:px-6 lg:px-8 w-full max-w-7xl"
      >
        <div className="text-center py-20 md:py-32">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-8 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            Mới mở cửa - Ưu đãi 20%
          </div>

          {/* Main headline */}
          <h1 
            id="hero-title"
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-gray-900 tracking-tight leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: '100ms' }}
          >
            {restaurantData.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-500 font-light max-w-3xl mx-auto mb-12 animate-fade-up" style={{ animationDelay: '200ms' }}>
            {restaurantData.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#reservation"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 text-white font-medium text-base hover:bg-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              <span className="flex items-center justify-center gap-2">
                Đặt bàn trải nghiệm
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-medium text-base hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
            >
              Xem thực đơn
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce animate-fade-up" style={{ animationDelay: '600ms' }} aria-hidden="true">
            <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-8 bg-white/50 backdrop-blur-sm border-t border-gray-100 animate-slide-up">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {[
            { value: '15+', label: 'Năm kinh nghiệm' },
            { value: '50+', label: 'Món đặc sản' },
            { value: '100%', label: 'Nguyên liệu tươi' },
            { value: '5000+', label: 'Khách hài lòng' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center animate-fade-up" style={{ animationDelay: `${400 + i * 100}ms` }}>
              <div className="font-serif text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}