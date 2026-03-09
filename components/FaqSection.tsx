"use client";

import React, { useState } from "react";
import Link from "next/link";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "Do I need to be an expert coder to use GetHireFR?",
      answer: "Not at all. Whether you're a beginner or a builder, our AI acts as your Senior Architect. It audits your existing code and suggests high-signal optimizations like Redis or Auth layers to bring your work up to a 10 LPA industry standard.",
    },
    {
      question: "Is this only for startup jobs in HSR Layout?",
      answer: 'No. While we leverage the massive density of 17,000+ startups in HSR, our "Direct-Path" logic works for any tech company—from agile product teams to global tech giants. If they have a founder or a CTO, we can find them.',
    },
    {
      question: 'How does the "Hired or Refunded" guarantee work?',
      answer: 'It\'s simple: we believe in the numbers game. If you follow our Vibe-Code, Direct-Path, and Offline Blitz protocols for 30 days without securing a single job offer, we provide a 100% full cashback. No questions asked.',
    },
    {
      question: "How fast can I see results?",
      answer: 'Most students see their first "shortlist" notification within 7 days of launching their first outreach sequence. The goal is to hit 100 targets as fast as possible to let the math of the "100-10-3" funnel work its magic.',
    },
    {
      question: 'What exactly is an "Offline Blitz"?',
      answer: "It is a tactical, GPS-routed map of tech hubs. We give you the exact building locations and the battle-tested scripts needed to walk in, bypass the receptionist, and get your live project demoed directly to a decision-maker.",
    },
    {
      question: "Can I use this for my existing personal projects?",
      answer: 'Yes. You can sync your GitHub in one click. Our AI will instantly scan your repositories and provide a "Signal Score" with step-by-step instructions on how to upgrade that project to a "Founding Engineer" level.',
    }
  ];

  return (
    <section className="w-full py-24 bg-[#FAFAFC] relative overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-[#FFEBE1]/60 rounded-full blur-[140px] pointer-events-none z-0"></div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Heading & CTA */}
          <div className="w-full lg:w-5/12 pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-8 font-sans">
              <span>🔴</span>
              FAQs
            </div>
            
            <h2 className="text-[40px] md:text-[50px] leading-[1.05] font-normal text-[#18181b] tracking-[-0.03em] mb-6">
              Frequently<br />Asked Questions
            </h2>
            
            <p className="text-[16px] text-gray-500 max-w-[400px] font-medium leading-[1.6] mb-10">
              From building your signal to closing the offer, here are the answers you need to start your blitz with confidence.
            </p>

            <Link href="/request-demo" className="flex items-center gap-2 w-max px-6 py-3.5 bg-[#F05A28] text-white rounded-full text-[15px] font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
              Get Started
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right Column: Accordions */}
          <div className="w-full lg:w-7/12 flex flex-col gap-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index}
                  className={`border border-gray-200 rounded-[16px] transition-all duration-300 bg-[#FBFBFB] overflow-hidden ${isOpen ? 'shadow-sm border-gray-200' : 'hover:border-gray-300'}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="text-[15.5px] font-semibold text-[#18181b] block pr-4">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-gray-400">
                      <svg 
                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gray-600' : ''}`} 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                  
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[200px] pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-[14.5px] text-gray-500 font-medium leading-[1.6]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
