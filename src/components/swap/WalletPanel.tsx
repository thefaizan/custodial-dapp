'use client';

import React, { useState } from 'react';
import { Copy, ExternalLink, X, Plus, ArrowDownLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';

type TabType = 'assets' | 'activity';

interface WalletPanelProps {
  onClose?: () => void;
  onBuyCrypto?: () => void;
}

export default function WalletPanel({ onClose, onBuyCrypto }: WalletPanelProps) {
  const { walletAddress, walletBalance } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('assets');

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const copyToClipboard = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
    }
  };

  return (
    <div className="w-full max-w-[400px] bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[#111111]">
              {walletAddress ? truncateAddress(walletAddress) : '0xB897...AA88'}
            </span>
            <button
              onClick={copyToClipboard}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </div>

        {/* Balance */}
        <div className="text-center mb-6">
          <p className="text-4xl font-bold text-[#111111]">$ {walletBalance || '0'}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0051FF] text-white font-medium rounded-xl hover:bg-[#0041CC] transition-colors">
            Buy
            <Plus className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0051FF] text-white font-medium rounded-xl hover:bg-[#0041CC] transition-colors">
            Receive
            <ArrowDownLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab('assets')}
          className={`flex-1 py-3 text-center font-medium transition-colors ${
            activeTab === 'assets'
              ? 'bg-[#0051FF] text-white'
              : 'bg-[#F7F7F7] text-gray-600 hover:bg-gray-200'
          }`}
        >
          Assets
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex-1 py-3 text-center font-medium transition-colors ${
            activeTab === 'activity'
              ? 'bg-[#0051FF] text-white'
              : 'bg-[#F7F7F7] text-gray-600 hover:bg-gray-200'
          }`}
        >
          Activity
        </button>
      </div>

      {/* Content */}
      <div className="p-6 min-h-[200px]">
        {activeTab === 'assets' ? (
          <div className="text-center text-gray-500">
            <p>No assets found</p>
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <p>No activity yet</p>
          </div>
        )}
      </div>

      {/* Buy Crypto Button */}
      <div className="p-6 pt-0">
        <button
          onClick={onBuyCrypto}
          className="w-full py-3 bg-[#0051FF] text-white font-medium rounded-xl hover:bg-[#0041CC] transition-colors"
        >
          Buy crypto
        </button>
      </div>
    </div>
  );
}
