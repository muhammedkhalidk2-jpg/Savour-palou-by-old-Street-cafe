import { motion } from 'motion/react';
import { Leaf, Award, Users, Sparkles, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-7 h-7 text-gold" style={{ filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.3))' }} />;
      case 'Award':
        return <Award className="w-7 h-7 text-gold" style={{ filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.3))' }} />;
      case 'Users':
        return <Users className="w-7 h-7 text-gold" style={{ filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.3))' }} />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7 text-gold" style={{ filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.3))' }} />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-7 h-7 text-gold" style={{ filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.3))' }} />;
      default:
        return <Sparkles className="w-7 h-7 text-gold" />;
    }
  };

  return (
    <section id="why-us" className="py-20 md:py-28 bg-cream border-t border-gold/10 relative overflow-hidden">
      {/* Absolute decorative backdrops */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-brown/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-gold text-lg lg:text-xl font-medium block">
            A Class of Our Own
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-charcoal tracking-tight mt-1">
            Why Discerning Guests <span className="text-brown">Choose Savour Palou</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 mt-3 max-w-md mx-auto">
            From travelers craving high-quality hygiene on the highway to local Vehari families seeking premium luxury dining environments.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6" id="why-choose-us-cards">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={item.id}
              className="bg-white border border-gold/10 rounded-2xl p-6 shadow-md hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col group h-full justify-between cursor-default"
            >
              <div>
                {/* Icon Container with Gold Glow */}
                <div className="w-12 h-12 rounded-xl bg-charcoal flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(item.icon)}
                </div>

                <h3 className="font-serif text-base font-bold text-charcoal group-hover:text-gold transition-colors mb-2.5">
                  {item.title}
                </h3>

                <p className="text-xs text-charcoal/75 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              {/* Little detail block */}
              <div className="mt-6 pt-3 border-t border-gold/10 flex items-center justify-between text-[10px] text-gold font-bold tracking-wider uppercase">
                <span>Verified Choice</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">✦</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Large Decorative Callout Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-charcoal border border-gold/20 rounded-3xl p-8 md:p-12 text-cream text-center relative overflow-hidden shadow-[0_20px_50px_rgba(26,26,26,0.25)]"
        >
          {/* Subtle gold circles */}
          <div className="absolute -right-24 -top-24 w-64 h-64 border border-gold/10 rounded-full" />
          <div className="absolute -left-24 -bottom-24 w-64 h-64 border border-gold/10 rounded-full" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="font-serif italic text-gold text-lg mb-2">Exquisite Flavor Corridor</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream-light mb-4">
              Making Multan Road Journeys Delightfully Savoury
            </h3>
            <p className="text-xs sm:text-sm text-cream/70 leading-relaxed font-sans mb-8">
              Traveling between Lahore and Multan? Savour Palou by Old Street Cafe in Vehari is the official luxury rest-stop for clean, scrumptious food. Refresh yourself with freshly blended Margarita mocktails and premium hot coffee in our beautiful garden.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <a
                href="tel:03087222204"
                className="px-6 py-3 bg-gold text-charcoal rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-gold-light transition-colors"
              >
                Call to Order: 0308 7222204
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-cream/30 hover:border-gold hover:bg-white/5 rounded-xl text-xs font-semibold uppercase tracking-widest text-cream transition-all"
              >
                Get Driving Directions
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
