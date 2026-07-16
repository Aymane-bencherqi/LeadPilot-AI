import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Network, ShieldAlert, BarChart3, MessageCircle, Clock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api';

interface IntelligenceData {
  insufficientData: boolean;
  confidenceLevel?: string;
  totalRecords?: number;
  serviceBenchmark?: string;
  channelRecommendation?: string;
  commonObjections?: string[];
  followUpPattern?: string;
  successInsights?: string[];
}

export const IntelligencePanel = ({ industry }: { industry: string }) => {
  const [data, setData] = useState<IntelligenceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (industry) {
      fetchInsights();
    }
  }, [industry]);

  const fetchInsights = async () => {
    try {
      const res = await api.get(`/intelligence/insights?industry=${encodeURIComponent(industry)}`);
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch intelligence insights', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse h-64 bg-slate-900/50 rounded-xl" />;
  }

  if (!data) return null;

  if (data.insufficientData) {
    return (
      <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl mt-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Network className="w-32 h-32" />
        </div>
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-white flex items-center gap-2">
            <Network className="w-5 h-5 text-indigo-400" />
            LeadPilot Intelligence Network
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-amber-400 font-bold mb-1">Still Learning</h4>
              <p className="text-slate-300 text-sm">
                LeadPilot has not yet collected enough anonymous outcome data for the <strong>{industry}</strong> industry. Recommendations currently rely on public information and AI reasoning.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/60 backdrop-blur-md border border-indigo-500/20 shadow-xl mt-8 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Network className="w-48 h-48" />
      </div>
      <CardHeader className="border-b border-indigo-500/20 pb-4 bg-indigo-500/5">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white flex items-center gap-2">
            <Network className="w-6 h-6 text-indigo-400" />
            LeadPilot Intelligence Network
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400">Confidence:</span>
            <span className={`text-xs px-2 py-1 rounded-full border font-bold ${
              data.confidenceLevel === 'High' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
              data.confidenceLevel === 'Medium' ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' :
              'bg-slate-500/20 border-slate-500/50 text-slate-400'
            }`}>
              {data.confidenceLevel}
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Based on {data.totalRecords?.toLocaleString()} similar opportunities recorded anonymously.
        </p>
      </CardHeader>
      
      <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        
        {/* Service & Channel Benchmarks */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-wider font-bold text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">Platform Insight</span>
            </div>
            <h4 className="text-white font-bold flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" /> Service Benchmarks
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-emerald-500/50 pl-3">
              {data.serviceBenchmark}
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold flex items-center gap-2 mb-2">
              <MessageCircle className="w-4 h-4 text-blue-400" /> Best Channels
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-blue-500/50 pl-3">
              {data.channelRecommendation}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-purple-400" /> Follow-up Timing
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-purple-500/50 pl-3">
              {data.followUpPattern}
            </p>
          </div>
        </div>

        {/* Objections & Success Patterns */}
        <div className="space-y-6 bg-black/20 p-5 rounded-xl border border-white/5">
          <div>
            <h4 className="text-white font-bold flex items-center gap-2 mb-3">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> Common Objections
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.commonObjections?.map((obj, i) => (
                <span key={i} className="text-xs bg-rose-500/10 text-rose-300 border border-rose-500/20 px-3 py-1.5 rounded-full">
                  {obj}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <h4 className="text-white font-bold flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-amber-400" /> What Successful Users Did
            </h4>
            <ul className="space-y-3">
              {data.successInsights?.map((insight, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span className="leading-relaxed">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
