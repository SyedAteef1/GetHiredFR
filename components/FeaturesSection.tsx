import React from "react";

export function FeaturesSection() {
  return (
    <section className="w-full relative py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-6 font-sans">
            <span className="text-[#F05A28]">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span> 
            Features
          </div>
          
          <h2 className="text-[38px] md:text-[46px] leading-[1.1] font-normal text-[#18181b] tracking-[-0.03em] mb-4">
            AI-driven features
          </h2>
          
          <p className="text-[15px] md:text-[17px] text-gray-500 max-w-xl font-medium leading-[1.6]">
            AI-driven features crafted to launch faster, and help you grow without slowing down.
          </p>
        </div>

        {/* Feature Card Layout */}
        <div className="bg-[#EEF2F6] rounded-[32px] p-8 md:p-14 border border-transparent flex flex-col md:flex-row items-center gap-12">
          
          {/* Mockup (Left Side) */}
          <div className="w-full md:w-1/2 bg-[#F8FAFC] rounded-3xl shadow-sm border border-gray-200 p-6 sm:p-8 flex flex-col gap-4 relative overflow-hidden h-[340px]">
            {/* Window bar */}
            <div className="flex gap-1.5 mb-2">
               <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
            </div>
            
            {/* Fake Content Area */}
            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-full bg-gray-200"></div>
               <div className="flex-1 flex flex-col gap-2">
                 <div className="h-2.5 w-1/3 bg-gray-300 rounded-full"></div>
                 <div className="h-2 w-1/4 bg-gray-200 rounded-full"></div>
               </div>
            </div>
            
            <div className="mt-4 w-full flex-1 bg-gray-100 rounded-xl relative border border-gray-200 overflow-hidden">
               {/* Cursor mockup */}
               <div className="absolute top-1/2 right-[20%] translate-x-4 -translate-y-4">
                 <div className="relative">
                   <svg className="w-6 h-6 text-[#F05A28] drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M7 2l12 11.2h-5.8l3.3 7.3-2.2.9-3.2-7.4-4.4 4.7z"/>
                   </svg>
                   <div className="absolute top-full left-4 mt-1 bg-white border border-gray-200 shadow-sm rounded-full w-6 h-6 overflow-hidden flex items-center justify-center">
                      <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=E2E8F0" alt="Avatar" className="w-full h-full object-cover" />
                   </div>
                 </div>
               </div>
            </div>
            
            {/* Lower fake bar */}
            <div className="mt-4 flex items-center gap-3 border border-gray-200 bg-white rounded-xl p-3 shadow-xs">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-gray-400 font-medium">Set-up your website</span>
            </div>
          </div>
          
          {/* Content (Right Side) */}
          <div className="w-full md:w-1/2 flex flex-col items-start text-left">
            <div className="flex items-center gap-2 text-[#F05A28] font-semibold text-sm mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 7l8-4 8 4-8 4-8-4zm0 5l8 4 8-4M4 17l8 4 8-4" />
              </svg>
              Setup
            </div>
            <h3 className="text-[32px] md:text-[38px] leading-[1.15] font-normal text-[#18181b] tracking-[-0.02em] mb-4">
              Instant site setup,<br />powered by AI
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-500 font-normal leading-[1.6] mb-8 max-w-md">
              Launch a beautiful, high-converting site in minutes using smart layout and copy tools built specifically for SaaS founders.
            </p>
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-[#18181b] rounded-full text-[14px] font-bold transition-all shadow-sm hover:shadow-md border border-gray-100 hover:-translate-y-0.5">
              Learn More
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
