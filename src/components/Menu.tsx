import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIAL_DISHES } from '../data';
import { Sparkles, MessageCircle, Info } from 'lucide-react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pulao' | 'grill-sides' | 'bakery-cafe' | 'drinks'>('all');

  const categories = [
    { id: 'all', label: 'Complete Menu' },
    { id: 'pulao', label: 'House Pulao Selection' },
    { id: 'grill-sides', label: 'Lahori Grills & Platters' },
    { id: 'bakery-cafe', label: 'Bistro Cafe & Desserts' },
    { id: 'drinks', label: 'Chilled Refreshers' },
  ];

  const filteredDishes = activeCategory === 'all' 
    ? SPECIAL_DISHES 
    : SPECIAL_DISHES.filter(dish => dish.category === activeCategory);

  const handleOrderWhatsApp = (dishName: string, price: string) => {
    const phone = '923087222204';
    const text = encodeURIComponent(`Assalam-o-Alaikum Savour Palou! I would like to order: *${dishName}* (${price}). Please let me know how long it will take for pickup / dining service at Vehari Multan Road.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section id="specialties" className="py-20 md:py-28 bg-charcoal text-cream relative">
      {/* Decorative vertical background line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gold/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-gold/10 px-3 py-1 rounded-full border border-gold/20 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
            <span className="font-mono text-[10px] text-gold uppercase tracking-[3px] font-bold">House Specialties</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-cream mb-4">
            Taste That Ignites <span className="text-gold italic font-serif font-normal">Aromatic Memories</span>
          </h2>
          <p className="text-xs sm:text-sm text-cream/70 max-w-lg mx-auto">
            Explore our curated menu blending Lahori culinary heritage with contemporary cafe delights. Every dish is seasoned using hand-ground spices and utmost hygiene.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto" id="menu-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-gold border-gold text-charcoal shadow-[0_0_15px_rgba(212,160,23,0.35)]'
                  : 'bg-charcoal-light border-gold/10 text-cream/80 hover:border-gold/40 hover:bg-white/5'
              }`}
              id={`tab-btn-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dishes Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          id="menu-dishes-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={dish.id}
                className="group relative flex flex-col h-full bg-charcoal-light border border-gold/15 rounded-2xl overflow-hidden shadow-2xl hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,160,23,0.15)]"
              >
                {/* Image Container with Zoom and Badges */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />

                  {/* Top-Right Tag Badges */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                    {dish.isPopular && (
                      <span className="px-2 py-0.5 bg-accent-red text-white text-[9px] font-bold uppercase tracking-widest rounded shadow-sm">
                        Popular
                      </span>
                    )}
                    {dish.tags.slice(0, 1).map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-gold text-charcoal text-[9px] font-semibold uppercase tracking-widest rounded shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Spicy Indicators */}
                  {dish.spicyLevel && (
                    <div className="absolute bottom-3 left-3 bg-black/60 px-2 py-0.5 rounded backdrop-blur-md flex items-center gap-0.5">
                      <span className="text-[9px] text-white/90 bold tracking-wider mr-1">Spicy:</span>
                      {Array.from({ length: dish.spicyLevel }).map((_, i) => (
                        <span key={i} className="text-xs text-accent-red">🌶️</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Descriptions */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-serif text-base font-bold text-cream-light group-hover:text-gold transition-colors line-clamp-1">
                      {dish.name}
                    </h3>
                  </div>

                  <p className="text-xs text-cream/70 font-sans line-clamp-3 mb-4 leading-relaxed flex-grow">
                    {dish.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                    {/* Price tag */}
                    <div>
                      <span className="block text-[10px] text-gold uppercase tracking-wider font-semibold">Special Price</span>
                      <span className="text-lg font-mono font-bold text-gradient bg-gradient-to-r from-gold to-gold-light text-transparent bg-clip-text">
                        {dish.price}
                      </span>
                    </div>

                    {/* Quick Order button */}
                    <button
                      onClick={() => handleOrderWhatsApp(dish.name, dish.price)}
                      className="px-3.5 py-2 bg-gold text-charcoal hover:bg-gold-light rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Direct Pre-Order on WhatsApp"
                      id={`order-btn-${dish.id}`}
                    >
                      <MessageCircle className="w-4.5 h-4.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fine-print advisory notice */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-gold/60 max-w-xl mx-auto text-center border border-gold/10 p-3 rounded-xl bg-gold/5">
          <Info className="w-4 h-4 text-gold flex-shrink-0 animate-pulse" />
          <span>Need catering or separate sitting layout in Vehari? Feel free to write our banquet manager on WhatsApp! We cater family events, parties, and travelers.</span>
        </div>

      </div>
    </section>
  );
}
