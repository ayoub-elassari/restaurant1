import React from 'react';
import { Sparkles, GlassWater, Landmark, CalendarRange } from 'lucide-react';

export default function SpecialOffers() {
  const handleScrollToReservation = () => {
    const targetElement = document.getElementById('reservation');
    if (targetElement) {
      const offsetPosition = targetElement.offsetTop - 70;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const tastingMenuCourses = [
    { title: "Amuse-Bouche", detail: "Chef's seasonal bite-sized surprise" },
    { title: "Burrata Foam & Truffle", detail: "Aged prosciutto, walnut dust, basil extract" },
    { title: "Seared Sea Scallops", detail: "Cauliflower purée, saffron velouté, caviar" },
    { title: "Intermezzo", detail: "Meyer lemon & mint granite" },
    { title: "A5 Wagyu Striploin", detail: "Chanterelles, parsnip cream, bordelaise reduction" },
    { title: "Artisanal Cheese Selection", detail: "Honeycomb, house-baked walnut bread" },
    { title: "Truffle Honey Mille-Feuille", detail: "Tahitian vanilla bean crème, dark chocolate shards" }
  ];

  return (
    <section id="offers" className="py-20 sm:py-28 bg-charcoal-900 border-t border-b border-gold-500/5 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,175,55,0.015)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,175,55,0.015)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
            Signature Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Exclusive Dining Programs
          </h2>
          <p className="text-charcoal-400 text-sm font-light leading-relaxed">
            Immerse yourself in culinary theater. Elevate your evening with curated menus designed for discerning palates.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Tasting Menu */}
          <div className="bg-charcoal-950 rounded-3xl border border-gold-500/10 p-6 sm:p-10 flex flex-col justify-between relative group hover:border-gold-500/30 transition-all duration-500 shadow-2xl">
            {/* Corner Badge */}
            <div className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-950/50 border border-gold-500/30">
              <Sparkles className="h-3 w-3 text-gold-400" />
              <span className="text-[9px] tracking-widest text-gold-300 font-bold uppercase">Popular Choice</span>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.25em] text-gold-500 uppercase font-semibold block mb-2">Gastronomic Journey</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">Chef's Grand Tasting Menu</h3>
              <p className="text-charcoal-300 text-sm font-light mb-8 leading-relaxed">
                Experience our full culinary spectrum. A hand-crafted, seven-course progression designed by Chef Jean-Luc, showcasing the finest local harvests.
              </p>

              {/* Course list - timeline style */}
              <div className="space-y-4 mb-8">
                {tastingMenuCourses.map((course, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <span className="font-serif text-xs font-bold text-gold-500 mt-0.5 w-4">{idx + 1}.</span>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-white leading-none mb-1">{course.title}</h4>
                      <p className="text-[11px] text-charcoal-400 font-light">{course.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price & CTA */}
            <div className="pt-6 border-t border-charcoal-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] tracking-widest text-charcoal-400 uppercase font-light block mb-1">Pricing per guest</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-serif font-bold text-gold-400">$165</span>
                  <span className="text-xs text-charcoal-400 font-light">+ $75 Wine Pairing</span>
                </div>
              </div>
              <button 
                onClick={handleScrollToReservation}
                className="px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold tracking-wider text-xs uppercase rounded-full shadow-[0_4px_15px_rgba(184,144,60,0.15)] transition-all duration-300 active:scale-95 text-center"
              >
                Reserve Tasting
              </button>
            </div>
          </div>

          {/* Card 2: Private Dining / Wine Cellar */}
          <div className="flex flex-col justify-between gap-8">
            
            {/* Private Room */}
            <div className="bg-charcoal-950 rounded-3xl border border-charcoal-800 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center group hover:border-gold-500/20 transition-all duration-500 shadow-xl flex-1">
              <div className="w-full sm:w-1/3 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-charcoal-900 shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=300&h=300&q=80" 
                  alt="Private dining room" 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-1.5 text-gold-400 mb-2">
                    <Landmark className="h-4 w-4" />
                    <span className="text-[9px] tracking-widest uppercase font-semibold">Imperial Room</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2">The Private Dining Suite</h3>
                  <p className="text-charcoal-400 text-xs font-light leading-relaxed mb-4">
                    Host up to 16 guests in an intimate, soundproofed room with a private sommelier and custom bespoke menu design.
                  </p>
                </div>
                <button 
                  onClick={handleScrollToReservation}
                  className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-gold-400 hover:text-gold-300 uppercase transition-colors"
                >
                  Inquire Suite <CalendarRange className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Sommelier Tasting */}
            <div className="bg-charcoal-950 rounded-3xl border border-charcoal-800 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center group hover:border-gold-500/20 transition-all duration-500 shadow-xl flex-1">
              <div className="w-full sm:w-1/3 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-charcoal-900 shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&h=300&q=80" 
                  alt="Sommelier tasting wine" 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-1.5 text-gold-400 mb-2">
                    <GlassWater className="h-4 w-4" />
                    <span className="text-[9px] tracking-widest uppercase font-semibold">Reserve Cellar</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2">Vintage Cellar Sommelier Tasting</h3>
                  <p className="text-charcoal-400 text-xs font-light leading-relaxed mb-4">
                    Explore rare vintages with our lead sommelier. Guided flight of 5 iconic wines paired with artisanal cheese.
                  </p>
                </div>
                <button 
                  onClick={handleScrollToReservation}
                  className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-gold-400 hover:text-gold-300 uppercase transition-colors"
                >
                  Reserve Flight <CalendarRange className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
