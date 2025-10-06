import { useState } from 'react';
import { Camera } from 'lucide-react';

const galleryItems = [
  {
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Hair Styling',
  },
  {
    image: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Hair Color',
  },
  {
    image: 'https://images.pexels.com/photos/457701/pexels-photo-457701.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Makeup',
  },
  {
    image: 'https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Spa',
  },
  {
    image: 'https://images.pexels.com/photos/1570172/pexels-photo-1570172.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Nail Art',
  },
  {
    image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Hair Styling',
  },
  {
    image: 'https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Makeup',
  },
  {
    image: 'https://images.pexels.com/photos/3997327/pexels-photo-3997327.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Hair Color',
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Hair Styling', 'Hair Color', 'Makeup', 'Spa', 'Nail Art'];

  const filteredItems = filter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="w-8 h-8 text-rose-400" />
          </div>
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Our Work Speaks for Itself</h2>
          <p className="text-xl text-gray-600 mb-8">Discover stunning transformations from our talented team</p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  filter === category
                    ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-full object-cover image-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
