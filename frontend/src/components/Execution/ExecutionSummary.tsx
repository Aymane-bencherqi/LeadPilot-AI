import React from 'react';
import { Target, AlertTriangle, TrendingUp, Clock, Zap } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

interface ExecutionSummaryProps {
  blueprint: any;
  confidence: any;
}

export const ExecutionSummary: React.FC<ExecutionSummaryProps> = ({ blueprint, confidence }) => {
  if (!blueprint) return null;

  const biggestOpportunity = blueprint.whyYouCanWin?.biggestOpportunity || "Uncover pain points during discovery";
  const biggestRisk = blueprint.whyYouCanWin?.biggestRisk || "Prospect may ghost after proposal";
  const prepTime = blueprint.missionMode?.totalPreparationTime || "Unknown";
  
  // Calculate a mock probability based on difficulty or confidence
  let probability = "Medium";
  let probColor = "text-amber-400";
  let probBg = "bg-amber-500/10";
  
  if (confidence?.level === "High" || blueprint.missionMode?.difficulty === "Easy") {
    probability = "High";
    probColor = "text-emerald-400";
    probBg = "bg-emerald-500/10";
  } else if (confidence?.level === "Low" || blueprint.missionMode?.difficulty === "Hard") {
    probability = "Low";
    probColor = "text-rose-400";
    probBg = "bg-rose-500/10";
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Zap className="w-5 h-5 text-indigo-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Execution Summary</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Biggest Opportunity */}
        <Card className="bg-slate-900 border-slate-800 shadow-md">
          <CardContent className="p-5">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              Biggest Opportunity
            </div>
            <p className="text-slate-200 font-medium text-sm leading-snug">{biggestOpportunity}</p>
          </CardContent>
        </Card>

        {/* Biggest Risk */}
        <Card className="bg-slate-900 border-slate-800 shadow-md">
          <CardContent className="p-5">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" />
              Biggest Risk
            </div>
            <p className="text-slate-200 font-medium text-sm leading-snug">{biggestRisk}</p>
          </CardContent>
        </Card>

        {/* Probability */}
        <Card className={`bg-slate-900 border-slate-800 shadow-md relative overflow-hidden`}>
          <div className={`absolute top-0 right-0 w-16 h-16 ${probBg} rounded-bl-full`}></div>
          <CardContent className="p-5 relative z-10">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <TrendingUp className={`w-4 h-4 ${probColor}`} />
              Win Probability
            </div>
            <div className={`text-2xl font-black ${probColor}`}>{probability}</div>
          </CardContent>
        </Card>

        {/* Preparation Time */}
        <Card className="bg-slate-900 border-slate-800 shadow-md">
          <CardContent className="p-5">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              Total Prep Time
            </div>
            <div className="text-2xl font-black text-indigo-400">{prepTime}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
