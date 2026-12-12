import { useState } from 'react';

const categories = [
  {
    id: 'omakase',
    name: 'Omakase',
    nameEn: 'Omakase',
    description: 'Thực đơn thử vị do đầu bếp soạn thảo mỗi ngày từ nguyên liệu tươi nhất theo mùa.',
    count: 12,
    priceRange: '1.500.000 - 3.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: 'sushi',
    name: 'Sushi & Sashimi',
    nameEn: 'Sushi & Sashimi',
    description: 'Cá tươi sống nhập khẩu trực tiếp từ Tsukiji, chế biến theo kỹ thuật Edomae truyền thống.',
    count: 24,
    priceRange: '200.000 - 800.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.882-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    id: 'teppanyaki',
    name: 'Teppanyaki',
    nameEn: 'Teppanyaki',
    description: 'Nướng trên bàn thép nóng trước mặt khách, thể hiện kỹ thuật đao mổ và trình bày nghệ thuật.',
    count: 8,
    priceRange: '800.000 - 3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
  },
  {
    id: 'kaiseki',
    name: 'Kaiseki Ryori',
    nameEn: 'Kaiseki Ryori',
    description: 'Ẩm thực 궁廷 truyền thống nhiều món, cân bằng hương vị - màu sắc - trình bày theo tứ mùa.',
    count: 6,
    priceRange: '1.200.000 - 2.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    id: 'tempura',
    name: 'Tempura & Agemono',
    nameEn: 'Tempura & Agemono',
    description: 'Chiên xù nhẹ nhàng, giòn tan, giữ trọn hương vị tự nhiên của hải sản và rau củ.',
    count: 10,
    priceRange: '150.000 - 600.000',
    image: 'https://images.unsplash.com/photo-1582562089851-809d8c5c5b8a?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: 'dessert',
    name: 'Wagashi & Dessert',
    nameEn: 'Wagashi & Dessert',
    description: 'Bánh kẹo truyền thống Nhật Bản thủ công, ăn kèm trà Matcha ceremonial grade.',
    count: 8,
    priceRange: '120.000 - 400.000',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9 9 9 0 009 9zm0-18a9 9 0 009 9 9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9z" />
      </svg>
    ),
  },
];

export default function MenuCategoriesA() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  return (
    <section
      id="menu-categories"
      className="py-20 md:py-32 bg-gray-50"
      data-section="MenuCategories"
      data-variant="A"
      aria-labelledby="menu-categories-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Thực đơn
          </span>
          <h2 id="menu-categories-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Danh mục <span className="font-medium">món ăn</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Khám phá 6 danh mục ẩm thực Nhật Bản chính hãng
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Danh mục món ăn">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`${cat.id}-panel`}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Category Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative animate-fade-in" role="tabpanel" id={`${activeCategory}-panel`} aria-labelledby={`${activeCategory}-tab`}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={categories.find(c => c.id === activeCategory)?.image}
                alt={categories.find(c => c.id === activeCategory)?.name}
                className="w-full h-full object-cover transition-opacity duration-300"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-white shadow-xl flex items-center justify-center border border-gray-100">
              <span className="font-serif text-3xl font-bold text-gray-900">{categories.find(c => c.id === activeCategory)?.count}+</span>
            </div>
          </div>

          {/* Details */}
          <div className="animate-slide-up">
            <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">
                  {categories.find(c => c.id === activeCategory)?.icon}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-gray-900">{categories.find(c => c.id === activeCategory)?.name}</h3>
                  <p className="text-sm text-gray-500">{categories.find(c => c.id === activeCategory)?.nameEn}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{categories.find(c => c.id === activeCategory)?.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Số món ăn</p>
                  <p className="font-serif text-2xl font-bold text-gray-900">{categories.find(c => c.id === activeCategory)?.count} món</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Khoảng giá</p>
                  <p className="font-semibold text-gray-900">{categories.find(c => c.id === activeCategory)?.priceRange}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <a href="#menu" className="flex-1 px-6 py-3 rounded-xl bg-gray-900 text-white font-medium text-center hover:bg-gray-700 transition-colors">
                  Xem thực đơn
                </a>
                <a href="#reservation" className="flex-1 px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-medium text-center hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  Đặt bàn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* All categories grid */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-medium text-gray-900 text-center mb-8">Tất cả danh mục</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <article
                key={cat.id}
                className="group relative p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-4">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 flex-shrink-0">
                    {cat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-lg font-medium text-gray-900 group-hover:text-gray-700 transition-colors">{cat.name}</h4>
                    <p className="text-sm text-gray-500 mb-2">{cat.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">{cat.count} món</span>
                      <span className="font-semibold text-gray-900">{cat.priceRange}</span>
                    </div>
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
        .animate-fade-in { animation: fade-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-fade-up { animation: fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}