import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Star, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../AuthContext';

const Pricing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/30">
      
      {/* Navigation Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b bg-white">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">
            LeadPilot AI
          </span>
        </div>
        <nav className="flex gap-4 items-center">
          {user ? (
            <Button variant="outline" onClick={() => navigate('/dashboard')} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          )}
        </nav>
      </header>
      
      {/* Hero Section */}
      <section className="px-4 pt-20 pb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
          Pricing that grows with your <span className="text-indigo-600">sales pipeline.</span>
        </h1>
        <p className="text-lg text-slate-600 font-medium">
          Whether you are an independent freelancer or a growing agency, our plans are designed around your maturity, not feature overload.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-24 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* FREE PLAN */}
        <div className="bg-white rounded-3xl p-8 border shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Free</h2>
          <p className="text-slate-500 text-sm mb-6 h-10">Experience the intelligence of LeadPilot risk-free.</p>
          <div className="mb-8">
            <span className="text-4xl font-black text-slate-900">€0</span>
            <span className="text-slate-500 font-medium">/mo</span>
          </div>
          <Link to="/register" className="mt-auto">
            <Button variant="outline" className="w-full font-bold h-12 rounded-xl">Get Started</Button>
          </Link>
          <ul className="mt-8 space-y-4 text-sm text-slate-700">
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Analyze up to 5 prospects per month to see the value.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Discover specific sales opportunities using the Opportunity Engine.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Evaluate prospect fit using basic business profiles.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Access your 5 most recent reports.</li>
          </ul>
        </div>

        {/* SOLO PLAN (HIGHLIGHTED) */}
        <div className="bg-white rounded-3xl p-8 border-2 border-indigo-600 shadow-xl relative flex flex-col transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider flex items-center gap-1 shadow-md">
            <Star className="w-3 h-3 fill-current" /> MOST POPULAR
          </div>
          <h2 className="text-2xl font-bold text-indigo-900 mb-2">Solo</h2>
          <p className="text-slate-600 text-sm mb-6 h-10">The complete toolkit for freelancers, consultants, and creators.</p>
          <div className="mb-8">
            <span className="text-4xl font-black text-slate-900">€19</span>
            <span className="text-slate-500 font-medium">/mo</span>
          </div>
          <Link to={user ? "/dashboard" : "/register"} className="mt-auto">
            <Button className="w-full font-bold h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">Upgrade to Solo</Button>
          </Link>
          <ul className="mt-8 space-y-4 text-sm text-slate-700 font-medium">
            <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0"/> Everything in Free, plus:</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Analyze up to 100 prospects per month without worrying about limits.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Generate outreach tailored to both your exact skills and the prospect.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Export clean PDFs to share directly with your leads.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Uncover hidden objections with Advanced Risk Analysis.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Unlimited report history and prospect saving.</li>
          </ul>
        </div>

        {/* TEAM PLAN */}
        <div className="bg-white rounded-3xl p-8 border shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Team</h2>
          <p className="text-slate-500 text-sm mb-6 h-10">Powerful collaboration for growing agencies and sales teams.</p>
          <div className="mb-8">
            <span className="text-4xl font-black text-slate-900">€49</span>
            <span className="text-slate-500 font-medium">/mo</span>
          </div>
          <Link to={user ? "/dashboard" : "/register"} className="mt-auto">
            <Button variant="outline" className="w-full font-bold h-12 rounded-xl">Upgrade to Team</Button>
          </Link>
          <ul className="mt-8 space-y-4 text-sm text-slate-700">
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Everything in Solo, plus:</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Analyze up to 500 prospects per month.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Share reports and profiles seamlessly across your entire workspace.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> White-label PDF exports with your own agency branding.</li>
            <li className="flex gap-3"><Check className="w-5 h-5 text-indigo-500 shrink-0"/> Priority access to new AI models and CRM integrations (Coming soon).</li>
          </ul>
        </div>

      </section>

    </div>
  );
};

export default Pricing;
