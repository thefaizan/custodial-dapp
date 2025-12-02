'use client';

import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SwapCard from '@/components/swap/SwapCard';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';
import TokenSelectModal from '@/components/modals/TokenSelectModal';

export default function SwapPage() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-16">
          <h1 className="text-2xl md:text-4xl font-bold text-[#111111] mb-8 text-center">
            Fast. Fierce. Unchained
          </h1>

          <SwapCard />
        </main>

        <Footer />

        {/* Modals */}
        <ConnectWalletModal />
        <TokenSelectModal />
      </div>
    </AppProvider>
  );
}
