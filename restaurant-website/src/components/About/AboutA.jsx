import { restaurantData } from '../../data/restaurantData';

const stats = [
  { value: '15+', label: 'Năm kinh nghiệm' },
  { value: '50+', label: 'Món đặc sản' },
  { value: '100%', label: 'Nguyên liệu tươi' },
  { value: '5000+', label: 'Khách hài lòng' },
];

const team = [
  { name: 'Nguyễn Văn An', role: 'Đầu bếp chủ tịch', exp: '20 năm', specialty: 'Kaiseki & Omakase' },
  { name: 'Trần Thị Lan', role: 'Đầu bếp phụ', exp: '12 năm', specialty: 'Sushi & Sashimi' },
  { name: 'Lê Minh Tuấn', role: 'Đầu bếp pastry', exp: '8 năm', specialty: 'Wagashi & Dessert' },
];

export default function AboutA() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-white"
      data-section="About"
      data-variant="A"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Về chúng tôi
          </span>
          <h2 id="about-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Câu chuyện của <span className="font-medium">{restaurantData.name}</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Hơn 15 năm mang hương vị Nhật Bản chân chính đến thực khách Việt Nam
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="font-serif text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gray-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-white shadow-xl flex items-center justify-center border border-gray-100">
              <span className="font-serif text-3xl font-bold text-gray-900">15+</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-serif text-3xl md:text-4xl font-light text-gray-900 tracking-tight mb-6">
              Truyền thống ẩm thực Nhật Bản trong từng chi tiết
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>
                Khởi đầu từ một cửa hàng nhỏ ở Tokyo năm 2009, {restaurantData.name} được thành lập với sứ mệnh mang những hương vị chân chính nhất của ẩm thực Nhật Bản đến thực khách trên toàn cầu.
              </p>
              <p>
                Chúng tôi tin rằng một bữa ăn ngon không chỉ là hương vị, mà còn là sự trân trọng trong từng chi tiết: từ cách chọn nguyên liệu tươi sống mỗi ngày, kỹ thuật chế biến truyền thống, đến cách trình bày tinh tế và phục vụ tận tâm.
              </p>
              <p>
                Hôm nay, với hơn 15 năm kinh nghiệm, {restaurantData.name} tự hào là điểm đến ẩm thực Nhật Bản uy tín, được yêu thích bởi hàng nghìn khách hàng tại Việt Nam và quốc tế.
              </p>
            </div>
            <a href="#menu" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors">
              Khám phá thực đơn
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Team */}
        <div className="border-t border-gray-100 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-serif text-3xl md:text-4xl font-light text-gray-900 tracking-tight mb-4">
              Đội ngũ đầu bếp tài ba
            </h3>
            <p className="text-gray-500">Những nghệ nhân tận tụy với nghề, mang đến trải nghiệm ẩm thực đẳng cấp</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((chef, index) => (
              <article key={chef.name} className="group text-center animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-gray-100 group-hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>
                <h4 className="font-serif text-xl font-medium text-gray-900 mb-1">{chef.name}</h4>
                <p className="text-amber-600 font-medium text-sm mb-2">{chef.role}</p>
                <p className="text-gray-500 text-sm mb-1">Kinh nghiệm: <span className="font-medium text-gray-700">{chef.exp}</span></p>
                <p className="text-gray-500 text-sm">Chuyên môn: <span className="font-medium text-gray-700">{chef.specialty}</span></p>
              </article>
            ))}
          </div>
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