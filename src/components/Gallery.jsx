import React, { useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
    caption: "The Grand Lounge",
    category: "Ambiance"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80",
    caption: "Culinary Precision",
    category: "Kitchen"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80",
    caption: "The Vintage Vault",
    category: "Wine Cellar"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    caption: "Wagyu Signature Plating",
    category: "Dishes"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80",
    caption: "Table Scape & Elegance",
    category: "Detail"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&w=600&q=80",
    caption: "The Mixologist Bar",
    category: "Ambiance"
  }
];

export default function Gallery() {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
            Visual Story
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Our Atmosphere
          </h2>
          <p className="text-charcoal-400 text-sm font-light leading-relaxed">
            Take a glance into our world. A visual journey across the plates, the cellar, and the candle-lit tables of L'Aurelia.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div 
              key={img.id}
              onClick={() => setActivePhoto(img)}
              className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal-900 group cursor-pointer border border-charcoal-800 hover:border-gold-500/30 transition-all duration-500 shadow-lg"
            >
              {/* Core Image */}
              <img 
                src={img.url} 
                alt={img.caption} 
                loading="lazy"
                className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-700 ease-out"
              />

              {/* Hover/Tap Overlay */}
              <div className="absolute inset-0 bg-charcoal-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-6 z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex justify-between items-end">
                  <div>
                    <span className="text-[9px] tracking-widest text-gold-400 uppercase font-semibold block mb-1">
                      {img.category}
                    </span>
                    <h4 className="font-serif text-sm sm:text-base font-bold text-white">
                      {img.caption}
                    </h4>
                  </div>
                  <div className="p-2 bg-gold-500 rounded-lg text-charcoal-950 hidden sm:block">
                    <ZoomIn className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal for Zoom Detail */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-[100] bg-charcoal-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePhoto(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[85vh] bg-charcoal-900 rounded-2xl overflow-hidden border border-gold-500/10 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-charcoal-800">
              <span className="text-[10px] tracking-widest text-gold-400 uppercase font-semibold">
                {activePhoto.category}
              </span>
              <button 
                onClick={() => setActivePhoto(null)}
                className="text-charcoal-400 hover:text-white transition-colors text-xl font-light"
              >
                &times; Close
              </button>
            </div>

            {/* Modal Image container */}
            <div className="flex-1 overflow-hidden bg-charcoal-950 flex items-center justify-center">
              <img 
                src={activePhoto.url} 
                alt={activePhoto.caption} 
                className="max-w-full max-h-[60vh] object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-charcoal-950 border-t border-charcoal-800">
              <h3 className="font-serif text-base font-semibold text-white">
                {activePhoto.caption}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
