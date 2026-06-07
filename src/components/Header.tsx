import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
}

export default function Header({ onOpenReservation }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Specialties', href: '#specialties' },
    { name: 'Why Savour', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Find Us', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-5'
      }`}
      id="main-app-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Elite Branding Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-charcoal to-charcoal-dark border border-gold/40 group-hover:border-gold transition-all duration-300 shadow-lg">
              <span className="font-serif italic text-gold font-bold text-xl group-hover:scale-110 transition-transform">S</span>
              {/* Outer decorative gold dot */}
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-gold border border-charcoal-dark" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-white group-hover:text-gold transition-colors">
                SAVOUR PALOU
              </span>
              <span className="text-[9px] uppercase font-sans tracking-[0.2em] text-gold/80 font-semibold -mt-1 pl-0.5">
                by Old Street Cafe
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 font-sans text-[11px] uppercase tracking-ultra-wide font-medium text-white/80 hover:text-white rounded-md transition-all relative group"
              >
                {link.name}
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* Booking & Call Button Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="mailto:info@savourpalou.com?subject=Inquiry Savour Palou"
              className="text-xs uppercase font-sans tracking-widest text-cream/70 hover:text-gold font-bold transition-colors cursor-pointer mr-2"
            >
              Contact Support
            </a>
            <button
              onClick={onOpenReservation}
              className="px-4.5 py-2.5 bg-gradient-to-r from-gold-dark to-gold hover:from-gold hover:to-gold-light text-charcoal font-sans text-xs uppercase tracking-wider font-extrabold rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(212,160,23,0.4)] transition-all flex items-center gap-2 cursor-pointer"
              id="header-reservation-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table</span>
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenReservation}
              className="p-2 bg-gold text-charcoal rounded-lg hover:bg-gold-light transition-colors cursor-pointer sm:hidden flex items-center justify-center"
              title="Book Table"
              id="mobile-quick-reserve-btn"
            >
              <Calendar className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 bg-charcoal-light border border-gold/20 hover:border-gold text-white rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle menu"
              id="header-mobile-menu-toggle"
            >
              {isOpen ? <X className="w-5.5 h-5.5 text-gold" /> : <Menu className="w-5.5 h-5.5 text-cream" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-charcoal border-b border-gold/20 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-sans uppercase tracking-widest font-bold text-cream hover:bg-gold/10 hover:text-gold rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="flex gap-3 px-4">
                  <a
                    href="tel:03087222204"
                    className="flex-1 py-3 border border-gold/30 hover:border-gold text-gold rounded-lg flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-extrabold"
                  >
                    <Phone className="w-4 h-4" />
                    Call Branch
                  </a>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenReservation();
                    }}
                    className="flex-grow-[1.5] py-3 bg-gold text-charcoal hover:bg-gold-light rounded-lg flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-extrabold cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Reserve Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
