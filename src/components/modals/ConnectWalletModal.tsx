'use client';

import React from 'react';
import { X, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface WalletOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  popular?: boolean;
}

const walletOptions: WalletOption[] = [
  {
    id: 'metamask',
    name: 'Meta Mask',
    popular: true,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.2 3.5L17.6 10.5L19.3 6.3L27.2 3.5Z" fill="#E2761B" stroke="#E2761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.8 3.5L14.3 10.6L12.7 6.3L4.8 3.5Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23.7 21.4L21.1 25.5L26.7 27L28.2 21.5L23.7 21.4Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.8 21.5L5.3 27L10.9 25.5L8.3 21.4L3.8 21.5Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.6 14.1L9.2 16.2L14.7 16.5L14.5 10.6L10.6 14.1Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.4 14.1L17.4 10.5L17.3 16.5L22.8 16.2L21.4 14.1Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9 25.5L14.4 23.8L11.4 21.5L10.9 25.5Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.6 23.8L21.1 25.5L20.6 21.5L17.6 23.8Z" fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.1 25.5L17.6 23.8L17.9 26.1L17.9 26.9L21.1 25.5Z" fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9 25.5L14.1 26.9L14.1 26.1L14.4 23.8L10.9 25.5Z" fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.2 20.2L11.3 19.4L13.4 18.5L14.2 20.2Z" fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.8 20.2L18.6 18.5L20.7 19.4L17.8 20.2Z" fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9 25.5L11.4 21.4L8.3 21.5L10.9 25.5Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.6 21.4L21.1 25.5L23.7 21.5L20.6 21.4Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.8 16.2L17.3 16.5L17.8 20.2L18.6 18.5L20.7 19.4L22.8 16.2Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.3 19.4L13.4 18.5L14.2 20.2L14.7 16.5L9.2 16.2L11.3 19.4Z" fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.2 16.2L11.4 21.5L11.3 19.4L9.2 16.2Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.7 19.4L20.6 21.5L22.8 16.2L20.7 19.4Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.7 16.5L14.2 20.2L14.8 23.1L15 17.7L14.7 16.5Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.3 16.5L17 17.6L17.2 23.1L17.8 20.2L17.3 16.5Z" fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.8 20.2L17.2 23.1L17.6 23.8L20.6 21.5L20.7 19.4L17.8 20.2Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.3 19.4L11.4 21.5L14.4 23.8L14.8 23.1L14.2 20.2L11.3 19.4Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.9 26.9L17.9 26.1L17.6 25.8H14.4L14.1 26.1L14.1 26.9L10.9 25.5L12.1 26.5L14.3 28H17.7L19.9 26.5L21.1 25.5L17.9 26.9Z" fill="#C0AD9E" stroke="#C0AD9E" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.6 23.8L17.2 23.1H14.8L14.4 23.8L14.1 26.1L14.4 25.8H17.6L17.9 26.1L17.6 23.8Z" fill="#161616" stroke="#161616" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27.6 11L28.5 6.9L27.2 3.5L17.6 10.3L21.4 14.1L26.5 15.6L27.7 14.2L27.2 13.9L28 13.2L27.4 12.7L28.2 12.1L27.6 11Z" fill="#763D16" stroke="#763D16" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.5 6.9L4.4 11L3.8 12.1L4.6 12.7L4 13.2L4.8 13.9L4.3 14.2L5.5 15.6L10.6 14.1L14.4 10.3L4.8 3.5L3.5 6.9Z" fill="#763D16" stroke="#763D16" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26.5 15.6L21.4 14.1L22.8 16.2L20.6 21.5L23.7 21.4H28.2L26.5 15.6Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.6 14.1L5.5 15.6L3.8 21.4H8.3L11.4 21.5L9.2 16.2L10.6 14.1Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.3 16.5L17.6 10.3L19.3 6.3H12.7L14.4 10.3L14.7 16.5L14.8 17.7L14.8 23.1H17.2L17.2 17.7L17.3 16.5Z" fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.58 11.58C13.1 8.14 18.9 8.14 22.42 11.58L22.87 12.02C23.04 12.19 23.04 12.46 22.87 12.62L21.45 14.01C21.36 14.09 21.22 14.09 21.13 14.01L20.51 13.41C18.04 11.01 13.96 11.01 11.49 13.41L10.83 14.05C10.74 14.13 10.6 14.13 10.51 14.05L9.09 12.66C8.92 12.49 8.92 12.22 9.09 12.06L9.58 11.58ZM25.37 14.46L26.62 15.68C26.79 15.85 26.79 16.12 26.62 16.28L20.55 22.2C20.38 22.37 20.1 22.37 19.93 22.2L15.76 18.12C15.72 18.08 15.65 18.08 15.61 18.12L11.44 22.2C11.27 22.37 10.99 22.37 10.82 22.2L4.72 16.28C4.55 16.11 4.55 15.84 4.72 15.68L5.97 14.46C6.14 14.29 6.42 14.29 6.59 14.46L10.76 18.54C10.8 18.58 10.87 18.58 10.91 18.54L15.08 14.46C15.25 14.29 15.53 14.29 15.7 14.46L19.87 18.54C19.91 18.58 19.98 18.58 20.02 18.54L24.19 14.46C24.37 14.29 24.65 14.29 24.82 14.46L25.37 14.46Z" fill="#3B99FC"/>
      </svg>
    ),
  },
];

export default function ConnectWalletModal() {
  const { isWalletModalOpen, setWalletModalOpen, setWalletConnected } = useApp();

  if (!isWalletModalOpen) return null;

  const handleWalletConnect = (walletId: string) => {
    // Simulate wallet connection
    const mockAddress = '0xB897...AA88';
    setWalletConnected(true, mockAddress);
    setWalletModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 modal-overlay"
        onClick={() => setWalletModalOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-[#111111]">Connect Your Wallet</h2>
          <button
            onClick={() => setWalletModalOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Wallet Options */}
        <div className="p-4 space-y-3">
          {walletOptions.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => handleWalletConnect(wallet.id)}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                wallet.popular
                  ? 'bg-[#0051FF] text-white hover:bg-[#0041CC]'
                  : 'bg-[#F7F7F7] text-[#111111] hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  wallet.popular ? 'bg-white/20' : 'bg-white'
                }`}>
                  {wallet.icon}
                </div>
                <span className="font-medium">{wallet.name}</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          ))}
        </div>

        {/* Footer note */}
        <div className="px-6 pb-6 pt-2">
          <p className="text-sm text-gray-500 text-center">
            By connecting your wallet, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
