'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Header() {
  const pathname = usePathname();
  const { isWalletConnected, walletAddress, setWalletModalOpen } = useApp();
  const [isTradeMenuOpen, setTradeMenuOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const navLinks = [
    { href: '/earn', label: 'Earn' },
    { href: '/activity', label: 'Activity' },
    { href: '/help', label: 'Help' },
  ];

  const tradeLinks = [
    { href: '/', label: 'Swap' },
    { href: '/pro', label: 'Pro' },
    { href: '/buy-crypto', label: 'Buy Crypto' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 17L9 11L13 15L21 7" stroke="#0052FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M17 7H21V11" stroke="#0052FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[20px] font-bold text-[#0052FF]">Cryptowisselen</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Trade Dropdown */}
            <div className="relative">
              <button
                onClick={() => setTradeMenuOpen(!isTradeMenuOpen)}
                onBlur={() => setTimeout(() => setTradeMenuOpen(false), 150)}
                className="flex items-center gap-1.5 text-[15px] text-[#111111] hover:text-[#0052FF] font-medium transition-colors"
              >
                Trade
                <ChevronDown className={`w-4 h-4 transition-transform ${isTradeMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {isTradeMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  {tradeLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-4 py-2.5 text-[14px] hover:bg-gray-50 ${
                        pathname === link.href ? 'text-[#0052FF] font-medium' : 'text-[#111111]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-[#0052FF]'
                    : 'text-[#111111] hover:text-[#0052FF]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Connect Wallet Button - Desktop */}
          <div className="hidden lg:block">
            <button
              onClick={() => setWalletModalOpen(true)}
              className="px-6 py-2.5 border-2 border-[#0052FF] text-[#0052FF] text-[14px] font-semibold rounded-full hover:bg-[#0052FF] hover:text-white transition-colors"
            >
              {isWalletConnected && walletAddress
                ? truncateAddress(walletAddress)
                : 'Connect Wallet'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#111111]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <div className="space-y-1">
                <p className="text-[12px] text-gray-500 font-medium px-2 uppercase tracking-wide">Trade</p>
                {tradeLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-[15px] ${
                      pathname === link.href
                        ? 'bg-[#0052FF]/10 text-[#0052FF] font-medium'
                        : 'text-[#111111]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-[15px] ${
                      pathname === link.href
                        ? 'bg-[#0052FF]/10 text-[#0052FF] font-medium'
                        : 'text-[#111111]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-4 px-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setWalletModalOpen(true);
                  }}
                  className="w-full px-5 py-3 bg-[#0052FF] text-white text-[14px] font-semibold rounded-full hover:bg-[#0047E0] transition-colors"
                >
                  {isWalletConnected && walletAddress
                    ? truncateAddress(walletAddress)
                    : 'Connect Wallet'}
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
