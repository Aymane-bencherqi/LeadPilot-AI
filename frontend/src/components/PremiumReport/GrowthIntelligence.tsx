import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Target, MapPin, Search, Camera, MessageCircle, Briefcase, Video, Users, Compass, Megaphone, CheckCircle2, AlertCircle, LineChart, MessageSquare, Zap, Crosshair } from 'lucide-react';
import { motion } from 'framer-motion';

export const GrowthIntelligence = ({ data }: { data: any }) => {
  if (!data) return null;

  const getChannelIcon = (channel: string) => {
    const c = channel.toLowerCase();
    if (c.includes('map') || c.includes('local')) return <MapPin className="w-5 h-5 text-red-500" />;
    if (c.includes('search') || c.includes('seo')) return <Search className="w-5 h-5 text-blue-500" />;
    if (c.includes('instagram')) return <Camera className="w-5 h-5 text-pink-500" />;
    if (c.includes('facebook')) return <MessageCircle className="w-5 h-5 text-blue-600" />;
    if (c.includes('linkedin')) return <Briefcase className="w-5 h-5 text-blue-400" />;
    if (c.includes('youtube')) return <Video className="w-5 h-5 text-red-600" />;
    if (c.includes('word of mouth') || c.includes('referral')) return <Users className="w-5 h-5 text-emerald-500" />;
    return <Compass className="w-5 h-5 text-slate-400" />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'very high':
      case 'high': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'low': return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getPriorityTextClass = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'very high':
      case 'high': return 'text-emerald-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-8">
      {/* Transparency Banner */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex items-start gap-3 text-indigo-200">
        <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-sm">
          <strong>Transparency Notice:</strong> This section contains AI-generated strategic hypotheses based on public information, industry patterns, and the detected online presence. It does not represent the company's private analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Discovery Channels */}
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-blue-400" />
              Likely Acquisition Channels
            </CardTitle>
            <CardDescription className="text-slate-400">Where this business likely finds customers.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {data.customerDiscoveryChannels?.map((item: any, i: number) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="mt-1">{getChannelIcon(item.channel)}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-white font-medium">{item.channel}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(item.importance)}`}>
                      {item.importance}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.reason}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Growth Opportunities */}
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <LineChart className="w-5 h-5 text-emerald-400" />
              Growth Opportunities
            </CardTitle>
            <CardDescription className="text-slate-400">Recommended marketing improvements.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {data.growthOpportunities?.map((item: any, i: number) => (
              <div key={i} className="border-l-2 border-emerald-500/50 pl-4 py-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-white font-medium">{item.opportunity} <span className="text-slate-500 font-normal">({item.channel})</span></h4>
                  <span className={`text-xs font-bold ${getPriorityTextClass(item.priority)}`}>{item.priority} Priority</span>
                </div>
                <p className="text-sm text-slate-400 mb-2">{item.reason}</p>
                <div className="flex flex-wrap gap-4 text-xs mt-2">
                  <span className="text-indigo-400 font-semibold">Benefit: {item.potentialBenefit}</span>
                  {item.businessImpact && <span className="text-emerald-400 font-semibold border-l border-emerald-500/30 pl-4">Impact: {item.businessImpact}</span>}
                  <span className="text-slate-500 border-l border-slate-700 pl-4">Difficulty: {item.difficulty}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Marketing Priorities */}
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl lg:col-span-1">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-red-400" />
              Priorities
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {data.marketingPriorities?.map((item: any, i: number) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border border-white/10">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{item.reason}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Service Alignment & Sales Positioning */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-to-br from-indigo-900/40 to-slate-900/40 backdrop-blur-md border border-indigo-500/20 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-white flex items-center gap-2">
                <Crosshair className="w-5 h-5 text-indigo-400" />
                Your Service Alignment
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm text-indigo-200 mb-4">Based on your specific business profile, here is where you can create the biggest impact:</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {data.serviceAlignment?.map((service: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-sm shadow-sm">
                    {service}
                  </span>
                ))}
              </div>

              {data.salesPositioning && (
                <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-400" /> Pitch Positioning
                  </h4>
                  <p className="text-emerald-400 font-medium mb-2">{data.salesPositioning.positioningAdvice}</p>
                  <p className="text-sm text-slate-400 italic">"{data.salesPositioning.reason}"</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Wins & Strategic Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 shadow-xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              Quick Wins (First Week)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {data.quickWins?.map((item: any, i: number) => (
              <div key={i} className="flex gap-3 items-start bg-white/5 p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white text-sm font-medium mb-1">{item.action}</h4>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900 to-slate-950 backdrop-blur-md border border-emerald-900/30 shadow-xl relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full filter blur-3xl translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-emerald-400 flex items-center gap-2 uppercase tracking-widest text-sm">
              Strategic Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-slate-300 text-lg leading-relaxed font-medium">
              {data.strategicSummary}
            </p>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};
