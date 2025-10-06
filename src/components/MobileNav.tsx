import { Home, Scissors, Calendar, Image, Phone } from 'lucide-react';

export default function MobileNav() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50">
      <div className="grid grid-cols-5 h-16">
        <button
          onClick={() => scrollToSection('hero')}
          className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-rose-400 transition-colors active:scale-95"
        >
          <Home className="w-5 h-5" />
          <span className="text-xs font-medium">Home</span>
        </button>

        <button
          onClick={() => scrollToSection('services')}
          className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-rose-400 transition-colors active:scale-95"
        >
          <Scissors className="w-5 h-5" />
          <span className="text-xs font-medium">Services</span>
        </button>

        <button
          onClick={() => scrollToSection('booking')}
          className="flex flex-col items-center justify-center -mt-8"
        >
          <div className="bg-gradient-to-r from-rose-400 to-pink-400 rounded-full p-4 shadow-2xl hover:scale-110 transition-transform active:scale-100">
            <Calendar className="w-6 h-6 text-white" />
          </div>
        </button>

        <button
          onClick={() => scrollToSection('gallery')}
          className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-rose-400 transition-colors active:scale-95"
        >
          <Image className="w-5 h-5" />
          <span className="text-xs font-medium">Gallery</span>
        </button>

        <button
          onClick={() => scrollToSection('contact')}
          className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-rose-400 transition-colors active:scale-95"
        >
          <Phone className="w-5 h-5" />
          <span className="text-xs font-medium">Contact</span>
        </button>
      </div>
    </nav>
  );
}
