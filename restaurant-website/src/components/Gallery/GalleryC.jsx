import { useState, useEffect, useRef } from 'react';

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

export default function GalleryC() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  const filteredImages = activeCategory === 'Tất toutes' 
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
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden bg-gray-950"
      data-section="Gallery"
      data-variant="C"
      aria-labelledby="gallery-title-c"
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          setMousePos({
            x: (e.clientX - rect.left) / rect.width,
            y: (e.clientY - rect.top) / rect.height,
          });
        }
      }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-emerald-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * 40 - 20}px, ${mousePos.y * 30 - 15}px)` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl"
          style={{ transform: `translate(${mousePos.x * -30 + 15}px, ${mousePos.y * -20 + 10}px)` }} 
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="py-20 md:py-32">
          {/* Header */}
          <div className="mb-12 animate-slide-left">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Photo Gallery
            </span>
            <h2 id="gallery-title-c" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight mt-4 leading-tight">
              Khám phá <span className="font-medium">Sakura House</span>
            </h2>
          </div>

          {/* Category Filter - Creative tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 animate-slide-left" style={{ animationDelay: '100ms' }} role="tablist" aria-label="Lọc danh mục">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`relative px-6 py-3 rounded-xl transition-all duration-500 ${
                  activeCategory === cat
                    ? 'bg-white/10 border border-white/20 text-white'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Masonry Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '200ms' }} role="list" aria-label="Hình ảnh thư viện">
            {filteredImages.map((image, index) => (
              <article
                key={image.id}
                className="relative group overflow-hidden rounded-2xl bg-gray-900 animate-slide-up"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  gridRow: index % 2 === 0 ? 'span 2' : 'span 1',
                }}
                role="listitem"
              >
                <div className="relative aspect-square md:aspect-[3/4] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onClick={() => openLightbox(filteredImages.findIndex(img => img.id === image.id))}
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white/90 border border-white/20">
                      {image.category}
                    </span>
                  </div>
                  
                  {/* Info overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="font-serif text-lg font-medium">{image.alt}</p>
                    <button
                      className="mt-2 inline-flex items-center gap-1 text-sm text-amber-300 hover:text-amber-200 transition-colors"
                      onClick={(e) => { e.stopPropagation(); openLightbox(filteredImages.findIndex(img => img.id === image.id)); }}
                      aria-label={`Phóng to ${image.alt}`}
                    >
                      Xem chi tiết
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load more button */}
          <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/20 text-white font-medium hover:border-amber-500 hover:bg-white/5 transition-all group">
              Tải thêm hình ảnh
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/98 backdrop-blur-sm"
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
              className="w-full h-auto rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.5)]"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="font-serif text-xl font-medium">{filteredImages[lightboxIndex].alt}</p>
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

      <style jsx>{`
        @keyframes slide-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-left { animation: slide-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up { animation: slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </section>
  );
}