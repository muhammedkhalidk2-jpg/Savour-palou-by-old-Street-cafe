import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { ContactFormInput } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    subject: 'Catering / Dining Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate high-society client-response dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Catering / Dining Inquiry',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
      {/* Decorative vertical lines and spot blur */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-0 top-1/4 w-80 h-80 bg-brown/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-gold/10 px-3 py-1 rounded-full border border-gold/20 mb-2">
            <MapPin className="w-3.5 h-3.5 text-gold animate-bounce" />
            <span className="font-mono text-[10px] text-gold uppercase tracking-[3px] font-bold">Elite Concierge</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-cream mb-4">
            Connect With Our <span className="text-gold italic font-serif font-normal">Executive Team</span>
          </h2>
          <p className="text-xs sm:text-sm text-cream/70 max-w-sm mx-auto">
            Book our elite catering, plan corporate luncheons, or clarify food specs with our general manager at our Lahore - Multan Road branch.
          </p>
        </div>

        {/* Form and Map Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Grid Left: Contact Details & Real GPS Google Map inside luxurious card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact details */}
            <div className="bg-charcoal-light border border-gold/15 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-light border-b border-gold/10 pb-4">
                Savour Palou by Old Street Cafe
              </h3>

              <div className="space-y-4 font-sans text-sm text-cream/80">
                {/* Branch Location */}
                <div className="flex gap-4">
                  <div className="p-3 bg-gold/10 rounded-xl text-gold self-start border border-gold/10">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gold uppercase tracking-wider font-bold">Branch Location</span>
                    <p className="mt-1 font-medium text-cream-light">
                      Lahore - Multan Road, Vehari, Pakistan
                    </p>
                    <p className="text-xs text-cream/50 mt-1">Excellent roadside parking & lush green garden view.</p>
                  </div>
                </div>

                {/* Hotlines */}
                <div className="flex gap-4">
                  <div className="p-3 bg-gold/10 rounded-xl text-gold self-start border border-gold/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gold uppercase tracking-wider font-bold">Inquiries & Booking</span>
                    <p className="mt-1 font-mono text-base font-bold text-gradient bg-gradient-to-r from-gold to-gold-light text-transparent bg-clip-text">
                      0308 7222204
                    </p>
                    <div className="mt-1.5">
                      <a
                        href="tel:03087222204"
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gold text-charcoal hover:bg-gold-light text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                        id="contact-call-btn"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Click to Call Us</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Serving hours */}
                <div className="flex gap-4">
                  <div className="p-3 bg-gold/10 rounded-xl text-gold self-start border border-gold/10">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gold uppercase tracking-wider font-bold">Operating Hours</span>
                    <p className="mt-1 font-medium text-cream-light">
                      12:00 PM – 12:00 AM (Monday - Sunday)
                    </p>
                    <p className="text-xs text-cream/50 mt-1">Serving fresh steaming pulao platter all day long.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* GPS Map Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-gold/15 shadow-2xl h-72 group">
              <div className="absolute top-3 left-3 z-10 px-3 py-1.5 bg-black/80 text-gold rounded-xl border border-gold/20 text-[10px] font-mono tracking-widest uppercase flex items-center gap-1.5 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>Live Location Map</span>
              </div>
              <iframe
                title="Savour Palou GPS Vehari Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110191.13567884144!2d72.33923481232824!3d30.044810237583685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393cdd2297eb6f21%3A0xe54dbe99d0725515!2sVehari%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1717750800000!5m2!1sen!2s"
                className="w-full h-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Grid Right: Fast Luxury Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-charcoal-light border border-gold/15 p-6 sm:p-8 rounded-3xl shadow-2xl"
          >
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-light mb-1">
              Send A Message
            </h3>
            <p className="text-xs text-cream/60 font-sans mb-6">
              Our guest relationship executive reviews submissions continuously.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Muhammad Khalid"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-charcoal border border-gold/10 rounded-xl text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                />
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g., name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-charcoal border border-gold/10 rounded-xl text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g., 0308 7222204"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-charcoal border border-gold/10 rounded-xl text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Subject Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                  Inquiry Nature
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-charcoal border border-gold/10 rounded-xl text-cream focus:outline-none focus:border-gold transition-colors text-sm"
                >
                  <option value="Catering / Dining Inquiry" className="bg-charcoal text-cream">Catering & Special Event Inquiry</option>
                  <option value="High-Society Pre-order" className="bg-charcoal text-cream">Highway Pre-order for Quick Takeaway</option>
                  <option value="Business Franchise / Careers" className="bg-charcoal text-cream">Business Franchise or Careers Info</option>
                  <option value="Chef Specification / Feedbacks" className="bg-charcoal text-cream">Culinary Feedback & Chef Greetings</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us what you need..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-charcoal border border-gold/10 rounded-xl text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                />
              </div>

              {/* Submit dispatch button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-gold-dark via-gold to-gold-dark hover:from-gold hover:to-gold-light text-charcoal font-sans text-xs uppercase tracking-widest font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="contact-form-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-charcoal border-t-transparent rounded-full animate-spin" />
                    <span>Engaging Host Comm...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-charcoal" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>

            {/* Dynamic Gold-themed Success Modal */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 bg-gold/10 border border-gold p-5 rounded-2xl flex gap-3 text-left"
                >
                  <div className="p-2 bg-gold/15 rounded-lg text-gold self-start">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-cream">Message Dispatched Seamlessly!</h4>
                    <p className="text-xs text-cream/75 mt-1 leading-relaxed">
                      Assalam-o-Alaikum! Your catering request or question has been logged successfully. Our branch supervisor on Multan Road will review and contact you on the mobile number provided within 15 minutes!
                    </p>
                    <button
                      onClick={() => setShowSuccess(false)}
                      className="mt-3 text-[10px] text-gold uppercase tracking-wider font-extrabold cursor-pointer border border-gold/30 px-3 py-1 rounded bg-black/20 hover:bg-black/50 transition-colors"
                      id="close-contact-success-btn"
                    >
                      Acknowledge
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
