import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need to book in advance?',
    answer: 'Yes, booking helps us reserve your stylist and time. We recommend booking at least a few days in advance, especially for weekends and special occasions.',
  },
  {
    question: 'Do you offer bridal trial sessions?',
    answer: 'Yes, we recommend trial sessions before weddings. This allows us to perfect your look and ensure you feel confident on your special day.',
  },
  {
    question: 'What products do you use?',
    answer: 'Only premium salon-grade brands for safe and lasting results. We use internationally recognized brands that are gentle on your hair and skin.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We kindly request at least 24 hours notice for cancellations or rescheduling. This helps us accommodate other clients who may be waiting for appointments.',
  },
  {
    question: 'Do you offer package deals?',
    answer: 'Yes! We have special packages for bridal services, festive occasions, and couple spa experiences. Check our packages section for more details.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16 fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="w-8 h-8 text-rose-400" />
          </div>
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Everything you need to know about our services</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-rose-400" />
                  ) : (
                    <Plus className="w-6 h-6 text-gray-400" />
                  )}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
