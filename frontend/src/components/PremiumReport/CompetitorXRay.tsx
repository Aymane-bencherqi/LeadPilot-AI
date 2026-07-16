import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { ShieldCheck, Crosshair, TrendingDown, Swords } from 'lucide-react';

export const CompetitorXRay = ({ data }: { data: any[] }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Swords className="w-8 h-8 text-rose-500" />
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Competitor X-Ray</h2>
          <p className="text-slate-500">Publicly observable digital strengths and weaknesses of relevant competitors.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((comp, idx) => (
          <Card key={idx} className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="border-b border-slate-100 pb-4 bg-slate-50/50">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-bold text-slate-800">{comp.competitorName}</CardTitle>
                {comp.confidence && (
                  <span className="text-xs font-semibold bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm" title={comp.confidence.reason}>
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> {comp.confidence.level}
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Crosshair className="w-4 h-4" /> Digital Strengths
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed bg-emerald-50/50 p-3 rounded-lg border border-emerald-100/50">
                  {comp.digitalStrengths}
                </p>
              </div>
              
              <div>
                <h4 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4" /> Weaknesses & Gaps
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed bg-rose-50/50 p-3 rounded-lg border border-rose-100/50">
                  {comp.weaknesses}
                </p>
              </div>

              {comp.differentiators && (
                <div className="pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">Key Differentiator</h4>
                  <p className="text-sm font-medium text-slate-800 italic">"{comp.differentiators}"</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
