import React from 'react';
import { Target, CheckCircle2, AlertOctagon, RefreshCw, BarChart } from 'lucide-react';
import { Button } from '../ui/Button';

export const ConsultantFeedback = ({ feedback, onRetry }: { feedback: any, onRetry: () => void }) => {
  if (!feedback) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-2xl font-black text-white flex items-center gap-2 mb-2">
              <BarChart className="w-6 h-6 text-indigo-400" />
              Consultant Feedback
            </h3>
            <p className="text-slate-400">Analysis of your roleplay performance</p>
          </div>
          <Button variant="outline" onClick={onRetry} className="gap-2">
            <RefreshCw className="w-4 h-4" /> Try Again
          </Button>
        </div>

        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800/50 mb-8">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Overall Performance</h4>
          <p className="text-white text-lg font-medium leading-relaxed">{feedback.overallPerformance}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {feedback.categories?.map((cat: any, idx: number) => (
            <div key={idx} className="bg-slate-800/30 p-5 rounded-xl border border-slate-700/50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-slate-200 font-bold">{cat.name}</h4>
                <span className="bg-indigo-500/20 text-indigo-300 font-bold px-2 py-1 rounded text-sm">
                  {cat.score}
                </span>
              </div>
              <p className="text-slate-400 text-sm">{cat.feedback}</p>
            </div>
          ))}
        </div>

        {feedback.coachingAdvice && feedback.coachingAdvice.length > 0 && (
          <div>
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Target className="w-4 h-4" /> Coaching Advice
            </h4>
            <div className="space-y-4">
              {feedback.coachingAdvice.map((advice: any, idx: number) => (
                <div key={idx} className="bg-amber-500/5 border border-amber-500/10 p-5 rounded-xl">
                  <div className="flex gap-3 mb-3">
                    <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-rose-400 uppercase">You did this:</span>
                      <p className="text-slate-300 text-sm mt-1">{advice.mistake}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-emerald-400 uppercase">Do this instead:</span>
                      <p className="text-slate-300 text-sm mt-1">{advice.correction}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
