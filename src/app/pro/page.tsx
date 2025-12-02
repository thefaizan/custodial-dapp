'use client';

import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SwapCard from '@/components/swap/SwapCard';
import PriceChart from '@/components/swap/PriceChart';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';
import TokenSelectModal from '@/components/modals/TokenSelectModal';

export default function ProPage() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1 px-4 py-8 md:px-8 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Swap Card */}
              <div className="w-full lg:w-[420px] shrink-0">
                <SwapCard showLimitOrder={true} />
              </div>

              {/* Price Chart */}
              <div className="flex-1">
                <PriceChart />
              </div>
            </div>
          </div>
        </main>

        <Footer />

        {/* Modals */}
        <ConnectWalletModal />
        <TokenSelectModal />
      </div>
    </AppProvider>
  );
}
