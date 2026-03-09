export default function DashboardPreview() {
  return (
    <div className="w-full max-w-[1200px] mt-24 mb-10 mx-auto px-4 relative z-20">
      <div className="relative rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden">
        {/* Minimalist Dashboard Header (macOS style) */}
        <div className="h-10 border-b border-gray-100 bg-[#FAFAFA] flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
        </div>

        <div className="flex bg-white">
          {/* Sidebar */}
          <div className="w-[240px] border-r border-gray-100 p-6 hidden lg:flex flex-col">
            <div className="flex items-center gap-2 text-xl font-bold text-[#1a1a1a] mb-8">
              <svg className="w-5 h-5 text-[#F05A28]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              gethiredFR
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
                The Apollo Hack
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 p-8 bg-[#FAFAFA]">
            {/* Dashboard Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1a1a1a]">Good Morning, Hacker</h2>
                <p className="text-sm text-gray-500 mt-1">Don&apos;t just apply. Command Intelligence.</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-sm font-medium rounded-lg text-gray-700 shadow-sm hover:bg-gray-50">
                  Sync GitHub
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#F05A28] text-sm font-medium rounded-lg text-white shadow-sm hover:bg-[#E04A18]">
                  Launch Sequence
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                  <svg className="w-4 h-4 text-[#F05A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                  Signal Score
                </div>
                <div className="text-3xl font-bold text-[#1a1a1a] mb-1">94%</div>
                <div className="text-sm text-green-500 font-medium">Top 5% of Applicants</div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                  <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  Founders Reached
                </div>
                <div className="text-3xl font-bold text-[#1a1a1a] mb-1">12</div>
                <div className="text-sm text-green-500 font-medium">+3 this week</div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                  <svg className="w-4 h-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  Active Targets
                </div>
                <div className="text-3xl font-bold text-[#1a1a1a] mb-1">5</div>
                <div className="text-sm text-gray-500 font-medium">2 Interviews Pending</div>
              </div>
            </div>

            {/* Main Graph Area */}
            <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm mb-6">
              <div className="flex justify-between items-center mb-6">
                <div className="text-lg font-bold text-[#1a1a1a]">Apollo Outreach Status</div>
                <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none">
                  <option>Last 30 Days</option>
                </select>
              </div>

              {/* Mock Chart */}
              <div className="h-48 w-full flex items-end gap-3 px-2">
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
  );
}
