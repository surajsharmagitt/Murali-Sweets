import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Sweets', href: '#sweets' },
  { label: 'Our Story', href: '#story' },
  { label: 'Quality', href: '#quality' },
  { label: 'Visit Us', href: '#location' },
];

export default function Navbar({ searchQuery, setSearchQuery }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchClick = () => {
    setIsSearchExpanded(!isSearchExpanded);
    const el = document.getElementById('sweets');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      const searchInput = document.getElementById('menu-search-input');
      if (searchInput) searchInput.focus();
    }, 100);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-maroon-deep border-2 border-gold flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold leading-none">श्री</span>
          </div>
          <span className="font-heading text-maroon text-lg md:text-xl font-bold tracking-wide">
            MURALI SWEETS
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-text-secondary hover:text-maroon transition-colors text-sm font-medium cursor-pointer"
            >
              {link.label}
            </a>
          ))}

          {/* Desktop Search */}
          <div className="relative flex items-center">
            {isSearchExpanded ? (
              <div className="flex items-center bg-card/25 border border-gold/45 rounded-full px-3 py-1.5 transition-all duration-300 w-44 lg:w-56">
                <FiSearch className="text-gold text-base mr-1.5 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search sweets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    const el = document.getElementById('sweets');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-transparent text-text-primary text-xs focus:outline-none placeholder-text-secondary/50 font-medium"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setIsSearchExpanded(false);
                    setSearchQuery('');
                  }}
                  className="text-text-secondary/60 hover:text-maroon ml-1 text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                onClick={handleSearchClick}
                className="p-2 text-text-secondary hover:text-maroon transition-colors cursor-pointer"
                aria-label="Search"
              >
                <FiSearch className="text-lg" />
              </button>
            )}
          </div>

          <a
            href="https://wa.me/919985650303"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-maroon text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-maroon-deep transition-colors cursor-pointer"
          >
            <FaWhatsapp className="text-base" />
            Order on WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger & Search */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Search */}
          {isSearchExpanded ? (
            <div className="flex items-center bg-card/25 border border-gold/45 rounded-full px-2.5 py-1.5 transition-all duration-300 w-32">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  const el = document.getElementById('sweets');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-transparent text-text-primary text-[10px] focus:outline-none placeholder-text-secondary/50 font-medium"
                autoFocus
              />
              <button
                onClick={() => {
                  setIsSearchExpanded(false);
                  setSearchQuery('');
                }}
                className="text-text-secondary/60 hover:text-maroon ml-1 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={handleSearchClick}
              className="p-2 text-maroon transition-colors cursor-pointer"
              aria-label="Search"
            >
              <FiSearch className="text-xl" />
            </button>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-maroon text-2xl cursor-pointer p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white/95 backdrop-blur-md shadow-lg`}
      >
        <div className="px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-text-secondary hover:text-maroon transition-colors text-base font-medium py-2 border-b border-gold/10 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/919985650303"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-maroon text-cream px-5 py-3 rounded-full text-sm font-semibold hover:bg-maroon-deep transition-colors cursor-pointer mt-2"
          >
            <FaWhatsapp className="text-base" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
