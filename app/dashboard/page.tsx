"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useChat } from '@ai-sdk/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  MapPin,
  Route,
  Activity,
  LayoutDashboard,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Send,
  Users,
  LogOut,
  Bot,
  MessageSquare,
  Menu,
  X,
  Plus,
  Code,
  TrendingUp,
  Target,
  UploadCloud,
  CheckCircle2,
  FileText,
  Briefcase,
  MessageCircle,
} from "lucide-react";

type ViewType = "chat" | "overview" | "resume" | "roadmap" | "locations";

interface ProfileData {
  name?: string;
  email?: string;
  resumeText?: string;
  skills?: string[];
  techStack?: string[];
  experience?: string;
  totalYears?: number;
  jobTitles?: string[];
  companies?: string[];
  education?: string;
  summary?: string;
}

interface Conversation {
  conversationId: string;
  title: string;
  updatedAt: string;
}

/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */
const MarkdownComponents: any = {
   h1: ({node, ...props}: any) => <h1 className="text-xl font-bold mt-4 mb-2" {...props} />,
   h2: ({node, ...props}: any) => <h2 className="text-lg font-bold mt-4 mb-2" {...props} />,
   h3: ({node, ...props}: any) => <h3 className="text-base font-bold mt-3 mb-1" {...props} />,
   p: ({node, ...props}: any) => <p className="mb-2 leading-relaxed" {...props} />,
   ul: ({node, ...props}: any) => <ul className="list-disc pl-5 mb-3 space-y-1" {...props} />,
   ol: ({node, ...props}: any) => <ol className="list-decimal pl-5 mb-3 space-y-1" {...props} />,
   li: ({node, ...props}: any) => <li className="pl-1" {...props} />,
   strong: ({node, ...props}: any) => <strong className="font-bold text-black" {...props} />,
   code: ({node, inline, className, children, ...props}: any) => {
      return inline ? 
      <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-sm text-black font-mono border border-neutral-200" {...props}>{children}</code> :
      <code className="block bg-neutral-900 text-white p-3 rounded-xl overflow-x-auto text-sm my-3 font-mono leading-relaxed" {...props}>{children}</code>
   }
};
/* eslint-enable @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */

/** Generate 1–2 letter initials from a name or email */
function getInitials(name?: string, email?: string): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }
  if (email) return email[0].toUpperCase();
  return "U";
}

/** Real brand logo — DiceBear avatar matching the landing page */
function BrandAvatar({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50"
      alt="GetHireFR"
      className={`rounded-full object-cover shrink-0 ${className}`}
    />
  );
}

const INITIAL_MSG = "Hey! I'm **GetHireFR** — your Guerrilla Job Hunt Co-Pilot.\n\nI don't do generic advice. I build custom attack plans based on *your* reality.\n\nSo let's start simple: **Where are you in life right now?** Are you a student, fresh grad, between jobs, or switching careers?\n\nOr pick a quick start below if you just want to dive in.";

