import { useState, useEffect, useRef } from 'react';
import { restaurantData } from '../../data/restaurantData';

const navLinks = [
  { label: 'Trang chủ', href: '#hero' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Thực đơn', href: '#menu' },
  { label: 'Đội ngũ', href: '#chef' },
  { label: 'Đánh giá', href: '#testimonials' },
  { label: 'Đặt bàn', href: '#reservation' },
];

export default function HeaderC() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#hero');
  const logoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
      
      // Update active link based on scroll position
      const sections = navLinks.map(l => document.querySelector(l.href));
      let current = '#hero';
      sections.forEach((section, i) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = navLinks[i].href;
          }
        }
      });
      setActiveLink(current);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (logoRef.current) {
      logoRef.current.style.setProperty('--rotate', `${Math.sin(Date.now() / 3000) * 3}deg`);
      const id = setInterval(() => {
        if (logoRef.current) {
          logoRef.current.style.setProperty('--rotate', `${Math.sin(Date.now() / 3000) * 3}deg`);
        }
      }, 50);
      return () => clearInterval(id);
    }
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-xl border-b border-gray-100'
          : 'bg-transparent'
      }`}
      data-section="Header"
      data-variant="C"
    >
      <div className="relative overflow-hidden">
        {/* Animated background decoration */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          aria-hidden="true"
          style={{
            background: scrolled 
              ? 'linear-gradient(90deg, transparent 49%, rgba(0,0,0,0.03) 50%, transparent 51%)' 
              : 'transparent',
            backgroundSize: '20px 100%',
            animation: 'gridMove 20s linear infinite'
          }}
        />
        
        <nav className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex h-20 md:h-24 items-center justify-between gap-4">
            {/* Left: Logo with creative animation */}
            <div className="flex items-center gap-4 shrink-0">
              <a
                href="#hero"
                ref={logoRef}
                className="relative group"
                aria-label={`${restaurantData.name} - Home`}
                style={{ '--rotate': '0deg' }}
              >
                <div 
                  className="relative w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500"
                  style={{ transform: 'rotate(var(--rotate, 0deg))' }}
                >
                  <span className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {restaurantData.name.charAt(0)}
                  </span>
                  
                  {/* Decorative rings */}
                  <div className="absolute inset-0 rounded-xl border border-white/20 animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 rounded-xl border border-white/10 animate-ping opacity-0 group-hover:opacity-100 transition-opacity delay-500" />
                </div>
                
                <div className="hidden md:block text-left">
                  <div className="font-serif text-xl md:text-2xl font-medium text-gray-900 tracking-tight group-hover:text-gray-700 transition-colors">
                    {restaurantData.name}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-8 h-px bg-gradient-to-r from-gray-900 to-transparent" />
                    <span className="text-xs text-gray-500 tracking-widest uppercase font-medium">
                      {restaurantData.tagline}
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Center: Navigation with creative hover effects */}
            <div className="hidden lg:flex lg:items-center lg:gap-1 lg:mx-auto">
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg ${
                    activeLink === link.href
                      ? 'text-white bg-gray-900 shadow-md'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                  onMouseEnter={() => setActiveLink(link.href)}
                  onMouseLeave={() => {
                    // Reset to scroll-based active after delay
                    setTimeout(() => {
                      const sections = navLinks.map(l => document.querySelector(l.href));
                      let current = '#hero';
                      sections.forEach((section, i) => {
                        if (section) {
                          const rect = section.getBoundingClientRect();
                          if (rect.top <= 100 && rect.bottom >= 100) {
                            current = navLinks[i].href;
                          }
                        }
                      });
                      setActiveLink(current);
                    }, 300);
                  }}
                >
                  <span className="relative z-10">{link.label}</span>
                  {activeLink === link.href && (
                    <span 
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white animate-pulse" 
                      aria-hidden="true"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Right: Actions with creative styling */}
            <div className="hidden md:flex md:items-center md:gap-3 shrink-0">
              <button
                className="relative p-2.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300 group"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </button>
              
              <div className="relative">
                <a
                  href="tel:{restaurantData.contact.phone}"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-medium hover:bg-gray-100 hover:border-gray-200 transition-all duration-300 group"
                >
                  <svg className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="hidden sm:inline">{restaurantData.contact.phone}</span>
                </a>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-xs text-white bg-gray-900 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap">
                  Gọi đặt bàn
                </div>
              </div>
              
              <a
                href="#reservation"
                className="relative overflow-hidden rounded-xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:from-gray-800 hover:via-gray-700 hover:to-gray-800 transition-all duration-500 shadow-lg hover:shadow-xl group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Đặt bàn
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <span 
                  className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-c"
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

          {/* Mobile Menu - Creative full-screen overlay */}
          {mobileOpen && (
            <div 
              id="mobile-menu-c" 
              className="md:hidden fixed inset-0 top-20 left-0 z-40 bg-white/98 backdrop-blur-xl border-t border-gray-100 animate-slide-down p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="max-w-sm mx-auto">
                <div className="flex flex-col gap-1 mb-8">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className={`px-4 py-4 text-lg font-medium rounded-xl transition-all duration-300 ${
                        activeLink === link.href
                          ? 'bg-gray-900 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      style={{ transitionDelay: `${index * 80}ms` }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                
                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <a
                    href="tel:{restaurantData.contact.phone}"
                    className="flex items-center gap-4 px-4 py-4 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-medium hover:bg-gray-100 transition-all"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Hotline</div>
                      <div className="text-lg font-semibold">{restaurantData.contact.phone}</div>
                    </div>
                  </a>
                  
                  <a
                    href="#reservation"
                    className="block w-full px-4 py-4 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold text-lg text-center hover:from-gray-800 hover:to-gray-700 transition-all shadow-lg"
                    onClick={() => setMobileOpen(false)}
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
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 20px 0; }
        }
        .animate-slide-down { animation: slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </header>
  );
}