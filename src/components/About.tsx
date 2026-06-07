import { motion } from 'motion/react';
import { Leaf, Sparkles, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="story" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      {/* Soft background watermark patterns or decorations */}
      <div className="absolute top-1/4 -left-16 w-64 h-64 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-16 w-64 h-64 rounded-full bg-brown/5 blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 text-[160px] md:text-[220px] font-black text-charcoal/[0.02] pointer-events-none font-serif select-none uppercase z-0 leading-none">
        LEGACY
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Grid Left: Premium Visual Collage with overlapping badges */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Picture of Appetizing Table */}
            <div className="relative rounded-2xl overflow-hidden shadow-[0_22px_50px_rgba(26,26,26,0.1)] border border-gold/15">
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1000" 
                alt="Savour Palou Exquisite Ambiance"
                className="w-full h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            </div>

            {/* Overlapping Secondary Picture (Sensory action shot) */}
            <div className="absolute -bottom-10 -right-4 sm:-right-8 w-2/3 xs:w-1/2 rounded-xl overflow-hidden shadow-2xl border-[6px] border-cream hidden xs:block">
              <img 
                src="https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?auto=format&fit=crop&q=80&w=600" 
                alt="Steam roasting golden chicken"
                className="w-full h-[180px] md:h-[240px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Achievement Crest Card */}
            <div className="absolute top-6 left-6 p-4 bg-charcoal text-cream rounded-xl border border-gold/40 shadow-lg flex items-center gap-3 backdrop-blur-md max-w-[200px]">
              <div className="p-2 bg-gold/10 rounded-lg text-gold flex-shrink-0 animate-pulse">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-white leading-tight">100% Certified</h4>
                <p className="text-[10px] text-gold/80 italic mt-0.5">Lahori Heritage Spice Blend</p>
              </div>
            </div>
            
          </motion.div>

          {/* Grid Right: The Culinary Story */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col space-y-6"
          >
            <div>
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
                The Legacy &bull; Old Street Cafe
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] text-charcoal tracking-tight mt-1">
                Authentic Taste, <br />
                <span className="italic font-light text-brown">Unforgettable</span> Experience
              </h2>
            </div>

            <p className="text-charcoal-light font-sans text-sm sm:text-base leading-relaxed text-charcoal/80">
              At **Savour Palou by Old Street Cafe**, we believe fine food is more than just raw nourishment—it is a spiritual connection to heritage. Our journey began with a persistent mission: to master the elusive science of traditional Pakistani *Palao*. 
            </p>

            <p className="text-charcoal-light font-sans text-sm sm:text-base leading-relaxed text-charcoal/80">
              Unlike ordinary restaurants, our kitchen follows centuries-old slow-stewing methodologies. We select long-grain basmati rice, perfectly aging each stalk to lock in natural moisture. Then, we cook the rice directly inside our seasoned chicken and beef broths, allowing spices like star anise, black cardamom, jasmine-cloves, and mace to deeply infuse every single grain.
            </p>

            {/* Key Highlight Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex gap-3">
                <div className="p-2.5 bg-gold/10 rounded-xl text-gold self-start">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal text-sm">Aged Premium Basmati</h4>
                  <p className="text-xs text-charcoal/70 mt-1">Grown in rich Indus basin soil, aged for over 2 years for optimal fluffy separations.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2.5 bg-gold/10 rounded-xl text-gold self-start">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal text-sm">Double Broth Infusion</h4>
                  <p className="text-xs text-charcoal/70 mt-1">Simmered over slow heat for 8 hours to capture rich flavor profiles.</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gold/20 pt-6 flex items-center gap-4">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Avatar" />
                <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Avatar" />
                <img className="w-10 h-10 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" alt="Avatar" />
              </div>
              <div>
                <p className="text-xs text-charcoal font-semibold">Over 15,000+ happy travelers served</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="text-gold text-xs">★</span>
                  ))}
                  <span className="text-[10px] text-charcoal/60 ml-1"> Lahore-Multan corridor\'s top rated</span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
