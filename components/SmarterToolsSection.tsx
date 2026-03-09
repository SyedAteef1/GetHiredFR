import React from "react";

export function SmarterToolsSection() {
  return (
    <section className="w-full relative py-20 bg-[#FCFBFA]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-6 font-sans">
            <span className="text-[#F05A28]">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" />
              </svg>
            </span>
            Features
          </div>
          
          <h2 className="text-[38px] md:text-[46px] leading-[1.1] font-normal text-[#18181b] tracking-[-0.03em] mb-4">
            Smarter Tools for Faster Hires
          </h2>
          
          <p className="text-[15px] md:text-[17px] text-gray-500 max-w-[650px] font-medium leading-[1.6]">
            Pre-built logic and smart AI tools that help builders create standout portfolios and direct-reach funnels faster, cleaner, and hassle-free.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Left Card: AI-Assisted Box (Spans 3 cols) */}
          <div className="lg:col-span-3 bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col">
            
            {/* Mockup Area */}
            <div className="w-full bg-[#FAFAFC] rounded-[24px] border border-gray-100/60 p-6 md:p-8 mb-10 flex flex-col justify-center items-center min-h-[300px] relative overflow-hidden">
               {/* Decorative background lines/grid if you want, or just clean */}
               
               {/* Prompt Box Mockup */}
               <div className="w-full max-w-lg bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden relative z-10">
                 <div className="p-5 flex items-center border-l-2 border-[#18181b] mx-5 mt-5 h-8">
                   <span className="text-[15px] text-gray-400 font-medium">Generate a high-signal founder DM...</span>
                 </div>
                 
                 <div className="p-4 md:p-5 flex items-center justify-between mt-6">
                   <div className="flex gap-3 items-center">
                     <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200 text-[13px] font-semibold text-gray-600">
                       <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                       </svg>
                       Image
                     </button>
                     
                     {/* Color pickers */}
                     <div className="hidden sm:flex items-center gap-1.5 bg-gray-50 rounded-full border border-gray-200 px-2 py-1.5">
                       <div className="w-5 h-5 rounded-full bg-[#F05A28]"></div>
                       <div className="w-5 h-5 rounded-full bg-[#18181b]"></div>
                       <div className="w-5 h-5 rounded-full bg-[#FBBF24]"></div>
                       <div className="w-5 h-5 rounded-full bg-white border border-gray-200"></div>
                       <svg className="w-3.5 h-3.5 text-gray-400 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                       </svg>
                     </div>
                   </div>
                   
                   <button className="flex items-center gap-1.5 px-4 py-2 bg-[#F05A28] text-white rounded-full text-[13px] font-bold shadow-sm">
                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.8h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                     </svg>
                     Generate
                   </button>
                 </div>
               </div>
            </div>

            {/* Bottom Content Area */}
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-5">
                {["AI Components", "High-Signal Logic", "Vibe-Code", "Direct-Outreach"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-500 border border-gray-200 rounded-full text-[11px] font-bold tracking-wide uppercase">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-[22px] font-semibold text-[#18181b] mb-3">
                AI-Assisted Career Builder
              </h3>
              <p className="text-[15px] text-gray-500 font-medium leading-[1.6] max-w-md">
                Generate complete, high-signal project descriptions and outreach scripts in seconds. Our AI handles the architectural suggestions and professional DMs—no more staring at a blank screen.
              </p>
            </div>
          </div>

          {/* Right Card: Portfolio Layouts (Spans 2 cols) */}
          <div className="lg:col-span-2 bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col">
            
            {/* Mockup Area */}
            <div className="w-full bg-[#FAFAFC] rounded-[24px] border border-gray-100/60 p-5 mb-10 min-h-[300px] flex flex-col relative overflow-hidden">
               {/* Browser Window Mockup */}
               <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
                 {/* Top Bar */}
                 <div className="px-4 py-3 flex items-center justify-between border-b border-gray-50/80">
                   <div className="flex gap-1.5">
                     <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                   </div>
                   <div className="w-16 h-2 rounded-full bg-gray-100"></div>
                 </div>
                 {/* Inner Content Area */}
                 <div className="p-3 flex-1 flex flex-col gap-3">
                   <div className="flex gap-3 h-20">
                     <div className="bg-gray-50 rounded-lg flex-1"></div>
                     <div className="bg-gray-50 rounded-lg flex-1"></div>
                   </div>
                   <div className="flex gap-3 flex-1">
                     <div className="bg-gray-50 rounded-lg w-1/3"></div>
                     <div className="bg-gray-50 rounded-lg flex-1"></div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Bottom Content Area */}
            <div className="mt-auto">
              <h3 className="text-[22px] font-semibold text-[#18181b] mb-3">
                Pre-Built High-Signal Portfolios
              </h3>
              <p className="text-[15px] text-gray-500 font-medium leading-[1.6]">
                Choose from expertly designed case studies and production-ready project templates. Specifically engineered to showcase your &quot;Founding Engineer&quot; caliber to decision-makers instantly.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Sequence of 3 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          
          {/* Card 1: Clean, Modular Design System */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col">
             {/* Mockup */}
             <div className="w-full bg-[#FAFAFC] rounded-[24px] border border-gray-100/60 p-5 mb-10 min-h-[220px] flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-11/12 bg-white rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-gray-100 flex-1 flex flex-col overflow-hidden relative z-10 p-3 pt-4">
                  <div className="flex gap-1.5 mb-5 px-1">
                     <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                     <div className="w-24 h-2.5 rounded-full bg-gray-100 ml-4"></div>
                     <div className="w-6 h-2.5 rounded-full bg-gray-100 ml-auto"></div>
                  </div>
                  <div className="flex flex-col gap-3.5 flex-1 px-1">
                     {[
                       { c1: true, c2: false },
                       { c1: true, c2: true },
                       { c1: false, c2: false },
                       { c1: true, c2: false }
                     ].map((row, i) => (
                       <div key={i} className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="w-5 h-5 rounded-full bg-[#F3F4F6]"></div>
                           <div className="w-20 h-2.5 rounded-full bg-[#F3F4F6]"></div>
                         </div>
                         <div className="flex items-center gap-4">
                           <div className={`w-3.5 h-3.5 rounded-[3px] flex items-center justify-center ${row.c1 ? 'bg-[#F05A28]' : 'border-[1.5px] border-gray-200 bg-white'}`}>
                             {row.c1 && <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>}
                           </div>
                           <div className={`w-3.5 h-3.5 rounded-[3px] flex items-center justify-center ${row.c2 ? 'bg-[#F05A28]' : 'border-[1.5px] border-gray-200 bg-white'}`}>
                             {row.c2 && <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>}
                           </div>
                         </div>
                       </div>
                     ))}
                  </div>
                </div>
             </div>
             {/* Content */}
             <div className="mt-auto">
               <h3 className="text-[20px] font-semibold text-[#18181b] mb-3">High-Signal Project Architecture</h3>
               <p className="text-[14px] text-gray-500 font-medium leading-[1.6]">Every project suggested is built to be scalable, clean, and production-ready. We ensure your portfolio reflects the structural standards of a Tier-1 engineering team.</p>
             </div>
          </div>

          {/* Card 2: Conversion Driven Sections */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col">
            <div className="w-full bg-[#FAFAFC] rounded-[24px] border border-gray-100/60 p-6 mb-10 min-h-[220px] flex justify-center items-center relative overflow-hidden">
                 <div className="absolute top-5 bg-white shadow-sm border border-gray-100 rounded-full px-3 py-1.5 flex items-center gap-1.5 z-10 transition-transform hover:-translate-y-0.5">
                   <div className="bg-black text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">+</div>
                   <span className="text-[11px] font-bold text-gray-600">60% Conversion</span>
                 </div>
                 <div className="relative w-full h-full mt-6 flex items-center justify-center">
                    {/* SVG Nodes Lines */}
                    <svg className="absolute w-full h-full z-0" style={{strokeDasharray: "4 4"}}>
                       <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="#E5E7EB" strokeWidth="2" />
                       <line x1="80%" y1="30%" x2="50%" y2="50%" stroke="#E5E7EB" strokeWidth="2" />
                       <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="#E5E7EB" strokeWidth="2" />
                       <line x1="80%" y1="80%" x2="50%" y2="50%" stroke="#E5E7EB" strokeWidth="2" />
                       <line x1="30%" y1="65%" x2="50%" y2="50%" stroke="#E5E7EB" strokeWidth="2" />
                    </svg>
                    {/* Central square bolt */}
                    <div className="w-10 h-10 rounded-xl bg-[#F05A28] flex items-center justify-center relative z-10 shadow-lg shadow-orange-500/20">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" /></svg>
                    </div>
                    {/* Orange dots */}
                    <div className="absolute top-[30%] left-[20%] w-2.5 h-2.5 rounded-full bg-[#F05A28] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_4px_rgba(240,90,40,0.15)]"></div>
                    <div className="absolute top-[30%] right-[20%] w-2.5 h-2.5 rounded-full bg-[#F05A28] translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_4px_rgba(240,90,40,0.15)]"></div>
                    <div className="absolute bottom-[20%] left-[20%] w-2.5 h-2.5 rounded-full bg-[#F05A28] -translate-x-1/2 translate-y-1/2 shadow-[0_0_0_4px_rgba(240,90,40,0.15)]"></div>
                    <div className="absolute bottom-[20%] right-[20%] w-2.5 h-2.5 rounded-full bg-[#F05A28] translate-x-1/2 translate-y-1/2 shadow-[0_0_0_4px_rgba(240,90,40,0.15)]"></div>
                    <div className="absolute top-[65%] left-[30%] w-2 h-2 rounded-full bg-[#F05A28] -translate-x-1/2 -translate-y-1/2"></div>
                 </div>
            </div>
            <div className="mt-auto">
               <h3 className="text-[20px] font-semibold text-[#18181b] mb-3">Direct Founder-Lock Funnels</h3>
               <p className="text-[14px] text-gray-500 font-medium leading-[1.6]">From high-leverage DMs to persuasive technical case studies, our AI optimizes every interaction to turn a cold outreach into an interview.</p>
            </div>
          </div>

          {/* Card 3: Fast Launch site */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col">
             <div className="w-full bg-[#FAFAFC] rounded-[24px] border border-gray-100/60 p-6 mb-10 min-h-[220px] flex justify-center items-center relative overflow-hidden">
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-[200px] p-5 flex flex-col gap-5 relative opacity-90 backdrop-blur-sm z-10 ml-4">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                        <div className="w-3.5 h-[3px] bg-gray-400 rounded-full"></div>
                      </div>
                      <div className="flex flex-col gap-1.5 flex-1">
                        <div className="w-full h-2 rounded-full bg-[#F3F4F6]"></div>
                        <div className="w-3/4 h-2 rounded-full bg-[#F3F4F6]"></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#F3F4F6] flex items-center justify-center"></div>
                      <div className="w-full h-2 rounded-full bg-[#F3F4F6]"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>
                      </div>
                      <div className="w-2/3 h-2 rounded-full bg-[#F3F4F6]"></div>
                    </div>
                    
                    {/* Floating Orange Check Overlay */}
                    <div className="absolute top-1/2 -left-6 -translate-y-1/2 flex items-center justify-center z-20 hover:scale-110 transition-transform">
                       <div className="w-12 h-12 bg-white/70 backdrop-blur-md rounded-full absolute"></div>
                       <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center shadow-md relative z-10 border-4 border-white/50">
                         <div className="w-7 h-7 bg-[#F05A28] rounded-full flex items-center justify-center shadow-lg">
                           <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                         </div>
                       </div>
                    </div>
                 </div>
             </div>
             <div className="mt-auto">
               <h3 className="text-[20px] font-semibold text-[#18181b] mb-3">Instant Deployment & Proof</h3>
               <p className="text-[14px] text-gray-500 font-medium leading-[1.6]">Forget local development hell. Our system ensures your builds are live and ready to be demoed to decision-makers the moment you walk into the office.</p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
