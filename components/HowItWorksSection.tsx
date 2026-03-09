import React from "react";

export function HowItWorksSection() {
  const steps = [
    {
      title: "Upgrade Your Proof of Work",
      description: "Our AI audits your current builds and injects \"Founding-level\" logic. Turn generic projects into high-signal production code that grabs attention.",
      icon: (
        <svg className="w-12 h-12 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    {
      title: "Automate the Outreach",
      description: "Extract direct decision-maker paths and generate personalized reach-out scripts. No more HR gatekeepers—just direct conversations.",
      icon: (
        <svg className="w-12 h-12 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "Execute the Blitz",
      description: "Follow tactical offline routes and use our Interview Shield to turn conversations into multiple 10 LPA+ offers.",
      icon: (
        <svg className="w-12 h-12 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3.6 9h16.8M3.6 15h16.8" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3c-2.5 0-4.5 4-4.5 9s2 9 4.5 9 4.5-4 4.5-9-2-9-4.5-9z" />
        </svg>
      )
    }
  ];

  return (
    <section className="w-full py-24 bg-[#F8F9FA] relative">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-6 font-sans">
            <span className="text-[#F05A28]">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </span>
            The Process
          </div>
          
          <h2 className="text-[38px] md:text-[46px] leading-[1.1] font-normal text-[#18181b] tracking-[-0.03em] mb-4">
            How it Works
          </h2>
          
          <p className="text-[15px] md:text-[17px] text-gray-500 max-w-[650px] font-medium leading-[1.6]">
            A high-leverage 3-step sequence to bypass the traditional job-hunt grind and command the market.
          </p>
        </div>

        {/* Steps Journey Layout */}
        <div className="relative max-w-[900px] mx-auto mt-20">
          
          {/* Background Connecting Dotted Line (Hidden on mobile) */}
          <div className="absolute top-[48px] -translate-y-[75px] left-0 w-full h-[150px] hidden md:block z-0 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 1000 150" fill="none" preserveAspectRatio="none">
               <path 
                 d="M 166.6 75 C 250 150, 416.6 150, 500 75 C 583.3 0, 750 0, 833.3 75" 
                 stroke="#F05A28" 
                 strokeOpacity="0.3" 
                 strokeWidth="1.5" 
                 strokeDasharray="4 4" 
                 vectorEffect="non-scaling-stroke" 
                 fill="none"
               />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-4">
                <div className="w-[96px] h-[96px] rounded-full border border-dashed border-[#F05A28]/40 bg-[#F8F9FA] flex items-center justify-center mb-6 relative">
                  {/* Inner exact solid circle mask to hide the line completely underneath the icon */}
                  <div className="absolute inset-1.5 bg-[#F8F9FA] rounded-full -z-10 shadow-sm border border-gray-100/50"></div>
                  {step.icon}
                </div>
                <h3 className="text-[19px] font-semibold text-[#18181b] mb-3">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-gray-500 font-medium leading-[1.6] max-w-[240px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
