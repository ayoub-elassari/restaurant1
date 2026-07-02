import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import SpecialOffers from './components/SpecialOffers';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Reservation from './components/Reservation';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Elegant luxury preloader delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] bg-charcoal-950 flex flex-col justify-center items-center">
        {/* Shimmering brand logo in preloader */}
        <div className="flex flex-col items-center animate-pulse">
          <span className="font-serif text-3xl md:text-5xl font-bold tracking-[0.2em] text-gold-400">
            L'AURELIA
          </span>
          <span className="text-[10px] md:text-xs tracking-[0.3em] text-charcoal-400 uppercase mt-3">
            Haute Cuisine
          </span>
        </div>
        
        {/* Luxury subtle spinner */}
        <div className="mt-8 w-12 h-[1px] bg-charcoal-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-gold-400 animate-loading-bar" />
        </div>

        <style>{`
          @keyframes loading-bar {
            0% { left: -100%; right: 100%; }
            50% { left: 0%; right: 0%; }
            100% { left: 100%; right: -100%; }
          }
          .animate-loading-bar {
            animation: loading-bar 1.5s infinite ease-in-out;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="bg-charcoal-950 min-h-screen text-charcoal-200 antialiased selection:bg-gold-500 selection:text-charcoal-950 animate-fade-in">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main>
        <Hero />
        <About />
        <Menu />
        <SpecialOffers />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
