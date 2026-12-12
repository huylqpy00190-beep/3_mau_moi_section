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
    color: 'from-emerald-500 to-teal-500',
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
    color: 'from-amber-500 to-orange-500',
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
    color: 'from-rose-500 to-pink-500',
  },
];

export default function SpecialOffersB() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="special-offers"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="SpecialOffers"
      data-variant="B"
      aria-labelledby="special-offers-title-b"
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
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Promotions</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="special-offers-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Ưu đãi <span className="font-medium text-amber-700">hấp dẫn</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Chương trình khuyến mãi độc quyền, cập nhật hàng tháng
          </p>
        </div>

        {/* Main Offer Showcase */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
              <img
                src={offers[activeIndex].image}
                alt={offers[activeIndex].title}
                className="w-full h-full object-cover transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-serif text-2xl md:text-3xl font-medium">{offers[activeIndex].title}</p>
                <p className="text-sm text-amber-300">{offers[activeIndex].subtitle}</p>
              </div>
            </div>

            {/* Details */}
            <div className="animate-slide-up">
              <div className="p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-2 rounded-full text-sm font-medium bg-amber-50 text-amber-700">{offers[activeIndex].subtitle}</span>
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500 text-white ml-auto">
                    -{offers[activeIndex].discount}
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-medium text-gray-900 mb-4">{offers[activeIndex].title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{offers[activeIndex].description}</p>
                
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="font-serif text-3xl font-bold text-amber-700">{offers[activeIndex].price}</span>
                  {offers[activeIndex].originalPrice !== '0' && (
                    <span className="text-gray-400 line-through text-xl">{offers[activeIndex].originalPrice}</span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Hết hạn: {offers[activeIndex].validUntil}
                  </span>
                </div>

                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 mb-6">
                  <p className="text-sm font-medium text-amber-700 mb-1 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Điều khoản:
                  </p>
                  <p className="text-sm text-amber-600">{offers[activeIndex].terms}</p>
                </div>

                <div className="flex gap-3">
                  <a href="#reservation" className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-800 text-white font-semibold text-center hover:from-amber-700 hover:to-amber-900 transition-all shadow-lg hover:shadow-amber-500/30">
                    Đăng ký ngay
                  </a>
                  <button className="px-6 py-3.5 rounded-xl border-2 border-amber-300 text-amber-700 font-semibold hover:bg-amber-50 hover:border-amber-400 transition-all">
                    Chi tiết
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {offers.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-amber-500 w-10 shadow-[0_0_10px_rgba(217,119,6,0.5)]'
                    : 'bg-amber-200 hover:bg-amber-300'
                }`}
                aria-label={`Xem ưu đãi ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>

        {/* All offers grid - Card style */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <article
              key={offer.id}
              className="relative group p-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-amber-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                <h4 className="font-serif text-lg font-medium text-gray-900 mb-2">{offer.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{offer.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                  <span className="text-xs text-amber-600 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Hết hạn: {offer.validUntil}
                  </span>
                  <a href="#reservation" className="text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
                    Đăng ký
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
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-fade-up { animation: fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}