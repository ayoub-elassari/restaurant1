import React from 'react';
import { Award, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Award className="h-5 w-5 text-gold-400" />, count: "3", label: "Michelin Stars" },
    { icon: <ShieldCheck className="h-5 w-5 text-gold-400" />, count: "12+", label: "Years of Excellence" },
    { icon: <Heart className="h-5 w-5 text-gold-400" />, count: "100%", label: "Organic Sourcing" },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-charcoal-900 border-t border-b border-gold-500/5">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,175,55,0.02)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Column - Stacks first/second appropriately */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group">
              {/* Outer Golden Border Offset */}
              <div className="absolute -inset-2 rounded-2xl border border-gold-500/30 opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Core Image container */}
              <div className="relative overflow-hidden rounded-2xl bg-charcoal-950 aspect-[4/5] shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80" 
                  alt="Fine dining preparation" 
                  loading="lazy"
                  className="w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Floating overlay card */}
                <div className="absolute bottom-6 left-6 right-6 bg-charcoal-950/90 backdrop-blur-md p-4 rounded-xl border border-gold-500/10 shadow-lg">
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&h=150&q=80" 
                      alt="Chef Jean-Luc" 
                      className="w-12 h-12 rounded-full object-cover border border-gold-500/20"
                    />
                    <div>
                      <p className="font-serif text-sm font-semibold text-white">Chef Jean-Luc</p>
                      <p className="text-[10px] text-gold-400 tracking-wider uppercase font-light">Founder & Head Chef</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            {/* Section Tag */}
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Our Legacy
            </span>
            
            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Crafting Memories, One <span className="text-gold-400 italic font-medium">Masterpiece</span> at a Time.
            </h2>
            
            {/* Story Texts */}
            <div className="space-y-4 text-charcoal-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Founded on the philosophy that dining is a multisensory art form, L'Aurelia combines heritage techniques with contemporary innovation. Our menus are carefully choreographed showcases of seasonal harvests, sourced responsibly from local farms and estates.
              </p>
              <p>
                Under the visionary direction of Chef Jean-Luc, we push the boundaries of culinary creation. Every ingredient has a voice, every garnish serves a purpose, and every pairing is curated to create an unforgettable symphony of tastes and textures.
              </p>
            </div>

            {/* Stats row - Grid optimized for mobile */}
            <div className="grid grid-cols-3 gap-4 pt-10 mt-8 border-t border-charcoal-800">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-3 rounded-xl bg-charcoal-950/40 border border-charcoal-800 hover:border-gold-500/10 transition-colors">
                  <div className="p-2 bg-gold-950/20 rounded-lg mb-2">
                    {stat.icon}
                  </div>
                  <span className="text-xl sm:text-2xl font-serif font-bold text-white mb-0.5">{stat.count}</span>
                  <span className="text-[9px] sm:text-[10px] tracking-widest text-charcoal-400 uppercase font-light">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
