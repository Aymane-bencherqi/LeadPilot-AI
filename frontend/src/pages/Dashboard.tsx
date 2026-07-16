import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../AuthContext';
import { Activity, Sparkles, TrendingUp, DollarSign, Target, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api';
import { useNavigate } from 'react-router-dom';

type Opportunity = {
  id: number;
  lead: {
    companyName: string;
    industry: string;
  };
  stage: string;
  estimatedValue: number;
  revenuePotential: string;
  closingDifficulty: string;
  updatedAt: string;
};

const STAGES = [
  { id: 'ANALYZED', label: 'Analyzed' },
  { id: 'CONTACT_PLANNED', label: 'Contact Planned' },
  { id: 'CONTACTED', label: 'Contacted' },
  { id: 'REPLIED', label: 'Replied' },
  { id: 'MEETING_SCHEDULED', label: 'Meeting Set' },
  { id: 'PROPOSAL_SENT', label: 'Proposal Sent' },
  { id: 'NEGOTIATION', label: 'Negotiation' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      const res = await api.get('/opportunities');
      setOpportunities(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getPipelineValue = () => {
    return opportunities
      .filter(o => o.stage !== 'LOST' && o.stage !== 'WON')
      .reduce((sum, o) => sum + (o.estimatedValue || 0), 0);
  };

  const getWonValue = () => {
    return opportunities
      .filter(o => o.stage === 'WON')
      .reduce((sum, o) => sum + (o.estimatedValue || 0), 0);
  };

  const getMetrics = () => [
    { title: "Pipeline Value", value: `€${getPipelineValue().toLocaleString()}`, icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { title: "Revenue Won", value: `€${getWonValue().toLocaleString()}`, icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
    { title: "Active Deals", value: opportunities.filter(o => o.stage !== 'LOST' && o.stage !== 'WON').length.toString(), icon: Activity, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob pointer-events-none"></div>
      
      <Sidebar />
      
      <main className="flex-1 overflow-x-hidden overflow-y-auto p-10 relative z-10">
        
        <div className="max-w-[1400px] mx-auto space-y-8">
          {/* Header */}
          <header className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-black mb-2 tracking-tight flex items-center gap-3">
                Revenue Engine
                <Sparkles className="w-8 h-8 text-yellow-400" />
              </h1>
              <p className="text-slate-400 text-lg">Turn insights into closed deals. What will you win today?</p>
            </div>
            <button 
              onClick={() => navigate('/search')}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition-all"
            >
              + New Opportunity
            </button>
          </header>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getMetrics().map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`bg-slate-900/50 backdrop-blur-xl border ${stat.border} rounded-2xl p-6 shadow-xl`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  <div>
                    <h3 className="text-slate-400 font-medium">{stat.title}</h3>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Kanban Pipeline */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">Pipeline</h2>
            
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x">
              {STAGES.map((stage) => {
                const stageOpps = opportunities.filter(o => o.stage === stage.id);
                
                return (
                  <div key={stage.id} className="min-w-[320px] max-w-[320px] bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col snap-start shrink-0">
                    <div className="p-4 border-b border-white/5 flex justify-between items-center bg-slate-900/80 rounded-t-2xl">
                      <h3 className="font-semibold text-slate-300">{stage.label}</h3>
                      <span className="text-xs font-bold bg-slate-800 text-slate-400 px-2 py-1 rounded-full">{stageOpps.length}</span>
                    </div>
                    
                    <div className="p-4 flex flex-col gap-4 min-h-[200px]">
                      {stageOpps.length === 0 ? (
                        <div className="text-center py-8 text-slate-600 text-sm italic">Empty</div>
                      ) : (
                        stageOpps.map(opp => (
                          <motion.div 
                            layoutId={String(opp.id)}
                            key={opp.id}
                            onClick={() => navigate(`/opportunity/${opp.id}`)}
                            className="bg-slate-800/80 hover:bg-slate-700/80 border border-white/5 hover:border-indigo-500/50 rounded-xl p-4 cursor-pointer transition-all shadow-md group"
                          >
                            <h4 className="font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{opp.lead.companyName}</h4>
                            <p className="text-xs text-slate-400 mb-3">{opp.lead.industry}</p>
                            
                            <div className="flex justify-between items-center text-xs font-medium">
                              <span className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                                €{opp.estimatedValue || 0}
                              </span>
                              <span className={`px-2 py-1 rounded-md ${
                                opp.revenuePotential === 'Very High' ? 'text-indigo-400 bg-indigo-400/10' :
                                opp.revenuePotential === 'High' ? 'text-blue-400 bg-blue-400/10' :
                                'text-slate-400 bg-slate-800'
                              }`}>
                                {opp.revenuePotential} Potential
                              </span>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
