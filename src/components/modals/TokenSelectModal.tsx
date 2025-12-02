'use client';

import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { POPULAR_TOKENS } from '@/constants/tokens';
import { Token } from '@/types';

const tokenIcons: Record<string, React.ReactNode> = {
  ETH: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#627EEA"/>
      <path d="M12 3V9.525L17.25 12.15L12 3Z" fill="white" fillOpacity="0.6"/>
      <path d="M12 3L6.75 12.15L12 9.525V3Z" fill="white"/>
      <path d="M12 16.476V21L17.253 13.212L12 16.476Z" fill="white" fillOpacity="0.6"/>
      <path d="M12 21V16.475L6.75 13.212L12 21Z" fill="white"/>
      <path d="M12 15.432L17.25 12.168L12 9.525V15.432Z" fill="white" fillOpacity="0.2"/>
      <path d="M6.75 12.168L12 15.432V9.525L6.75 12.168Z" fill="white" fillOpacity="0.6"/>
    </svg>
  ),
  DAI: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#F5AC37"/>
      <path d="M12 4L6 12L12 16L18 12L12 4Z" fill="white"/>
      <path d="M12 17L6 13L12 20L18 13L12 17Z" fill="white" fillOpacity="0.6"/>
    </svg>
  ),
  USDC: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#2775CA"/>
      <path d="M15.5 14C15.5 15.933 13.933 17.5 12 17.5C10.067 17.5 8.5 15.933 8.5 14C8.5 12.067 10.067 10.5 12 10.5C13.933 10.5 15.5 12.067 15.5 14Z" fill="white"/>
      <path d="M12 6.5V8.5M12 19.5V17.5M17.5 12H15.5M8.5 12H6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  WETH: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#EC4899"/>
      <path d="M12 4V9L16 12L12 4Z" fill="white" fillOpacity="0.6"/>
      <path d="M12 4L8 12L12 9V4Z" fill="white"/>
      <path d="M12 15V20L16 13L12 15Z" fill="white" fillOpacity="0.6"/>
      <path d="M12 20V15L8 13L12 20Z" fill="white"/>
    </svg>
  ),
  WBTC: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#F7931A"/>
      <path d="M15.5 10.5C15.5 8.5 14 8 12 8V6H10.5V8H9.5V6H8V8H6V9.5H7.5V14.5H6V16H8V18H9.5V16H10.5V18H12V16C14.5 16 16 15 16 13C16 11.5 15 10.8 15.5 10.5ZM9 9.5H12C13 9.5 13.5 10 13.5 10.5C13.5 11 13 11.5 12 11.5H9V9.5ZM12.5 14.5H9V12.5H12.5C13.5 12.5 14 13 14 13.5C14 14 13.5 14.5 12.5 14.5Z" fill="white"/>
    </svg>
  ),
  USDT: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#26A17B"/>
      <path d="M13.5 10.5V8H16.5V6H7.5V8H10.5V10.5C7.5 10.7 5.5 11.5 5.5 12.5C5.5 13.5 7.5 14.3 10.5 14.5V18H13.5V14.5C16.5 14.3 18.5 13.5 18.5 12.5C18.5 11.5 16.5 10.7 13.5 10.5ZM12 14C9 14 6.5 13.3 6.5 12.5C6.5 11.7 9 11 12 11C15 11 17.5 11.7 17.5 12.5C17.5 13.3 15 14 12 14Z" fill="white"/>
    </svg>
  ),
};

export default function TokenSelectModal() {
  const {
    isTokenModalOpen,
    setTokenModalOpen,
    tokenModalType,
    setFromToken,
    setToToken,
    fromToken,
    toToken,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  if (!isTokenModalOpen) return null;

  const filteredTokens = POPULAR_TOKENS.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTokenSelect = (token: Token) => {
    if (tokenModalType === 'from') {
      // If selecting the same token as toToken, swap them
      if (toToken?.symbol === token.symbol) {
        setToToken(fromToken);
      }
      setFromToken(token);
    } else {
      // If selecting the same token as fromToken, swap them
      if (fromToken?.symbol === token.symbol) {
        setFromToken(toToken);
      }
      setToToken(token);
    }
    setTokenModalOpen(false);
    setSearchQuery('');
  };

  const popularTokenSymbols = ['ETH', 'DAI', 'USDC', 'WETH', 'WBTC', 'USDT'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 modal-overlay"
        onClick={() => {
          setTokenModalOpen(false);
          setSearchQuery('');
        }}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-[#111111]">
            {tokenModalType === 'from' ? 'Pay...' : 'Receive...'}
          </h2>
          <button
            onClick={() => {
              setTokenModalOpen(false);
              setSearchQuery('');
            }}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or address"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#F7F7F7] rounded-xl text-[#111111] placeholder-gray-400 focus:ring-2 focus:ring-[#0051FF]/20"
            />
          </div>

          {/* Popular Tokens */}
          <div className="flex flex-wrap gap-2 mt-4">
            {popularTokenSymbols.map((symbol) => (
              <button
                key={symbol}
                onClick={() => {
                  const token = POPULAR_TOKENS.find((t) => t.symbol === symbol);
                  if (token) handleTokenSelect(token);
                }}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F7F7] hover:bg-gray-200 rounded-full transition-colors"
              >
                <div className="w-5 h-5">{tokenIcons[symbol]}</div>
                <span className="text-sm font-medium text-[#111111]">{symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Token List */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredTokens.map((token) => (
            <button
              key={token.symbol}
              onClick={() => handleTokenSelect(token)}
              className="w-full flex items-center justify-between p-3 hover:bg-[#F7F7F7] rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8">{tokenIcons[token.symbol]}</div>
                <div className="text-left">
                  <p className="font-medium text-[#111111]">{token.symbol}</p>
                  <p className="text-sm text-gray-500">{token.name}</p>
                </div>
              </div>
              <span className="text-[#111111] font-medium">{token.balance || '0'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
