import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-cream border-t border-gold/10 relative overflow-hidden">
      {/* Absolute decorative quote watermark */}
      <div className="absolute right-10 top-10 text-gold/5 pointer-events-none select-none hidden md:block">
        <Quote className="w-64 h-64 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-gold text-lg lg:text-xl font-medium block">
            Royal Patronage
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-charcoal tracking-tight mt-1">
            Words From Our <span className="text-brown">Honored Diners</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 mt-3 max-w-md mx-auto">
            Discover why food enthusiasts and travelers name us the premier dining spot on the Multan Road corridor.
          </p>
        </div>

        {/* Carousel slide container */}
        <div className="max-w-4xl mx-auto relative px-4" id="testimonials-deck-slider">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-white border border-gold/15 rounded-3xl p-8 md:p-12 shadow-xl relative"
            >
              {/* Quote marks */}
              <div className="absolute -top-5 left-8 md:left-12 p-3 bg-charcoal text-gold rounded-2xl shadow-lg border border-gold/30">
                <Quote className="w-6 h-6 animate-pulse" />
              </div>

              {/* Stars representation */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star 
                    key={idx} 
                    className={`w-5 h-5 fill-current ${
                      idx < TESTIMONIALS[activeIndex].rating ? 'text-gold' : 'text-gray-200'
                    }`} 
                    style={{ filter: idx < TESTIMONIALS[activeIndex].rating ? 'drop-shadow(0 0 4px rgba(212,160,23,0.4))' : 'none' }}
                  />
                ))}
              </div>

              {/* Critical Comment */}
              <blockquote className="font-serif text-lg md:text-xl md:leading-relaxed text-charcoal-light font-medium italic mb-8">
                "{TESTIMONIALS[activeIndex].comment}"
              </blockquote>

              {/* Author Metadata */}
              <div className="flex items-center justify-between border-t border-gold/10 pt-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold flex-shrink-0">
                    <img 
                      src={TESTIMONIALS[activeIndex].avatar} 
                      alt={TESTIMONIALS[activeIndex].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-charcoal">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <p className="text-xs text-charcoal/60 uppercase tracking-wider font-semibold">
                      {TESTIMONIALS[activeIndex].role}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-semibold block">Verified Review</span>
                  <span className="text-xs text-charcoal/40 font-semibold">{TESTIMONIALS[activeIndex].date}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8 px-4">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                    activeIndex === idx ? 'w-8 bg-gold' : 'w-2 bg-charcoal/20 hover:bg-charcoal/40'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                  id={`test-dot-${idx}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="p-3 bg-charcoal hover:bg-gold text-gold hover:text-charcoal rounded-xl transition-all shadow-md cursor-pointer border border-gold/10"
                aria-label="Previous testimonial"
                id="testimonial-prev-arrow"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 bg-charcoal hover:bg-gold text-gold hover:text-charcoal rounded-xl transition-all shadow-md cursor-pointer border border-gold/10"
                aria-label="Next testimonial"
                id="testimonial-next-arrow"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
