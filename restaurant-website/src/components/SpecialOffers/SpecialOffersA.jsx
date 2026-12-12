import { useState } from 'react';

const offers = [
  {
    id: 1,
    title: 'Lunch Set Ổn Định',
    subtitle: 'Thực đơn trưa đặc biệt',
    description: 'Chọn 1 món chính + salad + miso soup + trà đá chỉ từ 299.000đ. Áp dụng từ 11:00 - 14:00 hàng ngày.',
    originalPrice: '450.000',
    price: '299.000',
    discount: '33%',
    image: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=500&h=350&fit=crop',
    badge: 'Bán chạy nhất',
    validUntil: '31/12/2024',
    terms: 'Áp dụng cho bàn từ 2 người. Không kết hợp với ưu đãi khác.',
  },
  {
    id: 2,
    title: 'Combo Gia Đình Cuối Tuần',
    subtitle: 'Trải nghiệm cùng người thân',
    description: 'Set 4 người: 1 Omakase + 2 Sushi platter + 1 Tempura + 2 trà Matcha + 1 dessert. Tiết kiệm 800.000đ.',
    originalPrice: '5.200.000',
    price: '4.400.000',
    discount: '15%',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=350&fit=crop',
    badge: 'Mới',
    validUntil: '31/12/2024',
    terms: 'Đặt trước 1 ngày. Tối đa 2 bàn/khung giờ.',
  },
  {
    id: 3,
    title: 'Sinh Nhật Đặc Biệt',
    subtitle: 'Quà tặng từ Sakura House',
    description: 'Miễn phí 1 bánh sinh nhật Wagashi + 1 ly Sake Junmai + giảm 20% toàn bộ hóa đơn cho bàn từ 4 người.',
    originalPrice: '0',
    price: 'Miễn phí',
    discount: 'Quà tặng',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=350&fit=crop',
    badge: 'Đặc biệt',
    validUntil: '31/12/2024',
    terms: 'Cần chứng minh nhân dân/hộ chiếu. Đăng ký trước 3 ngày.',
  },
];

export default function SpecialOffersA() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="special-offers"
      className="py-20 md:py-32 bg-white"
      data-section="SpecialOffers"
      data-variant="A"
      aria-labelledby="special-offers-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Ưu đãi
          </span>
          <h2 id="special-offers-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Ưu đãi <span className="font-medium">đặc biệt</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Các chương trình khuyến mãi hấp dẫn, cập nhật thường xuyên
          </p>
        </div>

        {/* Main Offer Carousel */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 animate-fade-in">
              <img
                src={offers[activeIndex].image}
                alt={offers[activeIndex].title}
                className="w-full h-full object-cover transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-900">
                  {offers[activeIndex].badge}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-500 text-white">
                  -{offers[activeIndex].discount}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="animate-slide-up">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-sm font-medium">{offers[activeIndex].subtitle}</span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-gray-900 mb-4">{offers[activeIndex].title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{offers[activeIndex].description}</p>
              
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-serif text-3xl font-bold text-gray-900">{offers[activeIndex].price}</span>
                {offers[activeIndex].originalPrice !== '0' && (
                  <span className="text-gray-400 line-through text-xl">{offers[activeIndex].originalPrice}</span>
                )}
                <span className="text-amber-600 font-semibold text-lg px-3 py-1 rounded-full bg-amber-50">
                  {offers[activeIndex].discount}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Hết hạn: {offers[activeIndex].validUntil}
                </span>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl mb-6">
                <p className="text-sm font-medium text-gray-700 mb-1">Điều khoản:</p>
                <p className="text-sm text-gray-600">{offers[activeIndex].terms}</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors">
                  Đăng ký ngay
                </button>
                <button className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  Chi tiết
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {offers.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-gray-900 w-10'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Xem ưu đãi ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>

        {/* All offers grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <article
              key={offer.id}
              className="relative group p-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-900">
                    {offer.badge}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500 text-white">
                    -{offer.discount}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-semibold">{offer.price}</p>
                  {offer.originalPrice !== '0' && <p className="text-sm line-through text-white/70">{offer.originalPrice}</p>}
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-serif text-xl font-medium text-gray-900 mb-2">{offer.title}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{offer.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Hết hạn: {offer.validUntil}</span>
                  <button className="text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
                    Xem chi tiết
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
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