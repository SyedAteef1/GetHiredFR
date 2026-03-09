import React from "react";

export function BenefitsSection() {
  const features = [
    {
      title: "Vibe-Code Auditor",
      description:
        "Stop building generic apps. We inject high-leverage features like scalable schemas, real-time layers, and optimized APIs that prove your caliber to CTOs.",
      icon: (
        <svg className="w-6 h-6 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Stacked servers / microservices */}
          <rect x="4" y="10" width="16" height="12" rx="2" strokeWidth={1.5} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 14h14M5 18h14" />
          {/* Upward trend arrow emanating from top */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10V3m0 0l-3 3m3-3l3 3" />
        </svg>
      ),
      colSpan: "md:col-span-1",
    },
    {
      title: "Target-Lock Protocol",
      description:
        "You identify the company, and our AI orchestrates the mission. From direct contact discovery to personalized DM scripts that bypass HR, we ensure you reach the decision-maker.",
      icon: (
        <svg className="w-6 h-6 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Bullseye rings */}
          <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
          <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
          {/* Multi-threaded outer connections */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          {/* Executable Chevron inside the center */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 9.5l3 2.5-3 2.5" />
        </svg>
      ),
      colSpan: "md:col-span-1",
    },
    {
      title: "The \"Expert Brain\" Vault",
      description:
        "Our Digital Mind is synthesized from the exact success patterns, interview transcripts, and code architectures used by developers in the top 1% to secure high-package roles.",
      icon: (
        <svg className="w-6 h-6 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Brain nodes outer shield */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.5 5A3.5 3.5 0 0113 4.5 4.5 4.5 0 0117 8c0 .248-.02.492-.058.73A4.5 4.5 0 0116.5 17c-.579 0-1.13-.105-1.637-.296A3.5 3.5 0 019.5 19 3.5 3.5 0 016 15.5c0-.46.089-.899.25-1.306A4.5 4.5 0 017.5 6a4.48 4.48 0 012-1v0z" />
          {/* Neural links connecting to center */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v3m-4.5 1l2.5 1m6.5-1l-2.5 1" opacity="0.4" />
          {/* Data Vault Keyhole */}
          <circle cx="12" cy="10" r="1.5" strokeWidth={1.5} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} fill="currentColor" d="M11.25 11h1.5l.5 3.5h-2.5l.5-3.5z" />
        </svg>
      ),
      colSpan: "md:col-span-1",
    },
    {
      title: "Offline Blitz Maps",
      description:
        "Follow orchestrated physical maps to tech hubs (like Whitefield or Indiranagar), complete with the exact, battle-tested scripts needed to bypass gatekeepers and secure a face-to-face demo.",
      icon: (
        <svg className="w-6 h-6 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Segmented tactical route */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} strokeDasharray="2 3" d="M3 21l6-6h3" />
          {/* Map Pin Target Area */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 16c-3.314-3.314-5.5-6.5-5.5-9.5a5.5 5.5 0 1111 0c0 3-2.186 6.186-5.5 9.5z" />
          {/* Precise intersection core */}
          <circle cx="16" cy="6.5" r="2" strokeWidth={1.5} />
        </svg>
      ),
      colSpan: "md:col-span-1",
    },
    {
      title: "The HiredFR Guarantee",
      description:
        "We are so confident in our \"Numbers Game\" strategy that if you follow the Vibe-Code, Direct-Path, and Offline Blitz protocols for 30 days without an offer, you get a full cashback.",
      icon: (
        <svg className="w-6 h-6 text-[#18181b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Tactical High-Signal Shield Outline */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          {/* Inner protective aura */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18.5c-3.5-2.5-5.5-5.5-5.5-8V6.5l5.5-2 5.5 2V10.5c0 2.5-2 5.5-5.5 8z" opacity="0.3" />
          {/* glowing verify mark */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11.5l2 2 4-4" />
        </svg>
      ),
      colSpan: "md:col-span-2",
    },
  ];

  return (
    <section className="w-full relative overflow-hidden py-24 bg-[#FCFBFA]">
      {/* Intense Background Glow identical to Hero Section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#F05A28]/25 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-[1100px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-6 font-sans">
            <span className="text-[#F05A28]">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </span>
            The Edge
          </div>
          
          <h2 className="text-[38px] md:text-[46px] leading-[1.1] font-normal text-[#18181b] tracking-[-0.03em] mb-4">
            Command Your Career Path, Faster.
          </h2>
          
          <p className="text-[15px] md:text-[17px] text-gray-500 max-w-2xl font-medium leading-relaxed mx-auto">
            Using the same high-signal engineering logic that turned a struggle into a 10 LPA role, we productize the hustle to get you hired, for real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div key={i} className={`bg-white/80 backdrop-blur-sm rounded-[32px] p-8 md:p-10 border border-gray-100/50 shadow-sm flex flex-col hover:shadow-md transition-shadow ${feature.colSpan}`}>
              <div className="w-[52px] h-[52px] bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.03)] mb-8">
                {feature.icon}
              </div>
              <h3 className="text-[19px] font-semibold text-[#18181b] mb-3">
                {feature.title}
              </h3>
              <p className="text-[15px] text-gray-500 font-medium leading-[1.6] max-w-[95%]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
