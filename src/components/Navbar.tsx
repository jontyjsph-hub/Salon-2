import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <Sparkles className={`w-6 h-6 ${scrolled ? 'text-rose-400' : 'text-white'}`} />
          <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            Luxe Salon
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('about')}
            className={`transition-colors ${scrolled ? 'text-gray-700 hover:text-rose-400' : 'text-white hover:text-rose-200'}`}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className={`transition-colors ${scrolled ? 'text-gray-700 hover:text-rose-400' : 'text-white hover:text-rose-200'}`}
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('packages')}
            className={`transition-colors ${scrolled ? 'text-gray-700 hover:text-rose-400' : 'text-white hover:text-rose-200'}`}
          >
            Packages
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className={`transition-colors ${scrolled ? 'text-gray-700 hover:text-rose-400' : 'text-white hover:text-rose-200'}`}
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`transition-colors ${scrolled ? 'text-gray-700 hover:text-rose-400' : 'text-white hover:text-rose-200'}`}
          >
            Contact
          </button>
          <button
            onClick={() => scrollToSection('booking')}
            className="bg-gradient-to-r from-rose-400 to-pink-400 text-white px-6 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all shadow-lg"
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}
