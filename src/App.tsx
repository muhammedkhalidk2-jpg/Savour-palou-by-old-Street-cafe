import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ReservationModal from './components/ReservationModal';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const handleOpenReservation = () => {
    setIsReservationOpen(true);
  };

  const handleCloseReservation = () => {
    setIsReservationOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-gold selection:text-charcoal relative">
      {/* Premium glass header */}
      <Header onOpenReservation={handleOpenReservation} />

      {/* Main core sections */}
      <main>
        {/* Full-screen background slider action */}
        <Hero onOpenReservation={handleOpenReservation} />

        {/* Traditional Lahore legacy storytelling */}
        <About />

        {/* Menu showcasing pulaos, grills, desserts & mojitos */}
        <Menu />

        {/* Dynamic choice badges */}
        <WhyChooseUs />

        {/* Masonry image grids with immersive Lightbox */}
        <Gallery />

        {/* Diner reviews card sliders */}
        <Testimonials />

        {/* Business coordinates, active contact forms, and GPS Google maps iframe */}
        <Contact />
      </main>

      {/* Custom styled footer */}
      <Footer />

      {/* Pulsing floating gold/green pre-filled WhatsApp click trigger */}
      <WhatsAppButton />

      {/* High-end VIP boarding pass style online table booking modal */}
      <ReservationModal isOpen={isReservationOpen} onClose={handleCloseReservation} />
    </div>
  );
}
