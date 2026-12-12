import { restaurantData } from '../../data/restaurantData';

const values = [
  {
    title: 'Nguyên liệu theo mùa',
    desc: 'Chỉ sử dụng nguyên liệu tươi sống theo từng mùa, đảm bảo hương vị trọn vẹn và dinh dưỡng tối đa.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Kỹ thuật truyền thống',
    desc: 'Đầu bếp áp dụng các kỹ thuật chế biến Nhật Bản truyền thống, kế thừa từ thầy trò qua nhiều thế hệ.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Trình bày nghệ thuật',
    desc: 'Mỗi món ăn được trình bày như một tác phẩm nghệ thuật, hài hòa về màu sắc, hình dáng và không gian.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: 'Omotenashi - Tận tâm phục vụ',
    desc: 'Phong cách phục vụ Omotenashi - dự đoán nhu cầu khách hàng trước khi họ nói ra, tận tâm từ trái tim.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

const history = [
  { year: '2009', title: 'Khởi đầu tại Tokyo', desc: 'Cửa hàng đầu tiên với 10 chỗ ngồi, chuyên Omakase truyền thống' },
  { year: '2012', title: 'Nhận giải Bib Gourmand', desc: 'Được Michelin công nhận lần đầu, khẳng định chất lượng ẩm thực' },
  { year: '2015', title: 'Mở rộng Osaka & Kyoto', desc: 'Mở 2 chi nhánh mới, đưa ẩm thực Nhật đến nhiều thực khách hơn' },
  { year: '2018', title: 'Quốc tế - Singapore', desc: 'Chi nhánh đầu tiên tại nước ngoài, nhận 1 sao Michelin sau 1 năm' },
  { year: '2022', title: 'Ra mắt Việt Nam', desc: `${restaurantData.name} TP.HCM khai trương, mang hương vị Nhật Bản chân chính` },
  { year: '2024', title: 'Hiện tại', desc: 'Hơn 5000 khách hàng hài lòng mỗi tháng, rating 4.9/5' },
];

export default function AboutB() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="About"
      data-variant="B"
      aria-labelledby="about-title-b"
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
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Our Story</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="about-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Hành trình <span className="font-medium text-amber-700">{restaurantData.name}</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Hơn 15 năm kiến tạo đẳng cấp ẩm thực Nhật Bản
          </p>
        </div>

        {/* Values Grid - Classic cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="group relative p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-500"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-100 group-hover:scale-110 transition-all duration-300 mb-4">
                  {value.icon}
                </div>
                <h3 className="font-serif text-lg font-medium text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{value.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* History Timeline */}
        <div className="relative mb-20">
          <div className="absolute left-8 md:left-[120px] top-0 bottom-0 w-px bg-gradient-to-b from-amber-200 via-amber-300 to-transparent" />
          
          <div className="space-y-8 md:pl-20 md:ml-[100px]">
            {history.map((item, index) => (
              <div 
                key={item.year} 
                className="relative flex gap-6 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative flex-shrink-0 w-16 md:w-20">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-amber-300 group-hover:border-amber-500 group-hover:bg-amber-500 transition-all duration-300 z-10" />
                  <div className="text-right pr-4">
                    <div className="font-serif text-xl font-bold text-amber-600">{item.year}</div>
                  </div>
                </div>
                <div className="flex-1 pt-2 pb-6 border-b border-amber-100 last:border-0">
                  <h4 className="font-serif text-lg font-medium text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Quote */}
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent" />
          <div className="relative py-12 px-8 md:px-16 bg-white/50 backdrop-blur-sm rounded-2xl border border-amber-100">
            <blockquote className="relative z-10 text-center">
              <svg className="w-12 h-12 text-amber-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.433.912-4 3.637-4 6.849h-5.978zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.912-4 3.637-4 6.849h-5.996z" />
              </svg>
              <p className="font-serif text-2xl md:text-3xl text-gray-800 leading-relaxed max-w-3xl mx-auto mb-6">
                "Ẩm thực không chỉ là nấu ăn, đó là nghệ thuật biến những nguyên liệu đơn giản thành ký ức khó quên cho thực khách."
              </p>
              <footer className="flex items-center justify-center gap-3">
                <div className="w-12 h-px bg-amber-300" />
                <cite className="text-amber-700 font-medium not-italic">— Chef Nguyễn Văn An, Đầu bếp chủ tịch</cite>
                <div className="w-12 h-px bg-amber-300" />
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}