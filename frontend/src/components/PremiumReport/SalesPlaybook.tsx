import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { MessageSquare, Zap, Target, ArrowRight, ShieldAlert, CalendarCheck, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const SalesPlaybook = ({ data }: { data: any }) => {
  if (!data) return null;

  const steps = [
    {
      id: 'firstContact',
      title: 'Step 1 — First Contact',
      icon: <Target className="w-5 h-5 text-indigo-400" />,
      color: 'border-indigo-500/30 bg-indigo-500/10',
      data: data.firstContact
    },
    {
      id: 'conversationStarter',
      title: 'Step 2 — Conversation Starter',
      icon: <MessageSquare className="w-5 h-5 text-emerald-400" />,
      color: 'border-emerald-500/30 bg-emerald-500/10',
      data: data.conversationStarter
    },
    {
      id: 'buildInterest',
      title: 'Step 3 — Build Interest',
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      color: 'border-yellow-500/30 bg-yellow-500/10',
      data: data.buildInterest
    },
    {
      id: 'handleObjections',
      title: 'Step 4 — Handle Likely Objections',
      icon: <ShieldAlert className="w-5 h-5 text-red-400" />,
      color: 'border-red-500/30 bg-red-500/10',
      data: data.handleObjections
    },
    {
      id: 'closeMeeting',
      title: 'Step 5 — Close the Meeting',
      icon: <CalendarCheck className="w-5 h-5 text-blue-400" />,
      color: 'border-blue-500/30 bg-blue-500/10',
      data: data.closeMeeting
    },
    {
      id: 'afterMeeting',
      title: 'Step 6 — After the Meeting',
      icon: <FileText className="w-5 h-5 text-purple-400" />,
      color: 'border-purple-500/30 bg-purple-500/10',
      data: data.afterMeeting
    }
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-3 mb-2">
              <Zap className="w-7 h-7 text-yellow-400 fill-yellow-400" /> AI Sales Playbook
            </h2>
            <p className="text-indigo-200/80 max-w-2xl">
              A highly personalized, step-by-step roadmap to close this prospect. Adapted specifically to your unique business profile and the prospect's observed weaknesses.
            </p>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Vertical line connecting timeline */}
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-500/50 via-slate-700 to-transparent z-0 hidden md:block"></div>
        
        <div className="space-y-6 relative z-10">
          {steps.map((step, index) => {
            if (!step.data) return null;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Step Icon / Number */}
                <div className="hidden md:flex flex-col items-center mt-2 shrink-0 relative">
                  <div className={`w-12 h-12 rounded-full border-2 ${step.color} flex items-center justify-center bg-slate-900 shadow-xl z-10`}>
                    {step.icon}
                  </div>
                </div>

                <Card className="flex-1 bg-slate-900/40 backdrop-blur-md border border-white/10 shadow-xl hover:border-white/20 transition-all duration-300 overflow-hidden w-full">
                  <CardHeader className="border-b border-white/5 pb-4 bg-slate-950/30">
                    <CardTitle className="text-white text-lg flex items-center gap-2">
                      <span className="md:hidden">{step.icon}</span>
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-5 space-y-5">
                    
                    {/* Goal & Action */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Objective</div>
                        <p className="text-white font-medium">{step.data.objective}</p>
                        <p className="text-sm text-slate-400 italic">Why: {step.data.whyItMatters}</p>
                      </div>
                      
                      <div className="bg-indigo-950/30 p-4 rounded-xl border border-indigo-500/20">
                        <div className="text-xs uppercase tracking-wider text-indigo-400 font-bold mb-2">Recommended Action</div>
                        <p className="text-indigo-100 font-medium leading-relaxed">{step.data.recommendedAction}</p>
                      </div>
                    </div>

                    {/* Practical Tips */}
                    {step.data.practicalTips && step.data.practicalTips.length > 0 && (
                      <div className="border-t border-white/5 pt-4">
                        <div className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3">Practical Tips</div>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {step.data.practicalTips.map((tip: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-300 bg-white/5 p-2 rounded-lg">
                              <ArrowRight className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Expected Outcome */}
                    <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-500/20 flex items-start gap-3">
                      <Target className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">Expected Outcome</span>
                        <span className="text-sm text-emerald-100">{step.data.expectedOutcome}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
