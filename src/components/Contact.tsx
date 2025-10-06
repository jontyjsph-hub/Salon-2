import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-rose-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Get in Touch</h2>
          <p className="text-xl text-gray-600">We'd love to hear from you. Book your slot or walk in for a consultation.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8 fade-in">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Visit Us</h3>
                  <p className="text-gray-600">123 Beauty Street, Fashion District</p>
                  <p className="text-gray-600">New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Call Us</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-gray-600">+1 (555) 987-6543</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Email Us</h3>
                  <p className="text-gray-600">info@luxesalon.com</p>
                  <p className="text-gray-600">bookings@luxesalon.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Opening Hours</h3>
                  <p className="text-gray-600">Monday - Saturday: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-600">Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-rose-100 p-3 rounded-full hover:bg-rose-200 transition-colors"
                >
                  <Instagram className="w-6 h-6 text-rose-400" />
                </a>
                <a
                  href="#"
                  className="bg-rose-100 p-3 rounded-full hover:bg-rose-200 transition-colors"
                >
                  <Facebook className="w-6 h-6 text-rose-400" />
                </a>
                <a
                  href="#"
                  className="bg-rose-100 p-3 rounded-full hover:bg-rose-200 transition-colors"
                >
                  <Twitter className="w-6 h-6 text-rose-400" />
                </a>
              </div>
            </div>
          </div>

          <div className="fade-in">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full min-h-[600px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476779153597!2d-73.99492492346436!3d40.74844097138559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1699564829494!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Salon Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
