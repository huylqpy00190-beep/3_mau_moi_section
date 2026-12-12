import { useState, useEffect, useRef } from 'react';

const categories = [
  {
    id: 'omakase',
    name: 'Omakase',
    nameEn: 'Omakase',
    description: 'Thực đơn thử vị do đầu bếp soạn thảo mỗi ngày từ nguyên liệu tươi nhất theo mùa. Trải nghiệm sự bất ngờ và tinh tế.',
    count: 12,
    priceRange: '1.500.000 - 3.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 'sushi',
    name: 'Sushi & Sashimi',
    nameEn: 'Sushi & Sashimi',
    description: 'Cá tươi sống nhập khẩu trực tiếp từ Tsukiji, chế biến theo kỹ thuật Edomae truyền thống qua bàn tay nghệ nhân.',
    count: 24,
    priceRange: '200.000 - 800.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.882-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    color: 'from-amber-500 to-orange-500',
    featured: false,
  },
  {
    id: 'teppanyaki',
    name: 'Teppanyaki',
    nameEn: 'Teppanyaki',
    description: 'Nướng trên bàn thép nóng trước mặt khách, thể hiện kỹ thuật đao mổ và trình bày nghệ thuật độc đáo.',
    count: 8,
    priceRange: '800.000 - 3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-500',
    featured: false,
  },
  {
    id: 'kaiseki',
    name: 'Kaiseki Ryori',
    nameEn: 'Kaiseki Ryori',
    description: 'Ẩm thực 궁廷 truyền thống nhiều món, cân bằng hương vị - màu sắc - trình bày theo tư duy Goho Goshiki Gomi.',
    count: 6,
    priceRange: '1.200.000 - 2.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    color: 'from-violet-500 to-purple-500',
    featured: true,
  },
  {
    id: 'tempura',
    name: 'Tempura & Agemono',
    nameEn: 'Tempura & Agemono',
    description: 'Chiên xù nhẹ nhàng, giòn tan, giữ trọn hương vị tự nhiên của hải sản và rau củ theo mùa.',
    count: 10,
    priceRange: '150.000 - 600.000',
    image: 'https://images.unsplash.com/photo-1582562089851-809d8c5c5b8a?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'from-cyan-500 to-blue-500',
    featured: false,
  },
  {
    id: 'dessert',
    name: 'Wagashi & Dessert',
    nameEn: 'Wagashi & Dessert',
    description: 'Bánh kẹo truyền thống Nhật Bản thủ công, ăn kèm trà Matcha ceremonial grade, tinh tế đến từng chi tiết.',
    count: 8,
    priceRange: '120.000 - 400.000',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=450&fit=crop',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9 9 9 0 009 9zm0-18a9 9 0 009 9 9 9 0 00-9-9 9 9 0 00-9 9z" />
      </svg>
    ),
    color: 'from-indigo-500 to-blue-500',
    featured: false,
  },
];

