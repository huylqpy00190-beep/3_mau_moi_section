import { useState, useEffect, useRef } from 'react';

const featuredDishes = [
  {
    id: 1,
    name: 'Omakase Tasting Menu',
    nameEn: 'Omakase Tasting Menu',
    description: 'Thực đơn thử vị 12 món theo mùa, do đầu bếp chủ tịch soạn thảo mỗi ngày từ nguyên liệu tươi nhất. Trải nghiệm hương vị Nhật Bản chân chính qua bàn tay của nghệ nhân.',
    price: '2.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=600&fit=crop',
    badge: 'Signature',
    category: 'Omakase',
    ingredients: ['Cá hồi', 'Tuna otoro', 'Uni', 'Ikura', 'Wagyu A5', 'Rau củ mùa'],
    winePairing: 'Sake Junmai Daiginjo',
    rating: 4.9,
    prepTime: '120 phút',
  },
  {
    id: 2,
    name: 'Wagyu A5 Teppanyaki',
    nameEn: 'Wagyu A5 Teppanyaki',
    description: 'Thăn bò Wagyu A5 Kagoshima nướng Teppanyaki, ăn kèm muối truffle, rau củ times, sốt teriyaki tự làm. Điểm đến cho người yêu thích thịt bò đẳng cấp.',
    price: '3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop',
    badge: 'Premium',
    category: 'Teppanyaki',
    ingredients: ['Wagyu A5 Kagoshima', 'Truffle', 'Rau củ times', 'Sốt teriyaki'],
    winePairing: 'Red Wine Bordeaux',
    rating: 4.8,
    prepTime: '45 phút',
  },
  {
    id: 3,
    name: 'Kaiseki Ryori Set',
    nameEn: 'Kaiseki Ryori Set',
    description: 'Trải nghiệm ẩm thực Kaiseki truyền thống 9 món, cân bằng hương vị - màu sắc - trình bày theo triết lý Goho Goshiki Gomi. Hành trình vị giác qua 4 mùa.',
    price: '1.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=800&h=600&fit=crop',
    badge: 'Traditional',
    category: 'Kaiseki',
    ingredients: ['Cá theo mùa', 'Rau củ', 'Nấm', 'Tôfu', 'Cơm', 'Món tráng miệng'],
    winePairing: 'Sake Junmai Ginjo',
    rating: 4.9,
    prepTime: '90 phút',
  },
];

export default function FeaturedMenuC() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredDishes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const dish = featuredDishes[activeIndex];

  return (
    <section
      id="menu"
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-950"
      data-section="FeaturedMenu"
      data-variant="C"
      aria-labelledby="featured-menu-title-c"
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
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-emerald-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * -30 + 15}px, ${mousePos.y * -20 + 10}px)` }} 
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full min-h-[80vh]">
          {/* Left: Immersive Image */}
          <div className="relative animate-slide-right">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              {/* Main image with parallax */}
              <div 
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ 
                  transform: `scale(1.1) translate(${mousePos.x * 30 - 15}px, ${mousePos.y * 20 - 10}px)`,
                  backgroundImage: `url(${dish.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-transparent" />
              
              {/* Floating badge */}
              <div className="absolute top-6 left-6 animate-float-slow">
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-700 text-white shadow-lg">
                  {dish.badge}
                </span>
              </div>
              
              {/* Category & Name overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-medium text-amber-300 tracking-widest uppercase mb-2">{dish.category}</p>
                <h2 id="featured-menu-title-c" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {dish.name}
                </p>
              </div>
              
              {/* Corner accents */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-amber-500/50 rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-amber-500/50 rounded-tr-2xl" />
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-8 left-6 right-6 md:left-auto md:right-6 md:w-64 flex gap-4">
              <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="font-serif text-2xl font-bold text-amber-400">{dish.rating}</div>
                <div className="text-xs text-white/50">Đánh giá</div>
              </div>
              <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="font-serif text-2xl font-bold text-white">{dish.prepTime}</div>
                <div className="text-xs text-white/50">Thời gian</div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Details */}
          <div className="relative animate-slide-left">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Chef's Selection
              </span>
            </div>

            {/* Description */}
            <div className="mb-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <p className="text-white/70 leading-relaxed text-lg">{dish.description}</p>
            </div>

            {/* Ingredients - Interactive tags */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-medium text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Nguyên liệu tinh chọn
              </h3>
              <div className="flex flex-wrap gap-2">
                {dish.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 text-sm font-medium hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Wine Pairing */}
            <div className="mb-8 p-6 bg-gradient-to-r from-amber-500/20 to-amber-700/20 border border-amber-500/30 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5A2.25 2.25 0 000 5.25v11.25A2.25 2.25 0 002.25 19h11.25A2.25 2.25 0 0015 16.75V9.544M15 9.544V3M15 3h6m-6 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-amber-300 text-sm font-medium">Phối rượu gợi ý</p>
                  <p className="font-serif text-xl font-semibold text-white">{dish.winePairing}</p>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 sm:w-48 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
                <p className="text-white/50 text-sm mb-1">Giá trải nghiệm</p>
                <p className="font-serif text-3xl md:text-4xl font-bold text-white">{dish.price}</p>
                <p className="text-white/40 text-sm">VNĐ</p>
              </div>
              <div className="flex-1 flex gap-3">
                <button className="flex-1 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-white font-semibold text-base hover:from-amber-600 hover:to-amber-800 transition-all shadow-lg hover:shadow-amber-500/30 group relative overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Đặt bàn ngay
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-800 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </button>
                <button className="flex-1 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-amber-500 hover:bg-white/5 transition-all group relative overflow-hidden">
                  <span className="relative z-10">Chi tiết</span>
                  <span className="absolute inset-0 bg-amber-500/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="mt-10 flex items-center justify-center gap-2">
              {featuredDishes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? 'bg-amber-400 w-12 shadow-[0_0_15px_rgba(217,119,6,0.6)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Xem món ${index + 1}`}
                  aria-current={activeIndex === index ? 'true' : 'false'}
                />
              ))}
            </div>

            {/* Thumbnail strip */}
            <div className="mt-8 overflow-x-auto pb-4">
              <div className="flex gap-3 min-w-max">
                {featuredDishes.map((d, index) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden border-2 transition-all duration-500 ${
                      activeIndex === index
                        ? 'border-amber-400 scale-105 shadow-[0_0_20px_rgba(217,119,6,0.3)]'
                        : 'border-transparent hover:border-white/20'
                    }`}
                    aria-label={`Chọn ${d.name}`}
                  >
                    <img
                      src={d.image}
                      alt={d.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-2 text-white text-xs font-medium">
                      {d.name}
                    </div>
                  </button>
                ))}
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
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        .animate-slide-right { animation: slide-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-left { animation: slide-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
      `}</style>
    </section>
  );
}