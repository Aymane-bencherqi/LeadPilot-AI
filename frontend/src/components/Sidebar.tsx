import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, History, LogOut, CreditCard, Rocket, User } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { motion } from 'framer-motion';

export const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Search Leads', path: '/search-leads', icon: Search },
    { name: 'History', path: '/history', icon: History },
    { name: 'My Profile', path: '/profile', icon: User },
    { name: 'Upgrade', path: '/pricing', icon: CreditCard },
  ];

  return (
    <div className="w-64 border-r border-white/10 bg-background/40 backdrop-blur-xl h-screen flex flex-col relative z-20">
      <div className="p-6 border-b border-white/5 flex items-center gap-3">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
          <Rocket className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">
          LeadPilot
        </span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden ${
                isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <Icon className={`h-5 w-5 relative z-10 transition-colors ${isActive ? 'text-indigo-400' : 'group-hover:text-indigo-400'}`} />
              <span className="relative z-10">{item.name}</span>
              
              {item.name === 'Upgrade' && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-white/5">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-left text-slate-400 hover:bg-white/5 hover:text-white transition-all group"
        >
          <LogOut className="h-5 w-5 group-hover:text-red-400 transition-colors" />
          Logout
        </button>
      </div>
    </div>
  );
};
