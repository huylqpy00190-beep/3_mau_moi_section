import { restaurantData } from '../../data/restaurantData';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: 'Nguyên liệu tươi sống',
    desc: 'Chọn lọc kỹ lưỡng từ các trang trại uy tín, đảm bảo an toàn vệ sinh thực phẩm tuyệt đối.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Đầu bếp tài ba',
    desc: 'Đội ngũ đầu bếp đã đào tạo tại các nhà hàng Michelin, mang đến hương vị chuẩn vị Nhật Bản.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    title: 'Không gian sang trọng',
    desc: 'Thiết kế tối giản, tinh tế mang phong cách Nhật Bản, tạo cảm giác thư giãn tuyệt đối.',
  },
];

export default function HeroIntroductionA() {
  return (
    <section
      id="hero-intro"
      className="py-20 md:py-32 bg-white"
      data-section="HeroIntroduction"
      data-variant="A"
      aria-labelledby="hero-intro-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Giới thiệu
          </span>
          <h2 id="hero-intro-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Câu chuyện của <span className="font-medium">{restaurantData.name}</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Sự kết hợp hoàn hảo giữa truyền thống ẩm thực Nhật Bản và phong cách hiện đại, mang đến trải nghiệm ẩm thực đẳng cấp.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-500 border border-gray-100 hover:border-gray-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 group-hover:text-gray-900 group-hover:bg-gray-200 transition-all duration-300 mb-6">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-medium text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </article>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="w-24 h-px bg-gray-200" />
          <div className="w-2 h-2 rounded-full bg-gray-300" />
          <div className="w-24 h-px bg-gray-200" />
        </div>

        {/* Story content */}
        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
              Hơn 15 năm mang hương vị Nhật Bản đến gần bạn
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Khởi đầu từ một cửa hàng nhỏ ở Tokyo, {restaurantData.name} đã không ngừng nỗ lực để mang những hương vị chân chính nhất của ẩm thực Nhật Bản đến với thực khách Việt Nam.
              </p>
              <p>
                Chúng tôi tin rằng một bữa ăn ngon không chỉ là hương vị, mà còn là sự trân trọng trong từng chi tiết: từ cách chọn nguyên liệu, kỹ thuật chế biến, đến cách trình bày và phục vụ.
              </p>
              <p>
                Hôm nay, với hơn 15 năm kinh nghiệm, chúng tôi tự hào là điểm đến ẩm thực Nhật Bản uy tín, được yêu thích bởi hàng nghìn khách hàng.
              </p>
            </div>
            <a href="#about" className="mt-8 inline-flex items-center gap-2 text-gray-900 font-medium hover:text-gray-700 transition-colors">
              Tìm hiểu thêm
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}