import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import api from '../api';
import { motion } from 'framer-motion';
import { PremiumDashboard } from '../components/PremiumReport/PremiumDashboard';
import { AdaptiveOnboardingModal } from '../components/PremiumReport/AdaptiveOnboardingModal';
import { AIThinkingAnimation } from '../components/AIThinkingAnimation';
import { useNavigate } from 'react-router-dom';

const SearchLeads = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState('');
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzingName, setAnalyzingName] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [emailData, setEmailData] = useState<any>(null);

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [pendingLead, setPendingLead] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAnalysis(null);
    setEmailData(null);
    try {
      const res = await api.get('/leads/search', { params: { product, industry, location } });
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async (lead: any) => {
    setAnalyzingName(lead.companyName);
    setErrorMsg(null);
    
    // Check if profile exists - but don't block, just show onboarding if missing
    try {
      const profileRes = await api.get('/profile');
      if (!profileRes.data || !profileRes.data.id) {
        // No profile saved yet
        setPendingLead(lead);
        setShowOnboarding(true);
        setAnalyzingName(null);
        return;
      }
      // Profile exists, proceed
      await performAnalysis(lead);
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setPendingLead(lead);
        setShowOnboarding(true);
        setAnalyzingName(null);
      } else {
        // Any other error (network, 500, etc.) — proceed anyway without profile
        await performAnalysis(lead);
      }
    }
  };

  const performAnalysis = async (lead: any) => {
    setAnalyzingName(lead.companyName);
    setErrorMsg(null);
    try {
      const res = await api.post('/leads/analyze', lead);
      const oppId = res.data?.opportunityId;
      if (oppId) {
        navigate(`/opportunity/${oppId}`);
      } else {
        setErrorMsg('Analysis completed but no opportunity was created. Please try again.');
        setAnalyzingName(null);
      }
    } catch (err: any) {
      console.error('Analysis failed:', err);
      const msg = err.response?.data?.message || err.message || 'Unknown error';
      setErrorMsg(`Analysis failed: ${msg}`);
      setAnalyzingName(null);
    }
  };

  const handleGenerateEmail = async () => {
    if (!analysis) return;
    try {
      const res = await api.post(`/leads/analyze/${analysis.id}/email`);
      setEmailData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        {analyzingName ? (
          <div className="flex-1 flex items-center justify-center">
            <AIThinkingAnimation text={`Analyzing ${analyzingName}...`} />
          </div>
        ) : analysis && analysis.analysisData ? (
          <div className="max-w-5xl mx-auto">
            <Button variant="outline" className="mb-6" onClick={() => setAnalysis(null)}>
              &larr; Back to Search
            </Button>
            <PremiumDashboard analysis={analysis} />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto space-y-8"
          >
            <header className="mb-10">
              <h1 className="text-4xl font-black mb-2 tracking-tight text-white">Find Prospects</h1>
              <p className="text-slate-400 text-lg">Search for companies and generate AI sales intelligence reports.</p>
            </header>

            {errorMsg && (
              <div className="bg-red-950/40 border border-red-500/40 text-red-300 rounded-xl px-5 py-4 mb-6 flex items-start gap-3">
                <span className="text-red-400 font-bold text-lg">⚠</span>
                <p className="text-sm">{errorMsg}</p>
              </div>
            )}

            <Card className="bg-slate-900/50 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl overflow-hidden mb-8">
              <CardHeader className="border-b border-white/5 bg-white/5 pb-6">
                <CardTitle className="text-xl text-white">Search Criteria</CardTitle>
                <CardDescription className="text-slate-400">Target specific industries and locations</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSearch} className="flex gap-4 items-end flex-wrap">
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium text-slate-400 mb-1 block">What are you selling?</label>
                    <Input value={product} onChange={e => setProduct(e.target.value)} placeholder="e.g. SEO services" className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-indigo-500 rounded-xl h-12" />
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium text-slate-400 mb-1 block">Industry</label>
                    <Input value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g. Plumbers" className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-indigo-500 rounded-xl h-12" />
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium text-slate-400 mb-1 block">Location</label>
                    <Input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. New York" className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-indigo-500 rounded-xl h-12" />
                  </div>
                  <Button type="submit" disabled={loading} className="h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20">
                    {loading ? 'Searching...' : 'Search'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {leads.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white mb-4">Results ({leads.length})</h2>
                {leads.map((lead: any, i: number) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={i} 
                  >
                    <Card className="bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-indigo-500/50 transition-all group overflow-hidden rounded-2xl">
                      <CardContent className="p-6 flex justify-between items-center relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative z-10">
                          <h3 className="font-bold text-lg text-white mb-1 group-hover:text-indigo-400 transition-colors">{lead.companyName}</h3>
                          <p className="text-sm text-slate-400 mb-2">{lead.shortDescription}</p>
                          {lead.websiteUrl && <a href={lead.websiteUrl} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:underline">{lead.websiteUrl}</a>}
                        </div>
                        <Button onClick={() => handleAnalyze(lead)} disabled={analyzingName !== null} className="relative z-10 rounded-xl bg-white/5 hover:bg-indigo-600 border border-white/10 hover:border-transparent text-white transition-all">
                          {analyzingName === lead.companyName ? 'Analyzing...' : 'Generate Dossier'}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </main>

      <AdaptiveOnboardingModal 
        isOpen={showOnboarding}
        userService={product} // Note: product field serves as "What do you sell?"
        onClose={() => {
          setShowOnboarding(false);
          setPendingLead(null);
        }}
        onComplete={() => {
          setShowOnboarding(false);
          if (pendingLead) {
            performAnalysis(pendingLead);
            setPendingLead(null);
          }
        }}
      />
    </div>
  );
};

export default SearchLeads;
