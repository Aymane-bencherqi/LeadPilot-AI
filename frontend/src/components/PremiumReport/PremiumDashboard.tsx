import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Copy, CheckCircle2, AlertTriangle, XCircle, TrendingUp, ChevronDown, ChevronUp, Target, User, BarChart, FileSearch, ShieldCheck, HeartHandshake, HelpCircle, Search } from 'lucide-react';
import { Button } from '../ui/Button';
import { SearchOpportunityEngine } from './SearchOpportunityEngine';
import { GrowthIntelligence } from './GrowthIntelligence';
import { SalesPlaybook } from './SalesPlaybook';
import { AiProposalGenerator } from './AiProposalGenerator';
import { CompetitorXRay } from './CompetitorXRay';
import { useNavigate } from 'react-router-dom';

const CopyButton = ({ text, label }: { text: string, label: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Button variant="outline" size="sm" onClick={handleCopy} className="text-xs">
      {copied ? <span className="text-green-600 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Copied</span> : <span className="flex items-center gap-1"><Copy className="w-3 h-3"/> {label}</span>}
    </Button>
  );
};

const ScoreCard = ({ title, scoreDetail }: { title: string, scoreDetail: any }) => {
  const [expanded, setExpanded] = useState(false);
  if (!scoreDetail) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="font-semibold text-slate-800">{title}</div>
        <div className="flex items-center gap-3">
          <div className={`text-lg font-black ${scoreDetail.level === 'High' ? 'text-emerald-600' : scoreDetail.level === 'Medium' ? 'text-yellow-600' : 'text-red-600'}`}>
            {scoreDetail.level}
          </div>
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden bg-slate-50 border-t border-slate-100">
            <div className="p-4 text-sm space-y-4">
              {(!scoreDetail.observations || scoreDetail.observations.length === 0) ? (
                <div className="text-slate-500 italic px-2">No specific observations available at this time.</div>
              ) : (
                scoreDetail.observations.map((obs: any, i: number) => (
                  <div key={i} className="border-l-2 border-indigo-200 pl-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Observation</p>
                    <p className="text-slate-700 mb-2">{obs.observation}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Interpretation</p>
                      <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded uppercase">{obs.confidence} Confidence</span>
                    </div>
                    <p className="text-slate-800 font-medium">{obs.interpretation}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SectionConfidenceBadge = ({ confidence }: { confidence: any }) => {
  if (!confidence) return null;
  return (
    <div className="group relative flex items-center gap-1 text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full border border-slate-200 cursor-help">
      <ShieldCheck className="w-3 h-3 text-emerald-600" />
      <span>Confidence: {confidence.level}</span>
      <div className="absolute hidden group-hover:block bottom-full mb-2 w-48 bg-slate-800 text-white p-2 rounded shadow-lg z-10 text-xs">
        {confidence.reason}
      </div>
    </div>
  );
};

export const PremiumDashboard = ({ analysis, opportunityId }: { analysis: any, opportunityId?: string }) => {
  const navigate = useNavigate();
  if (!analysis) return null;

  const data = analysis.analysisData;
  if (!data) return null;

  // Toggle this to false to see the locked state
  const isPremiumUser = true;

  return (
    <div className="space-y-8 pb-12 text-slate-900">
      
      {/* HEADER & DUAL SCORES */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-900 p-6 text-white flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex-1">
            <h2 className="text-2xl font-black mb-1 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-indigo-400" />
              Sales Dossier: {analysis.lead?.companyName || 'Lead'}
            </h2>
            <p className="text-indigo-200 text-sm font-medium italic mt-1 pl-8">"Don't just find leads. Win them."</p>
            <div className="flex flex-wrap gap-4 mt-3">
              {data.overallConfidence && (
                <span className="text-sm bg-white/10 px-3 py-1 rounded-full border border-white/20 flex items-center gap-1 cursor-help" title={data.overallConfidence.reason}>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Global Confidence: {data.overallConfidence.level}
                </span>
              )}
              <span className="text-sm bg-white/10 px-3 py-1 rounded-full border border-white/20">
                {data.executiveSummary?.worthContacting ? '✅ High Value Prospect' : '⚠️ Proceed with Caution'}
              </span>
            </div>
          </div>
          
          {/* DUAL SCORES */}
          {data.prospectFitScore && (
             <div className="flex gap-4 bg-white/10 p-4 rounded-xl border border-white/20 backdrop-blur-sm">
                <div className="text-center px-4 border-r border-white/10">
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1 flex items-center gap-1 justify-center"><Target className="w-3 h-3"/> Prospect Quality</div>
                  <div className="text-3xl font-black text-white">{data.prospectFitScore.prospectQuality?.level}</div>
                </div>
                <div className="text-center px-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1 flex items-center gap-1 justify-center"><HeartHandshake className="w-3 h-3"/> Your Fit</div>
                  <div className="text-3xl font-black text-white">{data.prospectFitScore.yourFit?.level}</div>
                </div>
             </div>
          )}
        </div>
        
        <div className="p-6">
          {data.missingInformation && (
            <div className="mb-6 p-3 bg-slate-50 text-slate-700 text-sm rounded border border-slate-200 flex items-start gap-2">
              <ShieldCheck className="w-5 h-5 shrink-0 text-slate-400" />
              <p><strong>Transparency Note:</strong> {data.missingInformation}</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h3 className="font-bold text-slate-800 border-b pb-2 mb-4">🧠 Executive Summary</h3>
              <ul className="space-y-2 text-slate-700">
                {data.executiveSummary?.bulletPoints?.map((point: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-black mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {data.evidenceCollected && data.evidenceCollected.length > 0 && (
                <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  <h4 className="font-bold text-sm text-slate-600 uppercase tracking-wider mb-3">Evidence Collected</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                    {data.evidenceCollected.map((evidence: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span>{evidence}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            {/* RISK ANALYSIS */}
              <div className="space-y-6">
                {data.potentialRisks && data.potentialRisks.length > 0 && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                    <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> Potential Risks
                    </h3>
                    <ul className="space-y-2 text-red-800 text-sm">
                      {data.potentialRisks.map((risk: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5 opacity-70" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {data.competitiveContext && data.competitiveContext.length > 0 && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <h3 className="font-bold text-blue-900 mb-3 text-sm uppercase tracking-wider">
                      Competitive Context
                    </h3>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      {data.competitiveContext.map((context: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span>{context}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
        </div>

        {/* WHY THIS PROSPECT */}
        {data.whyThisProspect && (
          <div className="bg-slate-50 p-6 border-t border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3">Why This Prospect?</h3>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-white px-4 py-2 rounded-lg border shadow-sm font-black text-indigo-700 whitespace-nowrap">
                {data.whyThisProspect.matchLevel}
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-600 w-full">
                {data.whyThisProspect.reasons?.map((reason: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* SCORES DASHBOARD */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-bold text-xl flex items-center gap-2"><BarChart className="w-5 h-5 text-indigo-600"/> Detailed Assessment</h3>
          <span className="text-xs text-slate-500 font-medium">Click to view observations</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ScoreCard title="Opportunity Score" scoreDetail={data.detailedScores?.opportunityScore} />
          <ScoreCard title="Website Quality" scoreDetail={data.detailedScores?.websiteQuality} />
          <ScoreCard title="Digital Presence" scoreDetail={data.detailedScores?.digitalPresence} />
          <ScoreCard title="Buying Intent" scoreDetail={data.detailedScores?.buyingIntent} />
          <ScoreCard title="Decision Maker Accessibility" scoreDetail={data.detailedScores?.decisionMakerAccessibility} />
          <ScoreCard title="Growth Potential" scoreDetail={data.detailedScores?.growthPotential} />
          <ScoreCard title="Automation Readiness" scoreDetail={data.detailedScores?.automationReadiness} />
        </div>
      </section>

      {/* STRATEGY & DECISION MAKER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-lg flex items-center gap-2"><Target className="w-5 h-5 text-indigo-600"/> Contact Strategy</h3>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="text-xl font-black px-4 py-2 bg-slate-100 rounded-lg">{data.contactStrategy?.recommendedAction}</div>
          </div>
          <div className="space-y-3 text-sm">
            <p><strong className="text-slate-700">Best Channel:</strong> <span className="text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded">{data.contactStrategy?.bestChannel}</span></p>
            <p><strong className="text-slate-700">Second Best:</strong> {data.contactStrategy?.secondBestChannel}</p>
            <p><strong className="text-slate-700">Why:</strong> {data.contactStrategy?.why}</p>
            <p><strong className="text-slate-700">Response Style:</strong> {data.contactStrategy?.expectedResponseStyle}</p>
            <p><strong className="text-slate-700">Decision Process:</strong> {data.contactStrategy?.expectedDecisionProcess}</p>
          </div>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2"><User className="w-5 h-5 text-indigo-600"/> Decision Maker</h3>
            <SectionConfidenceBadge confidence={data.decisionMaker?.confidence} />
          </div>
          <div className="space-y-3 text-sm">
            <p><strong className="text-slate-700">Most Likely Contact:</strong> <span className="text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded">{data.decisionMaker?.mostLikelyDecisionMaker}</span></p>
            <p><strong className="text-slate-700">Reason:</strong> {data.decisionMaker?.reason}</p>
            <p><strong className="text-slate-700">Expected Objections:</strong> {data.decisionMaker?.expectedObjections}</p>
            <p><strong className="text-slate-700">Best Timing:</strong> {data.decisionMaker?.bestOutreachTiming}</p>
          </div>
        </section>
      </div>

      {/* OPPORTUNITIES */}
      {data.opportunityBreakdown && data.opportunityBreakdown.length > 0 && (
        <section>
          <div className="flex justify-between items-end mb-4">
             <h3 className="font-bold text-xl flex items-center gap-2">💰 Opportunity Engine</h3>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {data.opportunityBreakdown.map((opp: any, i: number) => {
              const [showReason, setShowReason] = useState(false);
              return (
                <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4" style={{ borderLeftColor: opp.priority === 'Critical' ? '#ef4444' : opp.priority === 'High' ? '#f97316' : '#3b82f6' }}>
                  <div className="flex justify-between items-start mb-4 border-b pb-3">
                    <div>
                      <span className="text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-600 uppercase tracking-wider mb-2 inline-block">
                        {opp.priority} Priority
                      </span>
                      <h4 className="font-bold text-lg text-slate-900">{opp.title}</h4>
                    </div>
                    <div className="text-right text-xs space-y-1 bg-slate-50 p-2 rounded border">
                      <p><span className="text-slate-500">Value:</span> <span className="font-semibold text-emerald-600">{opp.estimatedValue}</span></p>
                      <p><span className="text-slate-500">Difficulty:</span> <span className="font-semibold text-slate-700">{opp.difficulty}</span></p>
                    </div>
                  </div>
                  
                  <div className="text-sm mb-4">
                    <p className="font-bold text-slate-800 mb-1 flex items-center gap-1"><FileSearch className="w-4 h-4"/> Observation</p>
                    <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded">{opp.observation}</p>
                  </div>

                  <div className="flex items-center gap-4 border-t border-slate-100 pt-4 mt-2">
                    <div className="flex-1 bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/50">
                      <p className="font-bold text-indigo-900 text-sm mb-1">Recommended Pitch: {opp.recommendedService}</p>
                      <p className="text-indigo-800/80 text-xs font-medium">Impact: {opp.businessImpact}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setShowReason(!showReason)} className="shrink-0 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" />
                      {showReason ? "Hide Details" : "Why This Recommendation?"}
                    </Button>
                  </div>

                  {opp.possibleFirstDeliverable && (
                    <div className="mt-3 inline-block px-3 py-1 bg-indigo-50 border border-indigo-100 rounded text-xs font-semibold text-indigo-700">
                      Possible First Deliverable: {opp.possibleFirstDeliverable}
                    </div>
                  )}

                  <AnimatePresence>
                    {showReason && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="mt-4 p-4 bg-slate-800 text-slate-300 rounded-xl text-sm space-y-4">
                          <div>
                            <p className="font-semibold text-white uppercase tracking-wider text-xs mb-1">Interpretation</p>
                            <p>{opp.interpretation}</p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="font-semibold text-emerald-400 uppercase tracking-wider text-xs mb-1">Business Profile Match</p>
                              <p>{opp.businessProfileMatch}</p>
                            </div>
                            <div>
                              <p className="font-semibold text-indigo-400 uppercase tracking-wider text-xs mb-1">Expected Outcome</p>
                              <p>{opp.expectedOutcome}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SEARCH OPPORTUNITY ENGINE */}
      {data.searchOpportunityEngine && (
        <section className="bg-slate-900 rounded-2xl shadow-sm border border-indigo-900/50 overflow-hidden p-6">
          <div className="mb-6">
            <h3 className="font-bold text-xl flex items-center gap-2 text-white">
              <Search className="w-6 h-6 text-indigo-400"/> AI Search Opportunity Engine
            </h3>
            <p className="text-slate-400 mt-1">Discover how potential customers search for businesses like this.</p>
          </div>
          <SearchOpportunityEngine data={data.searchOpportunityEngine} />
        </section>
      )}

      {/* GROWTH INTELLIGENCE */}
      {data.growthIntelligence && (
        <section className="bg-slate-950 rounded-2xl shadow-sm border border-emerald-900/50 overflow-hidden p-6">
          <div className="mb-6">
            <h3 className="font-bold text-xl flex items-center gap-2 text-white">
              <TrendingUp className="w-6 h-6 text-emerald-400"/> AI Growth Intelligence
            </h3>
            <p className="text-slate-400 mt-1">Strategic hypotheses on acquisition channels and service alignment.</p>
          </div>
          <GrowthIntelligence data={data.growthIntelligence} />
        </section>
      )}

      {/* WEBSITE AUDIT */}
      {data.websiteAudit && Object.keys(data.websiteAudit).length > 1 && (
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2"><FileSearch className="w-5 h-5 text-indigo-600"/> Website Audit</h3>
            <SectionConfidenceBadge confidence={data.websiteAudit?.confidence} />
          </div>
          <div className="p-0 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {Object.entries(data.websiteAudit).map(([key, audit]: [string, any], i) => {
              if (key === 'confidence' || !audit || !audit.finding || audit.finding.toLowerCase().includes('no evidence')) return null;
              return (
                <div key={key} className="p-5 border-b border-slate-100">
                  <div className="flex justify-between items-start mb-3">
                    <p className="font-bold capitalize text-slate-800 text-lg">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-600">{audit.priority} Priority</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div><span className="font-semibold text-slate-800">Finding:</span> <span className="text-slate-600">{audit.finding}</span></div>
                    <div className="bg-slate-50 p-2 rounded text-xs border"><span className="font-semibold text-slate-500">Evidence:</span> <span className="text-slate-600">{audit.evidence}</span></div>
                    <div className="bg-indigo-50 p-3 rounded-lg text-indigo-900 border border-indigo-100">
                      <span className="font-bold">Recommendation:</span> {audit.recommendation}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* COMPETITOR X-RAY */}
      {data.competitorXRay && data.competitorXRay.length > 0 && (
        <section>
          <CompetitorXRay data={data.competitorXRay} />
        </section>
      )}

      {/* SALES PLAYBOOK */}
      {data.salesPlaybook && (
        <section>
          <SalesPlaybook data={data.salesPlaybook} />
        </section>
      )}

      {/* AI PROPOSAL GENERATOR */}
      {data.aiProposalGenerator && (
        <section>
          <AiProposalGenerator data={data.aiProposalGenerator} />
        </section>
      )}

      {/* HYPER-PERSONALIZED OUTREACH KIT */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xl flex items-center gap-2">✉ Hyper-Personalized Outreach Kit</h3>
        </div>
        
        {data.outreachKit?.personalizationHook && (
          <div className="mb-6 bg-indigo-50 border border-indigo-100 rounded-lg p-4">
            <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider mb-1">Personalization Hook Used</h4>
            <p className="text-sm text-indigo-900 font-medium">{data.outreachKit.personalizationHook}</p>
          </div>
        )}

        <div className="space-y-6">
          <div className="border rounded-xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
              <span className="font-bold text-slate-700 text-sm">Cold Email</span>
              <CopyButton text={data.outreachKit?.coldEmail} label="Copy Email" />
            </div>
            <div className="p-5 whitespace-pre-wrap text-sm text-slate-700 bg-white font-medium leading-relaxed">
              {data.outreachKit?.coldEmail}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-xl overflow-hidden shadow-sm">
              <div className="bg-blue-50 p-3 border-b border-blue-100 flex justify-between items-center">
                <span className="font-bold text-blue-800 text-sm">LinkedIn Message</span>
                <CopyButton text={data.outreachKit?.linkedInMessage} label="Copy" />
              </div>
              <div className="p-4 text-sm text-slate-700 font-medium">{data.outreachKit?.linkedInMessage}</div>
            </div>
            
            <div className="border rounded-xl overflow-hidden shadow-sm">
              <div className="bg-emerald-50 p-3 border-b border-emerald-100 flex justify-between items-center">
                <span className="font-bold text-emerald-800 text-sm">WhatsApp / SMS</span>
                <CopyButton text={data.outreachKit?.whatsAppMessage} label="Copy" />
              </div>
              <div className="p-4 text-sm text-slate-700 font-medium">{data.outreachKit?.whatsAppMessage}</div>
            </div>
          </div>
        </div>
      </section>

      {/* NEXT BEST ACTIONS */}
      {data.nextBestActions && data.nextBestActions.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-xl mb-6 text-slate-800 flex items-center gap-2">🚀 Next Best Actions</h3>
          <div className="space-y-4">
            {data.nextBestActions.map((action: any, i: number) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-base">{action.action}</p>
                  <p className="text-sm text-slate-500 mt-1">{action.reason}</p>
                </div>
                <div className="flex gap-4 md:text-right shrink-0 text-sm">
                  <div>
                    <div className="text-slate-400 font-semibold uppercase text-xs mb-1">Value</div>
                    <div className="font-bold text-emerald-600">{action.expectedValue}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-semibold uppercase text-xs mb-1">Difficulty</div>
                    <div className="font-bold text-slate-700">{action.difficulty}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PROBABILITY OF WINNING - CAPSTONE SECTION */}
      {data.probabilityOfWinning && (
        <section className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-8 shadow-xl text-center border border-indigo-900/50">
          <h3 className="font-bold text-lg text-indigo-300 uppercase tracking-widest mb-4">Probability of Winning This Prospect</h3>
          <div className="text-5xl font-black mb-8">
            {data.probabilityOfWinning.rating}
          </div>
          <div className="bg-white/10 p-6 rounded-xl border border-white/10 text-left max-w-3xl mx-auto backdrop-blur-sm">
            <h4 className="font-bold text-lg mb-4 text-white">Why?</h4>
            <ul className="space-y-3">
              {data.probabilityOfWinning.reasons?.map((reason: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200 text-lg leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CLIENT WINNING BLUEPRINT - THE ULTIMATE UPSELL CTA */}
      <div className="bg-slate-950 rounded-2xl p-8 text-center border border-slate-800 relative overflow-hidden group mt-12">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 opacity-50 blur-xl group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-3xl font-black text-white mb-4">Client Winning Blueprint</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8 text-lg">
            A comprehensive, personalized step-by-step strategy to turn this prospect into a paying client.
          </p>
          <button 
            onClick={() => opportunityId && navigate(`/blueprint/${opportunityId}`)}
            disabled={!opportunityId}
            className={`font-bold py-3 px-8 rounded-full shadow-lg flex items-center gap-3 transition-all transform hover:scale-105 ${opportunityId ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-orange-500/20' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
          >
            Open Client Winning Blueprint &rarr;
          </button>
        </div>
      </div>

    </div>
  );
};

