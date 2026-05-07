import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import FloatingReserve from './components/FloatingReserve';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ReservationCTA from './components/ReservationCTA';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader visible={loading} />
      <ScrollProgress />
      <Navbar />
      <FloatingReserve />

      <main className="relative">
        <Hero />
        <FeaturedDishes />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <ReservationCTA />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}
