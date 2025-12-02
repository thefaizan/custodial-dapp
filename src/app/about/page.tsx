'use client';

import { useState } from 'react';
import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConnectWalletModal from '@/components/modals/ConnectWalletModal';
import { ChevronDown, ChevronUp, Wallet, Zap, Shield, Cog, DollarSign, Lock, RefreshCw, Globe } from 'lucide-react';

const features = [
  {
    icon: Wallet,
    title: 'Smart Wallet Connection',
    description: 'Connect instantly via MetaMask or WalletConnect to sign via mobile wallets, get tokens directly to your wallet.',
  },
  {
    icon: RefreshCw,
    title: 'Real-Time Market Aggregation',
    description: 'We integrate with 1inch&apos;s deep liquidity network to ensure you always get the best swap possible price.',
  },
  {
    icon: Globe,
    title: 'Crosschain & Multi-Network Support',
    description: 'Swap tokens seamlessly across Ethereum, BNB Chain, and Polygon in a single interface optimized for both mobile and desktop.',
  },
  {
    icon: DollarSign,
    title: 'Transparent Fee Model',
    description: 'A small configurable fee (e.g. 0.3%) is automatically routed to the client wallet on-chain. No hidden costs, ever.',
  },
  {
    icon: Cog,
    title: 'Customizable Gas & Slippage',
    description: 'Adjust gas estimates and slippage tolerance before each trade. You stay in control of execution preferences every step.',
  },
  {
    icon: Lock,
    title: 'Secure, Audited & Non-Custodial',
    description: 'Your assets never touch a centralized wallet — no intermediaries, no centralized risk.',
  },
];

const integrations = [
  {
    name: '1inch',
    description: 'Aggregates liquidity across multiple DEXs to ensure best swap prices.',
    icon: '🔄',
  },
  {
    name: 'Transak',
    description: 'Users can buy crypto via card or local payment methods, directly into their wallets.',
    icon: '💳',
  },
  {
    name: 'MetaMask',
    description: 'Secure wallet connection and transaction confirmation in seconds.',
    icon: '🦊',
  },
  {
    name: 'WalletConnect',
    description: 'Enables smooth mobile access for hundreds of wallets.',
    icon: '📱',
  },
  {
    name: 'Polygon / BNB Chain / Ethereum',
    description: 'Multi chain support for flexible trading.',
    icon: '⛓️',
  },
  {
    name: 'Chainlink',
    description: 'Price feeds and oracle security for swap verification.',
    icon: '🔗',
  },
];

const partners = [
  {
    name: 'Liquidity Providers',
    description: 'apply deep liquidity through 1inch&apos;s aggregation system.',
  },
  {
    name: 'DeFi Platforms',
    description: 'Seamlessly integrate swap widgets and earn through affiliate fees.',
  },
  {
    name: 'Wallet Developers',
    description: 'Enable direct in-app token swaps with our SDK.',
  },
  {
    name: 'Market Makers',
    description: 'Participate in volume incentives and liquidity pools.',
  },
  {
    name: 'Payment Gateways',
    description: 'Expand fiat-to-crypto options via Transak partnerships.',
  },
  {
    name: 'Analytics Firms',
    description: 'Access on-chain transparency, audit trails, and reporting.',
  },
];

