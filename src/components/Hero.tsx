import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, ChevronRight, Sparkles, MapPin } from 'lucide-react';
import { HERO_SLIDES } from '../data';

interface HeroProps {
  onOpenReservation: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[650px] w-full overflow-hidden bg-charcoal">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${HERO_SLIDES[currentSlide].image}')`,
            }}
          >
            {/* Soft dark radial / linear gradient layer for high legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal/80 to-charcoal-dark/30" />
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-[120px] left-6 hidden lg:flex flex-col items-center gap-4 z-10 font-mono text-[10px] tracking-[4px] uppercase text-gold/60 [writing-mode:vertical-rl]">
        <MapPin className="w-3.5 h-3.5 text-gold animate-bounce mb-2" />
        <span>Lahore - Multan Road, Vehari</span>
      </div>

      <div className="absolute top-[120px] right-6 hidden lg:flex flex-col items-center gap-4 z-10 font-mono text-[10px] tracking-[4px] uppercase text-gold/60 [writing-mode:vertical-rl]">
        <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse mb-2" />
        <span>Authentic Royal Pulao</span>
      </div>

      {/* Carousel Core Content Container */}
      <div className="relative z-10 h-full w-full flex items-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              {/* Premium Top Crest Accent */}
              <span className="text-gold text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-4 block">
                Lahore &bull; Vehari &bull; Multan Road
              </span>

              {/* Spectacular Headline Typography */}
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
                {HERO_SLIDES[currentSlide].heading.split(',')[0]}
                {HERO_SLIDES[currentSlide].heading.includes(',') && (
                  <>
                    <br />
                    <span className="italic font-light text-gold mt-2 block">
                       {HERO_SLIDES[currentSlide].heading.split(',')[1]}
                    </span>
                  </>
                )}
              </h1>

              {/* Sub-Headline Descriptions */}
              <p className="mt-6 text-sm sm:text-base md:text-lg text-cream/80 max-w-2xl font-light leading-relaxed font-sans">
                {HERO_SLIDES[currentSlide].subheading}
              </p>

              {/* Calls To Action */}
              <div className="mt-8 flex flex-col xs:flex-row items-center gap-4 justify-center w-full">
                {/* Menu / Order Link */}
                <a
                  href="#specialties"
                  className="w-full xs:w-auto px-8 py-3.5 bg-gradient-to-r from-gold-dark via-gold to-gold hover:from-gold hover:to-gold-light text-charcoal font-sans text-xs uppercase tracking-widest font-extrabold rounded-xl shadow-[0_4px_25px_rgba(212,160,23,0.35)] hover:shadow-[0_4px_30px_rgba(212,160,23,0.6)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  id="hero-order-now-btn"
                >
                  <span>Order Now</span>
                  <ChevronRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
                </a>

                {/* Call Direct Branch Link */}
                <a
                  href="tel:03087222204"
                  className="w-full xs:w-auto px-8 py-3.5 bg-charcoal/80 border border-gold/30 hover:border-gold text-cream hover:bg-gold/10 font-sans text-xs uppercase tracking-widest font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  id="hero-call-now-btn"
                >
                  <Phone className="w-4 h-4 text-gold group-hover:animate-bounce" />
                  <span>Call Us: 0308 7222204</span>
                </a>

                {/* Reservation Action Button */}
                <button
                  onClick={onOpenReservation}
                  className="w-full xs:w-auto px-8 py-3.5 bg-cream hover:bg-cream-light text-charcoal font-sans text-xs uppercase tracking-widest font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  id="hero-reservation-btn"
                >
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>Book VIP Table</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Index Dot Navigation Indicators */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentSlide === idx ? 'w-8 h-2 bg-gold shadow-[0_0_8px_#D4A017]' : 'w-2 h-2 bg-cream/40 hover:bg-cream/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            id={`hero-indicator-${idx}`}
          />
        ))}
      </div>

      {/* Decorative Wave bottom cut */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 translate-y-[2px]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] fill-cream">
          <path d="M985.6,92.8C1061.5,91,1140,82.5,1200,60V120H0V0c49.6,9.1,100,23.3,150,33.5C273.1,58.7,402.6,73.5,529.4,79.8C677.6,87.2,829.8,94.3,985.6,92.8z"></path>
        </svg>
      </div>
    </section>
  );
}