export default function MenuCategoriesC() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % categories.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeCat = categories[activeIndex];

  return (
    <section
      id="menu-categories"
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden bg-gray-950"
      data-section="MenuCategories"
      data-variant="C"
      aria-labelledby="menu-categories-title-c"
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          setMousePos({
            x: (e.clientX - rect.left) / rect.width,
            y: (e.clientY - rect.top) / rect.height,
          });
        }
      }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-emerald-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * -30 + 15}px, ${mousePos.y * -20 + 10}px)` }} 
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-rose-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(-50%, -50%) translate(${mousePos.x * 20 - 10}px, ${mousePos.y * 20 - 10}px)` }} 
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full min-h-[90vh]">
          {/* Left: Immersive Category Showcase */}
          <div className="relative animate-slide-right">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              {/* Main image with parallax */}
              <div 
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ 
                  transform: `scale(1.12) translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)`,
                  backgroundImage: `url(${activeCat.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent" />
              
              {/* Color accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: activeCat.color }} />
              
              {/* Floating badge */}
              <div className="absolute top-6 left-6 animate-float-slow">
                <span className="px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg" style={{ background: activeCat.color }}>
                  {activeCat.featured ? '✦ Đặc tuyển' : activeCat.name}
                </span>
              </div>
              
              {/* Category info overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-medium text-white/70 tracking-widest uppercase mb-2">{activeCat.nameEn}</p>
                <h2 id="menu-categories-title-c" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {activeCat.name}
                </p>
              </div>
              
              {/* Corner accents */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-white/20 rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-white/20 rounded-tr-2xl" />
            </div>
            
            {/* Floating stats cards */}
            <div className="absolute -bottom-10 left-6 right-6 md:left-auto md:right-6 md:w-72 flex gap-3">
              <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center animate-float-slow" style={{ animationDelay: '0.5s' }}>
                <div className="font-serif text-3xl font-bold text-white" style={{ background: activeCat.color, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {activeCat.count}+
                </div>
                <div className="text-xs text-white/50 mt-1">Món ăn độc đáo</div>
              </div>
              <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center animate-float-slow" style={{ animationDelay: '1s' }}>
                <div className="font-serif text-2xl font-bold text-amber-400">{activeCat.priceRange}</div>
                <div className="text-xs text-white/50 mt-1">Khoảng giá tham khảo</div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Category Grid */}
          <div className="relative animate-slide-left">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                6 Danh mục ẩm thực
              </span>
            </div>

            {/* Category Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {categories.map((cat, index) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveIndex(index)}
                  className={`relative group p-5 rounded-2xl border transition-all duration-500 overflow-hidden ${
                    activeIndex === index
                      ? 'border-amber-500/50 bg-white/10 shadow-[0_0_40px_rgba(217,119,6,0.15)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                  }`}
                  style={{ animationDelay: `${index * 80}ms` }}
                  aria-current={activeIndex === index ? 'true' : 'false'}
                >
                  <div className="flex items-start gap-4">
                    <div className={`relative flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110`} style={{ background: `${cat.color}20`, borderColor: `${cat.color}40` }}>
                      <span className="text-xl" style={{ background: cat.color, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {cat.icon}
                      </span>
                      {activeIndex === index && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r border-2 animate-ping opacity-50" style={{ borderColor: cat.color.replace('from-', '').replace(' to-', ' ') }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="font-serif text-lg font-medium text-white group-hover:text-amber-300 transition-colors">
                          {cat.name}
                        </h3>
                        {cat.featured && (
                          <span className="px-2 py-0.5 rounded text-xs font-semibold text-white" style={{ background: cat.color }}>
                            ★
                          </span>
                        )}
                      </div>
                      <p className="text-white/50 text-sm line-clamp-1">{cat.description}</p>
                    </div>
                    <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Hover details */}
                  <div className="absolute bottom-0 left-0 right-0 h-0 bg-gradient-to-t from-black/80 to-transparent overflow-hidden transition-all duration-500 group-hover:h-24 group-hover:pb-4">
                    <div className="p-4 pt-0 text-white/70 text-sm">
                      <p>{cat.count} món • {cat.priceRange}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Category Details */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${activeCat.color}20` }}>
                  <span className="text-2xl" style={{ background: activeCat.color, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {activeCat.icon}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-white">{activeCat.name}</h3>
                  <p className="text-white/50">{activeCat.nameEn}</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed mb-8">{activeCat.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-white/40 text-sm mb-1">Số món ăn</p>
                  <p className="font-serif text-2xl font-bold text-white">{activeCat.count} món</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-white/40 text-sm mb-1">Khoảng giá</p>
                  <p className="font-semibold text-amber-400">{activeCat.priceRange}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 py-4 rounded-xl text-white font-semibold text-base group relative overflow-hidden" style={{ background: activeCat.color }}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Xem thực đơn chi tiết
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </button>
                <button className="flex-1 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-amber-500 hover:bg-white/5 transition-all group relative overflow-hidden">
                  <span className="relative z-10">Đặt bàn trải nghiệm</span>
                  <span className="absolute inset-0 bg-amber-500/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Indicator dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {categories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? 'bg-amber-400 w-12 shadow-[0_0_15px_rgba(217,119,6,0.6)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Xem danh mục ${index + 1}`}
                  aria-current={activeIndex === index ? 'true' : 'false'}
                />
              ))}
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
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-right { animation: slide-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-left { animation: slide-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}