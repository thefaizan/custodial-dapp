'use client';

import { AppProvider, useApp } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';

function ActivityContent() {
  const { isWalletConnected } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
          Activity
        </h1>
        {isWalletConnected ? (
          <p className="text-gray-600 text-center max-w-md">
            No recent activity. Your transaction history will appear here once you start swapping.
          </p>
        ) : (
          <p className="text-gray-600 text-center max-w-md">
            Connect your wallet to view your transaction history and recent swaps.
          </p>
        )}
      </main>

      <Footer />
      <ConnectWalletModal />
    </div>
  );
}

export default function ActivityPage() {
  return (
    <AppProvider>
      <ActivityContent />
    </AppProvider>
  );
}
