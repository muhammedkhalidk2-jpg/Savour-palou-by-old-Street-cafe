import { Facebook, Instagram, Youtube, Twitter, Sparkles, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark text-cream border-t border-gold/10 pt-16 pb-8 relative overflow-hidden" id="main-app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer columns split */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gold/10 pb-12">
          
          {/* Column 1: Restaurant branding & short pitch */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-charcoal border border-gold/40 shadow-lg">
                <span className="font-serif italic text-gold font-bold text-lg">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-extrabold tracking-tight text-white">
                  SAVOUR PALOU
                </span>
                <span className="text-[9px] uppercase font-sans tracking-widest text-gold font-medium -mt-1 pl-0.5">
                  by Old Street Cafe
                </span>
              </div>
            </a>
            <p className="font-sans text-xs text-cream/60 leading-relaxed pt-2">
              Lahore\'s premium culinary destination on the Lahore - Multan Road, Vehari. Infusing double-stewed bone broth, supreme aged basmati rice grains, and traditional barista coffee excellence into a majestic roadside restaurant.
            </p>
            
            {/* Socials array */}
            <div className="flex items-center gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-charcoal hover:bg-gold hover:text-charcoal rounded-lg text-gold/80 transition-all border border-gold/15" aria-label="Facebook">
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-charcoal hover:bg-gold hover:text-charcoal rounded-lg text-gold/80 transition-all border border-gold/15" aria-label="Instagram">
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-charcoal hover:bg-gold hover:text-charcoal rounded-lg text-gold/80 transition-all border border-gold/15" aria-label="Youtube">
                <Youtube className="w-4.5 h-4.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-charcoal hover:bg-gold hover:text-charcoal rounded-lg text-gold/80 transition-all border border-gold/15" aria-label="Twitter">
                <Twitter className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-cream-light uppercase tracking-wider border-l-2 border-gold pl-2.5">
              Explore Menu
            </h4>
            <ul className="space-y-2 font-sans text-xs text-cream/70">
              <li>
                <a href="#specialties" className="hover:text-gold transition-colors block py-0.5">Signature Chicken Pulao Platter</a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-gold transition-colors block py-0.5">Royal Beef Shahi Pulao</a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-gold transition-colors block py-0.5">Old Street Cafe Grill Platter</a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-gold transition-colors block py-0.5">Beaten Espresso Coffee</a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-gold transition-colors block py-0.5">Mint Margarita Mocktail</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-cream-light uppercase tracking-wider border-l-2 border-gold pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 font-sans text-xs text-cream/70">
              <li>
                <a href="#home" className="hover:text-gold transition-colors block py-0.5">Welcome Banner</a>
              </li>
              <li>
                <a href="#story" className="hover:text-gold transition-colors block py-0.5">The Lahore Legacy Story</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-gold transition-colors block py-0.5">Why Dine With Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors block py-0.5">Visual Food Showcase</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gold transition-colors block py-0.5">Honored Diner Reviews</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Credentials summary */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-cream-light uppercase tracking-wider border-l-2 border-gold pl-2.5">
              Vehari Branch
            </h4>
            <ul className="space-y-3.5 font-sans text-xs text-cream/70">
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@savourpalou.com" className="hover:text-gold transition-colors">info@savourpalou.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer: copyright and disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-cream/40 font-sans gap-4">
          <p>© {currentYear} Savour Palou by Old Street Cafe. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-gold transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gold transition-colors">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-gold transition-colors text-gold/60 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-gold animate-pulse" /> Multan-Lahore Corridor Landmark
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
