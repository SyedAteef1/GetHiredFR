"use client";

import React, { useState, useEffect } from "react";
import { Plus, Users, Settings, LogOut } from "lucide-react";
import Link from "next/link";

interface UserItem {
  _id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newName, setNewName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUsers(data.users);
    } catch (e: any) {
      // If unauthorized, boot to login
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail, password: newPassword, name: newName })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setSuccessMsg(`User ${newEmail} created successfully.`);
      setNewEmail("");
      setNewPassword("");
      setNewName("");
      fetchUsers();
    } catch (e: any) {
      setErrorMsg(e.message);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center p-10"><h2 className="text-xl font-bold animate-pulse">Loading Admin Panel...</h2></div>;

  return (
    <div className="min-h-screen bg-[#F4F4F5] font-sans flex text-neutral-900">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-neutral-200 p-6 flex flex-col h-screen sticky top-0 shrink-0">
         <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold">
               A
            </div>
            <span className="font-bold text-lg">AdminHQ</span>
         </div>
         <nav className="space-y-1 flex-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 bg-neutral-100 text-black rounded-lg font-medium text-sm">
               <Users size={18} /> User Management
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-neutral-500 hover:text-black rounded-lg font-medium text-sm transition-colors">
               <Settings size={18} /> System Settings
            </button>
         </nav>
         
         <div className="pt-6 border-t border-neutral-100">
            <button onClick={() => window.location.href="/api/auth/logout"} className="flex w-full items-center gap-3 px-3 py-2 text-neutral-500 hover:text-black rounded-lg font-medium text-sm transition-colors">
               <LogOut size={18} /> Sign Out
            </button>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 max-w-5xl">
         <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">User Provisioning</h1>
            <p className="text-neutral-500">Create login credentials for new builders and manage access.</p>
         </div>

         {/* Create Form */}
         <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm mb-8">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Plus size={16} />
               </div>
               <h2 className="text-lg font-bold">Issue New Credentials</h2>
            </div>

            {errorMsg && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">{errorMsg}</div>}
            {successMsg && <div className="mb-4 p-3 bg-emerald-50 text-emerald-600 rounded-lg text-sm font-medium border border-emerald-100">{successMsg}</div>}

            <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-end">
               <div>
                  <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input required value={newName} onChange={e => setNewName(e.target.value)} type="text" placeholder="John Doe" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">Email Access</label>
                  <input required value={newEmail} onChange={e => setNewEmail(e.target.value)} type="email" placeholder="john@example.com" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">Initial Password</label>
                  <input required value={newPassword} onChange={e => setNewPassword(e.target.value)} type="text" placeholder="SecurePass!" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
               </div>
               <div className="md:col-span-3">
                  <button type="submit" disabled={!newEmail || !newPassword} className="w-full md:w-auto px-6 py-2.5 bg-black text-white rounded-xl font-medium text-sm disabled:opacity-50 hover:bg-neutral-800 transition-colors">
                     Create User Account
                  </button>
               </div>
            </form>
         </div>

         {/* Users List */}
         <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50/50">
               <h3 className="font-bold">Active Builders ({users.length})</h3>
             </div>
             {users.length === 0 ? (
               <div className="p-8 text-center text-neutral-500 text-sm">No standard users have been provisioned yet.</div>
             ) : (
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                   <thead className="text-xs text-neutral-500 uppercase border-b border-neutral-100">
                     <tr>
                       <th className="px-6 py-4 font-semibold">User ID</th>
                       <th className="px-6 py-4 font-semibold">Name</th>
                       <th className="px-6 py-4 font-semibold">Email</th>
                       <th className="px-6 py-4 font-semibold">Role</th>
                       <th className="px-6 py-4 font-semibold">Joined At</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-neutral-100">
                     {users.map((user) => (
                       <tr key={user._id} className="hover:bg-neutral-50 transition-colors">
                         <td className="px-6 py-4 font-mono text-xs text-neutral-400">{user._id.slice(-6)}</td>
                         <td className="px-6 py-4 font-medium">{user.name || "N/A"}</td>
                         <td className="px-6 py-4 text-neutral-600">{user.email}</td>
                         <td className="px-6 py-4">
                            <span className="px-2.5 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-bold uppercase tracking-wider">{user.role}</span>
                         </td>
                         <td className="px-6 py-4 text-neutral-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             )}
         </div>
      </main>
    </div>
  );
}
