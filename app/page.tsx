"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BenefitsSection } from "../components/BenefitsSection";
import { SmarterToolsSection } from "../components/SmarterToolsSection";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { FaqSection } from "../components/FaqSection";
import { FooterSection } from "../components/FooterSection";
import Header from "../components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-sans">
      {/* Background Blur Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Ambient background elements */}
        {/* Blurred background elements */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gray-200/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gray-200/30 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-orange-100/40 rounded-full blur-[80px]"></div>
        <div className="absolute top-[40%] left-[10%] w-[400px] h-[400px] bg-orange-100/40 rounded-full blur-[80px]"></div>
      </div>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center pt-[180px] pb-20 w-full">
        <div className="max-w-[800px] w-full flex flex-col items-center text-center px-4 md:px-6 lg:px-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/60 border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-md mb-8">
            <div className="flex items-center justify-center w-6 h-6 bg-[#FFF2ED] rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-[#F05A28]">
                <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-medium text-[#666] pr-2">Join the 1% Hustle: From 0 Replies to 10 LPA+</span>
            </div>
          </div>

          {/* Headline Container with localized relative glow */}
          <div className="relative">
            {/* Localized orange glow centered exactly behind the title */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-[#F05A28]/25 rounded-full blur-[100px] pointer-events-none -z-10"></div>
            
            <h1 className="text-[43px] md:text-[55px] lg:text-[63px] leading-[1.05] font-medium text-[#18181b] tracking-[-0.03em] mb-6 relative z-10">
              Stop Applying.<br />
              Start Commanding.
            </h1>
          </div>

          {/* Subheadline */}
          <p className="text-[15px] md:text-[16px] leading-relaxed text-[#5e5e60] max-w-[780px] mb-10 font-normal">
            Turn your career hunt into a high-leverage numbers game with an AI Agent trained to audit your code and extract direct founder paths. Navigate the 17,000+ opportunities in the market with the boldness of a 10 LPA Founding Engineer.
          </p>

          {/* CTA Button */}
          <Link href="/request-demo" className="flex items-center gap-2 px-8 py-4 bg-[#F05A28] hover:bg-[#E04A18] text-white rounded-full text-[17px] font-semibold transition-all shadow-[0_8px_20px_rgba(240,90,40,0.25)] hover:shadow-[0_10px_25px_rgba(240,90,40,0.35)] hover:-translate-y-0.5">
            Launch My Sequence →
          </Link>

          {/* Reviews Pill */}
          <div className="mt-16 flex flex-col md:flex-row items-center gap-4 md:gap-3 px-6 py-5 md:px-4 md:py-2.5 rounded-[24px] md:rounded-full border border-gray-200 bg-white/60 shadow-sm backdrop-blur-sm">
            
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=b6e3f4" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="w-7 h-7 rounded-full border-2 border-white bg-green-100 flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Aneka&backgroundColor=c0aede" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="w-7 h-7 rounded-full border-2 border-white bg-yellow-100 flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=ffdfbf" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="hidden md:block w-px h-4 bg-gray-200"></div>

              <span className="text-[14px] font-semibold text-[#18181b] text-center">Joined by 500+ High-Signal Builders</span>
            </div>

            <div className="hidden md:block w-px h-4 bg-gray-200"></div>

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-[14px] font-semibold text-[#18181b]">5.0</span>
              <div className="flex gap-0.5 text-[#F59E0B]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[13px] text-gray-500 ml-1">The Founding Engineer Choice</span>
            </div>
          </div>

        </div>

        {/* Dashboard Preview Section */}
        <div className="hidden md:block w-full max-w-[1200px] mt-24 mb-10 mx-auto relative z-20 px-4 md:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden">
            {/* Minimalist Dashboard Header (macOS style) */}
            <div className="h-10 border-b border-gray-100 bg-[#FAFAFA] flex items-center px-4 gap-2">
               <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
               <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
               <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
            </div>
            
            <div className="flex flex-col lg:flex-row bg-white h-auto rounded-b-2xl overflow-hidden relative">
              
              {/* Mobile App Header / Tabs */}
              <div className="flex lg:hidden border-b border-gray-100 bg-white items-center shrink-0">
                <div className="pl-4 pr-3 py-3 flex items-center justify-center border-r border-gray-100">
                  <svg className="w-5 h-5 text-[#F05A28]" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <div className="flex flex-1 overflow-x-auto gap-2 px-3 py-2 items-center" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  <div className="shrink-0 flex items-center px-3 py-1.5 text-white bg-[#1a1a1a] rounded-lg text-xs font-bold shadow-sm">
                    <svg className="w-3.5 h-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    Target-Lock Protocol
                  </div>
                  <div className="shrink-0 flex items-center px-3 py-1.5 text-gray-500 rounded-lg text-xs font-medium">
                    Dashboard
                  </div>
                  <div className="shrink-0 flex items-center px-3 py-1.5 text-gray-500 rounded-lg text-xs font-medium">
                    Vibe-Code Auditor
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="w-[240px] border-r border-gray-100 p-6 hidden lg:flex flex-col shrink-0">
                <div className="flex items-center gap-2 text-xl font-bold text-[#1a1a1a] mb-8">
                  <svg className="w-5 h-5 text-[#F05A28]" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  GetHireFR
                </div>
                
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Features</div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                    Dashboard
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2.5 text-white bg-[#1a1a1a] rounded-lg shadow-sm cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    Target-Lock Protocol
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                    Vibe-Code Auditor
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    Offline Blitz Maps
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    Direct Intelligence
                  </div>
                </div>
              </div>
              
              {/* Main Content Area */}
              <div className="flex-1 p-5 md:p-8 bg-[#FAFAFA]">
                {/* Dashboard Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[#1a1a1a]">Good Morning, Hacker</h2>
                    <p className="text-sm text-gray-500 mt-1">Don&apos;t just apply. Command Intelligence.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-sm font-medium rounded-lg text-gray-700 shadow-sm hover:bg-gray-50">
                      Sync GitHub
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-[#F05A28] text-sm font-medium rounded-lg text-white shadow-sm hover:bg-[#E04A18]">
                      Launch Sequence
                    </button>
                  </div>
                </div>

                {/* The "Why This Works" Context */}
                <div className="bg-[#FFF5F2] border border-[#f35118]/20 rounded-xl p-4 mb-8">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#F05A28] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-[14px] text-[#A63A1D] font-medium leading-relaxed">
                      There are 17,000+ startups and thousands of tech offices in Bangalore alone. If you have the boldness to target 100, the AI to shortlist 10, and the logic to close 3, you aren&apos;t just looking for a job—you&apos;re choosing your future.
                    </p>
                  </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                       <svg className="w-4 h-4 text-[#F05A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                       Signal Score
                    </div>
                    <div className="text-3xl font-bold text-[#1a1a1a] mb-1">92%</div>
                    <div className="text-sm text-green-500 font-medium">Projects are now industry-standard</div>
                  </div>
                  
                  <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                      <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      Direct Outreach
                    </div>
                    <div className="text-3xl font-bold flex items-baseline gap-1 text-[#1a1a1a] mb-1">48 <span className="text-[17px] font-semibold text-gray-500">Founders</span></div>
                    <div className="text-sm text-green-500 font-medium">Shows the &quot;Boldness&quot; in action</div>
                  </div>
                  
                  <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                      <svg className="w-4 h-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      Active Targets
                    </div>
                    <div className="text-3xl font-bold flex items-baseline gap-1 text-[#1a1a1a] mb-1">7 <span className="text-[17px] font-semibold text-gray-500">Shortlists</span></div>
                    <div className="text-sm text-green-500 font-medium">Proves that the funnel is working</div>
                  </div>
                </div>

                {/* Main Graph Area Restored for Desktop Profile */}
                <div className="hidden lg:block p-6 bg-white rounded-xl border border-gray-100 shadow-sm mb-6">
                  <div className="flex justify-between items-center mb-6">
                    <div className="text-lg font-bold text-[#1a1a1a]">Direct Outreach Status</div>
                    <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none">
                      <option>Last 30 Days</option>
                    </select>
                  </div>
                  
                  {/* Mock Chart */}
                  <div className="h-32 lg:h-48 w-full flex items-end gap-3 px-2">
                    {[35, 45, 25, 60, 40, 75, 55, 80, 50, 65, 90, 85].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                        <div 
                           className="w-full bg-[#FFEBE1] rounded-t-sm group-hover:bg-[#F05A28] transition-colors relative" 
                           style={{ height: `${h}%` }}
                        >
                           <div className="absolute bottom-0 w-full bg-[#F05A28] rounded-t-sm" style={{height: `${h * 0.4}%`}}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between mt-4 text-xs text-gray-400 px-2 font-medium">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── LOGOS MARQUEE FOLD ── */}
        <section className="w-full py-16 relative z-10">
          <p className="text-center text-sm font-medium text-gray-400 mb-8 tracking-wide">
            Trusted by <span className="text-gray-600 font-semibold">10,000+</span> job-seekers, founders &amp; institutes.
          </p>

          {/* Scrolling strip */}
          <div className="relative overflow-hidden">
            {/* Left + right fade masks */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-linear-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-linear-to-l from-white to-transparent z-10" />

            <div className="flex logos-marquee gap-16 w-max">
              {[
                { name: "KodNest", icon: "🎓" },
                { name: "LUMITRIX", icon: "⬡" },
                { name: "Bioplex", icon: "◑" },
                { name: "Nexiflow", icon: "✦" },
                { name: "Vortexia", icon: "✺" },
                { name: "Zenithia", icon: "⊙" },
                { name: "Stackra", icon: "▣" },
                { name: "Orbitly", icon: "◎" },
                /* duplicate for seamless loop */
                { name: "KodNest", icon: "🎓" },
                { name: "LUMITRIX", icon: "⬡" },
                { name: "Bioplex", icon: "◑" },
                { name: "Nexiflow", icon: "✦" },
                { name: "Vortexia", icon: "✺" },
                { name: "Zenithia", icon: "⊙" },
                { name: "Stackra", icon: "▣" },
                { name: "Orbitly", icon: "◎" },
              ].map((logo, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-[15px] font-semibold text-gray-400 hover:text-gray-700 transition-colors whitespace-nowrap select-none cursor-default"
                >
                  <span className="text-[18px]">{logo.icon}</span>
                  {logo.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT COMPANY – SCROLL REVEAL FOLD ── */}
        <AboutSection />

        {/* ── BENEFITS SECTION ── */}
        <BenefitsSection />

        {/* ── SMARTER TOOLS SECTION ── */}
        <div id="features" className="w-full">
          <SmarterToolsSection />
        </div>

        {/* ── HOW IT WORKS SECTION ── */}
        <div id="how-it-works" className="w-full">
          <HowItWorksSection />
        </div>

        {/* ── TESTIMONIALS SECTION ── */}
        <div id="reviews" className="w-full">
          <TestimonialsSection />
        </div>

        {/* ── FAQ SECTION ── */}
        <div id="faq" className="w-full">
          <FaqSection />
        </div>

      </main>

      {/* ── FOOTER SECTION ── */}
      <FooterSection />
    </div>
  );
}

function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      // progress 0→1 as the section travels from the bottom of the viewport to 20% from the top
      const raw = (windowH - rect.top) / (windowH * 0.8);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = [
    "We're", "an", "AI-driven", "Career", "War-Room", "Agent", "—",
    "built", "to", "eliminate", "job-search", "friction", "for", "real."
  ];

  const tags = [
    { label: "Vibe-Coding", style: "bg-[#18181b] text-white rotate-[8deg] -translate-x-2 mt-2" },
    { label: "Target-Lock", style: "bg-[#FFF5F2] text-[#F05A28] border border-[#f35118]/20 -rotate-[8deg] translate-x-6 mt-6" },
    { label: "10 LPA Signal Audit", style: "bg-[#F05A28] text-white rotate-[10deg] -translate-x-4 mt-6 shadow-md shadow-orange-500/20" },
    { label: "Direct-Path Intelligence", style: "bg-white text-[#18181b] border border-gray-200 -rotate-[14deg] -translate-x-28 mt-16 shadow-sm" },
    { label: "Offline Blitz Maps", style: "bg-gray-100 text-gray-600 border border-gray-200 rotate-[12deg] -translate-x-8 mt-2" },
    { label: "Founding-Level Logic", style: "bg-[#18181b] text-white -rotate-[10deg] translate-x-12 -mt-6" },
  ];

  return (
    <section ref={containerRef} className="w-full max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 py-24 relative z-10">
      {/* Label */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-medium text-gray-600 mb-10">
        <span className="text-[#F05A28]">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </span>
        Our Mission
      </div>

      <div className="flex gap-12 items-start">
        {/* Scroll-reveal text */}
        <div className="flex-1">
          <p className="text-[28px] md:text-[34px] leading-[1.15] font-semibold tracking-tight flex flex-wrap gap-x-2 gap-y-0 mb-6">
            {words.map((word, i) => {
              // multiply by 0.9 to ensure the final threshold is safely below 1.0
              const threshold = (i / words.length) * 0.9;
              const revealed = progress >= threshold;
              return (
                <span
                  key={i}
                  style={{
                    color: revealed ? "#18181b" : "#d1d5db",
                    transition: "color 0.35s ease",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>
          
          <p className="text-[17px] md:text-[19px] text-[#5e5e60] font-normal leading-relaxed max-w-[85%]">
            We move students from Education to Execution, taking you from 0 replies to a 10 LPA Founding Engineer role. Don&apos;t just apply. Command Intelligence. Get Hired For Real.
          </p>

          {/* Stats row */}
          <div className="flex gap-12 mt-14">
            {[
              { value: "17k+", label: "Startups in HSR Layout" },
              { value: "100%", label: "Direct-Path Extraction" },
              { value: "30d", label: "Placement Guarantee" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-normal text-[#18181b]">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating tags column */}
        <div className="hidden md:flex flex-col items-center gap-2 pt-4 w-72 shrink-0 relative">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className={`px-5 py-2.5 rounded-full text-[15px] font-semibold whitespace-nowrap ${tag.style}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

