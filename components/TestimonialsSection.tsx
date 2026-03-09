import React from "react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Syed Ateef",
      role: "Founding Engineer at ContraVault AI",
      package: "12 LPA+",
      image: "https://i.pravatar.cc/150?img=11",
      quote: "“I stopped waiting for recruiters to find me and used the Direct-Path Protocol to reach founders myself. GetHireFR didn't just fix my code—it gave me the boldness to walk into the heart of HSR Layout and command the offer I deserved.”",
    },
    {
      name: "MD Suhail",
      role: "Full-Stack Developer",
      package: "10 LPA+",
      image: "https://i.pravatar.cc/150?img=60",
      quote: "“The Vibe-Code Auditor was the game-changer. It transformed my generic portfolio into a high-signal production-ready engine. Within two weeks of following the Blitz Maps, I went from zero replies to a high-package contract.”",
    },
    {
      name: "Mohammed Tousif",
      role: "Software Engineer",
      package: "11 LPA+",
      image: "https://i.pravatar.cc/150?img=33",
      quote: "“Most platforms are a black hole for resumes. GetHireFR is a war-room. The AI extracted the exact decision-maker paths I needed to bypass HR. It turned the job hunt from a stressful grind into a predictable, tactical win.”",
    }
  ];

  return (
    <section className="w-full py-24 bg-[#F4F4F5] relative">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-sm font-medium text-gray-700 mb-6 font-sans">
              <span>🔴</span>
              Testimonials
            </div>
            
            <h2 className="text-[38px] md:text-[46px] leading-[1.1] font-normal text-[#18181b] tracking-[-0.03em] mb-4">
              Trusted by High-Signal Builders
            </h2>
            
            <p className="text-[15px] md:text-[17px] text-gray-500 max-w-[500px] font-medium leading-[1.6]">
              See how engineering students are using our Hustle Protocol and Direct-Path Intelligence to land 10 LPA+ roles.
            </p>
          </div>

          <div className="flex gap-3 mt-8 md:mt-0">
            <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#F05A28] hover:bg-gray-50 transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-x-0.5" aria-label="Previous">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#F05A28] hover:bg-gray-50 transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:translate-x-0.5" aria-label="Next">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white relative rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col items-start transition-transform hover:-translate-y-1">
              
              {/* Top Row: Avatar & Name */}
              <div className="flex items-center gap-4 mb-6 mt-2">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover bg-gray-100 shadow-inner" />
                <div className="flex flex-col">
                  <h4 className="text-[17px] font-semibold text-[#18181b]">{t.name}</h4>
                  <p className="text-[13.5px] text-gray-500 font-medium mt-0.5">{t.role}</p>
                  <p className="text-[13px] text-[#F05A28] font-bold mt-0.5">{t.package} Package</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-2.5 mb-6">
                <div className="flex gap-1 text-[#F05A28]">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.8h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <span className="text-[15px] font-bold text-[#18181b]">5.0</span>
              </div>

              {/* Quote */}
              <p className="text-[16px] text-[#18181b] font-medium leading-[1.6]">
                {t.quote}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
