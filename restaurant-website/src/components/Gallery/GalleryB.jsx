import { useState } from 'react';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=600&fit=crop', alt: 'Omakase tasting menu', category: 'Món ăn' },
  { id: 2, src: 'https://images.unsplash.com/photo-1579027989536-1e1f270c5e3b?w=800&h=600&fit=crop', alt: 'Kaiseki presentation', category: 'Món ăn' },
  { id: 3, src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop', alt: 'Wagyu A5 Teppanyaki', category: 'Món ăn' },
  { id: 4, src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop', alt: 'Wagashi dessert', category: 'Món ăn' },
  { id: 5, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop', alt: 'Restaurant interior', category: 'Không gian' },
  { id: 6, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop', alt: 'Private dining room', category: 'Không gian' },
  { id: 7, src: 'https://images.unsplash.com/photo-1582562089851-809d8c5c5b8a?w=800&h=600&fit=crop', alt: 'Tempura preparation', category: 'Món ăn' },
  { id: 8, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop', alt: 'Sushi bar counter', category: 'Không gian' },
];

const categories = ['Tất cả', 'Món ăn', 'Không gian'];

export default function GalleryB() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = activeCategory === 'Tất cả' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);

  return (
    <section
      id="gallery"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fdfbf7 0%, #faf6f0 100%)' }}
      data-section="Gallery"
      data-variant="B"
      aria-labelledby="gallery-title-b"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 relative">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <span className="text-sm font-medium text-amber-700 tracking-widest uppercase">Photo Gallery</span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>
          <h2 id="gallery-title-b" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Thư viện <span className="font-medium text-amber-700">hình ảnh</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Những khoảnh khắc đẹp nhất tại Sakura House
          </p>
        </div>

        {/* Category Filter - Pill style */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Lọc danh mục">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-white/80 backdrop-blur-sm text-gray-600 hover:text-amber-700 hover:bg-amber-50 border border-amber-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12" role="list" aria-label="Hình ảnh thư viện">
          {filteredImages.map((image, index) => (
            <article
              key={image.id}
              className="relative group aspect-square md:aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 80}ms` }}
              role="listitem"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                onClick={() => openLightbox(filteredImages.findIndex(img => img.id === image.id))}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="flex items-center justify-between w-full">
                  <div className="text-white">
                    <p className="font-semibold text-lg">{image.alt}</p>
                    <p className="text-sm text-amber-300">{image.category}</p>
                  </div>
                  <button
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors flex items-center justify-center"
                    onClick={(e) => { e.stopPropagation(); openLightbox(filteredImages.findIndex(img => img.id === image.id)); }}
                    aria-label={`Phóng to ${image.alt}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View more button */}
        <div className="text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-amber-300 text-amber-700 font-medium hover:bg-amber-50 hover:border-amber-400 transition-colors">
            Xem thêm hình ảnh
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh lớn"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              onClick={closeLightbox}
              aria-label="Đóng"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <button
              className="absolute left-6 w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              aria-label="Ảnh trước"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="relative max-w-5xl max-h-[85vh] w-full px-4">
              <img
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].alt}
                className="w-full h-auto rounded-xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-lg">{filteredImages[lightboxIndex].alt}</p>
                    <p className="text-sm text-amber-300">{filteredImages[lightboxIndex].category}</p>
                  </div>
                  <span className="text-sm text-white/70">{lightboxIndex + 1} / {filteredImages.length}</span>
                </div>
              </div>
            </div>
            
            <button
              className="absolute right-6 w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              aria-label="Ảnh tiếp theo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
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