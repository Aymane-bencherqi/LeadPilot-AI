import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ClientWinningBlueprint } from '../components/PremiumReport/ClientWinningBlueprint';
import { RoleplaySimulator } from '../components/PremiumReport/RoleplaySimulator';
import { ConsultantFeedback } from '../components/PremiumReport/ConsultantFeedback';
import { AIThinkingAnimation } from '../components/AIThinkingAnimation';
import { Button } from '../components/ui/Button';
import { Bot } from 'lucide-react';
import api from '../api';

const BlueprintView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [opp, setOpp] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showSimulator, setShowSimulator] = useState(false);
  const [feedbackData, setFeedbackData] = useState<any>(null);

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

  const getBlueprintData = () => {
    if (!opp || !opp.leadAnalysis || !opp.leadAnalysis.rawAnalysisJson) return null;
    try {
      const parsed = JSON.parse(opp.leadAnalysis.rawAnalysisJson);
      return parsed.clientWinningBlueprint;
    } catch (e) {
      return null;
    }
  };

  const blueprintData = getBlueprintData();

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 relative z-10 custom-scrollbar">
        <Button variant="outline" className="mb-6 bg-slate-900 border-white/10 hover:bg-slate-800 text-white" onClick={() => navigate(`/opportunity/${id}`)}>
          &larr; Back to Opportunity
        </Button>
        {loading ? (
          <div className="flex-1 flex items-center justify-center h-full">
            <AIThinkingAnimation text="Loading Blueprint..." />
          </div>
        ) : opp ? (
          <div className="max-w-6xl mx-auto pb-12">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{opp.lead.companyName}</h1>
                <p className="text-slate-400">Client Winning Blueprint</p>
              </div>
              {!showSimulator && !feedbackData && (
                <Button 
                  className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2"
                  onClick={() => setShowSimulator(true)}
                >
                  <Bot className="w-5 h-5" /> Train Me Before Contacting
                </Button>
              )}
            </div>
            
            {showSimulator && !feedbackData ? (
              <div className="max-w-4xl mx-auto">
                <Button variant="ghost" className="mb-4 text-slate-400" onClick={() => setShowSimulator(false)}>Cancel Simulation</Button>
                <RoleplaySimulator 
                  opportunityId={id!} 
                  companyName={opp.lead.companyName} 
                  onFinish={(fb) => {
                    setFeedbackData(fb);
                    setShowSimulator(false);
                  }} 
                />
              </div>
            ) : feedbackData ? (
              <div className="max-w-4xl mx-auto">
                <Button variant="ghost" className="mb-4 text-slate-400" onClick={() => setFeedbackData(null)}>Back to Blueprint</Button>
                <ConsultantFeedback 
                  feedback={feedbackData}
                  onRetry={() => {
                    setFeedbackData(null);
                    setShowSimulator(true);
                  }}
                />
              </div>
            ) : blueprintData ? (
              <ClientWinningBlueprint data={blueprintData} isPremium={true} />
            ) : (
              <div className="text-center text-slate-500 py-12">
                This lead does not have a Client Winning Blueprint available. Generate a new analysis to see it.
              </div>
            )}
          </div>
        ) : (
          <p className="text-center text-slate-500 py-12">Opportunity not found.</p>
        )}
      </main>
    </div>
  );
};

export default BlueprintView;
