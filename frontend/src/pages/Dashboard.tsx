import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../AuthContext';
import { Users, Mail, Activity, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { title: "Total Leads Analyzed", value: "124", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { title: "Emails Generated", value: "89", icon: Mail, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
    { title: "Average Confidence", value: "82%", icon: Activity, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Global Ambient Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000 pointer-events-none"></div>

      <Sidebar />
      
      <main className="flex-1 overflow-y-auto p-10 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto space-y-8"
        >
          {/* Header */}
          <header className="mb-10">
            <h1 className="text-4xl font-black mb-2 tracking-tight flex items-center gap-3">
              Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">{user?.email?.split('@')[0]}</span>
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </h1>
            <p className="text-slate-400 text-lg">Here's what's happening with your sales intelligence today.</p>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-slate-900/50 backdrop-blur-xl border ${stat.border} rounded-2xl p-6 relative overflow-hidden group hover:border-slate-700 transition-colors shadow-2xl`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bg} rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <h3 className="text-slate-400 font-medium mb-1">{stat.title}</h3>
                  <div className="flex items-end gap-3">
                    <p className="text-4xl font-bold text-white tracking-tight">{stat.value}</p>
                    <span className="flex items-center text-emerald-400 text-sm font-semibold mb-1">
                      <TrendingUp className="w-4 h-4 mr-1"/> +12%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity Placeholder */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 shadow-xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white">Recent Intelligence</h2>
              <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View all →</button>
            </div>
            
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5">
              <div className="bg-indigo-500/10 p-4 rounded-full mb-4">
                <Search className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">No recent searches yet</h3>
              <p className="text-slate-400 mb-6 max-w-sm">Start analyzing leads to see your intelligence feed populate here.</p>
              <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/20">
                Analyze a Prospect
              </button>
            </div>
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
