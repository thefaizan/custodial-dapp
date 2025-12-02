'use client';

import React, { useState } from 'react';
import { X, Settings, ChevronRight, ChevronDown } from 'lucide-react';

interface BuyCryptoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BuyCryptoModal({ isOpen, onClose }: BuyCryptoModalProps) {
  const [currency, setCurrency] = useState('PLN');
  const [amount, setAmount] = useState('0');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 modal-overlay" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl">
        {/* Warning Banner */}
        <div className="p-4 bg-gray-50 rounded-t-2xl border-b border-gray-100">
          <p className="text-sm text-gray-600 text-center">
            Buying crypto assets can be risky and, if circumstances change, the value of a crypto asset may decrease quickly. Click here to learn more.
          </p>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium">
              {currency}
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <span className="font-medium text-[#111111]">Buy</span>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Amount Input */}
        <div className="p-6 text-center border-b border-gray-100">
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-gray-500">zł</span>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-5xl font-bold text-[#111111] w-32 text-center bg-transparent outline-none"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2 flex items-center justify-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline">
              <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
            0 ETH
          </p>
        </div>

        {/* Token Selection */}
        <div className="p-4">
          <button className="w-full flex items-center justify-between p-4 bg-[#F7F7F7] rounded-xl hover:bg-gray-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#627EEA] rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3V9.525L17.25 12.15L12 3Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 3L6.75 12.15L12 9.525V3Z" fill="white"/>
                  <path d="M12 16.476V21L17.253 13.212L12 16.476Z" fill="white" fillOpacity="0.6"/>
                  <path d="M12 21V16.475L6.75 13.212L12 21Z" fill="white"/>
                </svg>
              </div>
              <div className="text-left">
                <p className="font-medium text-[#111111]">Buy</p>
                <p className="text-sm text-gray-500">Ethereum</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Action Button */}
        <div className="p-4 pt-0">
          <button className="w-full py-4 bg-[#0051FF] text-white font-medium rounded-xl hover:bg-[#0041CC] transition-colors">
            Continue with Ethereum
          </button>
        </div>
      </div>
    </div>
  );
}
