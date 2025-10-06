import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-white z-[200] flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <Sparkles className="w-16 h-16 text-rose-400 animate-pulse mx-auto mb-4" />
          <div className="absolute inset-0 animate-ping">
            <Sparkles className="w-16 h-16 text-rose-300 opacity-75 mx-auto" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Luxe Salon</h2>
        <div className="flex gap-2 justify-center">
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}
