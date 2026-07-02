import React from 'react';
import { MapPin, Phone, Mail, Clock, Compass, ExternalLink } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="h-5 w-5 text-gold-400" />,
      title: "Our Address",
      line1: "742 Fifth Avenue",
      line2: "New York, NY 10019",
      link: "https://maps.google.com/?q=742+Fifth+Avenue+New+York",
      actionLabel: "Get Directions"
    },
    {
      icon: <Phone className="h-5 w-5 text-gold-400" />,
      title: "Reservations & Events",
      line1: "+1 (212) 555-0199",
      line2: "concierge@laurelia.com",
      link: "tel:+12125550199",
      actionLabel: "Call Concierge"
    },
    {
      icon: <Clock className="h-5 w-5 text-gold-400" />,
      title: "Opening Hours",
      line1: "Tue - Sun: 5:30 PM - 11:00 PM",
      line2: "Monday: Private Bookings Only",
      link: null,
      actionLabel: null
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-charcoal-900 border-t border-gold-500/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
            Location
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Visit L'Aurelia
          </h2>
          <p className="text-charcoal-400 text-sm font-light leading-relaxed">
            Nestled in the heart of Manhattan, we are easily accessible for lunch, dinner, or custom private events.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Info cards (Left Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {contactDetails.map((detail, idx) => (
              <div 
                key={idx}
                className="bg-charcoal-950 p-6 rounded-2xl border border-charcoal-800 flex gap-4 items-start hover:border-gold-500/10 transition-colors shadow-lg"
              >
                <div className="p-3 bg-gold-950/20 rounded-xl">
                  {detail.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-2">{detail.title}</h3>
                  <p className="text-charcoal-300 text-sm font-light leading-relaxed">{detail.line1}</p>
                  <p className="text-charcoal-400 text-xs font-light leading-relaxed">{detail.line2}</p>
                  
                  {detail.link && (
                    <a 
                      href={detail.link}
                      target={detail.link.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      {detail.actionLabel}
                      {detail.link.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder Card (Right Column) */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[300px] bg-charcoal-950 rounded-3xl border border-charcoal-800 overflow-hidden relative group hover:border-gold-500/20 transition-all duration-500 shadow-xl flex flex-col justify-between p-6">
              
              {/* Map background illustration (Grid lines + gold glow) */}
              <div className="absolute inset-0 bg-cover bg-center opacity-30 z-0 select-none pointer-events-none mix-blend-luminosity filter invert grayscale"
                   style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-charcoal-950 z-10" />

              {/* Top Details */}
              <div className="relative z-20 flex justify-between items-start">
                <div className="bg-charcoal-900/90 backdrop-blur-sm p-3.5 rounded-xl border border-charcoal-800">
                  <span className="text-[10px] tracking-widest text-gold-400 uppercase font-bold block mb-1">Interactive Navigation</span>
                  <span className="text-xs text-white">Open directly in Google Maps for turn-by-turn routing</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-gold-500 text-charcoal-950 flex items-center justify-center shadow-lg border border-gold-400 pointer-events-none">
                  <Compass className="h-5 w-5 animate-spin-slow" />
                </div>
              </div>

              {/* Center Map PIN Mock */}
              <div className="relative z-20 self-center flex flex-col items-center justify-center mt-8 mb-8 pointer-events-none">
                <span className="w-4 h-4 rounded-full bg-gold-500 animate-ping absolute" />
                <div className="w-8 h-8 rounded-full bg-charcoal-950 border border-gold-500 flex items-center justify-center shadow-2xl relative">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                </div>
                <span className="text-[11px] tracking-wider text-white uppercase font-bold mt-2 bg-charcoal-950 px-3 py-1 rounded-full border border-charcoal-800">L'AURELIA</span>
              </div>

              {/* Bottom CTA */}
              <div className="relative z-20">
                <a 
                  href="https://maps.google.com/?q=742+Fifth+Avenue+New+York"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center gap-2 w-full py-4 bg-charcoal-900 border border-gold-500/20 text-gold-400 font-semibold tracking-wider text-xs uppercase rounded-2xl hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 transition-all duration-300"
                >
                  Launch Maps Navigation
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
