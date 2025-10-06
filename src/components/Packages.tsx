import { Crown, Gift, Heart } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';

const packages = [
  {
    icon: Crown,
    title: 'Bridal Package',
    description: 'Complete bridal transformation including makeup trial, hair styling, draping, and touch-ups.',
    features: ['Pre-bridal consultation', 'Makeup trial session', 'Wedding day makeup & hair', 'Touch-up kit'],
    color: 'from-rose-400 to-pink-400',
  },
  {
    icon: Gift,
    title: 'Festive Glow Package',
    description: 'Get ready for celebrations with our special package featuring hair, makeup, and nail art.',
    features: ['Hair styling', 'Professional makeup', 'Nail art design', 'Complimentary facial'],
    color: 'from-amber-400 to-orange-400',
  },
  {
    icon: Heart,
    title: 'Couple Spa Experience',
    description: 'Indulge together with our luxurious couple spa package including massages and treatments.',
    features: ['Couple massage session', 'Facial treatments', 'Aromatherapy', 'Herbal tea & relaxation'],
    color: 'from-purple-400 to-pink-400',
  },
];

function PackageCard({ pkg, index }: { pkg: typeof packages[0]; index: number }) {
  const { ref, tilt } = useTilt(10);
  const Icon = pkg.icon;

  return (
    <div
      ref={ref}
      className="card-3d bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 fade-in"
      style={{
        animationDelay: `${index * 0.1}s`,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
      }}
    >
      <div className={`bg-gradient-to-r ${pkg.color} p-8 text-white`}>
        <Icon className="w-12 h-12 mb-4" />
        <h3 className="text-3xl font-bold mb-3">{pkg.title}</h3>
        <p className="text-white/90">{pkg.description}</p>
      </div>
      <div className="p-8">
        <ul className="space-y-3">
          {pkg.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-3 text-gray-700">
              <div className="w-2 h-2 rounded-full bg-rose-400"></div>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button className="w-full mt-6 bg-gray-900 text-white py-3 rounded-full hover:bg-gray-800 transition-colors font-medium magnetic-btn">
          Book This Package
        </button>
      </div>
    </div>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-gradient-to-b from-rose-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 bg-clip-text text-transparent text-reveal">Special Packages</h2>
          <p className="text-xl text-gray-600">Curated packages to give you the best value and results</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <PackageCard key={index} pkg={pkg} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
