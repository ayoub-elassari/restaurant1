import React from 'react';
import { ArrowUp, Send } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = {
    gastronomy: [
      { name: "Full Menu", href: "#menu" },
      { name: "Tasting Journey", href: "#offers" },
      { name: "Wine Cellar", href: "#offers" }
    ],
    experience: [
      { name: "Our Story", href: "#about" },
      { name: "Gallery Lounge", href: "#gallery" },
      { name: "Guest Reviews", href: "#testimonials" }
    ],
    concierge: [
      { name: "Book Table", href: "#reservation" },
      { name: "Find Directions", href: "#contact" },
      { name: "Contact Team", href: "#contact" }
    ]
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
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
    <footer className="bg-charcoal-950 pt-16 pb-8 border-t border-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-charcoal-900">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex flex-col items-start leading-none group"
            >
              <span className="font-serif text-2xl font-bold tracking-widest text-gold-400 group-hover:text-gold-300 transition-colors">
                L'AURELIA
              </span>
              <span className="text-[9px] tracking-[0.25em] text-charcoal-400 uppercase mt-0.5">
                Haute Cuisine
              </span>
            </a>
            <p className="text-charcoal-400 text-sm font-light leading-relaxed max-w-sm">
              Elevating fine dining to an art form. Join us for a culinary experience crafted with seasonal, local ingredients and michelin-inspired technique.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="p-2.5 rounded-full bg-charcoal-900 border border-charcoal-800 text-charcoal-300 hover:text-gold-400 hover:border-gold-500/20 transition-all duration-300" aria-label="Instagram">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-charcoal-900 border border-charcoal-800 text-charcoal-300 hover:text-gold-400 hover:border-gold-500/20 transition-all duration-300" aria-label="Facebook">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-charcoal-900 border border-charcoal-800 text-charcoal-300 hover:text-gold-400 hover:border-gold-500/20 transition-all duration-300" aria-label="Twitter">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>

          {/* Links columns (5 cols: 2 + 2 + 1) */}
          <div className="grid grid-cols-3 gap-6 lg:col-span-5">
            
            {/* Column 1: Gastronomy */}
            <div>
              <h4 className="text-xs font-semibold tracking-widest text-white uppercase mb-4">Gastronomy</h4>
              <ul className="space-y-2.5">
                {footerLinks.gastronomy.map(link => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.href.replace('#', ''))}
                      className="text-xs text-charcoal-400 hover:text-gold-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Experience */}
            <div>
              <h4 className="text-xs font-semibold tracking-widest text-white uppercase mb-4">Experience</h4>
              <ul className="space-y-2.5">
                {footerLinks.experience.map(link => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.href.replace('#', ''))}
                      className="text-xs text-charcoal-400 hover:text-gold-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Concierge */}
            <div>
              <h4 className="text-xs font-semibold tracking-widest text-white uppercase mb-4">Concierge</h4>
              <ul className="space-y-2.5">
                {footerLinks.concierge.map(link => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.href.replace('#', ''))}
                      className="text-xs text-charcoal-400 hover:text-gold-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Newsletter / Club signup (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h4 className="text-xs font-semibold tracking-widest text-white uppercase">The Culinary Club</h4>
            <p className="text-charcoal-400 text-xs font-light leading-relaxed">
              Subscribe to receive exclusive invitations to tasting events and secret cellar openings.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full h-11 pl-4 pr-12 bg-charcoal-900 rounded-xl border border-charcoal-800 text-xs text-white placeholder-charcoal-600 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1/2 transform -translate-y-1/2 p-2 text-gold-400 hover:text-gold-300 transition-colors"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-charcoal-500 text-xs font-light text-center sm:text-left">
            &copy; {new Date().getFullYear()} L'Aurelia. All rights reserved. Crafted for fine dining connoisseurs.
          </p>
          <button 
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-4 py-2 border border-charcoal-800 hover:border-gold-500/20 text-charcoal-400 hover:text-gold-400 text-[10px] tracking-widest uppercase rounded-full transition-all duration-300"
          >
            Back to Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
