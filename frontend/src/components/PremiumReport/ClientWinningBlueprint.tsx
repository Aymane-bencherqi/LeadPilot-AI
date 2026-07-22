import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Target, CheckSquare, Briefcase, Map, Lightbulb, BookOpen, Wrench, AlertOctagon, TrendingUp, Compass, Lock, CheckCircle2, XCircle, Clock, Star, GitBranch } from 'lucide-react';

export const ClientWinningBlueprint = ({ data, isPremium }: { data: any, isPremium: boolean }) => {
  if (!isPremium) {
    return (
      <div className="mt-12 bg-slate-950 rounded-2xl p-1 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 opacity-50 blur-xl group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative bg-slate-900 rounded-xl p-8 md:p-12 text-center border border-slate-800 flex flex-col items-center justify-center min-h-[300px]">
          <Target className="w-16 h-16 text-amber-500 mb-6 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">Client Winning Blueprint</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8 text-lg">
            Unlock the ultimate AI consulting experience. Get a step-by-step roadmap tailored to your exact business profile to maximize your chances of winning this prospect.
          </p>
          <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-orange-500/20 flex items-center gap-3 transition-all transform hover:scale-105">
            <Lock className="w-5 h-5" />
            Unlock Premium Blueprint
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8 relative">
      {/* Blueprint Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 md:p-12 border border-slate-800 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 mb-6 shadow-inner">
            <Target className="w-12 h-12 text-amber-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Client Winning Blueprint</h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            A personalized, step-by-step strategy to turn this prospect into a paying client, acting as your senior sales consultant.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Core Strategy */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Reality Check */}
          <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
            <CardHeader className="bg-slate-800/50 border-b border-slate-700/50">
              <CardTitle className="text-white flex items-center gap-2"><Compass className="w-5 h-5 text-amber-400"/> Reality Check</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-5 mb-4">
                <h4 className="text-amber-400 font-bold text-lg mb-2">{data.realityCheck?.assessment}</h4>
                <p className="text-slate-300 leading-relaxed mb-4">{data.realityCheck?.reasoning}</p>
                
                {data.realityCheck?.practicalRecommendations && data.realityCheck.practicalRecommendations.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-xs font-bold text-amber-500/80 uppercase mb-2">Consultant Recommendations</h5>
                    <ul className="space-y-2">
                      {data.realityCheck.practicalRecommendations.map((rec: string, i: number) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <CheckSquare className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"/>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.realityCheck?.realisticAlternatives && (
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                    <span className="text-xs font-bold text-slate-500 uppercase">Realistic Alternatives</span>
                    <p className="text-slate-300 mt-1">{data.realityCheck.realisticAlternatives}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Section: Why You Can Win */}
          {data.whyYouCanWin && (
            <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
              <CardHeader className="bg-slate-800/50 border-b border-slate-700/50">
                <CardTitle className="text-white flex items-center gap-2"><Target className="w-5 h-5 text-indigo-400"/> Why You Can Win</CardTitle>
                <CardDescription className="text-slate-400">Positioning your specific profile for this specific prospect.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4"/> Your Strengths</h4>
                    <ul className="space-y-2">
                      {data.whyYouCanWin.userStrengths?.map((str: string, i: number) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> {str}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-5">
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3 flex items-center gap-2"><AlertOctagon className="w-4 h-4"/> Your Weaknesses</h4>
                    <ul className="space-y-2">
                      {data.whyYouCanWin.userWeaknesses?.map((wk: string, i: number) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2"><XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5"/> {wk}</li>
                      ))}
                    </ul>
                    {data.whyYouCanWin.compensateMissingExperience && (
                      <div className="mt-4 pt-4 border-t border-rose-500/20">
                        <span className="text-[10px] font-bold text-rose-400/80 uppercase">How to compensate</span>
                        <p className="text-xs text-rose-200 mt-1">{data.whyYouCanWin.compensateMissingExperience}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase">Biggest Opportunity</span>
                      <p className="text-slate-300 mt-1 font-medium">{data.whyYouCanWin.biggestOpportunity}</p>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase">Biggest Risk</span>
                      <p className="text-slate-300 mt-1 font-medium">{data.whyYouCanWin.biggestRisk}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800">
                    <span className="text-xs font-bold text-indigo-400 uppercase">Positioning Strategy</span>
                    <p className="text-indigo-200 mt-1 text-lg leading-relaxed">"{data.whyYouCanWin.positioningStrategy}"</p>
                  </div>
                  {data.whyYouCanWin.competitorAdvantage && (
                    <div className="pt-2">
                      <span className="text-xs font-bold text-slate-500 uppercase">Your Unfair Advantage</span>
                      <p className="text-slate-300 mt-1">{data.whyYouCanWin.competitorAdvantage}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Section 2: Mission Mode */}
          {data.missionMode && (
            <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
              <CardHeader className="bg-slate-800/50 border-b border-slate-700/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-3xl"></div>
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2 text-xl"><Map className="w-6 h-6 text-emerald-400"/> Mission: Win This Client</CardTitle>
                    <CardDescription className="text-slate-400 mt-1">A step-by-step consultative execution playbook.</CardDescription>
                  </div>
                  <div className="flex gap-4 text-xs font-medium">
                    {data.missionMode.totalPreparationTime && (
                      <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-full flex items-center gap-1 border border-indigo-500/20"><Wrench className="w-3 h-3"/> Prep: {data.missionMode.totalPreparationTime}</span>
                    )}
                    <span className="bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full flex items-center gap-1 border border-slate-700"><Clock className="w-3 h-3"/> Run: {data.missionMode.estimatedCompletionTime}</span>
                    <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full flex items-center gap-1 border border-emerald-500/20"><TrendingUp className="w-3 h-3"/> Diff: {data.missionMode.difficulty}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8 space-y-10">
                {data.missionMode.roadmap?.map((step: any, idx: number) => (
                  <div key={idx} className="relative">
                    {/* Timeline Line */}
                    {idx !== data.missionMode.roadmap.length - 1 && (
                      <div className="absolute left-6 top-14 w-px h-full bg-slate-800 -z-10"></div>
                    )}
                    
                    <div className="flex gap-5">
                      {/* Number Badge */}
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xl shadow-lg shadow-emerald-500/10">
                          {idx + 1}
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className="flex-1 bg-slate-950/50 border border-slate-800 rounded-2xl p-6 transition-all hover:border-emerald-500/30">
                        {/* Header Area */}
                        <div className="mb-5 flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                          <div>
                            <h4 className="text-white font-bold text-2xl mb-2">{step.objective}</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">{step.whyItMatters}</p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 md:justify-end shrink-0">
                            <span className="bg-slate-900 text-slate-300 px-2.5 py-1 rounded text-xs font-bold border border-slate-700 flex items-center gap-1"><Clock className="w-3 h-3"/> {step.estimatedTime}</span>
                            <span className="bg-slate-900 text-slate-300 px-2.5 py-1 rounded text-xs font-bold border border-slate-700">Diff: {step.difficulty}</span>
                            <span className={`px-2.5 py-1 rounded text-xs font-bold border ${step.riskLevel?.toLowerCase().includes('high') ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>Risk: {step.riskLevel}</span>
                          </div>
                        </div>

                        {/* Grid layout for detailed fields */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                          
                          {/* Column 1: Execution */}
                          <div className="space-y-5">
                            {/* Preparation Checklist */}
                            {step.preparationChecklist && step.preparationChecklist.length > 0 && (
                              <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2"><CheckSquare className="w-3 h-3"/> Preparation Checklist</h5>
                                <ul className="space-y-2">
                                  {step.preparationChecklist.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Resources Required */}
                            {step.resourcesRequired && step.resourcesRequired.length > 0 && (
                              <div>
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Resources Required</h5>
                                <div className="flex flex-wrap gap-2">
                                  {step.resourcesRequired.map((res: string, i: number) => (
                                    <span key={i} className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded">{res}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {/* Psychology */}
                            {step.psychologyPrinciple && (
                              <div className="bg-indigo-500/10 rounded-xl p-4 border border-indigo-500/20">
                                <h5 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Psychology Principle</h5>
                                <p className="text-indigo-200 text-sm">{step.psychologyPrinciple}</p>
                              </div>
                            )}
                          </div>

                          {/* Column 2: Outcomes and Risks */}
                          <div className="space-y-5">
                            {/* Impact & Outcome */}
                            <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
                              <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Expected Impact</h5>
                              <p className="text-emerald-200 text-sm mb-3 font-medium">{step.expectedImpact}</p>
                              
                              {step.successIndicators && step.successIndicators.length > 0 && (
                                <>
                                  <h5 className="text-[10px] font-bold text-emerald-500/70 uppercase tracking-wider mb-1">Success Indicators</h5>
                                  <ul className="space-y-1">
                                    {step.successIndicators.map((ind: string, i: number) => (
                                      <li key={i} className="text-emerald-200/80 text-xs flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> {ind}</li>
                                    ))}
                                  </ul>
                                </>
                              )}
                            </div>

                            {/* Common Mistakes */}
                            {step.commonMistakesToAvoid && step.commonMistakesToAvoid.length > 0 && (
                              <div className="bg-rose-500/10 rounded-xl p-4 border border-rose-500/20">
                                <h5 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1"><XCircle className="w-3 h-3"/> Common Mistakes</h5>
                                <ul className="space-y-1.5">
                                  {step.commonMistakesToAvoid.map((mistake: string, i: number) => (
                                    <li key={i} className="text-rose-200 text-sm flex items-start gap-1.5">
                                      <span className="text-rose-500 font-bold shrink-0 mt-px">-</span>
                                      <span>{mistake}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Fallback Strategy */}
                            {step.fallbackStrategy && (
                              <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
                                <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Fallback Strategy</h5>
                                <p className="text-amber-200 text-sm">{step.fallbackStrategy}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Bottom Banner for Outcome */}
                        {step.expectedBusinessOutcome && (
                          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase">Target Outcome</span>
                            <span className="text-white font-bold text-sm bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">{step.expectedBusinessOutcome}</span>
                          </div>
                        )}
                        
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Section 3: Decision Tree */}
          {data.decisionTree && (
            <Card className="bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader className="bg-slate-800/50 border-b border-slate-700/50">
                <CardTitle className="text-white flex items-center gap-2"><GitBranch className="w-5 h-5 text-indigo-400"/> Decision Tree</CardTitle>
                <CardDescription className="text-slate-400">How to respond based on their reaction to your first message.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { branch: data.decisionTree.ifPositiveReply, icon: <CheckCircle2 className="w-5 h-5 text-emerald-400"/>, color: "emerald" },
                  { branch: data.decisionTree.ifAskedForPricing, icon: <TrendingUp className="w-5 h-5 text-indigo-400"/>, color: "indigo" },
                  { branch: data.decisionTree.ifIgnored, icon: <Clock className="w-5 h-5 text-amber-400"/>, color: "amber" },
                  { branch: data.decisionTree.ifRejected, icon: <XCircle className="w-5 h-5 text-rose-400"/>, color: "rose" }
                ].map((item, idx) => item.branch && (
                  <div key={idx} className="bg-slate-950 rounded-xl p-5 border border-slate-800 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-800/50">
                      {item.icon}
                      <h4 className="text-white font-bold">{item.branch.scenario}</h4>
                    </div>
                    <div className="bg-slate-900 border border-slate-700/50 rounded-lg p-3 mb-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Suggested Reply</span>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] text-indigo-400 px-2 hover:bg-indigo-500/10" onClick={() => navigator.clipboard.writeText(item.branch.generatedResponse || item.branch.recommendedResponse)}>Copy</Button>
                      </div>
                      <p className="text-slate-200 text-sm font-medium leading-relaxed">"{item.branch.generatedResponse || item.branch.recommendedResponse}"</p>
                    </div>
                    <div className="bg-slate-900 p-3 rounded text-xs text-slate-400 mb-3">
                      <strong className="text-emerald-500/70">Why this works:</strong> {item.branch.whyThisWorks}
                    </div>
                    
                    <div className="space-y-2 mt-auto">
                      {item.branch.whatToAvoid && (
                        <div className="flex items-start gap-1.5 text-xs text-rose-300/80 bg-rose-500/5 p-2 rounded">
                          <XCircle className="w-3.5 h-3.5 shrink-0 text-rose-500/70" />
                          <span><strong>Avoid:</strong> {item.branch.whatToAvoid}</span>
                        </div>
                      )}
                      {item.branch.whatToDoNext && (
                        <div className="flex items-start gap-1.5 text-xs text-blue-300/80 bg-blue-500/5 p-2 rounded">
                          <TrendingUp className="w-3.5 h-3.5 shrink-0 text-blue-500/70" />
                          <span><strong>Next:</strong> {item.branch.whatToDoNext}</span>
                        </div>
                      )}
                      {item.branch.probability && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800 text-[10px] uppercase font-bold text-slate-500">
                          Success Probability: <span className="text-slate-300">{item.branch.probability}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
          {/* Section: What Not To Say */}
          {data.whatNotToSay && data.whatNotToSay.length > 0 && (
            <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
              <CardHeader className="bg-slate-800/50 border-b border-slate-700/50">
                <CardTitle className="text-white flex items-center gap-2"><XCircle className="w-5 h-5 text-rose-500"/> What Not To Say</CardTitle>
                <CardDescription className="text-slate-400">Avoid these common traps.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {data.whatNotToSay.map((item: any, idx: number) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 bg-rose-500/5 border border-rose-500/20 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/10 rounded-full blur-xl"></div>
                      <h4 className="text-rose-400 font-bold uppercase tracking-wider text-xs mb-3 flex items-center gap-1"><XCircle className="w-3 h-3"/> Weak Pitch</h4>
                      <p className="text-slate-300 text-lg italic mb-3">"{item.mistake}"</p>
                      <div className="bg-rose-500/10 p-3 rounded text-xs text-rose-200 border border-rose-500/10">
                        <strong className="text-rose-400">Why it fails:</strong> {item.whyWeak}
                      </div>
                    </div>
                    <div className="flex-1 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
                      <h4 className="text-emerald-400 font-bold uppercase tracking-wider text-xs mb-3 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Strong Alternative</h4>
                      <p className="text-slate-200 text-lg font-medium mb-3">"{item.strongerAlternative}"</p>
                      <div className="bg-emerald-500/10 p-3 rounded text-xs text-emerald-200 border border-emerald-500/10">
                        <strong className="text-emerald-400">Psychology:</strong> {item.psychology}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
          {/* Section 4: Best Offer */}
          <Card className="bg-slate-900 border-slate-800 shadow-xl">
            <CardHeader className="bg-slate-800/50 border-b border-slate-700/50">
              <CardTitle className="text-white flex items-center gap-2"><Briefcase className="w-5 h-5 text-indigo-400"/> Your Best Offer</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Offer</h4>
                <p className="text-indigo-300 font-semibold text-lg">{data.bestOffer?.recommendedOffer}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Why It Fits</h4>
                  <p className="text-slate-300 text-sm">{data.bestOffer?.whyItFits}</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Pain Point Solved</h4>
                  <p className="text-slate-300 text-sm">{data.bestOffer?.painPointSolved}</p>
                </div>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-lg">
                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Competitive Edge</h4>
                <p className="text-indigo-200 text-sm">{data.bestOffer?.whyItOutperforms}</p>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Column: Tactical Advice */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Section 10: Final Advice */}
          <div className="bg-gradient-to-b from-amber-500/20 to-orange-600/10 border border-amber-500/30 rounded-2xl p-6 shadow-lg shadow-amber-900/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/20 rounded-full filter blur-xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Final Word
            </h3>
            <p className="text-white font-medium leading-relaxed italic text-lg">
              "{data.finalConsultantAdvice}"
            </p>
          </div>

          {/* Section 5: Readiness Audit */}
          {data.readinessAudit && (
            <Card className="bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader className="bg-slate-800/50 border-b border-slate-700/50 py-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-base flex items-center gap-2"><CheckSquare className="w-4 h-4 text-emerald-400"/> Readiness Audit</CardTitle>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${data.readinessAudit.overallScore.includes('Ready') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {data.readinessAudit.overallScore}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-6">
                
                {data.readinessAudit.missingAssets && data.readinessAudit.missingAssets.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3">Missing Assets</h4>
                    <div className="space-y-4">
                      {data.readinessAudit.missingAssets.map((item: any, idx: number) => (
                        <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-rose-500/20">
                          <div className="flex justify-between items-start mb-1">
                            <h5 className="text-slate-200 font-bold text-sm flex items-center gap-1"><XCircle className="w-3 h-3 text-rose-500"/> {item.item}</h5>
                            <span className="text-amber-400 text-xs flex items-center"><Star className="w-3 h-3 mr-1 fill-amber-400"/> {item.importance}</span>
                          </div>
                          <p className="text-slate-400 text-xs mb-2">{item.whyItMatters}</p>
                          <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
                            <span>Time: {item.estimatedTime}</span>
                            <span className="text-emerald-500/80">Impact: {item.potentialImpact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {data.readinessAudit.preparedAssets && data.readinessAudit.preparedAssets.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">Prepared Assets</h4>
                    <div className="space-y-3">
                      {data.readinessAudit.preparedAssets.map((item: any, idx: number) => (
                        <div key={idx} className="flex gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-slate-300 text-sm font-medium">{item.item}</span>
                            <p className="text-slate-500 text-xs">{item.whyItMatters}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Section 6: Consultant Notes */}
          <Card className="bg-slate-900 border-slate-800 shadow-xl">
            <CardHeader className="bg-slate-800/50 border-b border-slate-700/50 py-4">
              <CardTitle className="text-white text-base flex items-center gap-2"><BookOpen className="w-4 h-4 text-blue-400"/> Consultant Notes</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {data.consultantNotes?.map((note: string, idx: number) => (
                <div key={idx} className="bg-slate-800/30 p-3 rounded-lg border border-slate-700/30 text-sm text-slate-300">
                  {note}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 7: Common Mistakes */}
          <Card className="bg-slate-900 border-slate-800 shadow-xl">
            <CardHeader className="bg-slate-800/50 border-b border-slate-700/50 py-4">
              <CardTitle className="text-white text-base flex items-center gap-2"><AlertOctagon className="w-4 h-4 text-rose-400"/> Mistakes to Avoid</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {data.commonMistakes?.map((mistake: any, idx: number) => (
                <div key={idx} className="flex gap-3">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-slate-200 font-medium text-sm">{mistake.mistake}</h4>
                    <p className="text-slate-500 text-xs mt-0.5">{mistake.whyToAvoid}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 8: Tool Stack */}
          <Card className="bg-slate-900 border-slate-800 shadow-xl">
            <CardHeader className="bg-slate-800/50 border-b border-slate-700/50 py-4">
              <CardTitle className="text-white text-base flex items-center gap-2"><Wrench className="w-4 h-4 text-cyan-400"/> Recommended Tools</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {data.toolStack?.map((tool: any, idx: number) => (
                <div key={idx} className="flex gap-3 items-start border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center shrink-0 font-bold text-xs text-cyan-400">
                    {tool.toolName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-bold text-sm">{tool.toolName} <span className="text-slate-500 font-normal text-xs ml-1">({tool.category})</span></h4>
                    <div className="bg-cyan-500/10 border border-cyan-500/10 p-2 rounded mt-2">
                      <p className="text-cyan-200/80 text-xs"><strong className="text-cyan-400 font-bold">Why it saves time:</strong> {tool.whySelected}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
};
