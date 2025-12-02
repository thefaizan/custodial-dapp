'use client';

import React from 'react';
import { ChevronDown, ArrowDown, SlidersHorizontal } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TradeMode } from '@/types';

interface SwapCardProps {
  showLimitOrder?: boolean;
}

export default function SwapCard({ showLimitOrder = true }: SwapCardProps) {
  const {
    isWalletConnected,
    setWalletModalOpen,
    fromToken,
    toToken,
    fromAmount,
    setFromAmount,
    setTokenModalOpen,
    setTokenModalType,
    selectedChain,
    tradeMode,
    setTradeMode,
  } = useApp();

  const tradeModes: { mode: TradeMode; label: string }[] = [
    { mode: 'swap', label: 'Swap' },
    { mode: 'limit', label: 'Limit Order' },
    { mode: 'otc', label: 'OTC' },
  ];

  const handleFromTokenClick = () => {
    setTokenModalType('from');
    setTokenModalOpen(true);
  };

  const handleToTokenClick = () => {
    setTokenModalType('to');
    setTokenModalOpen(true);
  };

  const getButtonText = () => {
    if (!isWalletConnected) return 'Connect Wallet';
    if (!toToken) return 'Select Token';
    return 'Swap';
  };

  const handleButtonClick = () => {
    if (!isWalletConnected) {
      setWalletModalOpen(true);
    }
  };

  return (
    <div className="w-full max-w-[480px]">
      {/* Card Container */}
      <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100">
        {/* Header - Tabs */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-8">
            {tradeModes.map(({ mode, label }) => (
              <button
                key={mode}
                onClick={() => setTradeMode(mode)}
                className={`text-[15px] font-medium transition-colors ${
                  tradeMode === mode
                    ? 'text-[#111111]'
                    : 'text-gray-400 hover:text-gray-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Swap Form Container */}
        <div className="px-6 pb-6">
          {/* Pay Section */}
          <div className="bg-[#F7F7F7] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] text-gray-500 font-medium">Pay</span>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
                <span>on</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#627EEA"/>
                  <path d="M12 4V9.5L16.5 12L12 4Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 4L7.5 12L12 9.5V4Z" fill="white"/>
                  <path d="M12 16.5V20L16.5 13L12 16.5Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 20V16.5L7.5 13L12 20Z" fill="white"/>
                </svg>
                <span>{selectedChain.name}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <input
                  type="text"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  placeholder="0"
                  className="bg-transparent text-[32px] font-semibold text-[#111111] w-full outline-none"
                />
                <p className="text-[13px] text-gray-400 mt-1">$0</p>
              </div>
              <button
                onClick={handleFromTokenClick}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#0052FF] text-white rounded-full hover:bg-[#0047E0] transition-colors shrink-0"
              >
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="#2775CA"/>
                  <path d="M20.5 15.4C20.5 13.4 19.2 12.7 16.6 12.4C14.7 12.2 14.3 11.7 14.3 10.9C14.3 10.1 14.9 9.5 16.2 9.5C17.3 9.5 17.9 9.9 18.2 10.8C18.3 11 18.4 11.1 18.6 11.1H19.5C19.7 11.1 19.8 10.9 19.8 10.7C19.5 9.5 18.5 8.5 17.2 8.3V7.1C17.2 6.9 17 6.7 16.8 6.7H15.9C15.7 6.7 15.5 6.9 15.5 7.1V8.3C13.7 8.5 12.5 9.7 12.5 11.2C12.5 13.1 13.8 13.9 16.3 14.2C18 14.4 18.6 14.8 18.6 15.7C18.6 16.6 17.7 17.3 16.5 17.3C14.9 17.3 14.3 16.7 14.1 15.7C14 15.5 13.9 15.4 13.7 15.4H12.7C12.5 15.4 12.4 15.6 12.4 15.8C12.7 17.2 13.6 18.2 15.5 18.4V19.6C15.5 19.8 15.7 20 15.9 20H16.8C17 20 17.2 19.8 17.2 19.6V18.4C19 18.1 20.5 16.9 20.5 15.4Z" fill="white"/>
                </svg>
                <span className="font-semibold text-[14px]">{fromToken?.symbol || 'USDC'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Swap Arrow */}
          <div className="flex justify-center -my-3 relative z-10">
            <button className="w-10 h-10 bg-white rounded-full border border-gray-200 flex items-center justify-center shadow-sm hover:shadow transition-shadow">
              <ArrowDown className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Receive Section */}
          <div className="bg-[#F7F7F7] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] text-gray-500 font-medium">Receive</span>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
                <span>on</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#627EEA"/>
                  <path d="M12 4V9.5L16.5 12L12 4Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 4L7.5 12L12 9.5V4Z" fill="white"/>
                  <path d="M12 16.5V20L16.5 13L12 16.5Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 20V16.5L7.5 13L12 20Z" fill="white"/>
                </svg>
                <span>{selectedChain.name}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[32px] font-semibold text-gray-300">Receive</span>
              <button
                onClick={handleToTokenClick}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#0052FF] text-white rounded-full hover:bg-[#0047E0] transition-colors shrink-0"
              >
                <span className="font-semibold text-[14px]">Select Token</span>
              </button>
            </div>
          </div>

          {/* Limit Order Fields */}
          {showLimitOrder && tradeMode === 'limit' && (
            <div className="flex gap-3 mt-3">
              <div className="flex-1 bg-[#F7F7F7] rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] text-gray-500 font-medium">Limit Price</span>
                  <div className="flex items-center gap-2">
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  defaultValue="0"
                  className="bg-transparent text-xl font-semibold text-[#111111] w-full outline-none"
                />
              </div>
              <div className="flex-1 bg-[#F7F7F7] rounded-2xl p-4">
                <span className="text-[13px] text-gray-500 font-medium block mb-2">Expiry</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    defaultValue="7"
                    className="bg-transparent text-xl font-semibold text-[#111111] w-12 outline-none"
                  />
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <span>days</span>
                    <ChevronDown className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handleButtonClick}
            className="w-full mt-5 py-4 bg-[#0052FF] text-white font-semibold text-[16px] rounded-2xl hover:bg-[#0047E0] transition-colors"
          >
            {getButtonText()}
          </button>
        </div>
      </div>
    </div>
  );
}
