import { Scissors, Sparkles, Palette, Heart, Flower } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Haircuts & Styling',
    description: 'Trendy cuts, blow-dries, and styling tailored to your look.',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Palette,
    title: 'Coloring & Treatments',
    description: 'Vibrant colors, highlights, and deep-nourishing care.',
    image: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Sparkles,
    title: 'Makeup & Bridal',
    description: 'Everyday glam to full bridal perfection.',
    image: 'https://images.pexels.com/photos/457701/pexels-photo-457701.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Heart,
    title: 'Spa & Wellness',
    description: 'Relaxing massages, facials, and body treatments.',
    image: 'https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Flower,
    title: 'Nail Art',
    description: 'Creative, stylish designs for every occasion.',
    image: 'https://images.pexels.com/photos/1570172/pexels-photo-1570172.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Our Services</h2>
          <p className="text-xl text-gray-600">Discover our range of premium beauty services</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 fade-in border border-rose-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
