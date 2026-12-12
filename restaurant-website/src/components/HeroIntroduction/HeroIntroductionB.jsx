import { restaurantData } from '../../data/restaurantData';

const values = [
  {
    number: '01',
    title: 'Trân trọng tự nhiên',
    desc: 'Chỉ sử dụng nguyên liệu theo mùa, tươi sống mỗi ngày, tôn vinh hương vị gốc của từng loại thực phẩm.',
  },
  {
    number: '02',
    title: 'Tinh thần Shokunin',
    desc: 'Đội ngũ đầu bếp tận tụy, không ngừng hoàn thiện kỹ nghệ, đối xử với từng món ăn như một tác phẩm nghệ thuật.',
  },
  {
    number: '03',
    title: 'Hospitality từ trái tim',
    desc: 'Mỗi khách ghé thăm đều được đón tiếp như thành viên gia đình, với sự chu đáo, tinh tế đến từng chi tiết nhỏ.',
  },
];

const history = [
  { year: '2009', title: 'Khởi đầu', desc: 'Cửa hàng đầu tiên mở tại Tokyo với 10 chỗ ngồi' },
  { year: '2014', title: 'Mở rộng', desc: 'Nhận giải thưởng Bib Gourmand Michelin đầu tiên' },
  { year: '2018', title: 'Quốc tế', desc: 'Mở chi nhánh đầu tiên tại nước ngoài - Singapore' },
  { year: '2022', title: 'Việt Nam', desc: 'Ra mắt {restaurantData.name} tại TP. Hồ Chí Minh' },
  { year: '2024', title: 'Hiện tại', desc: 'Hơn 5000 khách hàng hài lòng mỗi tháng' },
];

export default function HeroIntroductionB() {
  return (
    <section
      id="hero-intro"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="HeroIntroduction"
      data-variant="B"
      aria-labelledby="hero-intro-title-b"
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
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Philosophy</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="hero-intro-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Triết lý <span className="font-medium text-amber-700">{restaurantData.name}</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto">
            Ba giá trị cốt lõi định hình nên bản sắc ẩm thực của chúng tôi qua hơn 15 năm xây dựng và phát triển.
          </p>
        </div>

        {/* Values - Classic cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="group relative p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <div className="relative z-10">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-serif text-2xl font-bold text-amber-500">{value.number}</span>
                  <h3 className="font-serif text-xl font-medium text-gray-900">{value.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
              
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
          ))}
        </div>

        {/* History Timeline */}
        <div className="relative">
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
                  <p className="text-gray-600 text-sm">{item.desc.replace('{restaurantData.name}', restaurantData.name)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Signature quote */}
        <div className="mt-20 relative">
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