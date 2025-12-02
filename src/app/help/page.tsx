'use client';

import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';
import { ExternalLink, BookOpen, MessageCircle, Mail } from 'lucide-react';

const helpResources = [
  {
    icon: BookOpen,
    title: 'Documentation',
    description: 'Learn how to use Cryptowisselen with our comprehensive guides.',
    link: '#',
  },
  {
    icon: MessageCircle,
    title: 'Community',
    description: 'Join our Discord community for support and discussions.',
    link: '#',
  },
  {
    icon: Mail,
    title: 'Contact Support',
    description: 'Get in touch with our support team for personalized help.',
    link: '/contact',
  },
];

export default function HelpPage() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1 px-4 py-12 md:py-20">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
                How can we help?
              </h1>
              <p className="text-gray-600">
                Find answers to common questions or get in touch with our support team.
              </p>
            </div>

            <div className="grid gap-6">
              {helpResources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.link}
                  className="flex items-start gap-4 p-6 border border-gray-200 rounded-xl hover:border-[#0051FF] transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#0051FF]/10 rounded-xl flex items-center justify-center shrink-0">
                    <resource.icon className="w-6 h-6 text-[#0051FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#111111] mb-1 flex items-center gap-2">
                      {resource.title}
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-gray-600">{resource.description}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-12 p-8 bg-[#F7F7F7] rounded-2xl text-center">
              <h2 className="text-xl font-semibold text-[#111111] mb-4">
                Still need help?
              </h2>
              <p className="text-gray-600 mb-6">
                Our support team is available 24/7 to assist you with any questions or issues.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-[#0051FF] text-white rounded-full font-medium hover:bg-[#0041CC] transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </main>

        <Footer />
        <ConnectWalletModal />
      </div>
    </AppProvider>
  );
}
