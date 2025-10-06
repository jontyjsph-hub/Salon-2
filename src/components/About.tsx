import { Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-rose-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-8 h-8 text-rose-400" />
              <span className="text-rose-400 font-medium tracking-wider uppercase text-sm">About Us</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-gray-900">
              Your Beauty, Our Passion
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              At Luxe Salon, we believe beauty is confidence. With expert stylists, years of experience,
              and a touch of luxury, we bring out the best in you with personalized care.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our commitment is to provide you with an exceptional experience where artistry meets comfort.
              Every visit to our salon is designed to leave you feeling refreshed, revitalized, and absolutely radiant.
            </p>
          </div>

          <div className="fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Salon Team"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
