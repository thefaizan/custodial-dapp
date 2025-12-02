'use client';

import { useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SwapCard from '@/components/swap/SwapCard';
import WalletPanel from '@/components/swap/WalletPanel';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';
import TokenSelectModal from '@/components/modals/TokenSelectModal';
import BuyCryptoModal from '@/components/modals/BuyCryptoModal';

function BuyCryptoContent() {
  const { isWalletConnected } = useApp();
  const [showBuyCryptoModal, setShowBuyCryptoModal] = useState(false);
  const [showWalletPanel, setShowWalletPanel] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 px-4 py-8 md:py-16">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold text-[#111111] mb-8 text-center">
            Fast. Fierce. Unchained
          </h1>

          <div className="flex flex-col lg:flex-row items-start justify-center gap-6">
            {/* Swap Card */}
            <SwapCard />

            {/* Wallet Panel - Show when connected */}
            {isWalletConnected && showWalletPanel && (
              <WalletPanel
                onClose={() => setShowWalletPanel(false)}
                onBuyCrypto={() => setShowBuyCryptoModal(true)}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      <ConnectWalletModal />
      <TokenSelectModal />
      <BuyCryptoModal
        isOpen={showBuyCryptoModal}
        onClose={() => setShowBuyCryptoModal(false)}
      />
    </div>
  );
}

export default function BuyCryptoPage() {
  return (
    <AppProvider>
      <BuyCryptoContent />
    </AppProvider>
  );
}
