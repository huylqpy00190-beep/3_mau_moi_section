import { useState } from 'react';

const categories = [
  {
    id: 'omakase',
    name: 'Omakase',
    nameEn: 'Omakase',
    description: 'Thực đơn thử vị do đầu bếp soạn thảo mỗi ngày từ nguyên liệu tươi nhất theo mùa. Trải nghiệm sự bất ngờ và tinh tế.',
    count: 12,
    priceRange: '1.500.000 - 3.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    featured: true,
  },
  {
    id: 'sushi',
    name: 'Sushi & Sashimi',
    nameEn: 'Sushi & Sashimi',
    description: 'Cá tươi sống nhập khẩu trực tiếp từ Tsukiji, chế biến theo kỹ thuật Edomae truyền thống qua bàn tay nghệ nhân.',
    count: 24,
    priceRange: '200.000 - 800.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.882-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    featured: false,
  },
  {
    id: 'teppanyaki',
    name: 'Teppanyaki',
    nameEn: 'Teppanyaki',
    description: 'Nướng trên bàn thép nóng trước mặt khách, thể hiện kỹ thuật đao mổ và trình bày nghệ thuật độc đáo.',
    count: 8,
    priceRange: '800.000 - 3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    featured: false,
  },
  {
    id: 'kaiseki',
    name: 'Kaiseki Ryori',
    nameEn: 'Kaiseki Ryori',
    description: 'Ẩm thực 궁廷 truyền thống nhiều món, cân bằng hương vị - màu sắc - trình bày theo tư duy Goho Goshiki Gomi.',
    count: 6,
    priceRange: '1.200.000 - 2.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    featured: true,
  },
  {
    id: 'tempura',
    name: 'Tempura & Agemono',
    nameEn: 'Tempura & Agemono',
    description: 'Chiên xù nhẹ nhàng, giòn tan, giữ trọn hương vị tự nhiên của hải sản và rau củ theo mùa.',
    count: 10,
    priceRange: '150.000 - 600.000',
    image: 'https://images.unsplash.com/photo-1582562089851-809d8c5c5b8a?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    featured: false,
  },
  {
    id: 'dessert',
    name: 'Wagashi & Dessert',
    nameEn: 'Wagashi & Dessert',
    description: 'Bánh kẹo truyền thống Nhật Bản thủ công, ăn kèm trà Matcha ceremonial grade, tinh tế đến từng chi tiết.',
    count: 8,
    priceRange: '120.000 - 400.000',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9 9 9 0 009 9zm0-18a9 9 0 009 9 9 9 0 00-9-9 9 9 0 00-9 9z" />
      </svg>
    ),
    featured: false,
  },
];

export default function MenuCategoriesB() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  return (
    <section
      id="menu-categories"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="MenuCategories"
      data-variant="B"
      aria-labelledby="menu-categories-title-b"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Our Menu</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="menu-categories-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Thực đơn <span className="font-medium text-amber-700">đặc sắc</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            6 danh mục ẩm thực Nhật Bản chuẩn vị, được đầu bếp tuyển chọn kỹ lưỡng
          </p>
        </div>

        {/* Category Navigation - Pill style */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Danh mục món ăn">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`${cat.id}-panel-b`}
              className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-white/80 backdrop-blur-sm text-gray-600 hover:text-amber-700 hover:bg-amber-50 border border-amber-100'
              }`}
            >
              {cat.name}
              {cat.featured && activeCategory !== cat.id && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full text-white text-xs flex items-center justify-center">★</span>
              )}
            </button>
          ))}
        </div>

        {/* Featured Category Showcase */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Visual */}
          <div className="relative animate-fade-in" role="tabpanel" id={`${activeCategory}-panel-b`} aria-labelledby={`${activeCategory}-tab-b`}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={categories.find(c => c.id === activeCategory)?.image}
                alt={categories.find(c => c.id === activeCategory)?.name}
                className="w-full h-full object-cover transition-opacity duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-medium text-amber-300 tracking-widest uppercase mb-2">{categories.find(c => c.id === activeCategory)?.name}</p>
                <h3 className="font-serif text-2xl md:text-3xl font-medium">{categories.find(c => c.id === activeCategory)?.nameEn}</h3>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 shadow-xl flex items-center justify-center text-white text-center p-2 animate-float">
              <span className="font-serif text-2xl font-bold">{categories.find(c => c.id === activeCategory)?.count}+</span>
              <span className="text-xs block">Món ăn</span>
            </div>
          </div>

          {/* Details */}
          <div className="animate-slide-up">
            <div className="p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                  {categories.find(c => c.id === activeCategory)?.icon}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-gray-900">{categories.find(c => c.id === activeCategory)?.name}</h3>
                  <p className="text-sm text-amber-600 font-medium">{categories.find(c => c.id === activeCategory)?.nameEn}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-8">{categories.find(c => c.id === activeCategory)?.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-5 bg-amber-50 rounded-xl border border-amber-100">
                  <p className="text-sm text-amber-600 mb-1">Số món ăn</p>
                  <p className="font-serif text-2xl font-bold text-amber-700">{categories.find(c => c.id === activeCategory)?.count} món</p>
                </div>
                <div className="p-5 bg-amber-50 rounded-xl border border-amber-100">
                  <p className="text-sm text-amber-600 mb-1">Khoảng giá</p>
                  <p className="font-semibold text-amber-700">{categories.find(c => c.id === activeCategory)?.priceRange}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <a href="#menu" className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-800 text-white font-semibold text-center hover:from-amber-700 hover:to-amber-900 transition-all shadow-lg hover:shadow-amber-500/30">
                  Xem thực đơn chi tiết
                </a>
                <a href="#reservation" className="flex-1 px-6 py-3.5 rounded-xl border-2 border-amber-300 text-amber-700 font-semibold text-center hover:bg-amber-50 hover:border-amber-400 transition-all">
                  Đặt bàn trải nghiệm
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* All Categories Grid - Card style */}
        <div>
          <h3 className="font-serif text-2xl font-medium text-gray-900 text-center mb-10">Tất cả danh mục</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <article
                key={cat.id}
                className="relative group p-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-amber-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${cat.featured ? 'bg-amber-500 text-white' : 'bg-white/90 text-gray-700'}`}>
                      {cat.featured ? 'Đặc tuyển' : cat.name}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="font-serif text-xl font-medium">{cat.name}</p>
                    <p className="text-sm text-amber-200">{cat.count} món • {cat.priceRange}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                      {cat.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium text-gray-900">{cat.name}</h4>
                      <p className="text-xs text-amber-600">{cat.nameEn}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{cat.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                    <span className="text-sm text-gray-500">{cat.count} món</span>
                    <a href="#menu" className="text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
                      Xem menu
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-fade-up { animation: fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </section>
  );
}