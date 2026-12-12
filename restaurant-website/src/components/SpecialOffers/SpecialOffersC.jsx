import { useState, useEffect, useRef } from 'react';

const offers = [
  {
    id: 1,
    title: 'Lunch Set Ổn Định',
    subtitle: 'Thực đơn trưa đặc biệt',
    description: 'Chọn 1 món chính + salad + miso soup + trà đá chỉ từ 299.000đ. Áp dụng từ 11:00 - 14:00 hàng ngày.',
    originalPrice: '450.000',
    price: '299.000',
    discount: '33%',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=600&h=450&fit=crop',
    badge: 'Bán chạy nhất',
    validUntil: '31/12/2024',
    terms: 'Áp dụng cho bàn từ 2 người. Không kết hợp với ưu đãi khác.',
    color: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 2,
    title: 'Combo Gia Đình Cuối Tuần',
    subtitle: 'Trải nghiệm cùng người thân',
    description: 'Set 4 người: 1 Omakase + 2 Sushi platter + 1 Tempura + 2 trà Matcha + 1 dessert. Tiết kiệm 800.000đ.',
    originalPrice: '5.200.000',
    price: '4.400.000',
    discount: '15%',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=450&fit=crop',
    badge: 'Mới',
    validUntil: '31/12/2024',
    terms: 'Đặt trước 1 ngày. Tối đa 2 bàn/khung giờ.',
    color: 'from-amber-500 to-orange-500',
    featured: false,
  },
  {
    id: 3,
    title: 'Sinh Nhật Đặc Biệt',
    subtitle: 'Quà tặng từ Sakura House',
    description: 'Miễn phí 1 bánh sinh nhật Wagashi + 1 ly Sake Junmai + giảm 20% toàn bộ hóa đơn cho bàn từ 4 người.',
    originalPrice: '0',
    price: 'Miễn phí',
    discount: 'Quà tặng',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=450&fit=crop',
    badge: 'Đặc biệt',
    validUntil: '31/12/2024',
    terms: 'Cần chứng minh nhân dân/hộ chiếu. Đăng ký trước 3 ngày.',
    color: 'from-rose-500 to-pink-500',
    featured: true,
  },
];

export default function SpecialOffersC() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % offers.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const offer = offers[activeIndex];

  return (
    <section
      id="special-offers"
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-950"
      data-section="SpecialOffers"
      data-variant="C"
      aria-labelledby="special-offers-title-c"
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
          {/* Left: Immersive Offer Showcase */}
          <div className="relative animate-slide-right">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              {/* Main image with parallax */}
              <div 
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ 
                  transform: `scale(1.12) translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)`,
                  backgroundImage: `url(${offer.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent" />
              
              {/* Color accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: offer.color }} />
              
              {/* Floating badges */}
              <div className="absolute top-6 left-6 animate-float-slow">
                <span className="px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg" style={{ background: offer.color }}>
                  {offer.badge}
                </span>
              </div>
              
              <div className="absolute top-6 right-6 animate-float-slow" style={{ animationDelay: '0.5s' }}>
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-500 text-white shadow-lg">
                  -{offer.discount}
                </span>
              </div>
              
              {/* Offer info overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-medium text-white/70 tracking-widest uppercase mb-2">{offer.subtitle}</p>
                <h2 id="special-offers-title-c" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {offer.title}
                </p>
              </div>
              
              {/* Corner accents */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-white/20 rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-white/20 rounded-tr-2xl" />
            </div>
            
            {/* Floating price card */}
            <div className="absolute -bottom-10 left-6 right-6 md:left-auto md:right-6 md:w-64 animate-float-slow" style={{ animationDelay: '1s' }}>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
                <p className="text-white/50 text-sm mb-1">Giá ưu đãi</p>
                <p className="font-serif text-4xl font-bold text-white">{offer.price}</p>
                {offer.originalPrice !== '0' && (
                  <p className="text-white/40 line-through text-lg mt-1">{offer.originalPrice}</p>
                )}
                <p className="text-amber-400 font-semibold mt-2">Tiết kiệm {offer.discount}</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Offers Grid */}
          <div className="relative animate-slide-left">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Ưu đãi độc quyền
              </span>
            </div>

            {/* Offers Grid */}
            <div className="grid gap-4 mb-10">
              {offers.map((o, index) => (
                <button
                  key={o.id}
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
                    <div className={`relative flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110`} style={{ background: `${o.color}20`, borderColor: `${o.color}40` }}>
                      <span className="text-xl" style={{ background: o.color, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {o.badge === 'Bán chạy nhất' ? '🔥' : o.badge === 'Mới' ? '✨' : '🎁'}
                      </span>
                      {activeIndex === index && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r border-2 animate-ping opacity-50" style={{ borderColor: o.color.replace('from-', '').replace(' to-', ' ') }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="font-serif text-lg font-medium text-white group-hover:text-amber-300 transition-colors">
                          {o.title}
                        </h3>
                        {o.featured && (
                          <span className="px-2 py-0.5 rounded text-xs font-semibold text-white" style={{ background: o.color }}>
                            ★
                          </span>
                        )}
                      </div>
                      <p className="text-white/50 text-sm line-clamp-1">{o.description}</p>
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
                      <p>{o.price} • Hết hạn: {o.validUntil}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Offer Details */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${offer.color}20` }}>
                  <span className="text-3xl">{offer.badge === 'Bán chạy nhất' ? '🔥' : offer.badge === 'Mới' ? '✨' : '🎁'}</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-white">{offer.title}</h3>
                  <p className="text-white/50">{offer.subtitle}</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed mb-8">{offer.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-white/40 text-sm mb-1">Giá gốc</p>
                  <p className="font-serif text-2xl font-bold text-white/60 line-through">{offer.originalPrice || '—'}</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-white/40 text-sm mb-1">Giá ưu đãi</p>
                  <p className="font-semibold text-amber-400 text-2xl">{offer.price}</p>
                </div>
              </div>

              <div className="p-4 bg-amber-500/20 border border-amber-500/30 rounded-xl mb-8">
                <p className="text-amber-300 text-sm font-medium mb-1 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Điều khoản: {offer.terms}
                </p>
                <p className="text-amber-300 text-sm">Hết hạn: {offer.validUntil}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 py-4 rounded-xl text-white font-semibold text-base group relative overflow-hidden" style={{ background: offer.color }}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Đăng ký ngay
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </button>
                <button className="flex-1 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-amber-500 hover:bg-white/5 transition-all group relative overflow-hidden">
                  <span className="relative z-10">Chi tiết</span>
                  <span className="absolute inset-0 bg-amber-500/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Indicator dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {offers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? 'bg-amber-400 w-12 shadow-[0_0_15px_rgba(217,119,6,0.6)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Xem ưu đãi ${index + 1}`}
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