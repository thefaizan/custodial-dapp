'use client';

import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';

export default function EarnPage() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
            Earn
          </h1>
          <p className="text-gray-600 text-center max-w-md">
            Earning features coming soon. Stay tuned for staking, liquidity provision, and more ways to grow your crypto.
          </p>
        </main>

        <Footer />
        <ConnectWalletModal />
      </div>
    </AppProvider>
  );
}
