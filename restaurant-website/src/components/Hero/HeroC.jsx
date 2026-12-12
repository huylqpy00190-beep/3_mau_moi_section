import { useEffect, useRef, useState } from 'react';
import { restaurantData } from '../../data/restaurantData';

export default function HeroC() {
  const canvasRef = useRef(null);
  const scrollRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Canvas animation for creative background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId;
    const particles = [];
    const particleCount = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#d97706' : '#92400e',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw gradient orbs
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.2, canvas.height * 0.3, 0,
        canvas.width * 0.2, canvas.height * 0.3, 300
      );
      gradient1.addColorStop(0, 'rgba(217, 119, 6, 0.08)');
      gradient1.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.8, canvas.height * 0.7, 0,
        canvas.width * 0.8, canvas.height * 0.7, 400
      );
      gradient2.addColorStop(0, 'rgba(146, 64, 14, 0.06)');
      gradient2.addColorStop(1, 'rgba(146, 64, 14, 0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.speedX + (mousePos.x - 0.5) * 0.5;
        p.y += p.speedY + (mousePos.y - 0.5) * 0.5;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(')', `, ${p.opacity})`).replace('rgb', 'rgba');
        ctx.fill();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(217, 119, 6, ${0.05 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [mousePos]);

  // Scroll and mouse tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      if (scrollRef.current) {
        scrollRef.current.style.transform = `translateY(${window.scrollY * 0.2}px)`;
      }
    };
    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    
    // Trigger load animation
    setTimeout(() => setLoaded(true), 100);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950"
      data-section="Hero"
      data-variant="C"
      aria-labelledby="hero-title-c"
      onMouseMove={(e) => setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })}
    >
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/90 via-gray-950/50 to-gray-950/90" aria-hidden="true" />

      {/* Geometric shapes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-10 w-64 h-64 border border-amber-500/20 rounded-full rotate-12 animate-spin-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-amber-500/10 rounded-full -rotate-6 animate-spin-slow-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-amber-500/30 rounded-lg rotate-45" 
          style={{ transform: `translate(-50%, -50%) rotate(45deg) translate(${mousePos.x * 20 - 10}px, ${mousePos.y * 20 - 10}px)` }} />
      </div>

      {/* Main content */}
      <div 
        ref={scrollRef}
        className="relative z-10 px-4 sm:px-6 lg:px-8 w-full max-w-7xl"
      >
        <div className="py-20 md:py-32">
          {/* Left side - Creative layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Visual column */}
            <div className="relative order-2 lg:order-1 animate-slide-right" style={{ animationDelay: loaded ? '0ms' : '200ms' }}>
              <div className="relative aspect-[4/3] md:aspect-[3/4]">
                {/* Main image placeholder with creative frame */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 via-amber-500/10 to-amber-600/20 rounded-2xl border border-amber-500/30 overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 400 400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.03%22/%3E%3C/svg%3E')] opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-32 h-32 text-amber-500/30" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                  </div>
                </div>
                
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 w-32 h-32 md:w-40 md:h-40 animate-float">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 shadow-2xl flex items-center justify-center p-4">
                    <div className="text-center text-white">
                      <div className="font-serif text-3xl md:text-4xl font-bold">20%</div>
                      <div className="text-sm md:text-base font-medium opacity-90">Giảm giá</div>
                      <div className="text-xs md:text-sm opacity-75">Món chính</div>
                    </div>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute -bottom-6 -left-6 w-24 h-24 border-2 border-amber-500/50 rounded-bl-3xl" />
                <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-amber-500/50 rounded-tr-3xl" />
              </div>
            </div>

            {/* Content column */}
            <div className="order-1 lg:order-2 animate-slide-left" style={{ animationDelay: loaded ? '100ms' : '300ms' }}>
              {/* Category badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 text-amber-400 text-sm font-medium mb-6 border border-amber-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                </span>
                Trải nghiệm mới • Fine Dining
              </div>

              {/* Restaurant name */}
              <p className="font-serif text-2xl md:text-3xl text-amber-400 font-light tracking-widest uppercase mb-2">
                {restaurantData.name}
              </p>

              {/* Main headline - Split typography */}
              <h1 
                id="hero-title-c"
                className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6 relative"
              >
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-300 to-white">
                  {restaurantData.hero.title.split(' ').slice(0, 3).join(' ')}
                </span>
                <span className="block text-amber-400 relative">
                  {restaurantData.hero.title.split(' ').slice(3).join(' ')}
                  <span className="absolute -bottom-2 left-0 w-24 h-1 bg-amber-500" aria-hidden="true" />
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-gray-300 font-light max-w-xl mb-10 leading-relaxed">
                {restaurantData.hero.subtitle}
              </p>

              {/* Interactive stats */}
              <div className="flex flex-wrap gap-4 mb-10">
                {[
                  { icon: '✦', label: 'Nguyên liệu nhập khẩu', value: '100%' },
                  { icon: '✦', label: 'Đầu bếp Michelin', value: '3' },
                  { icon: '✦', label: 'Không gian sang trọng', value: '5★' },
                ].map((stat, i) => (
                  <div 
                    key={stat.label}
                    className="flex items-center gap-3 px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-amber-500/50 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <span className="text-amber-400 text-xl group-hover:scale-110 transition-transform">{stat.icon}</span>
                    <div>
                      <div className="font-semibold text-white">{stat.value}</div>
                      <div className="text-xs text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons - Creative style */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#reservation"
                  className="relative group px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-white font-semibold text-base overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Đặt bàn ngay
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-800 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  <span className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" aria-hidden="true" />
                </a>
                <a
                  href="#menu"
                  className="relative group px-8 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-amber-500 hover:bg-white/5 transition-all duration-300"
                >
                  <span className="relative z-10">Khám phá menu</span>
                  <span className="absolute inset-0 bg-amber-500/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                </a>
              </div>

              {/* Scroll indicator with creative design */}
              <div className="mt-16 flex items-center justify-center animate-bounce-slow" aria-hidden="true">
                <div className="relative w-10 h-20 border-2 border-white/30 rounded-full flex justify-center pt-4">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-scroll-indicator" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes scroll-indicator {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(12px); opacity: 0.3; }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-slide-right { animation: slide-right 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-left { animation: slide-left 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 30s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow 40s linear infinite reverse; }
        .animate-scroll-indicator { animation: scroll-indicator 1.5s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
      `}</style>
    </section>
  );
}