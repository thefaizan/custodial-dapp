'use client';

import { useState } from 'react';
import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';

function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 py-12 md:py-20 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Illustration */}
            <div className="relative">
              <div className="bg-[#0051FF] rounded-3xl p-8 md:p-12 relative overflow-hidden">
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Illustration - Support Person */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      {/* Person Icon */}
                      <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Head */}
                        <ellipse cx="90" cy="50" rx="35" ry="40" fill="#F5D0C5"/>
                        {/* Hair */}
                        <ellipse cx="90" cy="35" rx="30" ry="25" fill="#C4704B"/>
                        <ellipse cx="75" cy="45" rx="15" ry="20" fill="#C4704B"/>
                        {/* Face */}
                        <circle cx="78" cy="50" r="3" fill="#333"/>
                        <circle cx="102" cy="50" r="3" fill="#333"/>
                        <path d="M85 60 Q90 65 95 60" stroke="#333" strokeWidth="2" fill="none"/>
                        {/* Headset */}
                        <path d="M55 50 Q55 25 90 25 Q125 25 125 50" stroke="#333" strokeWidth="4" fill="none"/>
                        <circle cx="55" cy="55" r="8" fill="#333"/>
                        <circle cx="125" cy="55" r="8" fill="#333"/>
                        <path d="M55 63 L55 75 Q55 80 60 80" stroke="#333" strokeWidth="3" fill="none"/>
                        <rect x="57" y="76" width="15" height="10" rx="3" fill="#333"/>
                        {/* Body */}
                        <path d="M60 90 Q50 100 45 150 L135 150 Q130 100 120 90 Q90 85 60 90" fill="#2C3E50"/>
                        {/* Shirt */}
                        <path d="M70 90 L90 105 L110 90" fill="white"/>
                        {/* Arms */}
                        <path d="M45 150 L40 180" stroke="#2C3E50" strokeWidth="20" strokeLinecap="round"/>
                        <path d="M135 150 L145 140" stroke="#2C3E50" strokeWidth="20" strokeLinecap="round"/>
                        {/* Hands */}
                        <circle cx="40" cy="185" r="12" fill="#F5D0C5"/>
                        <circle cx="150" cy="135" r="12" fill="#F5D0C5"/>
                      </svg>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Contact us
                  </h2>
                  <p className="text-white/90 font-medium mb-2">
                    Let&apos;s build something great together
                  </p>
                  <p className="text-white/70 text-sm">
                    Leave us a message about your query, and we&apos;ll contact you as soon as possible to explore how we can partner with your business.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0051FF]/20 focus:border-[#0051FF] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0051FF]/20 focus:border-[#0051FF] transition-colors"
                    placeholder="Your company"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0051FF]/20 focus:border-[#0051FF] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0051FF]/20 focus:border-[#0051FF] transition-colors resize-none"
                    placeholder="Tell us about your project or question..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0051FF] text-white font-medium rounded-xl hover:bg-[#0041CC] transition-colors"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      <ConnectWalletModal />
    </div>
  );
}

export default function ContactPage() {
  return (
    <AppProvider>
      <ContactContent />
    </AppProvider>
  );
}
