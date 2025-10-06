import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

const notifications = [
  { name: 'Sarah M.', service: 'Bridal Makeup', time: '5 minutes ago', location: 'New York' },
  { name: 'Jessica L.', service: 'Hair Coloring', time: '12 minutes ago', location: 'Los Angeles' },
  { name: 'Emily R.', service: 'Spa Package', time: '18 minutes ago', location: 'Chicago' },
  { name: 'Maria K.', service: 'Nail Art', time: '25 minutes ago', location: 'Miami' },
  { name: 'Amanda T.', service: 'Haircut & Styling', time: '32 minutes ago', location: 'Seattle' },
];

export default function SocialProofNotification() {
  const [visible, setVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(notifications[0]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    let currentIndex = 0;

    const showNotification = () => {
      setCurrentNotification(notifications[currentIndex]);
      setVisible(true);

      setTimeout(() => {
        setVisible(false);
      }, 5000);

      currentIndex = (currentIndex + 1) % notifications.length;
    };

    const initialDelay = setTimeout(showNotification, 3000);

    const interval = setInterval(showNotification, 15000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
  };

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-24 md:bottom-8 left-8 z-50 animate-slide-in">
      <div className="bg-white rounded-2xl shadow-2xl p-4 pr-12 max-w-sm border border-rose-100 relative backdrop-blur-sm">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 mb-1">
              {currentNotification.name} booked {currentNotification.service}
            </p>
            <p className="text-xs text-gray-500">
              {currentNotification.location} • {currentNotification.time}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
