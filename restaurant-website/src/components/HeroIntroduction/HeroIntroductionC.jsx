import { useEffect, useRef, useState } from 'react';
import { restaurantData } from '../../data/restaurantData';

const philosophy = [
  {
    id: 'nature',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Tôn vinh tự nhiên',
    desc: 'Nguyên liệu theo mùa, tươi sống mỗi ngày, giữ trọn vẹn hương vị bản chất.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 'craft',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Tinh thần Shokunin',
    desc: 'Đầu bếp tận tâm, không ngừng hoàn thiện kỹ nghệ, đối xử món ăn như tác phẩm.',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
  },
  {
    id: 'heart',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Hospitality từ trái tim',
    desc: 'Mỗi khách được đón tiếp như gia đình, chu đáo tinh tế đến từng chi tiết.',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20',
  },
];

const milestones = [
  { year: 2009, label: 'Khởi đầu tại Tokyo', detail: 'Cửa hàng đầu tiên 10 chỗ ngồi' },
  { year: 2014, label: 'Bib Gourmand', detail: 'Nhận giải thưởng Michelin đầu tiên' },
  { year: 2018, label: 'Mở rộng Singapore', detail: 'Chi nhánh quốc tế đầu tiên' },
  { year: 2022, label: 'Ra mắt Việt Nam', detail: `${restaurantData.name} TP.HCM khai trương` },
  { year: 2024, label: 'Hiện tại', detail: '5000+ khách hài lòng/tháng' },
];

export default function HeroIntroductionC() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Auto-rotate philosophy cards
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % philosophy.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll progress for timeline
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero-intro"
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-950"
      data-section="HeroIntroduction"
      data-variant="C"
      aria-labelledby="hero-intro-title-c"
    >
      {/* Animated background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-emerald-500/10 to-transparent blur-3xl" 
          style={{ transform: `translate(${Math.sin(Date.now() / 3000) * 30}px, ${Math.cos(Date.now() / 2500) * 20}px)` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl" 
          style={{ transform: `translate(${Math.cos(Date.now() / 3500) * -25}px, ${Math.sin(Date.now() / 3000) * -15}px)` }} 
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-rose-500/10 to-transparent blur-3xl" 
          style={{ transform: `translate(-50%, -50%) translate(${Math.sin(Date.now() / 4000) * 20}px, ${Math.cos(Date.now() / 3500) * -10}px)` }} 
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full min-h-[80vh]">
          {/* Left: Philosophy Cards - Interactive */}
          <div className="relative">
            <div className="mb-8 animate-slide-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Triết lý cốt lõi
              </span>
              <h2 id="hero-intro-title-c" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight mt-4 leading-tight">
                Ba giá trị định hình<br /><span className="font-medium">bản sắc {restaurantData.name}</span>
              </h2>
            </div>

            {/* Interactive Philosophy Cards */}
            <div className="space-y-4">
              {philosophy.map((item, index) => (
                <article
                  key={item.id}
                  className={`group relative p-6 md:p-8 rounded-2xl border transition-all duration-500 ${
                    activeIndex === index
                      ? 'border-amber-500/50 bg-white/10 shadow-[0_0_40px_rgba(217,119,6,0.2)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-start gap-5">
                    <div className={`relative flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center ${item.bgColor} ${item.borderColor} border transition-all duration-500 group-hover:scale-110`}>
                      <span className={`text-2xl bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                        {item.icon}
                      </span>
                      {activeIndex === index && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r border-2 animate-ping opacity-50" style={{ borderColor: item.color.replace('from-', '').replace(' to-', ' ') }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-2 group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Active indicator */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {philosophy.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-amber-400 w-8 shadow-[0_0_10px_rgba(217,119,6,0.6)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Chọn triết lý ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Creative Timeline */}
          <div className="relative">
            {/* Progress line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-amber-500/30 to-white/10" />
            <div 
              className="absolute left-8 top-0 w-px h-full bg-gradient-to-b from-amber-400 to-rose-400 rounded-full"
              style={{ height: `${scrollProgress * 100}%` }}
            />
            
            <div className="space-y-10 md:pl-20 md:ml-16">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className="relative group"
                  style={{ 
                    animationDelay: `${index * 100}ms`,
                    opacity: scrollProgress > index * 0.18 ? 1 : 0,
                    transform: `translateY(${scrollProgress > index * 0.18 ? 0 : 30}px)`,
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <div className="absolute left-[-20px] md:left-[-36px] top-2 flex-shrink-0">
                    <div className="relative w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-800 border-2 border-white/20 flex items-center justify-center group-hover:border-amber-400 group-hover:bg-amber-500 transition-all duration-300 z-10">
                      <span className="font-serif text-xs md:text-sm font-bold text-white/50 group-hover:text-white">{milestone.year}</span>
                    </div>
                    <div className="absolute left-1/2 top-full -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent" />
                  </div>
                  <div className="pl-2">
                    <h4 className="font-serif text-lg md:text-xl font-medium text-white mb-1">{milestone.label}</h4>
                    <p className="text-white/50 text-sm md:text-base">{milestone.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote at bottom */}
            <div className="mt-16 relative">
              <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <blockquote className="relative">
                  <svg className="w-10 h-10 text-amber-500/50 mb-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.433.912-4 3.637-4 6.849h-5.978zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.912-4 3.637-4 6.849h-5.996z" />
                  </svg>
                  <p className="font-serif text-xl md:text-2xl text-white/90 leading-relaxed max-w-xl mb-6 relative z-10">
                    "Ẩm thực là nghệ thuật biến nguyên liệu đơn giản thành ký ức khó quên."
                  </p>
                  <footer className="flex items-center gap-3 relative z-10">
                    <div className="w-10 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    <cite className="text-amber-400 font-medium not-italic text-sm">— Chef Nguyễn Văn An</cite>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}