const chefs = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    role: 'Đầu bếp chủ tịch',
    specialty: 'Omakase & Kaiseki',
    experience: '20 năm',
    bio: 'Đã làm việc tại Sukiyabashi Jiro (3 sao Michelin) 8 năm. Chuyên gia về Edomae sushi và Kaiseki truyền thống.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop',
    awards: ['Michelin Bib Gourmand 2014', 'Best Chef Asia 2019', 'World Gourmet Summit 2021'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 2,
    name: 'Trần Thị Lan',
    role: 'Đầu bếp phụ - Sushi',
    specialty: 'Sushi & Sashimi',
    experience: '12 năm',
    bio: 'Được đào tạo tại Tsukiji Academy Tokyo. Chuyên về kỹ thuật đan cá, chọn lọc và xử lý hải sản tươi sống.',
    image: 'https://images.unsplash.com/photo-1594824847621-3c6f0d3f8a3d?w=400&h=500&fit=crop',
    awards: ['Sushi Master Certification 2018', 'Tokyo Sushi Competition Gold 2020'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 3,
    name: 'Lê Minh Tuấn',
    role: 'Đầu bếp Pastry',
    specialty: 'Wagashi & Dessert',
    experience: '8 năm',
    bio: 'Học nghệ thuật Wagashi tại Kyoto. Kết hợp kỹ thuật truyền thống với hương vị hiện đại, tạo nên những tác phẩm ăn được.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop',
    awards: ['Wagashi Master 2020', 'Patisserie Innovation Award 2022'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-rose-500 to-pink-500',
  },
  {
    id: 4,
    name: 'Phạm Hoàng Nam',
    role: 'Đầu bếp Teppanyaki',
    specialty: 'Teppanyaki & Robatayaki',
    experience: '15 năm',
    bio: 'Nghệ nhân nướng Teppanyaki với phong cách biểu diễn. Đã tham gia nhiều cuộc thi nấu ăn quốc tế.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop',
    awards: ['Teppanyaki Champion Japan 2017', 'Iron Chef Vietnam 2021'],
    social: { instagram: '#', linkedin: '#' },
    color: 'from-violet-500 to-purple-500',
  },
];

export default function ChefB() {
  return (
    <section
      id="chef"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="Chef"
      data-variant="B"
      aria-labelledby="chef-title-b"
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
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Our Chefs</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="chef-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Đội ngũ <span className="font-medium text-amber-700">nghệ nhân</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Những người thầm lặng kiến tạo nên hương vị đẳng cấp qua nhiều thập kỷ
          </p>
        </div>

        {/* Chef Grid - Classic Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chefs.map((chef, index) => (
            <article
              key={chef.id}
              className="group relative p-0 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm border border-amber-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="w-full text-white">
                    <p className="font-semibold text-lg">{chef.role}</p>
                    <p className="text-sm text-amber-300">{chef.specialty}</p>
                  </div>
                </div>
                
                {/* Color accent */}
                <div className="absolute top-0 left-0 w-full h-1" style={{ background: chef.color }} />
              </div>

              {/* Info */}
              <div className="p-6 text-center">
                <h3 className="font-serif text-xl font-medium text-gray-900 mb-1">{chef.name}</h3>
                <p className="text-amber-600 font-medium text-sm mb-2">{chef.role}</p>
                <p className="text-gray-500 text-sm mb-4">{chef.specialty} • {chef.experience}</p>
                
                {/* Social */}
                <div className="flex justify-center gap-3 mb-4">
                  <a href={chef.social.instagram} className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center hover:bg-amber-100 transition-colors" aria-label="Instagram">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                    </svg>
                  </a>
                  <a href={chef.social.linkedin} className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center hover:bg-amber-100 transition-colors" aria-label="LinkedIn">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.141-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227.792 24 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>

                {/* Awards */}
                <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                  {chef.awards.slice(0, 2).map((award, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                      {award}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{chef.bio}</p>
              </div>
            </article>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-amber-300 text-amber-700 font-medium hover:bg-amber-50 hover:border-amber-400 transition-colors">
            Xem toàn bộ đội ngũ
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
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