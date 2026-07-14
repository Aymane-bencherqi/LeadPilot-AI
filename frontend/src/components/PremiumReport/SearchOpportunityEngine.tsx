import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Search, Target, MapPin, Copy, ExternalLink, Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const SearchOpportunityEngine = ({ data }: { data: any }) => {
  if (!data) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getIntentColor = (intent: string) => {
    switch(intent?.toLowerCase()) {
      case 'commercial': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'transactional': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'informational': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'navigational': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getScoreColor = (score: string) => {
    switch(score?.toLowerCase()) {
      case 'high': return 'text-emerald-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Transparency Banner */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex items-start gap-3 text-indigo-200">
        <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-sm">
          <strong>Transparency Notice:</strong> These keywords are AI-generated predictions based on the business type, services, location, and target audience. They are intended to inspire SEO and content opportunities rather than represent verified Google search data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Predicted Customer Searches */}
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <CardHeader className="border-b border-white/5 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-white flex items-center gap-2">
                <Search className="w-5 h-5 text-indigo-400" />
                Predicted Searches
              </CardTitle>
              <button 
                onClick={() => copyToClipboard(data.predictedCustomerSearches?.map((s: any) => s.keyword).join('\n'))}
                className="text-slate-400 hover:text-white transition-colors"
                title="Copy all keywords"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <CardDescription className="text-slate-400">High intent customer queries.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {data.predictedCustomerSearches?.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <div className="font-medium text-white">{item.keyword}</div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`px-2 py-1 rounded-full border ${getIntentColor(item.buyerIntent)}`}>
                    {item.buyerIntent}
                  </span>
                  <span className={`font-bold ${getScoreColor(item.opportunityScore)}`}>
                    {item.opportunityScore}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Long Tail Opportunities */}
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <CardHeader className="border-b border-white/5 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Long-Tail Opportunities
              </CardTitle>
              <button 
                onClick={() => copyToClipboard(data.longTailOpportunities?.map((s: any) => s.keyword).join('\n'))}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <CardDescription className="text-slate-400">Lower competition phrases.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {data.longTailOpportunities?.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <div className="font-medium text-white">{item.keyword}</div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`px-2 py-1 rounded-full border ${getIntentColor(item.buyerIntent)}`}>
                    {item.buyerIntent}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Content & Missed Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              Content Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {data.contentOpportunities?.map((item: any, i: number) => (
              <div key={i} className="border-l-2 border-yellow-500/50 pl-3">
                <h4 className="text-white font-medium mb-1">{item.title}</h4>
                <p className="text-xs text-slate-400">Target: <span className="text-indigo-400">{item.targetSearch}</span></p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-red-400" />
              Missed Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {data.missedOpportunities?.map((item: any, i: number) => (
              <div key={i} className="bg-white/5 p-3 rounded-lg border border-red-500/20">
                <p className="text-sm text-slate-300 mb-2"><strong>Observation:</strong> {item.observation}</p>
                <p className="text-sm text-emerald-400 font-medium">→ {item.recommendation}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Local SEO */}
      <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            Local SEO Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 flex flex-wrap gap-2">
          {data.localSeoInsights?.map((insight: string, i: number) => (
            <span key={i} className="px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full text-sm">
              {insight}
            </span>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
