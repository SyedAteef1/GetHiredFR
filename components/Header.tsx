"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-[80px] z-100 bg-white border-b border-gray-200 shadow-sm transition-all duration-300">
      <div className="max-w-[1200px] mx-auto h-full px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className={`flex items-center gap-2.5 text-[22px] md:text-2xl font-normal text-[#1a1a1a] relative z-20 ${poppins.className}`}>
          {/* Desktop: Logo only, no text */}
          <img
            src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50"
            alt="GetHireFR"
            className="hidden md:block w-10 h-10 rounded-full"
          />
          {/* Mobile: Text only, no logo */}
          <span className="md:hidden">GetHireFR</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#4A4A4A]">
          <Link href="/" className="flex items-center gap-1 hover:text-black">
            Home
          </Link>
          <Link href="/#how-it-works" className="hover:text-black transition-colors">How it Works</Link>
          <Link href="/#features" className="hover:text-black transition-colors">Features</Link>
          <Link href="/#reviews" className="hover:text-black transition-colors">Reviews</Link>
          <Link href="/#faq" className="hover:text-black transition-colors">FAQ</Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/login" className="text-[15px] font-medium text-[#4A4A4A] hover:text-black transition-colors">
            Log in
          </Link>
          <Link href="/request-demo" className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full text-[15px] font-medium text-[#1a1a1a] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:bg-gray-50 transition-all">
            Get Started
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 border border-gray-200 rounded-full bg-white z-20 relative"
          aria-label="Toggle menu"
        >
          <span className={`bg-[#1a1a1a] block transition-all duration-300 ease-out h-[2px] w-4 rounded-sm ${isMobileMenuOpen ? 'rotate-45 translate-y-[3.5px]' : '-translate-y-1'}`}></span>
          <span className={`bg-[#1a1a1a] block transition-all duration-300 ease-out h-[2px] w-4 rounded-sm ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`bg-[#1a1a1a] block transition-all duration-300 ease-out h-[2px] w-4 rounded-sm ${isMobileMenuOpen ? '-rotate-45 -translate-y-[3.5px]' : 'translate-y-1'}`}></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`fixed inset-0 bg-white/95 backdrop-blur-md z-10 transition-all duration-500 ease-[0.22,1,0.36,1] md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div 
          className={`flex flex-col items-center justify-center w-full h-full gap-6 transition-transform duration-500 delay-75 ease-[0.22,1,0.36,1] ${isMobileMenuOpen ? 'translate-y-0' : 'translate-y-8'}`}
        >
          <Link href="/" className="text-xl font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="/#how-it-works" className="text-xl font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>How it Works</Link>
          <Link href="/#features" className="text-xl font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
          <Link href="/#reviews" className="text-xl font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
          <Link href="/#faq" className="text-xl font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>FAQ</Link>
          <div className="mt-4 flex flex-col items-center gap-4 w-full px-8">
            <Link href="/login" className="text-lg font-semibold text-[#1a1a1a] hover:text-[#F05A28] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Log in</Link>
            <Link href="/request-demo" className="w-full justify-center flex items-center gap-2 px-8 py-3 bg-[#F05A28] text-white rounded-full text-[16px] font-bold shadow-lg hover:shadow-xl transition-all" onClick={() => setIsMobileMenuOpen(false)}>
              Get Started
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
