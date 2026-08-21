import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavItem {
  name: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About Me', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Simple active section detection
      const sections = ['home', 'projects', 'skills', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1B232C]/95 backdrop-blur-md border-b border-[#2E3B4B]/60 shadow-lg shadow-black/20 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Left Side: Logo */}
        <Logo size={34} />

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative text-sm font-medium transition-colors duration-200 py-1 ${
                  isActive ? 'text-[#F5A000]' : 'text-[#B8BEC5] hover:text-[#F5A000]'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F5A000] rounded-full shadow-[0_0_8px_#F5A000]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Side: Desktop Contact Button */}
        <div className="hidden md:block">
          <a
            id="nav-contact-btn"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm hover:bg-[#E09200] hover:shadow-[0_4px_16px_rgba(245,160,0,0.35)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="px-3.5 py-1.5 rounded-md bg-[#F5A000] text-[#1B232C] font-semibold text-xs hover:bg-[#E09200]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#B8BEC5] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#F5A000] rounded-lg bg-[#242424]/80"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1B232C]/98 border-b border-[#2E3B4B] backdrop-blur-xl px-6 py-5 shadow-2xl transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-base font-medium flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#242424] text-[#F5A000] font-semibold'
                      : 'text-[#B8BEC5] hover:bg-[#202020] hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && <ArrowRight size={16} className="text-[#F5A000]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
