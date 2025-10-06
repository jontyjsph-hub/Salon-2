import { Sparkles, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-rose-400" />
              <span className="text-2xl font-bold">Luxe Salon</span>
            </div>
            <p className="text-gray-400">
              Your beauty destination for premium salon services and luxurious experiences.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-rose-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-rose-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#packages" className="text-gray-400 hover:text-rose-400 transition-colors">
                  Packages
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-rose-400 transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Beauty Street</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>info@luxesalon.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-rose-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-rose-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-rose-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Stay updated with our latest styles and offers
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-rose-400 fill-rose-400" /> by Luxe Salon Team
          </p>
          <p className="mt-2 text-sm">© 2024 Luxe Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
