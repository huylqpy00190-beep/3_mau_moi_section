import { useState, useEffect, useRef } from 'react';

const chefs = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    role: 'Đầu bếp chủ tịch',
    specialty: 'Omakase & Kaiseki',
    experience: '20 năm',
    bio: 'Đã làm việc tại Sukiyabashi Jiro (3 sao Michelin) 8 năm. Chuyên gia về Edomae sushi và Kaiseki truyền thống.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=600&fit=crop',
    awards: ['Michelin Bib Gourmand 2014', 'Best Chef Asia 2019', 'World Gourmet Summit 2021'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 2,
    name: 'Trần Thị Lan',
    role: 'Đầu bếp phụ - Sushi',
    specialty: 'Sushi & Sashimi',
    experience: '12 năm',
    bio: 'Được đào tạo tại Tsukiji Academy Tokyo. Chuyên về kỹ thuật đan cá, chọn lọc và xử lý hải sản tươi sống.',
    image: 'https://images.unsplash.com/photo-1594824847621-3c6f0d3f8a3d?w=500&h=600&fit=crop',
    awards: ['Sushi Master Certification 2018', 'Tokyo Sushi Competition Gold 2020'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-amber-500 to-orange-500',
    featured: false,
  },
  {
    id: 3,
    name: 'Lê Minh Tuấn',
    role: 'Đầu bếp Pastry',
    specialty: 'Wagashi & Dessert',
    experience: '8 năm',
    bio: 'Học nghệ thuật Wagashi tại Kyoto. Kết hợp kỹ thuật truyền thống với hương vị hiện đại, tạo nên những tác phẩm ăn được.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=600&fit=crop',
    awards: ['Wagashi Master 2020', 'Patisserie Innovation Award 2022'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-rose-500 to-pink-500',
    featured: false,
  },
  {
    id: 4,
    name: 'Phạm Hoàng Nam',
    role: 'Đầu bếp Teppanyaki',
    specialty: 'Teppanyaki & Robatayaki',
    experience: '15 năm',
    bio: 'Nghệ nhân nướng Teppanyaki với phong cách biểu diễn. Đã tham gia nhiều cuộc thi nấu ăn quốc tế.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=600&fit=crop',
    awards: ['Teppanyaki Champion Japan 2017', 'Iron Chef Vietnam 2021'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-violet-500 to-purple-500',
    featured: false,
  },
];

export default function ChefC() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % chefs.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const chef = chefs[activeIndex];

  return (
    <section
      id="chef"
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden bg-gray-950"
      data-section="Chef"
      data-variant="C"
      aria-labelledby="chef-title-c"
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
          {/* Left: Immersive Chef Showcase */}
          <div className="relative animate-slide-right">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
              {/* Main image with parallax */}
              <div 
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ 
                  transform: `scale(1.12) translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)`,
                  backgroundImage: `url(${chef.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent" />
              
              {/* Color accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: chef.color }} />
              
              {/* Floating badge */}
              <div className="absolute top-6 left-6 animate-float-slow">
                <span className="px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg" style={{ background: chef.color }}>
                  {chef.featured ? '✦ Đầu bếp chủ tịch' : chef.role}
                </span>
              </div>
              
              {/* Awards badges */}
              <div className="absolute top-6 right-6 flex flex-col gap-2 animate-float-slow" style={{ animationDelay: '0.5s' }}>
                {chef.awards.slice(0, 2).map((award, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white/90 border border-white/20">
                    {award}
                  </span>
                ))}
              </div>
              
              {/* Chef info overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-medium text-white/70 tracking-widest uppercase mb-2">{chef.specialty}</p>
                <h2 id="chef-title-c" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {chef.name}
                </p>
                <p className="text-amber-400 font-medium mt-1">{chef.role}</p>
              </div>
              
              {/* Corner accents */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-white/20 rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-white/20 rounded-tr-2xl" />
            </div>
            
            {/* Floating experience card */}
            <div className="absolute -bottom-10 left-6 right-6 md:left-auto md:right-6 md:w-64 animate-float-slow" style={{ animationDelay: '1s' }}>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
                <div className="font-serif text-4xl font-bold text-white mb-1">{chef.experience}</div>
                <div className="text-white/50 text-sm">Năm kinh nghiệm</div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-center gap-4">
                  <a href={chef.social.instagram} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
                    <svg className="w-5 h-5 text-white/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                    </svg>
                  </a>
                  <a href={chef.social.linkedin} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="LinkedIn">
                    <svg className="w-5 h-5 text-white/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.141-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227.792 24 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Chefs Grid */}
          <div className="relative animate-slide-left">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Nghệ nhân ẩm thực
              </span>
            </div>

            {/* Chefs Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {chefs.map((c, index) => (
                <button
                  key={c.id}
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
                    <div className={`relative flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110`} style={{ background: `${c.color}20`, borderColor: `${c.color}40` }}>
                      <span className="text-xl">{c.featured ? '✦' : '👨‍🍳'}</span>
                      {activeIndex === index && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r border-2 animate-ping opacity-50" style={{ borderColor: c.color.replace('from-', '').replace(' to-', ' ') }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="font-serif text-lg font-medium text-white group-hover:text-amber-300 transition-colors">
                          {c.name}
                        </h3>
                        {c.featured && (
                          <span className="px-2 py-0.5 rounded text-xs font-semibold text-white" style={{ background: c.color }}>
                            ★
                          </span>
                        )}
                      </div>
                      <p className="text-white/50 text-sm">{c.role}</p>
                      <p className="text-white/40 text-xs">{c.specialty} • {c.experience}</p>
                    </div>
                    <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Hover details */}
                  <div className="absolute bottom-0 left-0 right-0 h-0 bg-gradient-to-t from-black/80 to-transparent overflow-hidden transition-all duration-500 group-hover:h-20 group-hover:pb-4">
                    <div className="p-4 pt-0 text-white/70 text-sm">
                      <p>{c.bio}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Chef Details */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${chef.color}20` }}>
                  <span className="text-3xl">{chef.featured ? '✦' : '👨‍🍳'}</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-white">{chef.name}</h3>
                  <p className="text-white/50">{chef.role}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {chef.awards.map((award, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/10 border border-white/20 text-white/80">
                    {award}
                  </span>
                ))}
              </div>

              <p className="text-white/70 leading-relaxed mb-8">{chef.bio}</p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 py-4 rounded-xl text-white font-semibold text-base group relative overflow-hidden" style={{ background: chef.color }}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Xem hồ sơ chi tiết
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </button>
                <button className="flex-1 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-amber-500 hover:bg-white/5 transition-all group relative overflow-hidden">
                  <span className="relative z-10">Liên hệ hợp tác</span>
                  <span className="absolute inset-0 bg-amber-500/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Indicator dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {chefs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? 'bg-amber-400 w-12 shadow-[0_0_15px_rgba(217,119,6,0.6)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Xem đầu bếp ${index + 1}`}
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