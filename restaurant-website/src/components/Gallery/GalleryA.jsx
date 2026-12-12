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

export default function GalleryA() {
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
      className="py-20 md:py-32 bg-white"
      data-section="Gallery"
      data-variant="A"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
            Hình ảnh
          </span>
          <h2 id="gallery-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4">
            Galería <span className="font-medium">hình ảnh</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Khám phá không gian và món ăn qua ống kính
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Lọc danh mục">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3" role="list" aria-label="Hình ảnh thư viện">
          {filteredImages.map((image, index) => (
            <article
              key={image.id}
              className="relative group aspect-square overflow-hidden rounded-xl bg-gray-100 animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
              role="listitem"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                onClick={() => openLightbox(filteredImages.findIndex(img => img.id === image.id))}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="w-full text-white">
                  <p className="font-semibold">{image.alt}</p>
                  <p className="text-sm text-white/70">{image.category}</p>
                </div>
              </div>
              <button
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                onClick={(e) => { e.stopPropagation(); openLightbox(filteredImages.findIndex(img => img.id === image.id)); }}
                aria-label={`Phóng to ${image.alt}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </article>
          ))}
        </div>

        {/* View more button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors">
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
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-semibold">{filteredImages[lightboxIndex].alt}</p>
                <p className="text-sm text-white/70">{filteredImages[lightboxIndex].category} • {lightboxIndex + 1} / {filteredImages.length}</p>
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