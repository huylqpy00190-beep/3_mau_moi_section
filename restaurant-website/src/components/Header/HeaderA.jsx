import { useState, useEffect } from 'react';
import { restaurantData } from '../../data/restaurantData';

const navLinks = [
  { label: 'Trang chủ', href: '#hero' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Thực đơn', href: '#menu' },
  { label: 'Đội ngũ', href: '#chef' },
  { label: 'Đánh giá', href: '#testimonials' },
  { label: 'Đặt bàn', href: '#reservation' },
];

export default function HeaderA() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'
      }`}
      data-section="Header"
      data-variant="A"
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <a
              href="#hero"
              className="text-2xl font-serif font-medium text-gray-900 tracking-tight hover:opacity-80 transition-opacity"
              aria-label={`${restaurantData.name} - Home`}
            >
              {restaurantData.name}
            </a>

            <div className="hidden md:flex md:items-center md:gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex md:items-center md:gap-4">
            <a
              href="tel:{restaurantData.contact.phone}"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              {restaurantData.contact.phone}
            </a>
            <a
              href="#reservation"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition-colors"
            >
              Đặt bàn
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href="tel:{restaurantData.contact.phone}"
                  className="px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {restaurantData.contact.phone}
                </a>
                <a
                  href="#reservation"
                  className="rounded-md bg-gray-900 px-4 py-2 text-base font-medium text-white text-center hover:bg-gray-700 transition-colors"
                >
                  Đặt bàn
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down { animation: slide-down 0.2s ease-out; }
      `}</style>
    </header>
  );
}