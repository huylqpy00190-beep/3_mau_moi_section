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

export default function HeaderB() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-amber-50/98 backdrop-blur-md shadow-lg border-b border-amber-100'
          : 'bg-transparent'
      }`}
      data-section="Header"
      data-variant="B"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/5 via-transparent to-amber-900/5" aria-hidden="true" />
        
        <nav className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-10">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 3L9 7V9C9 10.5 7.5 11.5 6 12.5V13H5V20H19V13H18V12.5C16.5 11.5 15 10.5 15 9H21ZM13 15H11V17H13V15ZM19 15H17V17H19V15Z" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-400 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-xs font-bold text-white">★</span>
                </div>
              </div>
              
              <div className="hidden sm:block border-l border-amber-200 pl-6">
                <a
                  href="#hero"
                  className="font-serif text-xl font-medium text-gray-900 tracking-tight"
                  aria-label={`${restaurantData.name} - Home`}
                >
                  {restaurantData.name}
                </a>
                <p className="text-xs text-amber-700 font-medium tracking-widest uppercase mt-0.5">
                  {restaurantData.tagline}
                </p>
              </div>
            </div>

            <div className="hidden md:flex md:items-center md:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-sm font-medium text-gray-700 hover:text-amber-700 px-2 py-2 transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-amber-600 after:transition-all after:duration-300 hover:after:w-1/2 hover:after:left-0"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex md:items-center md:gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-white/80 rounded-full border border-amber-200 shadow-sm">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm font-medium text-gray-700">{restaurantData.contact.phone}</span>
              </div>
              <a
                href="#reservation"
                className="relative overflow-hidden rounded-full bg-gradient-to-r from-amber-600 to-amber-800 px-6 py-2.5 text-sm font-semibold text-white hover:from-amber-700 hover:to-amber-900 transition-all duration-300 shadow-lg hover:shadow-amber-500/30 before:absolute before:inset-0 before:bg-gradient-to-r before:from-amber-700 before:to-amber-900 before:opacity-0 before:transition-opacity hover:before:opacity-100"
              >
                <span className="relative">Đặt bàn ngay</span>
              </a>
            </div>

            <button
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-amber-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-b"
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
            <div id="mobile-menu-b" className="md:hidden py-4 border-t border-amber-100 bg-amber-50/50 animate-slide-down">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-4 py-3 text-base font-medium text-gray-700 hover:text-amber-700 hover:bg-amber-100 rounded-lg transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3 border-t border-amber-200 flex flex-col gap-3">
                  <a
                    href="tel:{restaurantData.contact.phone}"
                    className="flex items-center gap-3 px-4 py-3 bg-white/80 rounded-lg border border-amber-200 text-gray-700 font-medium transition-colors hover:bg-amber-50"
                  >
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {restaurantData.contact.phone}
                  </a>
                  <a
                    href="#reservation"
                    className="rounded-lg bg-gradient-to-r from-amber-600 to-amber-800 px-4 py-3 text-base font-semibold text-white text-center hover:from-amber-700 hover:to-amber-900 transition-all"
                  >
                    Đặt bàn ngay
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>

      <style jsx>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
      `}</style>
    </header>
  );
}