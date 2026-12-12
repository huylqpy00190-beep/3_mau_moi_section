import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Thị Mai',
    role: 'Giám đốc Marketing',
    company: 'Công ty ABC',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Trải nghiệm Omakase tại Sakura House là tuyệt vời nhất mình từng có. Mỗi món ăn đều được trình bày như một tác phẩm nghệ thuật, hương vị cân bằng hoàn hảo. Đầu bếp An rất tận tâm giải thích từng món. Chắc chắn sẽ quay lại!',
    date: 'Tháng 11/2024',
    visitType: 'Omakase Dinner',
  },
  {
    id: 2,
    name: 'Trần Văn Hùng',
    role: 'Kiến trúc sư',
    company: 'Studio Design',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Không gian nhà hàng rất tinh tế, mang đậm chất Nhật Bản truyền thống nhưng vẫn hiện đại. Món Wagyu A5 Teppanyaki nướng trước mặt cực kỳ hấp dẫn, thịt mềm tan trong miệng. Phục vụ rất chuyên nghiệp, chu đáo đến từng chi tiết.',
    date: 'Tháng 10/2024',
    visitType: 'Teppanyaki Lunch',
  },
  {
    id: 3,
    name: 'Lê Hồng Phúc',
    role: 'Blogger ẩm thực',
    company: 'Foodie Vietnam',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Đã trải nghiệm cả Kaiseki và Sushi Omakase - cả hai đều ở đỉnh cao. Nguyên liệu tươi mới nhập khẩu từ Nhật, kỹ thuật chế biến chuẩn Edomae. Giá cao nhưng xứng đáng với chất lượng. Nơi lý tưởng cho bữa ăn kỷ niệm đặc biệt.',
    date: 'Tháng 9/2024',
    visitType: 'Kaiseki Experience',
  },
  {
    id: 4,
    name: 'Phạm Minh Tuấn',
    role: 'Giám đốc vận hành',
    company: 'TechCorp',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 4,
    text: 'Tổ chức tiệc cưới tại đây rất ấn tượng. Không gian riêng tư sang trọng, thực đơn được tùy chỉnh theo ý muốn. Nhân viên phục vụ rất nhiệt tình, giúp đỡ tận răng. Chỉ có điều giá hơi cao so với mặt bằng chung.',
    date: 'Tháng 8/2024',
    visitType: 'Private Event',
  },
  {
    id: 5,
    name: 'Võ Thị Lan',
    role: 'Bác sĩ',
    company: 'Bệnh viện Chợ Rẫy',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Lunch set trưa rất hợp lý, đầy đủ dinh dưỡng và ngon miệng. Miso soup ngọt thanh, sashimi tươi ngon. Không gian yên tĩnh phù hợp cho cuộc hẹn ăn trưa công việc. Sẽ giới thiệu cho đồng nghiệp.',
    date: 'Tháng 7/2024',
    visitType: 'Lunch Set',
  },
  {
    id: 6,
    name: 'Đặng Quốc Bảo',
    role: 'Doanh nhân',
    company: 'Bảo Minh Group',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Đã ghé nhiều nhà hàng Nhật ở TP.HCM nhưng Sakura House vẫn là số 1 về chất lượng và sự nhất quán. Đặc biệt món Wagashi dessert thủ công - đẹp như tranh vẽ, ăn ngon như ở Kyoto. Top 1!',
    date: 'Tháng 6/2024',
    visitType: 'Dinner Course',
  },
];

export default function TestimonialsA() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const itemsPerView = 3;

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const next = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const prev = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const getVisibleIndices = () => {
    const indices = [];
    for (let i = 0; i < itemsPerView; i++) {
      indices.push((currentIndex + i) % testimonials.length);
    }
    return indices;
  };

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-gray-50"
      data-section="Testimonials"
      data-variant="A"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Đánh giá
          </span>
          <h2 id="testimonials-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Khách hàng <span className="font-medium">nói gì</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Những trải nghiệm thật từ thực khách đã ghé thăm
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Track */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full px-4" style={{ flex: `0 0 ${100 / itemsPerView}%` }}>
                  <article className="h-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    
                    {/* Quote */}
                    <p className="text-gray-600 leading-relaxed mb-6 line-clamp-4">"{testimonial.text}"</p>
                    
                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.role} • {testimonial.company}</p>
                        <p className="text-xs text-gray-400 mt-1">{testimonial.visitType} • {testimonial.date}</p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center shadow-sm"
              aria-label="Đánh giá trước"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => { setAutoPlay(false); setCurrentIndex(index); setTimeout(() => setAutoPlay(true), 5000); }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gray-900 w-10'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Đánh giá ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : 'false'}
                />
              ))}
            </div>
            
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center shadow-sm"
              aria-label="Đánh giá tiếp theo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '4.9', label: 'Đánh giá trung bình', icon: '⭐' },
            { value: '5000+', label: 'Đánh giá đã xác minh', icon: '✓' },
            { value: '98%', label: 'Khách hài lòng', icon: '😊' },
            { value: '15+', label: 'Năm hoạt động', icon: '📅' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <div className="font-serif text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}