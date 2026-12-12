import { useState } from 'react';

const featuredDishes = [
  {
    id: 1,
    name: 'Omakase Tasting Menu',
    nameEn: 'Omakase Tasting Menu',
    description: 'Thực đơn thử vị 12 món theo mùa, do đầu bếp chủ tịch soạn thảo mỗi ngày từ nguyên liệu tươi nhất. Trải nghiệm hương vị Nhật Bản chân chính qua bàn tay của nghệ nhân.',
    price: '2.500.000',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop',
    badge: 'Signature',
    category: 'Omakase',
    ingredients: ['Cá hồi', 'Tuna otoro', 'Uni', 'Ikura', 'Wagyu A5', 'Rau củ mùa'],
    winePairing: 'Sake Junmai Daiginjo',
  },
  {
    id: 2,
    name: 'Wagyu A5 Teppanyaki',
    nameEn: 'Wagyu A5 Teppanyaki',
    description: 'Thăn bò Wagyu A5 Kagoshima nướng Teppanyaki, ăn kèm muối truffle, rau củ times, sốt teriyaki tự làm. Điểm đến cho người yêu thích thịt bò đẳng cấp.',
    price: '3.200.000',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop',
    badge: 'Premium',
    category: 'Teppanyaki',
    ingredients: ['Wagyu A5 Kagoshima', 'Truffle', 'Rau củ times', 'Sốt teriyaki'],
    winePairing: 'Red Wine Bordeaux',
  },
  {
    id: 3,
    name: 'Kaiseki Ryori Set',
    nameEn: 'Kaiseki Ryori Set',
    description: 'Trải nghiệm ẩm thực Kaiseki truyền thống 9 món, cân bằng hương vị - màu sắc - trình bày theo triết lý Goho Goshiki Gomi. Hành trình vị giác qua 4 mùa.',
    price: '1.800.000',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=600&h=400&fit=crop',
    badge: 'Traditional',
    category: 'Kaiseki',
    ingredients: ['Cá theo mùa', 'Rau củ', 'Nấm', 'Tôfu', 'Cơm', 'Món tráng miệng'],
    winePairing: 'Sake Junmai Ginjo',
  },
];

export default function FeaturedMenuB() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="menu"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="FeaturedMenu"
      data-variant="B"
      aria-labelledby="featured-menu-title-b"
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
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Chef's Selection</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="featured-menu-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Món <span className="font-medium text-amber-700">đặc tuyển</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Sự lựa chọn tinh tế từ đầu bếp chủ tịch - những tác phẩm ẩm thực đỉnh cao
          </p>
        </div>

        {/* Main Content - Classic layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Image showcase */}
          <div className="lg:col-span-2 relative">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 shadow-2xl animate-fade-in" style={{ animationDelay: '100ms' }}>
              <img
                src={featuredDishes[activeIndex].image}
                alt={featuredDishes[activeIndex].name}
                className="w-full h-full object-cover transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-white/90 backdrop-blur-sm text-gray-900 shadow-lg">
                  {featuredDishes[activeIndex].badge}
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                <p className="text-sm font-medium text-amber-300 tracking-widest uppercase mb-2">{featuredDishes[activeIndex].category}</p>
                <h3 className="font-serif text-2xl md:text-3xl font-medium">{featuredDishes[activeIndex].name}</h3>
              </div>
            </div>

            {/* Wine pairing */}
            <div className="mt-6 flex items-center gap-4 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-amber-100 shadow-sm animate-slide-up" style={{ animationDelay: '300ms' }}>
              <svg className="w-8 h-8 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5A2.25 2.25 0 000 5.25v11.25A2.25 2.25 0 002.25 19h11.25A2.25 2.25 0 0015 16.75V9.544M15 9.544V3M15 3h6m-6 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
              <div>
                <p className="text-sm text-gray-500">Gợi ý phối rượu</p>
                <p className="font-semibold text-gray-900">{featuredDishes[activeIndex].winePairing}</p>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-100 shadow-sm">
              <p className="text-sm text-amber-600 font-medium tracking-widest uppercase mb-2">{featuredDishes[activeIndex].category}</p>
              <h3 className="font-serif text-2xl md:text-3xl font-medium text-gray-900 mb-4">{featuredDishes[activeIndex].name}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{featuredDishes[activeIndex].description}</p>
              
              <div className="border-t border-amber-100 pt-6">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Nguyên liệu chính
                </h4>
                <div className="flex flex-wrap gap-2">
                  {featuredDishes[activeIndex].ingredients.map((ing, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-sm font-medium border border-amber-100">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="p-6 bg-gradient-to-r from-amber-600 to-amber-800 rounded-2xl text-white shadow-lg">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <p className="text-amber-100 text-sm">Giá tham khảo</p>
                  <p className="font-serif text-3xl md:text-4xl font-bold">{featuredDishes[activeIndex].price} <span className="text-sm font-normal">VNĐ</span></p>
                </div>
                <div className="w-px h-12 bg-amber-400/30 hidden md:block" />
                <div className="text-right">
                  <p className="text-amber-100 text-sm">Khuyến nghị</p>
                  <p className="font-semibold">2-4 người</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 rounded-xl bg-white/20 text-white font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm">
                  Đặt bàn trải nghiệm
                </button>
                <button className="px-6 py-3 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-colors">
                  Xem chi tiết
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-center gap-3">
          {featuredDishes.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'bg-amber-500 w-10 shadow-[0_0_10px_rgba(217,119,6,0.5)]'
                  : 'bg-amber-200 hover:bg-amber-300'
              }`}
              aria-label={`Xem món ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : 'false'}
            />
          ))}
        </div>

        {/* Thumbnail strip */}
        <div className="mt-8 overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {featuredDishes.map((dish, index) => (
              <button
                key={dish.id}
                onClick={() => setActiveIndex(index)}
                className={`relative flex-shrink-0 w-32 h-24 md:w-40 md:h-28 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  activeIndex === index
                    ? 'border-amber-500'
                    : 'border-transparent hover:border-amber-200'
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

        {/* View all */}
        <div className="text-center mt-12">
          <a href="#menu-categories" className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-amber-300 text-amber-700 font-medium hover:bg-amber-50 hover:border-amber-400 transition-colors">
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
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}