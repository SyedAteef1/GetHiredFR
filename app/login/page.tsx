"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Sparkles, ArrowRight, Github, Eye, EyeOff } from "lucide-react";

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to login");
      }
      
      if (data.success && data.redirect) {
        window.location.href = data.redirect;
      } else {
        window.location.href = "/dashboard";
      }
    } catch (err: any) {
      setErrorMsg(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex text-neutral-900 font-sans bg-white selection:bg-orange-100">
      
      {/* Left Column: Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-10 lg:px-20 max-w-2xl mx-auto w-full relative z-10">
        
        {/* Logo */}
        <Link href="/" className={`absolute top-8 left-4 xs:left-8 flex items-center gap-2.5 text-[20px] font-normal text-[#1a1a1a] ${poppins.className}`}>
          <div className="w-8 h-8 rounded-full border border-gray-200 bg-orange-100 flex items-center justify-center overflow-hidden shrink-0">
             <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          GetHireFR
        </Link>
        
        <div className="w-full max-w-sm mx-auto">
          <div className="mb-10 text-center sm:text-left">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Builder</h1>
            <p className="text-neutral-500 font-medium">Log in to launch your blitz sequence.</p>
            {errorMsg && (
               <div className="mt-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium">
                 {errorMsg}
               </div>
            )}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="email" className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                Engineering Email
              </label>
              <input
                id="email"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@domain.com"
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div className="space-y-1">
               <div className="flex justify-between items-center">
                 <label htmlFor="password" className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                   Password
                 </label>
                 <a href="#" className="text-xs font-medium text-orange-500 hover:text-orange-600 transition-colors">Forgot?</a>
               </div>
               <div className="relative">
                 <input
                   id="password"
                   type={showPassword ? "text" : "password"}
                   required
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   placeholder="••••••••"
                   className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all font-medium pr-12"
                 />
                 <button
                   type="button"
                   onClick={() => setShowPassword(!showPassword)}
                   className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 focus:outline-none"
                 >
                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                 </button>
               </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-neutral-900 text-white rounded-xl font-bold text-[15px] flex items-center justify-center gap-2 hover:bg-neutral-800 transition-transform active:scale-[0.98] disabled:opacity-70 shadow-sm mt-8"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign into Copilot <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
             <div className="h-px bg-neutral-200 flex-1"></div>
             <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Or continue with</span>
             <div className="h-px bg-neutral-200 flex-1"></div>
          </div>
          
          <button className="mt-8 w-full py-3.5 bg-white border border-neutral-200 text-neutral-900 rounded-xl font-bold text-[15px] flex items-center justify-center gap-2 hover:bg-neutral-50 transition-colors shadow-sm">
             <Github size={18} />
             GitHub
          </button>

          <p className="text-center mt-10 text-sm text-neutral-500 font-medium">
            Don&apos;t have an account? <Link href="/request-demo" className="text-neutral-900 font-bold hover:underline">Get Access here.</Link>
          </p>
        </div>
      </div>

      {/* Right Column: Visual Graphic */}
      <div className="hidden lg:flex flex-1 bg-orange-50 relative overflow-hidden flex-col justify-between">
         {/* Decorative Background grid/noise */}
         <div className="absolute inset-0 opacity-[0.4] mix-blend-multiply bg-[radial-gradient(#F05A28_1px,transparent_1px)] bg-size-[24px_24px]"></div>
         <div className="absolute inset-0 bg-linear-to-b from-transparent to-orange-100/80"></div>

         <div className="relative z-10 p-12 lg:p-20 mt-auto">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-xl mb-6 shadow-orange-500/10">
               <Sparkles size={28} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight leading-[1.1] mb-6">
              Command 10 LPA+ offers directly.
            </h2>
            <p className="text-lg text-neutral-600 font-medium max-w-md">
              Side-step recruiters. Audit your code. Get direct founder emails. Let AI do the heavy-lifting of the hustle sequence.
            </p>
            
            <div className="mt-12 flex gap-3 flex-wrap">
               {["Premium Resume Audits", "Direct Path Discovery", "100% Signal Match"].map(badge => (
                  <span key={badge} className="px-3 py-1.5 bg-white text-neutral-800 text-xs font-bold uppercase tracking-wide rounded-full shadow-sm">
                     {badge}
                  </span>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
