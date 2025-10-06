import { useState, useEffect, useRef } from 'react';
import { Users, Award, Smile, Star } from 'lucide-react';

const stats = [
  { icon: Users, value: 5000, suffix: '+', label: 'Happy Clients', color: 'from-rose-400 to-pink-400' },
  { icon: Award, value: 15, suffix: '+', label: 'Years Experience', color: 'from-amber-400 to-orange-400' },
  { icon: Star, value: 50, suffix: '+', label: 'Expert Stylists', color: 'from-purple-400 to-pink-400' },
  { icon: Smile, value: 98, suffix: '%', label: 'Satisfaction Rate', color: 'from-green-400 to-emerald-400' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-5xl font-bold mb-2">
      {count}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-rose-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-rose-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 bg-clip-text text-transparent">
            Our Success Story
          </h2>
          <p className="text-xl text-gray-600">Numbers that speak for our excellence</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center group fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                  <div className="relative bg-white rounded-full p-6 shadow-xl group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-rose-400" />
                  </div>
                </div>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="text-gray-600 font-medium text-lg">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
