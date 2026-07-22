import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckCircle2, AlertOctagon, BrainCircuit, Play, Loader2, Target, TrendingUp, Clock, Copy, AlertTriangle, Lightbulb, BookOpen, Award, MessageSquare } from 'lucide-react';

interface MissionHubProps {
  engine: any;
  opportunityId?: string | number;
  onUpdateOpp?: (opp: any) => void;
}

export const MissionHub: React.FC<MissionHubProps> = ({ engine, opportunityId, onUpdateOpp }) => {
  const [generating, setGenerating] = useState(false);
  const [completing, setCompleting] = useState(false);
  
  if (!engine || !engine.nextMission) return null;
  
  const mission = engine.nextMission;

  const handleGenerateAsset = async () => {
    if (!opportunityId || !onUpdateOpp) return;
    setGenerating(true);
    try {
      const api = (await import('../../api')).default;
      // We need a generate endpoint that handles the new mission structure
      // For now, we can just re-use the old one with index 0, or add a specific one.
      // Assuming the backend still uses the array, wait, backend uses step index.
      // Actually, since there's no array, the backend `generateMissionAsset` needs the mission object.
      // We can POST the mission object directly.
      const res = await api.post(`/opportunities/${opportunityId}/missions/generate-single`, mission);
      onUpdateOpp(res.data);
    } catch (err) {
      console.error("Failed to generate asset", err);
    } finally {
      setGenerating(false);
    }
  };

  const handleCompleteMission = async () => {
    if (!opportunityId || !onUpdateOpp) return;
    setCompleting(true);
    try {
      const api = (await import('../../api')).default;
      
      // Complete mission
      await api.post(`/opportunities/${opportunityId}/missions/complete`, { missionName: mission.objective });
      
      // Fetch opportunity to get the Lead
      const oppRes = await api.get(`/opportunities/${opportunityId}`);
      const lead = oppRes.data.lead;
      
      // Trigger re-analysis
      await api.post('/leads/analyze', lead);
      
      // Fetch the updated opportunity and update state
      const updatedOppRes = await api.get(`/opportunities/${opportunityId}`);
      onUpdateOpp(updatedOppRes.data);
    } catch (err) {
      console.error("Failed to complete mission", err);
    } finally {
      setCompleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <Target className="w-6 h-6 text-indigo-400" /> Current Mission
        </h2>
        <div className="bg-slate-900 px-4 py-2 rounded-full border border-slate-800 flex items-center gap-3">
          <span className="text-sm text-slate-400 font-medium">Closing Probability:</span>
          <span className="text-emerald-400 font-black text-lg">{engine.currentClosingProbability}%</span>
          <TrendingUp className="w-4 h-4 text-emerald-500" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8">
        <Card className="bg-slate-950 border-indigo-500/30 shadow-2xl relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <CardContent className="p-8 relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-bold border border-indigo-500/20 inline-flex items-center gap-1 mb-4">
                  <AlertOctagon className="w-3 h-3"/>Alex's Next Move
                </div>
                <h2 className="text-3xl font-black text-white mb-3">{mission.objective}</h2>
                <p className="text-slate-400 text-lg leading-relaxed">{mission.whyItMatters}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Estimated Time</div>
                  <div className="text-lg text-white font-medium">{mission.estimatedTimeMinutes} mins</div>
                </div>
              </div>
              <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-900/30 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Reward</div>
                  <div className="text-lg text-emerald-400 font-bold">+{mission.rewardProbabilityIncrease}% Probability</div>
                </div>
              </div>
            </div>

            {mission.missionAnalysis && (
              <div className="bg-slate-900/60 border-l-4 border-amber-500 rounded-r-xl p-6 mb-8 relative">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-amber-500" />
                  <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm">🧠 Alex's Thoughts</h3>
                </div>
                <p className="text-slate-200 text-base leading-relaxed">{mission.missionAnalysis}</p>
              </div>
            )}

            <div className="flex-1 space-y-6">
              {mission.generatedAssetType && (
                <div className="bg-slate-950/80 border border-slate-700/50 rounded-xl overflow-hidden shadow-inner flex flex-col min-h-[250px]">
                  <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex justify-between items-center shrink-0">
                    <span className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                      <BrainCircuit className="w-4 h-4 text-indigo-400" /> {mission.generatedAssetType}
                    </span>
                    <div className="flex items-center gap-2">
                      {mission.assetContent ? (
                        <Button variant="ghost" size="sm" className="text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10" onClick={() => navigator.clipboard.writeText(mission.assetContent)}>
                          <Copy className="w-3 h-3 mr-1" /> Copy
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white"
                          onClick={handleGenerateAsset}
                          disabled={generating}
                        >
                          {generating ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Play className="w-3 h-3 mr-1" />}
                          {generating ? "Generating..." : "Generate AI Asset"}
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="p-6 text-slate-200 text-base whitespace-pre-wrap font-mono overflow-y-auto flex-1 custom-scrollbar leading-relaxed">
                    {generating ? (
                      <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                        <p className="animate-pulse">Generating {mission.generatedAssetType}...</p>
                      </div>
                    ) : (
                      mission.assetContent || (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 italic text-center p-8">
                          <BrainCircuit className="w-12 h-12 mb-4 opacity-20" />
                          <p>Click "Generate AI Asset" to let LeadPilot write this for you.</p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {mission.followUpStrategy && (
                <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
                  <div className="flex items-center gap-2 mb-3 text-indigo-400">
                    <MessageSquare className="w-4 h-4" />
                    <h4 className="font-bold text-sm uppercase tracking-wide">Alex says — if they don't reply...</h4>
                  </div>
                  <p className="text-slate-300 text-sm">{mission.followUpStrategy}</p>
                </div>
              )}
            </div>

            {/* Coaching Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {mission.freelancerAdvice && (
                <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-emerald-400">
                    <Lightbulb className="w-4 h-4" />
                    <h4 className="font-bold text-sm uppercase tracking-wide">Alex's Hard Truth</h4>
                  </div>
                  <p className="text-emerald-100/70 text-sm">{mission.freelancerAdvice}</p>
                </div>
              )}
              {mission.todaysLesson && (
                <div className="bg-blue-950/20 border border-blue-900/50 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-blue-400">
                    <BookOpen className="w-4 h-4" />
                    <h4 className="font-bold text-sm uppercase tracking-wide">Your Mistake Right Now</h4>
                  </div>
                  <p className="text-blue-100/70 text-sm">{mission.todaysLesson}</p>
                </div>
              )}
              {mission.bonusChallenge && (
                <div className="bg-purple-950/20 border border-purple-900/50 rounded-xl p-5 md:col-span-2">
                  <div className="flex items-center gap-2 mb-3 text-purple-400">
                    <Award className="w-4 h-4" />
                    <h4 className="font-bold text-sm uppercase tracking-wide">Alex's Challenge for You</h4>
                  </div>
                  <p className="text-purple-100/70 text-sm">{mission.bonusChallenge}</p>
                </div>
              )}
            </div>

            {mission.honestOpinion && (
              <div className="mt-8 bg-slate-950 border border-amber-900/30 rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <BrainCircuit className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-bold text-amber-400 uppercase tracking-widest">Alex's Verdict</span>
                </div>
                <p className="text-white text-base font-normal max-w-2xl leading-relaxed">
                  {mission.honestOpinion}
                </p>
              </div>
            )}

            <div className="mt-10 pt-6 border-t border-slate-800 flex justify-center">
              <Button 
                onClick={handleCompleteMission}
                disabled={completing}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-12 py-6 text-lg rounded-xl flex items-center gap-3 shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105"
              >
                {completing ? <Loader2 className="w-6 h-6 animate-spin" /> : <CheckCircle2 className="w-6 h-6" />}
                {completing ? "Updating Strategy..." : "Mission Complete"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
