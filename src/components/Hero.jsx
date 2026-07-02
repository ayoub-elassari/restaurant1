import React from 'react';
import { Calendar, Menu } from 'lucide-react';

export default function Hero() {
  const handleScroll = (targetId) => {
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
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-charcoal-950 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-fade-in"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80')`,
        }}
      />
      {/* Dynamic Overlays: radial gradient + dark overlay for maximum text contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/60 to-charcoal-950/95" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.1)_0%,rgba(11,11,13,0.8)_85%)]" />

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-950/40 border border-gold-500/20 backdrop-blur-md mb-6 animate-fade-in-up">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
          <span className="text-[10px] tracking-[0.25em] text-gold-300 uppercase font-semibold">
            MICHELIN INSPIRED EXPERIENCE
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1] animate-fade-in-up">
          A Symphony of <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 italic font-medium">Flavors</span>,<br className="hidden sm:inline" /> Crafted with Passion.
        </h1>

        {/* Subtext */}
        <p className="text-charcoal-300 text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light animate-fade-in-up [animation-delay:200ms]">
          Indulge in an exquisite culinary journey where seasonal ingredients meet timeless gastronomy. Every plate is a work of art, every visit a memory.
        </p>

        {/* CTA Buttons - Large tap targets for mobile first */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up [animation-delay:400ms]">
          <button
            onClick={() => handleScroll('reservation')}
            className="group flex justify-center items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-charcoal-950 font-semibold tracking-wider uppercase rounded-full hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-[0_4px_20px_rgba(184,144,60,0.25)] hover:shadow-[0_4px_25px_rgba(184,144,60,0.4)] active:scale-95"
          >
            <Calendar className="h-4.5 w-4.5" />
            <span className="text-xs">Reserve a Table</span>
          </button>
          
          <button
            onClick={() => handleScroll('menu')}
            className="group flex justify-center items-center gap-3 px-8 py-4 border border-gold-400/40 text-gold-400 font-semibold tracking-wider uppercase rounded-full hover:bg-gold-500/10 hover:border-gold-400 transition-all duration-300 active:scale-95"
          >
            <Menu className="h-4.5 w-4.5 transition-transform group-hover:rotate-180 duration-500" />
            <span className="text-xs">Explore Menu</span>
          </button>
        </div>
      </div>

      {/* Decorative Bottom Borders & Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity hidden md:flex"
           onClick={() => handleScroll('menu')}>
        <span className="text-[10px] tracking-[0.2em] text-gold-400 uppercase font-light">Scroll Down</span>
        <div className="w-[18px] h-[30px] rounded-full border border-gold-400/30 flex justify-center p-1">
          <div className="w-1 h-1.5 bg-gold-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
