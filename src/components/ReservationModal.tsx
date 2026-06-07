import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Phone, Mail, User, CheckCircle2, Award } from 'lucide-react';
import { Reservation } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '19:30',
    specialRequests: ''
  });

  const [bookingTicket, setBookingTicket] = useState<{ id: string; details: Reservation } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate luxury API call process
    setTimeout(() => {
      const ticketId = `SAVOUR-RES-${Math.floor(100000 + Math.random() * 900000)}`;
      const newReservation = { id: ticketId, details: formData };
      
      // Save to local storage for persistent guest history
      const prevBookings = JSON.parse(localStorage.getItem('restaurant_reservations') || '[]');
      prevBookings.push(newReservation);
      localStorage.setItem('restaurant_reservations', JSON.stringify(prevBookings));

      setBookingTicket(newReservation);
      setIsLoading(false);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      guests: 2,
      date: '',
      time: '19:30',
      specialRequests: ''
    });
    setBookingTicket(null);
  };

  const handleCloseAll = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseAll}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ scale: 0.9, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 30, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-charcoal border border-gold/30 text-cream shadow-[0_0_50px_rgba(212,160,23,0.3)] z-10"
        >
          {/* Accent golden header border */}
          <div className="h-2 w-full bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark" />

          {/* Close button */}
          <button
            onClick={handleCloseAll}
            className="absolute top-4 right-4 p-2 text-cream/70 hover:text-gold hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            id="close-reservation-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {!bookingTicket ? (
            <div className="p-6 md:p-8">
              <div className="text-center mb-6">
                <span className="font-serif italic text-gold text-lg">Elite Reservation</span>
                <h3 className="font-serif text-2xl md:text-3xl text-cream-light font-bold mt-1">
                  Book A Premium Table
                </h3>
                <p className="text-xs text-cream/70 mt-1 max-w-sm mx-auto">
                  Savour Palou by Old Street Cafe on Lahore - Multan Road, Vehari. Experience high-end hospitality.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                    Your Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                    <input
                      type="text"
                      required
                      placeholder="e.g., Muhammad Khalid"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Grid info: Phone and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g., 0308 7222204"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                      <input
                        type="email"
                        required
                        placeholder="e.g., name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Grid info: Guests, Date, and Time */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                      Guests
                    </label>
                    <div className="relative">
                      <Users className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60 hidden xs:block" />
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                        className="w-full xs:pl-8 pr-2 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors text-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15].map((num) => (
                          <option key={num} value={num} className="bg-charcoal text-cream">
                            {num} {num === 1 ? 'Person' : 'People'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                      Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-2 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                      Time Slot
                    </label>
                    <div className="relative">
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-2 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream focus:outline-none focus:border-gold transition-colors text-xs"
                      >
                        {['12:00', '13:00', '14:00', '16:00', '18:00', '19:00', '19:30', '20:00', '20:30', '21:00', '22:00', '23:00'].map((time) => (
                          <option key={time} value={time} className="bg-charcoal text-cream">
                            {time} {Number(time.split(':')[0]) >= 12 ? 'PM' : 'AM'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                    Special Seating Request / Occasions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g., Birthday, Highway travel break, Quiet corner, high chair for kids..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="w-full px-4 py-2.5 bg-charcoal-light border border-gold/20 rounded-lg text-cream placeholder-cream/40 focus:outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-dark hover:from-gold hover:to-gold-light text-charcoal font-semibold rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(212,160,23,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                  id="confirm-reservation-submit-btn"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-charcoal border-t-transparent rounded-full animate-spin" />
                      <span>Verifying VIP Tables...</span>
                    </>
                  ) : (
                    <span>Confirm Elite Table Booking</span>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Luxury confirmation ticket boarding pass style! */
            <div className="p-6 md:p-8 text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold mb-4"
              >
                <CheckCircle2 className="w-8 h-8 text-gold" style={{ filter: 'drop-shadow(0 0 8px #D4A017)' }} />
              </motion.div>

              <h3 className="font-serif text-2xl font-bold text-cream-light mb-1">
                Reservation Confirmed
              </h3>
              <p className="text-xs text-cream/75 mb-6 max-w-sm mx-auto">
                An elite table has been reserved exclusively for you under the Savour VIP patronage.
              </p>

              {/* Digital Pass Ticket */}
              <div className="relative bg-charcoal-light border-y-2 border-dashed border-gold/50 rounded-xl p-6 text-left mb-6 shadow-inner">
                {/* Decorative side ticket notches */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 w-6 h-6 rounded-full bg-charcoal border-r border-gold/50" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-3 w-6 h-6 rounded-full bg-charcoal border-l border-gold/50" />

                <div className="flex justify-between items-center border-b border-gold/10 pb-3 mb-4">
                  <div>
                    <span className="text-[10px] text-gold uppercase tracking-widest font-semibold">
                      Boarding Pass / Guest Ticket
                    </span>
                    <h4 className="font-serif text-base text-cream-light font-bold">
                      {bookingTicket.details.name}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-cream/40 uppercase tracking-widest font-mono">
                      Ticket No
                    </span>
                    <p className="text-xs text-gold font-mono font-bold">
                      {bookingTicket.id}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center border-b border-gold/10 pb-4 mb-4">
                  <div className="border-r border-gold/10 p-1">
                    <Calendar className="w-4 h-4 text-gold mx-auto mb-1" />
                    <span className="text-[9px] text-cream/50 uppercase tracking-wider block">
                      Date
                    </span>
                    <span className="text-[11px] font-bold text-cream">
                      {bookingTicket.details.date}
                    </span>
                  </div>
                  <div className="border-r border-gold/10 p-1">
                    <Clock className="w-4 h-4 text-gold mx-auto mb-1" />
                    <span className="text-[9px] text-cream/50 uppercase tracking-wider block">
                      Time Slot
                    </span>
                    <span className="text-[11px] font-bold text-cream">
                      {bookingTicket.details.time}
                    </span>
                  </div>
                  <div className="p-1">
                    <Users className="w-4 h-4 text-gold mx-auto mb-1" />
                    <span className="text-[9px] text-cream/50 uppercase tracking-wider block">
                      Party Size
                    </span>
                    <span className="text-[11px] font-bold text-cream">
                      {bookingTicket.details.guests} {bookingTicket.details.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-cream/80">
                  <p className="flex justify-between">
                    <span className="text-cream/50">Location:</span> 
                    <span className="text-right text-gold font-bold">Vehari Branch</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-cream/50">Phone:</span>
                    <span>{bookingTicket.details.phone}</span>
                  </p>
                  {bookingTicket.details.specialRequests && (
                    <p className="mt-1.5 text-[10px] text-cream/60 italic border-t border-gold/5 pt-1.5 line-clamp-1">
                      * Notes: "{bookingTicket.details.specialRequests}"
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-center gap-1 text-[10px] text-gold/80 mb-6 bg-gold/5 py-2 rounded-lg border border-gold/15">
                <Award className="w-3.5 h-3.5" />
                <span>Show this verification code at reception for immediate premium seating.</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={resetForm}
                  className="py-2.5 border border-gold/30 hover:bg-gold/10 text-cream text-sm rounded-lg transition-colors cursor-pointer"
                  id="book-another-table-btn"
                >
                  Book New Table
                </button>
                <button
                  onClick={handleCloseAll}
                  className="py-2.5 bg-gold text-charcoal hover:bg-gold-light text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  id="done-booking-btn"
                >
                  Close Pass
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