export default function DashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>("chat");
  const [conversationId, setConversationId] = useState<string>(() => crypto.randomUUID());

  // Profile State
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [rawConversations, setRawConversations] = useState<{conversationId: string; messages: unknown[]}[]>([]);

  // Helper: refresh sidebar conversation list after each AI reply
  const refreshHistory = () => {
    fetch('/api/chat/history')
      .then(r => r.json())
      .then(d => {
        if (d.conversations) setConversations(d.conversations);
        if (d.rawConversations) setRawConversations(d.rawConversations);
      })
      .catch(() => {});
  };

  // Chat state
  const { messages, input, append, handleInputChange, handleSubmit, isLoading: isAiTyping, setMessages } = useChat({
    api: '/api/chat',
    body: { profile, conversationId },
    initialMessages: [{ id: "welcome", role: "assistant", content: INITIAL_MSG }],
    onResponse: (res) => { if (!res.ok) console.error('Chat response error', res.status); },
    onFinish: () => refreshHistory(), // ← update sidebar with new/updated conversation
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch profile AND chat history on mount
  useEffect(() => {
    fetch('/api/profile')
      .then(r => r.json())
      .then(d => { if (!d.error) setProfile(d); })
      .catch(console.error)
      .finally(() => setProfileLoading(false));

    fetch('/api/chat/history')
      .then(r => r.json())
      .then(d => {
        if (d.conversations) setConversations(d.conversations);
        if (d.rawConversations) setRawConversations(d.rawConversations);
        // Hydrate most recent conversation's messages
        if (d.messages && d.messages.length > 0) {
          setMessages(d.messages);
          if (d.activeConversationId) setConversationId(d.activeConversationId);
        }
        setHistoryLoaded(true);
      })
      .catch(() => setHistoryLoaded(true));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      setSidebarOpen(desktop);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAiTyping]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try { await fetch('/api/auth/logout', { method: 'GET' }); } catch { /* ignore */ }
    router.push('/login');
  };

  const handleNewChat = () => {
    const newId = crypto.randomUUID();
    setConversationId(newId);
    setMessages([{ id: Date.now().toString(), role: "assistant", content: INITIAL_MSG }]);
    setCurrentView("chat");
    if (!isDesktop) setSidebarOpen(false);
  };

  const customSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!(input || '').trim() || isAiTyping) return;
    handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setUploadSuccess(false);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/resume/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setProfile(prev => ({
          ...prev,
          resumeText: 'Uploaded',
          skills:    data.skills,
          experience: data.experience,
          totalYears: data.totalYears,
          jobTitles:  data.jobTitles,
          companies:  data.companies,
          education:  data.education,
          techStack:  data.techStack,
          summary:    data.summary,
        }));
        setUploadSuccess(true);
        setTimeout(() => setUploadSuccess(false), 5000);
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  // Derived helpers
  const initials = getInitials(profile?.name, profile?.email);
  const displayName = profile?.name || profile?.email?.split("@")[0] || "User";
  const showQuickOptions = historyLoaded && messages.length === 1 && messages[0].role === "assistant";

  const quickOptions = [
    { id: 1, title: "I Want A Job", desc: "Let's figure this out together", action: "I want a job", icon: <Briefcase size={16} className="text-orange-500" /> },
    { id: 2, title: "I'm Lost", desc: "Don't know where to start", action: "I'm lost. I don't know where to start with my job search.", icon: <Target size={16} className="text-orange-500" /> },
    { id: 3, title: "Need A Strategy", desc: "Help me plan my next move", action: "I need a strategy. Help me figure out my next move.", icon: <Route size={16} className="text-orange-500" /> },
    { id: 4, title: "Rejections Suck", desc: "Getting rejected, need help", action: "I keep getting rejected. What am I doing wrong?", icon: <TrendingUp size={16} className="text-orange-500" /> },
  ];

  const navItems = [
    { id: "chat",      icon: MessageSquare, label: "GetHireFR",   soon: false },
    { id: "overview",  icon: LayoutDashboard, label: "Profile",    soon: false },
    { id: "resume",    icon: FileText,       label: "Resume",      soon: false },
    { id: "roadmap",   icon: Route,          label: "Roadmaps",    soon: true  },
    { id: "locations", icon: MapPin,         label: "Locations",   soon: true  },
  ];

  return (
    <div className="flex h-dvh w-full bg-white text-neutral-800 overflow-hidden font-sans">

      {/* Mobile overlay */}
      <AnimatePresence>
        {!isDesktop && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -264, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -264, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="fixed lg:static inset-y-0 left-0 h-full w-[264px] bg-[#F9F9F9] border-r border-neutral-200 flex flex-col z-30 shrink-0"
          >
            {/* Logo row */}
            <div className="h-14 lg:h-16 px-5 flex items-center justify-between border-b border-neutral-100">
              <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
                <BrandAvatar className="w-8 h-8" />
              </Link>
              {!isDesktop && (
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 text-neutral-400 hover:bg-neutral-200 rounded-lg">
                  <X size={18} />
                </button>
              )}
            </div>

            {/* New Chat */}
            <div className="px-4 pt-3 pb-1">
              <button onClick={handleNewChat} className="w-full flex items-center gap-2 px-3 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 shadow-sm transition-colors">
                <Plus size={15} /> New Chat
              </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 py-3 space-y-0.5 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setCurrentView(item.id as ViewType); if (!isDesktop) setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-sm ${
                    currentView === item.id
                      ? "bg-white text-neutral-900 font-semibold shadow-sm border border-neutral-200/80"
                      : "text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-900"
                  }`}
                >
                  <item.icon size={17} className={currentView === item.id ? "text-orange-500" : "text-neutral-400"} />
                  <span className="truncate">{item.label}</span>
                  {item.soon && (
                    <span className="ml-auto text-[9px] bg-neutral-200 text-neutral-500 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider shrink-0">Soon</span>
                  )}
                </button>
              ))}

              {/* Recent Conversations (from DB) */}
              <div className="pt-6 pb-1.5">
                <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Recent Chats</p>
              </div>
              {conversations.length > 0 ? (
                conversations.slice(0, 8).map((conv) => (
                  <button
                    key={conv.conversationId}
                    onClick={() => {
                      // Load from cached rawConversations — no extra API call
                      const target = rawConversations.find(c => c.conversationId === conv.conversationId);
                      if (target) setMessages(target.messages as never[]);
                      setConversationId(conv.conversationId);
                      setCurrentView("chat");
                      if (!isDesktop) setSidebarOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/50 transition-colors group"
                  >
                    <MessageCircle size={13} className="shrink-0 text-neutral-400 group-hover:text-orange-500 transition-colors" />
                    <span className="truncate">{conv.title}</span>
                  </button>
                ))
              ) : (
                <p className="px-3 py-1.5 text-xs text-neutral-400 italic">No chats yet — start one above!</p>
              )}

              {/* Workspace */}
              <div className="pt-6 pb-1.5">
                <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Workspace</p>
              </div>
              {[
                { id: "team", icon: Users, label: "Team Members" },
                { id: "settings", icon: Settings, label: "Settings" },
              ].map((item) => (
                <button key={item.id} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-neutral-500 hover:bg-neutral-200/50 hover:text-neutral-900 transition-colors">
                  <item.icon size={17} className="text-neutral-400" />
                  {item.label}
                  <span className="ml-auto text-[9px] bg-neutral-200 text-neutral-500 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">Soon</span>
                </button>
              ))}
            </nav>

            {/* User footer — real name/email/logout */}
            <div className="p-3 border-t border-neutral-200">
              <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-neutral-200/40 transition-colors">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-[11px] font-black shrink-0 shadow-sm">
                  {profileLoading ? "…" : initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 truncate leading-tight">
                    {profileLoading ? "Loading…" : displayName}
                  </p>
                  <p className="text-[10px] text-neutral-400 truncate leading-tight">
                    {profile?.email || ""}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  title="Log out"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                >
                  {isLoggingOut ? <Activity size={14} className="animate-spin" /> : <LogOut size={14} />}
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col h-full relative w-full min-w-0">

        {/* Header */}
        <header className="h-14 lg:h-16 px-4 lg:px-6 flex items-center gap-3 bg-white border-b border-neutral-100 shrink-0 sticky top-0 z-10">
          {!isDesktop && (
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-1 text-neutral-500 hover:bg-neutral-100 rounded-lg">
              <Menu size={20} />
            </button>
          )}
          {isDesktop && (
            <button onClick={() => setSidebarOpen(s => !s)} className="p-2 -ml-1 text-neutral-500 hover:bg-neutral-100 rounded-lg">
              {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
          )}
          <span className="text-sm font-semibold text-neutral-900 capitalize flex items-center gap-2">
            {currentView === "chat" ? "GetHireFR" : currentView === "overview" ? "Profile" : currentView === "resume" ? "Resume" : currentView}
            <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-[10px] uppercase tracking-wider rounded-full font-bold">Beta</span>
          </span>
          {/* Mobile: new chat shortcut */}
          {!isDesktop && currentView === "chat" && (
            <button onClick={handleNewChat} className="ml-auto p-2 text-neutral-500 hover:bg-neutral-100 rounded-lg">
              <Plus size={20} />
            </button>
          )}
        </header>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden w-full bg-white">

          {/* ── CHAT VIEW ── ChatGPT-style layout ── */}
          {currentView === "chat" ? (
            <div className="flex-1 flex flex-col overflow-hidden relative">

              {/* Message list — grows to fill space */}
              <div className="flex-1 overflow-y-auto">
                <div className="max-w-2xl mx-auto w-full px-4 py-8 space-y-8">

                  {messages.map((msg, index) => (
                    <React.Fragment key={msg.id}>
                      {msg.role === "user" ? (
                        /* User bubble — right aligned, dark pill */
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex justify-end"
                        >
                          <div className="max-w-[75%] bg-neutral-900 text-white px-4 py-3 rounded-3xl rounded-tr-md text-sm leading-relaxed shadow-sm">
                            {msg.content}
                          </div>
                        </motion.div>
                      ) : (
                        /* AI response — left, no bubble, just text */
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex gap-3 items-start"
                        >
                          <BrandAvatar className="hidden lg:block w-7 h-7 mt-0.5 shrink-0" />
                          <div className="flex-1 text-sm leading-relaxed text-neutral-800 pt-0.5 space-y-2">
                            <ReactMarkdown remarkPlugins={[remarkGfm]} components={MarkdownComponents}>
                              {msg.content}
                            </ReactMarkdown>
                          </div>
                        </motion.div>
                      )}

                      {/* Quick options — only on first AI message when fresh chat */}
                      {index === 0 && msg.role === "assistant" && showQuickOptions && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-10"
                        >
                          {quickOptions.map(opt => (
                            <button
                              key={opt.id}
                              onClick={() => append({ role: "user", content: opt.action })}
                              className="text-left p-3 rounded-2xl border border-neutral-200 bg-white hover:bg-neutral-50 hover:border-orange-300 transition-all group text-sm"
                            >
                              <div className="flex items-center gap-2 mb-0.5">
                                {opt.icon}
                                <span className="font-semibold text-neutral-900 text-xs group-hover:text-orange-600 transition-colors">{opt.title}</span>
                              </div>
                              <p className="text-[11px] text-neutral-400 leading-snug">{opt.desc}</p>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </React.Fragment>
                  ))}

                  {/* Typing indicator */}
                  {isAiTyping && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-start">
                      <BrandAvatar className="hidden lg:block w-7 h-7 mt-0.5 shrink-0" />
                      <div className="flex items-center gap-1.5 pt-2">
                        <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:0.15s]" />
                        <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:0.3s]" />
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Bottom input bar — sticky, pill-shaped like ChatGPT */}
              <div className="shrink-0 bg-white border-t border-neutral-100 px-4 py-3 lg:py-4">
                <div className="max-w-2xl mx-auto">
                  <form onSubmit={customSubmit} className="flex items-end gap-2 bg-neutral-100 rounded-full px-4 py-2 border border-neutral-200 focus-within:border-orange-300 focus-within:ring-2 focus-within:ring-orange-400/15 transition-all">
                    <textarea
                      value={input}
                      onChange={handleInputChange}
                      onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); customSubmit(e); } }}
                      placeholder="Message GetHireFR…"
                      rows={1}
                      className="flex-1 bg-transparent border-none text-sm text-neutral-800 focus:outline-none resize-none placeholder:text-neutral-400 py-1.5 max-h-32"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || isAiTyping}
                      className="w-8 h-8 flex items-center justify-center bg-neutral-900 text-white rounded-full hover:bg-neutral-700 disabled:opacity-20 transition-all active:scale-95 shrink-0 mb-0.5"
                    >
                      <Send size={14} />
                    </button>
                  </form>
                  <p className="text-center text-[10px] text-neutral-400 mt-2 hidden md:block">
                    GetHireFR can make mistakes. Verify critical information.
                  </p>
                </div>
              </div>
            </div>

          /* ── PROFILE VIEW ── */
          ) : currentView === "overview" ? (
            <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-[#F9F9F9]">
              <div className="max-w-3xl mx-auto space-y-5">

                {/* Profile Hero Card */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                  <div className="h-20 bg-linear-to-r from-orange-400 to-orange-600" />
                  <div className="px-6 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 -mt-9">
                      <div className="w-[72px] h-[72px] rounded-2xl bg-orange-500 border-4 border-white text-white flex items-center justify-center text-2xl font-black shadow-lg">
                        {profileLoading ? "…" : initials}
                      </div>
                      <span className={`self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${profile?.resumeText ? "bg-green-50 text-green-700 border-green-200" : "bg-orange-50 text-orange-700 border-orange-200"}`}>
                        <CheckCircle2 size={12} />
                        {profile?.resumeText ? "Resume Loaded" : "No Resume Yet"}
                      </span>
                    </div>
                    <div className="mt-4">
                      <h2 className="text-xl font-bold text-neutral-900">{profileLoading ? "Loading…" : displayName}</h2>
                      <p className="text-neutral-500 text-sm mt-0.5">{profile?.email || "—"}</p>
                      {profile?.experience && (
                        <p className="text-sm font-medium text-neutral-700 mt-2 flex items-center gap-1.5">
                          <Briefcase size={14} className="text-orange-500" /> {profile.experience} experience
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Skills Card */}
                {profile?.skills && profile.skills.length > 0 && (
                  <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Bot size={18} className="text-orange-500" />
                      <h3 className="font-bold text-neutral-900">AI-Extracted Skills</h3>
                      <span className="ml-auto text-xs text-neutral-400 font-medium">{profile.skills.length} skills</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill: string, i: number) => (
                        <span key={i} className="px-2.5 py-1 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-800">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
                  <h3 className="font-bold text-neutral-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => setCurrentView("resume")}
                      className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:border-orange-400 hover:bg-orange-50/30 transition-all group text-left"
                    >
                      <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center border border-orange-100 group-hover:bg-orange-100 transition-colors">
                        <FileText size={16} className="text-orange-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">Manage Resume</p>
                        <p className="text-xs text-neutral-400">Upload or update your PDF</p>
                      </div>
                    </button>
                    <button
                      onClick={() => { setCurrentView("chat"); append({ role: "user", content: "I want a job" }); }}
                      className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:border-orange-400 hover:bg-orange-50/30 transition-all group text-left"
                    >
                      <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center border border-orange-100 group-hover:bg-orange-100 transition-colors">
                        <Briefcase size={16} className="text-orange-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">Start Job Hunt</p>
                        <p className="text-xs text-neutral-400">Let's figure this out together</p>
                      </div>
                    </button>
                  </div>
                </div>

              </div>
            </div>

          /* ── RESUME VIEW ── */
          ) : currentView === "resume" ? (
            <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-[#F9F9F9]">
              <div className="max-w-3xl mx-auto space-y-5">

                {/* Upload card */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border ${profile?.resumeText ? "bg-green-50 border-green-200" : "bg-neutral-50 border-neutral-200"}`}>
                    {profile?.resumeText
                      ? <CheckCircle2 size={28} className="text-green-500" />
                      : <UploadCloud size={28} className="text-neutral-400" />
                    }
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900 mb-2">
                    {profile?.resumeText ? "Resume Stored ✓" : "Upload Your Resume"}
                  </h2>
                  <p className="text-sm text-neutral-500 max-w-sm mb-6 leading-relaxed">
                    {profile?.resumeText
                      ? "Your resume has been processed and stored. GetHireFR uses it to personalise every strategy for you."
                      : "Upload a PDF resume. We'll extract your skills, experience level, and tech stack to power personalised job hunt strategies."}
                  </p>
                  <label className={`inline-flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${isUploading ? "bg-neutral-100 text-neutral-400 cursor-not-allowed" : "bg-neutral-900 text-white hover:bg-neutral-700 active:scale-95"}`}>
                    {isUploading ? <><Activity size={16} className="animate-spin" /> Extracting Context…</>
                      : profile?.resumeText ? <><UploadCloud size={16} /> Re-upload Resume</>
                      : <><UploadCloud size={16} /> Upload Resume (PDF)</>}
                    <input type="file" accept="application/pdf" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                  </label>
                  <AnimatePresence>
                    {uploadSuccess && (
                      <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-sm font-semibold text-green-600 flex items-center gap-2">
                        <CheckCircle2 size={14} /> Synced to AI Intelligence Database
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* AI-extracted intelligence cards */}
                {(profile?.skills?.length || profile?.summary) && (
                  <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 space-y-5">
                    <div className="flex items-center gap-2">
                      <Bot size={18} className="text-orange-500" />
                      <h3 className="font-bold text-neutral-900">What GetHireFR Knows About You</h3>
                    </div>

                    {/* AI Summary */}
                    {profile?.summary && (
                      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                        <p className="text-[10px] font-bold text-orange-400 uppercase tracking-widest mb-2">AI Candidate Summary</p>
                        <p className="text-sm text-neutral-700 leading-relaxed">{profile.summary}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Skills */}
                      {profile?.skills && profile.skills.length > 0 && (
                        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4">
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Technical Skills</p>
                          <div className="flex flex-wrap gap-1.5">
                            {profile.skills.map((s: string, i: number) => (
                              <span key={i} className="px-2 py-0.5 bg-white border border-neutral-200 rounded-md text-xs font-medium text-neutral-800 shadow-sm">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Experience */}
                      <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4">
                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Experience</p>
                        <p className="text-xl font-black text-neutral-900">{profile?.experience || 'Not detected'}</p>
                        {profile?.totalYears !== undefined && profile.totalYears > 0 && (
                          <p className="text-xs text-neutral-400 mt-1">{profile.totalYears} year{profile.totalYears !== 1 ? 's' : ''} total</p>
                        )}
                      </div>

                      {/* Job Titles */}
                      {profile?.jobTitles && profile.jobTitles.length > 0 && (
                        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4">
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Roles Held</p>
                          <div className="flex flex-col gap-1">
                            {profile.jobTitles.map((t: string, i: number) => (
                              <span key={i} className="text-sm font-medium text-neutral-800 flex items-center gap-1.5">
                                <Briefcase size={11} className="text-orange-400 shrink-0" />{t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Companies */}
                      {profile?.companies && profile.companies.length > 0 && (
                        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4">
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Companies / Orgs</p>
                          <div className="flex flex-col gap-1">
                            {profile.companies.map((c: string, i: number) => (
                              <span key={i} className="text-sm font-medium text-neutral-800">{c}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Education */}
                      {profile?.education && (
                        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4 sm:col-span-2">
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Education</p>
                          <p className="text-sm font-semibold text-neutral-800">{profile.education}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

          /* ── ROADMAP / LOCATIONS / fallback ── */
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-5">
                <LayoutDashboard size={24} className="text-neutral-400" />
              </div>
              <h2 className="text-lg font-bold text-neutral-800 mb-2 capitalize">{currentView}</h2>
              <p className="text-neutral-400 text-sm max-w-xs mb-5">This module is coming soon.</p>
              <button onClick={() => setCurrentView("chat")} className="px-5 py-2.5 bg-neutral-900 text-white rounded-xl text-sm font-medium hover:bg-neutral-700 transition-colors">
                Back to Chat
              </button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
