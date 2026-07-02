import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Eleanor Vance",
    role: "Culinary Critic, Epicurean Magazine",
    rating: 5,
    text: "The Wagyu Ribeye was transcendent. The seven-course tasting menu is a choreographed masterpiece, and the wine pairings from their reserve cellar are unmatched. L'Aurelia sets a new benchmark for fine dining.",
    initials: "EV"
  },
  {
    id: 2,
    name: "Marcus Sterling",
    role: "Regular Guest / Wine Collector",
    rating: 5,
    text: "Every detail is absolute perfection—from the soft ambient jazz to the flawless, attentive service. Chef Jean-Luc has built something truly magical. The truffle pasta alone is worth the trip.",
    initials: "MS"
  },
  {
    id: 3,
    name: "Sophia & Liam K.",
    role: "Private Dining Suite Hosts",
    rating: 5,
    text: "We hosted our anniversary dinner in the Private Suite. The bespoke menu tailored to our preferences was gorgeous, and the table setting was breathtaking. Our guests are still talking about it.",
    initials: "SL"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-charcoal-900 border-t border-b border-gold-500/5 relative overflow-hidden">
      {/* Decorative quotes graphic in background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-gold-500 pointer-events-none">
        <Quote className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center relative z-10">
        
        {/* Section Header */}
        <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
          Endorsements
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-12">
          Guest Impressions
        </h2>

        {/* Testimonial Active Display */}
        <div className="min-h-[250px] flex flex-col items-center justify-center">
          <div className="transition-all duration-500 ease-in-out transform">
            
            {/* Rating Stars */}
            <div className="flex justify-center gap-1.5 mb-6">
              {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
              ))}
            </div>

            {/* Review Text */}
            <blockquote className="font-serif text-lg sm:text-xl md:text-2xl text-charcoal-100 font-light italic leading-relaxed mb-8 max-w-3xl mx-auto">
              "{TESTIMONIALS[activeIndex].text}"
            </blockquote>

            {/* User Avatar Placeholder & Info */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-gold-950 border border-gold-500/20 flex items-center justify-center font-serif text-sm font-semibold text-gold-400 mb-3 shadow-md">
                {TESTIMONIALS[activeIndex].initials}
              </div>
              <cite className="not-italic font-semibold text-white tracking-wide text-sm sm:text-base">
                {TESTIMONIALS[activeIndex].name}
              </cite>
              <span className="text-[10px] sm:text-xs text-charcoal-400 tracking-wider uppercase mt-1 font-light">
                {TESTIMONIALS[activeIndex].role}
              </span>
            </div>

          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="p-3 rounded-full border border-charcoal-800 text-charcoal-300 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300 active:scale-90"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-6 bg-gold-500' : 'w-1.5 bg-charcoal-700 hover:bg-charcoal-600'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="p-3 rounded-full border border-charcoal-800 text-charcoal-300 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300 active:scale-90"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
