import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const scrollPosition = window.scrollY + 120;
      const sections = navLinks.map(link => document.querySelector(link.href));

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].href.replace('#', ''));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetPosition = targetElement.offsetTop - 70;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-charcoal-950/95 backdrop-blur-md py-4 border-b border-gold-500/10 shadow-lg' 
        : 'bg-transparent py-6 border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex flex-col items-start leading-none group"
        >
          <span className="font-serif text-xl md:text-2xl font-bold tracking-widest text-gold-400 group-hover:text-gold-300 transition-colors">
            L'AURELIA
          </span>
          <span className="text-[9px] tracking-[0.25em] text-charcoal-400 group-hover:text-gold-500 transition-colors uppercase mt-0.5">
            Haute Cuisine
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, id)}
                className={`relative text-xs tracking-widest uppercase transition-colors duration-300 ${
                  isActive 
                    ? 'text-gold-400 font-semibold' 
                    : 'text-charcoal-300 hover:text-gold-300'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold-400 animate-fade-in" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#reservation"
            onClick={(e) => handleLinkClick(e, 'reservation')}
            className="px-5 py-2.5 border border-gold-500/30 text-gold-400 text-[10px] tracking-widest uppercase rounded-full hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-300 hover:border-gold-500 hover:shadow-[0_0_15px_rgba(184,144,60,0.15)]"
          >
            Book a Table
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-charcoal-200 hover:text-gold-400 transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-x-0 top-[68px] bg-charcoal-950/98 backdrop-blur-lg md:hidden transition-all duration-300 ease-in-out border-b border-gold-500/10 ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, id)}
                className={`py-2 text-sm tracking-widest uppercase transition-colors duration-200 ${
                  isActive ? 'text-gold-400 border-l-2 border-gold-500 pl-3 font-semibold' : 'text-charcoal-300 pl-3'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-4 border-t border-charcoal-800">
            <a
              href="#reservation"
              onClick={(e) => handleLinkClick(e, 'reservation')}
              className="flex justify-center items-center gap-2 w-full py-3 bg-gold-500 text-charcoal-950 font-semibold tracking-widest uppercase rounded-full hover:bg-gold-400 transition-all duration-300 text-xs"
            >
              Book a Table
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
