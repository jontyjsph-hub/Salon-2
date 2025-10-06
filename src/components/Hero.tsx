import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          transform: `translateY(${scrollY * 0.5}px) scale(1.1)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl fade-in">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Style That Defines You
        </h1>
        <p className="text-xl md:text-2xl mb-10 font-light opacity-90">
          Premium salon services to make you look and feel your best.
        </p>
        <button
          onClick={scrollToBooking}
          className="bg-gradient-to-r from-rose-400 to-pink-400 text-white px-10 py-4 rounded-full text-lg font-medium hover:from-rose-500 hover:to-pink-500 transform hover:scale-105 transition-all shadow-2xl"
        >
          Book Appointment Now
        </button>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white opacity-70" />
      </div>
    </section>
  );
}
