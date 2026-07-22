import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { MissionHub } from '../components/Execution/MissionHub';
import { OutcomeModal } from '../components/Intelligence/OutcomeModal';
import { AIThinkingAnimation } from '../components/AIThinkingAnimation';
import { Button } from '../components/ui/Button';
import { ChevronRight, CheckCircle2, Bot, AlertTriangle, Loader2, Database } from 'lucide-react';
import api from '../api';
import { motion } from 'framer-motion';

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
  const [crmLoading, setCrmLoading] = useState(false);
  

  const [coachReply, setCoachReply] = useState('');
  const [coachResult, setCoachResult] = useState<any>(null);
  const [coaching, setCoaching] = useState(false);
  const [coachDrawerOpen, setCoachDrawerOpen] = useState(false);
  
  const [modalStage, setModalStage] = useState<string | null>(null);

  useEffect(() => {
    fetchOpportunity();
  }, [id]);

  const fetchOpportunity = async () => {
    try {
      const res = await api.get(`/opportunities/${id}`);
      setOpp(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePushToCrm = async () => {
    setCrmLoading(true);
    try {
      const res = await api.post(`/opportunities/${id}/crm/push`);
      alert(`Success! ${res.data.message}`);
    } catch (err) {
      console.error(err);
      alert('Failed to push to CRM');
    } finally {
      setCrmLoading(false);
    }
  };

  const updateStage = async (newStage: string) => {
    try {
      const res = await api.put(`/opportunities/${id}/stage`, { stage: newStage });
      setOpp(res.data);
      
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

  const handleReanalyze = async () => {
    if (!opp?.lead) return;
    setLoading(true);
    try {
      const res = await api.post('/leads/analyze', opp.lead);
      if (res.data.opportunityId == id) {
        await fetchOpp();
      } else {
        navigate(`/opportunity/${res.data.opportunityId}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 flex items-center gap-2"
                onClick={handlePushToCrm}
                disabled={crmLoading}
              >
                {crmLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                {crmLoading ? "Pushing..." : "Push to CRM"}
              </Button>
              <Button onClick={() => setCoachDrawerOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 font-bold px-4 py-2 flex items-center gap-2">
                <Bot className="w-4 h-4" /> Live Sales Coach
              </Button>
            </div>
          </div>
        </header>

        {/* Full-width Layout */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-950/50 custom-scrollbar relative">
            <div className="max-w-5xl mx-auto">
              {opp.leadAnalysis ? (
                JSON.parse(opp.leadAnalysis.rawAnalysisJson)?.dealProgressionEngine ? (
                  <>
                    <MissionHub 
                      engine={JSON.parse(opp.leadAnalysis.rawAnalysisJson)?.dealProgressionEngine} 
                      opportunityId={opp.id}
                      onUpdateOpp={setOpp}
                    />
                  </>
                ) : (
                  <div className="text-center p-12 border border-slate-800 rounded-3xl bg-slate-900/50 mt-8">
                    <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-6 opacity-80" />
                    <h3 className="text-white font-black text-2xl mb-2">Analysis Outdated</h3>
                    <p className="text-slate-400 max-w-md mx-auto text-lg mb-8">
                      This lead was analyzed using an older version of LeadPilot before the Execution Hub was introduced.
                    </p>
                    <Button onClick={handleReanalyze} className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 text-lg font-bold rounded-xl shadow-lg shadow-indigo-500/20">
                      Regenerate Plan Now
                    </Button>
                  </div>
                )
              ) : (
                <p className="text-slate-400">No analysis data available.</p>
              )}
            </div>
        </div>
      </main>

      {/* Coach Drawer / Modal */}
      {coachDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setCoachDrawerOpen(false)}></div>
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="w-full max-w-md bg-slate-900 border-l border-white/10 h-full relative z-10 flex flex-col"
          >
            <div className="p-4 bg-indigo-900/20 border-b border-indigo-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bot className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-indigo-300">Live Sales Coach</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setCoachDrawerOpen(false)} className="text-slate-400 hover:text-white">Close</Button>
            </div>
            
            <div className="p-6 border-b border-white/5 bg-slate-900/50 shrink-0">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Pipeline Stage</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-2">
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

            <div className="p-6 flex-1 flex flex-col overflow-y-auto custom-scrollbar">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6 shadow-inner text-sm text-slate-300">
                <p className="mb-2"><strong>Coach:</strong> How can I help you win this deal? Paste the prospect's reply, tell me an objection, or ask for pricing strategy.</p>
              </div>

              <div className="space-y-4 flex-1 flex flex-col">
                <textarea 
                  value={coachReply}
                  onChange={(e) => setCoachReply(e.target.value)}
                  placeholder="e.g., Prospect said: 'We are too small for this right now...'"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 min-h-[120px] flex-1"
                />
                <Button onClick={handleCoach} disabled={coaching || !coachReply} className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold py-4 shadow-lg shadow-indigo-500/20 shrink-0">
                  {coaching ? 'Consulting Playbook...' : 'Get Coaching Advice'}
                </Button>
                
                {coachResult && (
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 animate-in fade-in slide-in-from-bottom-4 shrink-0 mt-4">
                    <h4 className="text-white font-bold text-sm mb-3">Coach's Assessment</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">True Meaning</div>
                        <p className="text-sm text-slate-300 bg-slate-900/50 p-2 rounded">{coachResult.meaning}</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mb-1">Suggested Response</div>
                        <p className="text-sm text-emerald-300 bg-emerald-500/10 p-2 rounded border border-emerald-500/20">{coachResult.suggestedResponse}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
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
