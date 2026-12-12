import { useState } from 'react';

const featuredDishes = [
  {
    id: 1,
    name: 'Omakase Tasting Menu',
    nameEn: 'Omakase Tasting Menu',
    description: 'Thực đơn thử vị 12 món theo mùa, do đầu bếp chủ tịch soạn thảo mỗi ngày từ nguyên liệu tươi nhất.',
    price: '2.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop',
    badge: 'Signature',
    category: 'Omakase',
  },
  {
    id: 2,
    name: 'Wagyu A5 Teppanyaki',
    nameEn: 'Wagyu A5 Teppanyaki',
    description: 'Thăn bò Wagyu A5 Kagoshima nướng Teppanyaki, ăn kèm muối truffle, rau củ times.',
    price: '3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop',
    badge: 'Premium',
    category: 'Teppanyaki',
  },
  {
    id: 3,
    name: 'Kaiseki Ryori Set',
    nameEn: 'Kaiseki Ryori Set',
    description: 'Trải nghiệm ẩm thực Kaiseki truyền thống 9 món, cân bằng hương vị - màu sắc - trình bày.',
    price: '1.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=600&h=400&fit=crop',
    badge: 'Traditional',
    category: 'Kaiseki',
  },
];

export default function FeaturedMenuA() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="menu"
      className="py-20 md:py-32 bg-white"
      data-section="FeaturedMenu"
      data-variant="A"
      aria-labelledby="featured-menu-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Món đặc biệt
          </span>
          <h2 id="featured-menu-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Món <span className="font-medium">đặc sản</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Những món ăn được tuyển chọn kỹ lưỡng, thể hiện tinh hoa ẩm thực Nhật Bản
          </p>
        </div>

        {/* Featured Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main dish display */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 animate-fade-in" style={{ animationDelay: '100ms' }}>
              <img
                src={featuredDishes[activeIndex].image}
                alt={featuredDishes[activeIndex].name}
                className="w-full h-full object-cover transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-900">
                  {featuredDishes[activeIndex].badge}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                <p className="text-sm font-medium mb-1">{featuredDishes[activeIndex].category}</p>
                <h3 className="font-serif text-xl font-medium">{featuredDishes[activeIndex].name}</h3>
              </div>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
              <p className="text-sm text-amber-600 font-medium tracking-widest uppercase mb-2">{featuredDishes[activeIndex].category}</p>
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-gray-900 mb-4">{featuredDishes[activeIndex].name}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{featuredDishes[activeIndex].description}</p>
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-serif text-3xl font-bold text-gray-900">{featuredDishes[activeIndex].price}</span>
                <span className="text-gray-500 text-sm">VNĐ</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors">
                  Đặt món này
                </button>
                <button className="px-6 py-3 rounded-full border-2 border-gray-200 text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  Xem chi tiết
                </button>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3">
            {featuredDishes.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-gray-900 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Xem món ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : 'false'}
              />
            ))}
          </div>

          {/* Thumbnail navigation */}
          <div className="flex justify-center gap-4 mt-8">
            {featuredDishes.map((dish, index) => (
              <button
                key={dish.id}
                onClick={() => setActiveIndex(index)}
                className={`relative w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  activeIndex === index
                    ? 'border-amber-500 scale-110'
                    : 'border-transparent hover:border-gray-200'
                }`}
                aria-label={`Chọn ${dish.name}`}
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2 text-white text-xs font-medium">
                  {dish.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* View all button */}
        <div className="text-center mt-16">
          <a href="#menu-categories" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors">
            Xem toàn bộ thực đơn
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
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
        .animate-fade-in { animation: fade-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}