'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Token, Chain, ViewMode, TradeMode } from '@/types';
import { DEFAULT_TOKEN, SUPPORTED_CHAINS } from '@/constants/tokens';

interface AppContextType {
  // Wallet state
  isWalletConnected: boolean;
  walletAddress: string | null;
  walletBalance: string;
  setWalletConnected: (connected: boolean, address?: string) => void;

  // Modal state
  isWalletModalOpen: boolean;
  setWalletModalOpen: (open: boolean) => void;
  isTokenModalOpen: boolean;
  setTokenModalOpen: (open: boolean) => void;
  tokenModalType: 'from' | 'to';
  setTokenModalType: (type: 'from' | 'to') => void;

  // Swap state
  fromToken: Token | null;
  toToken: Token | null;
  setFromToken: (token: Token | null) => void;
  setToToken: (token: Token | null) => void;
  fromAmount: string;
  toAmount: string;
  setFromAmount: (amount: string) => void;
  setToAmount: (amount: string) => void;

  // Chain state
  selectedChain: Chain;
  setSelectedChain: (chain: Chain) => void;

  // View state
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  tradeMode: TradeMode;
  setTradeMode: (mode: TradeMode) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Wallet state
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletBalance, setWalletBalance] = useState('0');

  // Modal state
  const [isWalletModalOpen, setWalletModalOpen] = useState(false);
  const [isTokenModalOpen, setTokenModalOpen] = useState(false);
  const [tokenModalType, setTokenModalType] = useState<'from' | 'to'>('from');

  // Swap state
  const [fromToken, setFromToken] = useState<Token | null>(DEFAULT_TOKEN);
  const [toToken, setToToken] = useState<Token | null>(null);
  const [fromAmount, setFromAmount] = useState('0');
  const [toAmount, setToAmount] = useState('');

  // Chain state
  const [selectedChain, setSelectedChain] = useState<Chain>(SUPPORTED_CHAINS[0]);

  // View state
  const [viewMode, setViewMode] = useState<ViewMode>('simple');
  const [tradeMode, setTradeMode] = useState<TradeMode>('swap');

  const setWalletConnected = (connected: boolean, address?: string) => {
    setIsWalletConnected(connected);
    setWalletAddress(address || null);
    if (connected && address) {
      setWalletBalance('0');
    }
  };

  return (
    <AppContext.Provider
      value={{
        isWalletConnected,
        walletAddress,
        walletBalance,
        setWalletConnected,
        isWalletModalOpen,
        setWalletModalOpen,
        isTokenModalOpen,
        setTokenModalOpen,
        tokenModalType,
        setTokenModalType,
        fromToken,
        toToken,
        setFromToken,
        setToToken,
        fromAmount,
        toAmount,
        setFromAmount,
        setToAmount,
        selectedChain,
        setSelectedChain,
        viewMode,
        setViewMode,
        tradeMode,
        setTradeMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
