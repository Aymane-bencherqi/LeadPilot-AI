import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { PremiumDashboard } from '../components/PremiumReport/PremiumDashboard';
import { IntelligencePanel } from '../components/Intelligence/IntelligencePanel';
import { OutcomeModal } from '../components/Intelligence/OutcomeModal';
import { AIThinkingAnimation } from '../components/AIThinkingAnimation';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { ChevronRight, ArrowRight, TrendingUp, CheckCircle2, MessageSquare, Calendar, FileText, Sparkles } from 'lucide-react';
import api from '../api';
import { motion, AnimatePresence } from 'framer-motion';

const STAGES = [
  { id: 'ANALYZED', label: 'Analyzed' },
  { id: 'CONTACT_PLANNED', label: 'Contact Planned' },
  { id: 'CONTACTED', label: 'Contacted' },
  { id: 'REPLIED', label: 'Replied' },
  { id: 'MEETING_SCHEDULED', label: 'Meeting Set' },
  { id: 'PROPOSAL_SENT', label: 'Proposal Sent' },
  { id: 'NEGOTIATION', label: 'Negotiation' },
  { id: 'WON', label: 'Won' },
  { id: 'LOST', label: 'Lost' }
];

const OpportunityView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [opp, setOpp] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Action Center States
  const [activeTab, setActiveTab] = useState<'nextAction' | 'coach' | 'prep' | 'proposal'>('nextAction');
  const [nextAction, setNextAction] = useState<string>('');
  
  const [coachReply, setCoachReply] = useState('');
  const [coachResult, setCoachResult] = useState<any>(null);
  const [coaching, setCoaching] = useState(false);
  
  const [prepResult, setPrepResult] = useState<any>(null);
  const [prepping, setPrepping] = useState(false);
  
  const [proposalResult, setProposalResult] = useState<any>(null);
  const [proposing, setProposing] = useState(false);
  const [proposalBudget, setProposalBudget] = useState('');
  
  const [modalStage, setModalStage] = useState<string | null>(null);

  useEffect(() => {
    fetchOpportunity();
  }, [id]);

  const fetchOpportunity = async () => {
    try {
      const res = await api.get(`/opportunities/${id}`);
      setOpp(res.data);
      fetchNextAction(res.data.id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchNextAction = async (oppId: number) => {
    try {
      const res = await api.get(`/opportunities/${oppId}/next-action`);
      setNextAction(res.data.action);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStage = async (newStage: string) => {
    try {
      const res = await api.put(`/opportunities/${id}/stage`, { stage: newStage });
      setOpp(res.data);
      fetchNextAction(res.data.id);
      
      if (['WON', 'LOST', 'REPLIED'].includes(newStage)) {
        setModalStage(newStage);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateValue = async (val: string) => {
    try {
      const res = await api.put(`/opportunities/${id}/value`, { value: parseFloat(val) || 0 });
      setOpp(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCoach = async () => {
    if (!coachReply) return;
    setCoaching(true);
    try {
      const res = await api.post(`/opportunities/${id}/coach`, { reply: coachReply });
      setCoachResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setCoaching(false);
    }
  };

  const handlePrep = async () => {
    setPrepping(true);
    try {
      const res = await api.get(`/opportunities/${id}/meeting-prep`);
      setPrepResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setPrepping(false);
    }
  };

  const handleProposal = async () => {
    setProposing(true);
    try {
      const res = await api.post(`/opportunities/${id}/proposal`, { budget: proposalBudget });
      setProposalResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setProposing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <AIThinkingAnimation text="Loading Opportunity..." />
        </div>
      </div>
    );
  }

  if (!opp) return <div className="text-white p-10">Not found</div>;

  const currentStageIndex = STAGES.findIndex(s => s.id === opp.stage);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-hidden flex flex-col relative z-10">
        
        {/* Header */}
        <header className="p-6 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl flex justify-between items-center z-20 shrink-0">
          <div>
            <div className="flex items-center gap-3 text-sm text-slate-400 mb-1">
              <button onClick={() => navigate('/dashboard')} className="hover:text-indigo-400 transition-colors">Pipeline</button>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-200 font-medium">{opp.lead.companyName}</span>
            </div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              {opp.lead.companyName}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-slate-950/50 rounded-xl px-4 py-2 border border-white/5 flex items-center gap-3">
              <span className="text-sm text-slate-400">Deal Value:</span>
              <div className="flex items-center">
                <span className="text-emerald-400 font-bold mr-1">€</span>
                <input 
                  type="number" 
                  className="bg-transparent border-none text-white font-bold w-24 focus:outline-none focus:ring-0 p-0"
                  defaultValue={opp.estimatedValue || 0}
                  onBlur={(e) => updateValue(e.target.value)}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Two Panel Layout */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: Sales Dossier */}
          <div className="w-2/3 overflow-y-auto p-8 border-r border-white/5 bg-slate-950/50 custom-scrollbar">
            <div className="max-w-5xl">
              <h2 className="text-xl font-bold text-white mb-6">Sales Dossier</h2>
              {opp.leadAnalysis ? (
                <>
                  <PremiumDashboard analysis={{ analysisData: JSON.parse(opp.leadAnalysis.rawAnalysisJson) }} opportunityId={opp.id} />
                  <IntelligencePanel industry={opp.lead.industry || 'Unknown'} />
                </>
              ) : (
                <p className="text-slate-400">No analysis data available.</p>
              )}
            </div>
          </div>

          {/* Right Panel: Action Center */}
          <div className="w-1/3 flex flex-col bg-slate-900/30">
            
            {/* Stage Tracker */}
            <div className="p-6 border-b border-white/5 bg-slate-900/50">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Pipeline Stage</h3>
              <div className="space-y-2">
                {STAGES.map((stage, i) => (
                  <button
                    key={stage.id}
                    onClick={() => updateStage(stage.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all border ${
                      opp.stage === stage.id 
                        ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-300' 
                        : i < currentStageIndex
                        ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                        : 'bg-slate-950/50 border-white/5 text-slate-500 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-medium text-sm">{stage.label}</span>
                    {i < currentStageIndex ? <CheckCircle2 className="w-4 h-4" /> : null}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Assistant Tabs */}
            <div className="flex border-b border-white/5 bg-slate-900/80">
              <button 
                onClick={() => setActiveTab('nextAction')}
                className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'nextAction' ? 'text-indigo-400 border-indigo-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
              >
                Next Action
              </button>
              <button 
                onClick={() => setActiveTab('coach')}
                className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'coach' ? 'text-indigo-400 border-indigo-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
              >
                Coach
              </button>
              <button 
                onClick={() => setActiveTab('prep')}
                className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'prep' ? 'text-indigo-400 border-indigo-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
              >
                Prep
              </button>
              <button 
                onClick={() => setActiveTab('proposal')}
                className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'proposal' ? 'text-indigo-400 border-indigo-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
              >
                Proposal
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              
              {activeTab === 'nextAction' && (
                <div className="space-y-6">
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-indigo-400" />
                      <h3 className="font-bold text-indigo-300">Next Best Action</h3>
                    </div>
                    <p className="text-white text-lg leading-relaxed font-medium">
                      {nextAction || 'Calculating...'}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'coach' && (
                <div className="space-y-6">
                  <p className="text-sm text-slate-400">Paste their reply below to get objection handling advice.</p>
                  <textarea 
                    value={coachReply}
                    onChange={(e) => setCoachReply(e.target.value)}
                    placeholder="e.g., We don't have the budget right now..."
                    className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 min-h-[120px]"
                  />
                  <Button onClick={handleCoach} disabled={coaching || !coachReply} className="w-full bg-indigo-600 hover:bg-indigo-700">
                    {coaching ? 'Analyzing...' : 'Analyze Reply'}
                  </Button>
                  
                  {coachResult && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-4 border-t border-white/5">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">True Meaning</span>
                        <p className="text-sm text-slate-300">{coachResult.meaning}</p>
                      </div>
                      <div>
                        <span className="text-xs text-indigo-400 uppercase tracking-wider block mb-1">Suggested Response</span>
                        <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-lg text-sm text-indigo-100">
                          {coachResult.suggestedResponse}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Alternative Approach</span>
                        <p className="text-sm text-slate-400">{coachResult.alternativeApproach}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {activeTab === 'prep' && (
                <div className="space-y-6">
                  <p className="text-sm text-slate-400">Generate a custom preparation guide before your meeting.</p>
                  <Button onClick={handlePrep} disabled={prepping} className="w-full bg-indigo-600 hover:bg-indigo-700">
                    {prepping ? 'Preparing...' : 'Generate Prep Guide'}
                  </Button>
                  
                  {prepResult && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-4 border-t border-white/5">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Suggested Structure</span>
                        <p className="text-sm text-slate-300">{prepResult.suggestedStructure}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Discovery Questions</span>
                        <ul className="space-y-2">
                          {prepResult.questions.map((q: string, i: number) => (
                            <li key={i} className="text-sm text-slate-300 flex gap-2"><span className="text-indigo-400">•</span> {q}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs text-rose-400 uppercase tracking-wider block mb-2">Topics to Avoid</span>
                        <ul className="space-y-1">
                          {prepResult.topicsToAvoid.map((q: string, i: number) => (
                            <li key={i} className="text-sm text-slate-400 flex gap-2"><span className="text-rose-400">×</span> {q}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs text-emerald-400 uppercase tracking-wider block mb-2">Closing Strategy</span>
                        <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg text-sm text-emerald-100">
                          {prepResult.closingStrategy}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {activeTab === 'proposal' && (
                <div className="space-y-6">
                  <p className="text-sm text-slate-400">Generate a professional proposal structure.</p>
                  <Input 
                    placeholder="Estimated Budget (e.g. 5000)" 
                    value={proposalBudget}
                    onChange={(e) => setProposalBudget(e.target.value)}
                    className="bg-slate-950 border-white/10"
                  />
                  <Button onClick={handleProposal} disabled={proposing} className="w-full bg-indigo-600 hover:bg-indigo-700">
                    {proposing ? 'Drafting...' : 'Draft Proposal Structure'}
                  </Button>
                  
                  {proposalResult && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-4 border-t border-white/5">
                      <div>
                        <span className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Document Structure</span>
                        <pre className="text-sm text-slate-300 font-sans whitespace-pre-wrap">{proposalResult.structure}</pre>
                      </div>
                      <div>
                        <span className="text-xs text-indigo-400 uppercase tracking-wider block mb-2">Key Deliverables</span>
                        <ul className="space-y-2">
                          {proposalResult.keyDeliverables.map((q: string, i: number) => (
                            <li key={i} className="text-sm text-slate-300 flex gap-2"><span className="text-indigo-400">✓</span> {q}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs text-emerald-400 uppercase tracking-wider block mb-2">Call to Action</span>
                        <p className="text-sm text-emerald-300 italic">"{proposalResult.callToAction}"</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
      
      <OutcomeModal 
        isOpen={!!modalStage} 
        onClose={() => setModalStage(null)} 
        opportunityId={Number(id)}
        stage={modalStage || ''}
        onSuccess={() => setModalStage(null)}
      />
    </div>
  );
};

export default OpportunityView;