const faqs = [
  {
    question: 'What is this DApp?',
    answer: 'Cryptowisselen is a non-custodial decentralized exchange aggregator that allows you to swap tokens across multiple blockchains with the best rates, powered by 1inch API.',
  },
  {
    question: 'Is it safe to use?',
    answer: 'Yes! We never hold your funds. All swaps happen directly from your wallet through smart contracts. Your private keys remain with you at all times.',
  },
  {
    question: 'Which wallets can I connect?',
    answer: 'You can connect MetaMask, WalletConnect-compatible wallets, Trust Wallet, Coinbase Wallet, and many other popular crypto wallets.',
  },
  {
    question: 'What blockchains are available?',
    answer: 'Currently we support Ethereum, BNB Chain (BSC), and Polygon. More chains will be added based on user demand.',
  },
  {
    question: 'How do I earn or pay fees?',
    answer: 'A small transparent fee (typically 0.3%) is applied to swaps and sent directly to the platform wallet on-chain. You can see the exact fee before confirming any transaction.',
  },
  {
    question: 'Can I buy crypto if I don\'t have any?',
    answer: 'Yes! We integrate with Transak to let you purchase crypto using iDEAL, credit cards, and other local payment methods directly to your wallet.',
  },
  {
    question: 'Is it audited?',
    answer: 'We use battle-tested smart contracts from 1inch and follow security best practices. Regular security reviews are conducted to ensure platform safety.',
  },
  {
    question: 'Who can use this DApp?',
    answer: 'Anyone with a crypto wallet can use our platform. We support users globally, though some fiat on-ramp features may vary by region.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="font-medium text-[#111111]">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
}

function AboutContent() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#111111] mb-4">
                  Crosschain Swaps with One-Click Secure Trading
                </h1>
                <p className="text-lg text-gray-600 mb-4">
                  Built for Lightning-Fast, Gas-Optimized Crypto Swaps
                </p>
                <p className="text-gray-500 mb-6">
                  Experience seamless token swaps across Ethereum, BNB Chain, and Polygon — powered by 1inch API. Unlock best exchange rates, instant execution, and total wallet control in a single DApp.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="/" className="px-6 py-3 bg-white border border-gray-200 rounded-full text-[#111111] font-medium hover:bg-gray-50 transition-colors text-center">
                    Explore the DApp
                  </a>
                  <a href="/" className="px-6 py-3 bg-[#0051FF] text-white rounded-full font-medium hover:bg-[#0041CC] transition-colors text-center">
                    Start Swapping Now
                  </a>
                </div>
              </div>
              <div className="bg-[#F7F7F7] rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Tokens</span>
                    <span className="font-medium">+</span>
                  </div>
                  {[
                    { name: 'Ethereum', symbol: 'ETH', balance: '--' },
                    { name: 'USDC', symbol: 'USDC', balance: '--' },
                    { name: 'DAI', symbol: 'DAI', balance: '--' },
                    { name: 'USDT', symbol: 'USDT', balance: '--' },
                  ].map((token) => (
                    <div key={token.symbol} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                        <span className="font-medium">{token.name}</span>
                      </div>
                      <span className="text-gray-500">{token.balance}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-3 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
                  Swap tokens here...
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About The Protocol */}
        <section className="py-12 md:py-20 px-4 bg-[#F7F7F7]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                About The Protocol
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our mission is to simplify DeFi for everyone by offering transparent, fast, and cost-efficient token swaps that let users trade directly from their own wallets with zero custody risk.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-6">
                  <div className="w-12 h-12 bg-[#0051FF]/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-[#0051FF]" />
                  </div>
                  <h3 className="font-semibold text-[#111111] mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                Statics
              </h2>
              <p className="text-gray-600">
                We believe financial freedom starts with transparency and simplicity.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: '50K+', label: 'Swaps Executed' },
                { value: '3', label: 'Supported Blockchains' },
                { value: '20+', label: 'Trusted Integrations' },
                { value: '$10M+', label: 'Total Swap Volume' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-[#0051FF] mb-2">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Swap Engine */}
        <section className="py-12 md:py-20 px-4 bg-[#F7F7F7]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                Swap Engine: Best Rates & Instant Execution
              </h2>
              <p className="text-gray-600">
                Revolutionizing on-chain swaps with optimal routing and gas efficiency.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#0051FF]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Zap className="w-8 h-8 text-[#0051FF]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#111111] mb-2">
                    Elevate Your Swaps with Smart Routing
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Our system fetches the best rates from 1inch API and executes directly through decentralized pools. Multi-chain support means you can swap on Ethereum, Polygon, or BNB Chain with a unified interface.
                  </p>
                  <p className="text-gray-600 mb-4">
                    By leveraging DeFi protocols, our swap engine finds the most efficient path between tokens, auto-deducts the platform fee, and transfers it instantly to the admin wallet — all on-chain, on-chain.
                  </p>
                  <a href="/" className="inline-flex items-center px-6 py-3 bg-[#0051FF] text-white rounded-full font-medium hover:bg-[#0041CC] transition-colors">
                    Learn More
                  </a>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: 'Smart Fee Deduction', description: 'Automatically sends a small % to admin wallet.' },
                { icon: Cog, title: 'Gas Optimization', description: 'Adjust gas speed for faster or cheaper execution.' },
                { icon: RefreshCw, title: 'Real-Time Feedback', description: 'Live status updates: Pending, Success, Completed.' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-[#0051FF]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-[#0051FF]" />
                  </div>
                  <h4 className="font-semibold text-[#111111] mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ecosystem Integrations */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                Ecosystem Integrations
              </h2>
              <p className="text-gray-600">
                We collaborate with top-tier DeFi platforms to power seamless, secure, and accessible swaps for everyone.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-[#0051FF] transition-colors">
                  <div className="text-3xl mb-4">{integration.icon}</div>
                  <h3 className="font-semibold text-[#111111] mb-2">{integration.name}</h3>
                  <p className="text-sm text-gray-600">{integration.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Institutional Partners */}
        <section className="py-12 md:py-20 px-4 bg-[#F7F7F7]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                Our Institutional Partners
              </h2>
              <p className="text-gray-600">
                We work with innovators, liquidity providers, and ecosystem partners to deliver next-gen decentralized trading experiences.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {partners.map((partner, index) => (
                <div key={index} className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-[#111111] mb-2">{partner.name}</h3>
                  <p className="text-sm text-gray-600">{partner.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
                FAQ
              </h2>
              <p className="text-gray-600">
                Find quick answers to the most common questions about Wlako, our features, and how everything works.
              </p>
            </div>

            <div className="border-t border-gray-200">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-20 px-4 bg-[#F7F7F7]">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4">
              Let&apos;s Build Together
            </h2>
            <p className="text-gray-600 mb-8">
              Have ideas for integrations, partnerships, or white-label solutions? Let&apos;s connect and explore opportunities to grow decentralized trading together.
            </p>
            <a href="/contact" className="inline-flex items-center px-8 py-3 bg-[#0051FF] text-white rounded-full font-medium hover:bg-[#0041CC] transition-colors">
              Contact Us
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals */}
      <ConnectWalletModal />
    </div>
  );
}

export default function AboutPage() {
  return (
    <AppProvider>
      <AboutContent />
    </AppProvider>
  );
}
