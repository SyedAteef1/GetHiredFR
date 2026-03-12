import React from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export function FooterSection() {
  return (
    <footer className="w-full bg-[#FAFAFC] relative pt-12 pb-24 border-t border-gray-100">
      {/* Massive Orange CTA Banner - Full Width */}
      <div className="w-full bg-[#FAFAFC] relative px-4 md:px-8 lg:px-12 z-10">
        <div className="w-full mx-auto">
          <div className="w-full rounded-[40px] overflow-hidden mb-24 relative shadow-[0_8px_30px_rgba(240,90,40,0.15)] bg-[#F05A28]">
            {/* Decorative Gradient Background overlay */}
            <div className="absolute inset-0 z-0 bg-linear-to-br from-[#FF9D2E] via-[#F05A28] to-[#E8352A] opacity-90 blur-xl"></div>
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_80%,#FBBF24_0%,transparent_40%)] mix-blend-overlay"></div>
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_80%_20%,#FACC15_0%,transparent_50%)] mix-blend-overlay opacity-50"></div>
            
            {/* Noise overlay for that grainy look */}
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center py-12 md:py-16 px-4 sm:px-6 md:px-12">
              <h2 className="text-[28px] sm:text-[36px] md:text-[48px] leading-[1.15] md:leading-[1.1] font-normal text-white tracking-tight mb-5 md:mb-6 max-w-[800px] text-balance">
                Let AI handle the hustle. You just show up for the{"\u00A0"}offer.
              </h2>
              <p className="text-[15px] sm:text-[16px] md:text-[17px] text-white/90 font-medium leading-[1.6] max-w-[700px] mb-8 md:mb-10 text-balance">
                From extracting founder paths to auditing your signal, we automate the high-leverage tasks that stand between you and a 10 LPA+ role. Stop applying to the void and start your mission{"\u00A0"}today.
              </p>
              <Link href="/request-demo" className="flex items-center gap-2 px-8 py-4 bg-white text-[#18181b] rounded-full text-[15px] font-bold transition-transform shadow-lg hover:-translate-y-0.5">
                Launch My Blitz Sequence
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col items-start pr-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full border border-gray-200 bg-orange-100 flex items-center justify-center overflow-hidden">
                <img 
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50" 
                alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <span className={`text-xl font-medium text-[#18181b] tracking-tight ${poppins.className}`}>GetHireFR</span>
            </div>
            <p className="text-[14.5px] text-gray-500 font-medium leading-[1.6] mb-8 pr-4">
              The AI Career Agent designed to help high-signal builders audit their code, extract direct founder paths, and command 10 LPA+ offers effortlessly and fast.
            </p>
            <div className="flex items-center gap-4">
              {/* Social Icons Placeholder SVG list */}
              {[
                <path key="1" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
                <path key="2" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />,
                <path key="3" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />,
                <path key="4" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.11.03-1.84 1.18-5.2 3.45-.49.34-.93.5-1.33.49-.44-.01-1.28-.24-1.9-.45-.76-.25-1.36-.38-1.31-.8.02-.22.32-.45.9-.68 3.53-1.54 5.88-2.55 7.05-3.04 3.35-1.4 4.05-1.64 4.5-1.65.1 0 .32.02.46.13.11.08.14.19.15.27-.01.06 0 .15-.02.28z" />
              ].map((pathData, idx) => (
                <a key={idx} href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#F05A28] hover:border-[#F05A28] transition-colors shadow-sm">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    {pathData}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2 lg:col-span-2 flex flex-col items-start lg:pl-4">
            <h4 className="text-[17px] font-semibold text-[#18181b] mb-6">Company</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'The Hustle Protocol', 'Pricing', 'Success Stories', '10 LPA Hall of Fame'].map((link) => (
                <li key={link}>
                  <a href="#" className={`text-[14px] ${link === 'Home' ? 'font-bold text-[#18181b]' : 'font-medium text-gray-500 hover:text-[#F05A28]'} transition-colors`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-2 flex flex-col items-start lg:pl-2">
            <h4 className="text-[17px] font-semibold text-[#18181b] mb-6">Product</h4>
            <ul className="flex flex-col gap-4">
              {['Vibe-Code Auditor', 'Direct-Path Discovery', 'Offline Blitz Maps', 'Interview Shield', 'Hired or Refunded'].map(link => (
                <li key={link}>
                  <a href="#" className="text-[14px] font-medium text-gray-500 hover:text-[#F05A28] transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col items-start lg:pl-10">
            <h4 className="text-[17px] font-semibold text-[#18181b] mb-6">The Blitz Brief</h4>
            <p className="text-[14.5px] text-gray-500 font-medium leading-[1.6] mb-6">
              Get weekly high-signal project prompts, direct founder lead drops, and insights on commanding the market with AI.
            </p>
            
            <div className="w-full relative flex rounded-full bg-[#f3f3f5] p-1 border border-gray-200">
              <input 
                type="email" 
                placeholder="Your engineering email..." 
                className="w-full bg-transparent px-4 py-2 text-[14px] text-gray-700 outline-none placeholder-gray-400 font-medium"
              />
              <button className="shrink-0 flex items-center gap-1.5 px-5 py-2.5 bg-[#F05A28] text-white rounded-full text-[13px] font-bold shadow-sm transition-transform hover:-translate-y-0.5">
                Subscribe
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Horizontal Line, Copyright, Logo */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-gray-200 bg-orange-100 flex items-center justify-center overflow-hidden">
              <img 
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50" 
                alt="Avatar" className="w-full h-full object-cover" 
              />
            </div>
            <span className={`text-[17px] font-medium text-[#18181b] tracking-tight ${poppins.className}`}>GetHireFR</span>
          </div>
          <p className="text-[14.5px] text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} GetHireFR. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
