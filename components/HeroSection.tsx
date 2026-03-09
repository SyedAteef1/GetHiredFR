export default function HeroSection() {
  return (
    <div className="max-w-[800px] w-full flex flex-col items-center text-center hero-dotted-frame">
      {/* Corner circles */}
      <div className="corner-circle top-left"></div>
      <div className="corner-circle top-right"></div>
      <div className="corner-circle bottom-left"></div>
      <div className="corner-circle bottom-right"></div>

      {/* Badge */}
      <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/60 border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-md mb-8">
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#FFF2ED] rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-[#f35118]"></div>
          <span className="text-[11px] font-bold text-[#f35118] uppercase tracking-wider">New</span>
        </div>
        <span className="text-[13px] font-medium text-[#666] pr-2">Upcoming version 2.0</span>
      </div>

      {/* Headline */}
      <h1 className="text-[42px] md:text-[52px] lg:text-[58px] leading-[1.05] font-normal text-[#18181b] tracking-[-0.03em] mb-6">
        Find Your Dream Job<br />
        in Just a Few Clicks
      </h1>

      {/* Subheadline */}
      <p className="text-[15px] md:text-[16px] leading-relaxed text-[#5e5e60] max-w-[620px] mb-10 font-normal">
        A recruitment platform designed to connect top talent with companies that are hiring. Simple, fast, and effective from day one.
      </p>

      {/* CTA Button */}
      <button className="flex items-center gap-2 px-8 py-4 bg-[#F05A28] hover:bg-[#E04A18] text-white rounded-full text-[17px] font-semibold transition-all shadow-[0_8px_20px_rgba(240,90,40,0.25)] hover:shadow-[0_10px_25px_rgba(240,90,40,0.35)] hover:-translate-y-0.5">
        Request Demo
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </svg>
      </button>

      {/* Reviews Pill */}
      <div className="mt-16 flex items-center gap-0 px-2 py-2 rounded-full border-2 border-dotted border-gray-300 bg-white/40 shadow-sm backdrop-blur-sm">
        <div className="flex -space-x-2 pl-2">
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

        {/* Dotted connector with circles */}
        <div className="dotted-connector px-2">
          <div className="dotted-circle"></div>
          <div className="dotted-line"></div>
          <div className="dotted-circle"></div>
        </div>

        <div className="flex items-center gap-1.5 px-2">
          <span className="text-[14px] font-semibold text-[#18181b]">10k+ Candidates</span>
        </div>

        {/* Dotted connector with circles */}
        <div className="dotted-connector px-2">
          <div className="dotted-circle"></div>
          <div className="dotted-line"></div>
          <div className="dotted-circle"></div>
        </div>

        <div className="flex items-center gap-1.5 pr-4">
          <span className="text-[14px] font-semibold text-[#18181b]">4.8</span>
          <div className="flex gap-0.5 text-[#F59E0B]">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
