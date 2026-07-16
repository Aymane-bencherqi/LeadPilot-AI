import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Sparkles, FileText, CheckCircle2, Copy, Send, PlayCircle, Eye } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export const AiProposalGenerator = ({ data }: { data: any }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.shareablePreview || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>
        
        <CardHeader className="relative z-10 border-b border-white/10 pb-6 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <CardTitle className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
                Personalized Proof-of-Concept
              </CardTitle>
              <CardDescription className="text-indigo-200/80 mt-1">
                A custom preview generated specifically for this prospect to help you close the deal.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-6 relative z-10 space-y-8">
          
          {/* Concept Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Concept Title</div>
              <h3 className="text-xl font-bold text-white">{data.conceptTitle}</h3>
              <p className="text-slate-300 leading-relaxed mt-2">{data.conceptDescription}</p>
            </div>
            
            <div className="bg-emerald-950/20 p-5 rounded-xl border border-emerald-500/20 flex flex-col justify-center">
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Expected Business Impact
              </div>
              <p className="text-emerald-100 font-medium text-lg">{data.expectedBusinessImpact}</p>
            </div>
          </div>

          {/* Shareable Preview */}
          <div className="bg-slate-950/60 rounded-xl border border-indigo-500/20 overflow-hidden shadow-inner">
            <div className="bg-slate-900/80 px-4 py-3 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2 text-indigo-300 text-sm font-semibold">
                <Eye className="w-4 h-4" /> Shareable Preview Script
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleCopy} 
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600 transition-all"
              >
                {copied ? (
                  <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 className="w-4 h-4"/> Copied</span>
                ) : (
                  <span className="flex items-center gap-2"><Copy className="w-4 h-4"/> Copy to Clipboard</span>
                )}
              </Button>
            </div>
            <div className="p-6">
              <div className="whitespace-pre-wrap text-slate-300 font-mono text-sm leading-relaxed border-l-2 border-indigo-500/50 pl-4">
                {data.shareablePreview}
              </div>
            </div>
            <div className="bg-indigo-950/30 px-6 py-4 border-t border-indigo-500/10 flex justify-between items-center">
              <p className="text-xs text-indigo-300/70 italic">Send this exact text to the prospect to demonstrate immediate value.</p>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2">
                <Send className="w-4 h-4" /> Use in Outreach
              </Button>
            </div>
          </div>
          
        </CardContent>
      </Card>
    </div>
  );
};
