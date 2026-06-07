import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { X, ChevronLeft, ChevronRight, Eye, Camera } from 'lucide-react';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (id: number) => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
  };

  const handleNext = (id: number) => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handlePrev(lightboxIndex);
      if (e.key === 'ArrowRight') handleNext(lightboxIndex);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-charcoal text-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-gold/10 px-3 py-1 rounded-full border border-gold/20 mb-2">
            <Camera className="w-3.5 h-3.5 text-gold animate-pulse" />
            <span className="font-mono text-[10px] text-gold uppercase tracking-[3px] font-bold">Visual Splendor</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-cream mb-4">
            Through <span className="text-gold italic font-serif font-normal">Our Cuisine Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-cream/70 max-w-sm mx-auto">
            A visual documentation of fresh preps, sizzling grills, cozy claypots, modern barista coffees, and our luxury dining lounge.
          </p>
        </div>

        {/* Masonry CSS Column Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="masonry-gallery-container">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              className="relative break-inside-avoid rounded-2xl overflow-hidden border border-gold/10 group cursor-pointer shadow-lg hover:border-gold/40 transition-colors bg-charcoal-light flex flex-col"
              id={`gallery-card-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Elegant hover overlay */}
              <div className="absolute inset-0 bg-charcoal-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="p-1.5 bg-gold/20 text-gold rounded-full w-10 h-10 flex items-center justify-center mb-3 scale-0 group-hover:scale-100 transition-all duration-300 delay-75">
                  <Eye className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-gold-light uppercase tracking-widest mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg font-bold text-white leading-tight">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Lightbox Viewer */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
              {/* Modal dim backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseLightbox}
                className="absolute inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Lightbox container */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-5xl w-full h-full max-h-[85vh] flex flex-col justify-center items-center z-10"
              >
                {/* Image panel */}
                <div className="relative flex justify-center items-center bg-charcoal-dark border border-gold/20 p-2 rounded-2xl overflow-hidden shadow-2xl h-full w-full">
                  
                  {/* Close button */}
                  <button
                    onClick={handleCloseLightbox}
                    className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-gold text-cream hover:text-charcoal rounded-full transition-all cursor-pointer"
                    id="close-lightbox-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Left navigation arrow */}
                  <button
                    onClick={() => handlePrev(lightboxIndex)}
                    className="absolute left-4 z-20 p-3 bg-black/60 hover:bg-gold hover:text-charcoal rounded-full text-gold transition-all cursor-pointer"
                    id="prev-lightbox-btn"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />

                  {/* Right navigation arrow */}
                  <button
                    onClick={() => handleNext(lightboxIndex)}
                    className="absolute right-4 z-20 p-3 bg-black/60 hover:bg-gold hover:text-charcoal rounded-full text-gold transition-all cursor-pointer"
                    id="next-lightbox-btn"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Captions Info under image */}
                <div className="w-full text-center mt-4">
                  <span className="font-mono text-xs text-gold uppercase tracking-[3px]">
                    {GALLERY_ITEMS[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-cream-light mt-1">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </h3>
                  <p className="text-[10px] text-cream/40 mt-1 uppercase tracking-widest">
                    Image {lightboxIndex + 1} of {GALLERY_ITEMS.length} • Click background to dismiss
                  </p>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
