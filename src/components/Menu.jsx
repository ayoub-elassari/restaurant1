import React, { useState } from 'react';

const MENU_ITEMS = [
  {
    id: 1,
    name: "Burrata & Heirloom Tomato",
    price: "$19",
    category: "starters",
    description: "Creamy burrata, heirloom tomatoes, fresh basil pesto, toasted pine nuts, aged balsamic glaze.",
    image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80",
    tags: ["Vegetarian", "Gluten Free"]
  },
  {
    id: 2,
    name: "Seafood Ceviche Platter",
    price: "$24",
    category: "starters",
    description: "Fresh wild-caught snapper, citrus cure, red onions, fresh cilantro, avocado, sweet potato crisps.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    tags: ["Gluten Free"]
  },
  {
    id: 3,
    name: "A5 Wagyu Ribeye",
    price: "$85",
    category: "mains",
    description: "Japanese Wagyu, roasted garlic purée, wild chanterelles, red wine reduction, signature truffle butter.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    tags: ["Recommended"]
  },
  {
    id: 4,
    name: "Truffle Porcini Tagliolini",
    price: "$42",
    category: "mains",
    description: "Handmade egg pasta, black summer truffle paste, parmigiano-reggiano, sautéed porcini mushrooms.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    tags: ["Vegetarian"]
  },
  {
    id: 5,
    name: "Chocolate Lava Fondant",
    price: "$16",
    category: "desserts",
    description: "Decadent Valrhona dark chocolate cake, wild raspberry coulis, Madagascar vanilla bean gelato.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    tags: ["Vegetarian"]
  },
  {
    id: 6,
    name: "Matcha Panna Cotta",
    price: "$15",
    category: "desserts",
    description: "Silk-smooth Uji green tea custard, candied ginger crumble, black sesame brittle.",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
    tags: ["Gluten Free"]
  },
  {
    id: 7,
    name: "Smoked Sage Old Fashioned",
    price: "$18",
    category: "drinks",
    description: "Small-batch bourbon, smoked fresh sage, Angostura bitters, orange peel zest, raw cane syrup.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80",
    tags: ["Alcoholic"]
  },
  {
    id: 8,
    name: "Hibiscus Rose Botanicals",
    price: "$12",
    category: "drinks",
    description: "House-steeped organic hibiscus flower tea, Bulgarian rose water, fresh lime juice, sparkling water.",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
    tags: ["Mocktail", "Vegan"]
  }
];

const CATEGORIES = [
  { id: 'all', name: 'Full Menu' },
  { id: 'starters', name: 'Starters' },
  { id: 'mains', name: 'Mains' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Bar & Elixirs' }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleCategoryChange = (categoryId) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveCategory(categoryId);
      setIsTransitioning(false);
    }, 200);
  };

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3 block">
            Gastronomy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Explore Our Culinary Craft
          </h2>
          <p className="text-charcoal-400 text-sm font-light leading-relaxed">
            Choose from our seasonally curated offerings. Each selection highlights artisan suppliers and pristine culinary technique.
          </p>
        </div>

        {/* Category Filter Bar - Horizontal Scroll on Mobile with Hidden Scrollbar */}
        <div className="flex justify-start md:justify-center overflow-x-auto pb-4 mb-10 md:mb-12 no-scrollbar -mx-6 px-6 scroll-smooth">
          <div className="flex gap-2.5 md:gap-4 shrink-0">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gold-500 text-charcoal-950 shadow-[0_4px_15px_rgba(184,144,60,0.2)]'
                    : 'bg-charcoal-900 text-charcoal-300 hover:text-gold-400 border border-charcoal-800'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 transition-opacity duration-300 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="flex flex-col bg-charcoal-900 rounded-2xl border border-charcoal-800/80 overflow-hidden group hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1 shadow-lg"
            >
              {/* Image with zoom on hover */}
              <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-950">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  loading="lazy"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                
                {/* Gold accent overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent opacity-60" />
                
                {/* Price Tag */}
                <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-lg bg-charcoal-950/80 backdrop-blur-md border border-gold-500/20 text-gold-400 font-serif font-bold text-sm tracking-wide">
                  {item.price}
                </span>
              </div>

              {/* Card Details */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className={`text-[8.5px] tracking-widest font-semibold uppercase px-2 py-0.5 rounded-md ${
                          tag === 'Recommended' 
                            ? 'bg-red-950/40 text-red-400 border border-red-900/20' 
                            : 'bg-gold-950/40 text-gold-400 border border-gold-900/20'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Item Name */}
                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-charcoal-400 text-xs font-light leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Quick Add/Order CTA Placeholder */}
                <div className="pt-4 border-t border-charcoal-800 flex justify-between items-center">
                  <span className="text-[10px] tracking-wider text-charcoal-500 uppercase font-light">Fine Dining Standard</span>
                  <a 
                    href="#reservation" 
                    className="text-[11px] font-semibold tracking-wider text-gold-400 uppercase hover:text-gold-300 flex items-center gap-1 transition-colors"
                  >
                    Reserve Table
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hide Scrollbar styling injection */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
