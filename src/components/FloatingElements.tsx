import { Sparkles, Heart, Star, Flower2 } from 'lucide-react';

export default function FloatingElements() {
  const elements = [
    { Icon: Sparkles, delay: 0, left: '10%', duration: 20 },
    { Icon: Heart, delay: 5, left: '25%', duration: 25 },
    { Icon: Star, delay: 10, left: '75%', duration: 22 },
    { Icon: Flower2, delay: 15, left: '90%', duration: 28 },
    { Icon: Sparkles, delay: 8, left: '50%', duration: 24 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => {
        const Icon = element.Icon;
        return (
          <div
            key={index}
            className="absolute bottom-0 opacity-20"
            style={{
              left: element.left,
              animation: `float ${element.duration}s ease-in-out infinite`,
              animationDelay: `${element.delay}s`,
            }}
          >
            <Icon className="w-6 h-6 text-rose-300" />
          </div>
        );
      })}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
