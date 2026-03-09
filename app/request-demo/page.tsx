"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import Header from "../../components/Header";
import { FooterSection } from "../../components/FooterSection";

export default function RequestDemo() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedin: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Send data to the Google Apps Script Webhook
    try {
      await fetch("https://script.google.com/macros/s/AKfycby7rgrrJvJTUxhrEDWFDjUDtAf-H8DkykTselJu42Y6Ot7AtulmgKCM9fzIbnc53dxkKA/exec", {
        method: "POST",
        mode: "no-cors", // Required to bypass CORS restriction from Google Scripts
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      toast.success("Demo Request Submitted! We will contact you soon.");
      
      // Clear the basic form on success
      setFormData({ name: "", email: "", linkedin: "" });
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-4 md:px-6">
        <div className="bg-white max-w-[500px] w-full rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 p-8 md:p-10 relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 left-0 w-full h-[6px] bg-linear-to-r from-[#F05A28] to-[#FFBD2E]"></div>
          
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-[#1a1a1a] mb-3">Request a Demo</h1>
            <p className="text-[15px] text-gray-500 font-medium">
              See how the High-Signal Career War-Room can automate your founder outreach and secure 10 LPA+ interviews.
            </p>
          </div>
          
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wide">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="John Doe" 
                className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#F05A28]/20 focus:border-[#F05A28] transition-all placeholder:text-gray-400 font-medium disabled:opacity-50" 
                required 
                disabled={isSubmitting}
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wide">
                Work Email <span className="text-red-500">*</span>
              </label>
              <input 
                type="email" 
                id="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="john@startup.com" 
                className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#F05A28]/20 focus:border-[#F05A28] transition-all placeholder:text-gray-400 font-medium disabled:opacity-50" 
                required 
                disabled={isSubmitting}
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="linkedin" className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wide">
                LinkedIn Profile URL
              </label>
              <input 
                type="url" 
                id="linkedin" 
                value={formData.linkedin}
                onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                placeholder="https://linkedin.com/in/johndoe" 
                className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#F05A28]/20 focus:border-[#F05A28] transition-all placeholder:text-gray-400 font-medium disabled:opacity-50" 
                required 
                disabled={isSubmitting}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="mt-4 flex items-center justify-center gap-2 w-full py-4 bg-[#F05A28] hover:bg-[#E04A18] text-white rounded-xl text-[16px] font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Requesting Access..." : "Get Instant Access"}
              {!isSubmitting && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </button>
            
            <p className="text-center text-[12px] text-gray-400 font-medium mt-2">
              By requesting a demo, you agree to our Terms of Service & Privacy Policy.
            </p>
          </form>
        </div>
      </main>
      
      <FooterSection />
    </div>
  );
}
