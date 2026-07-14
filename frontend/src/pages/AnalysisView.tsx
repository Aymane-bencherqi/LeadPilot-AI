import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { PremiumDashboard } from '../components/PremiumReport/PremiumDashboard';
import { AIThinkingAnimation } from '../components/AIThinkingAnimation';
import { Button } from '../components/ui/Button';
import api from '../api';

const AnalysisView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/leads/analyze/${id}`);
        setAnalysis(res.data);
      } catch (err) {
        console.error(err);
        // Optionally redirect or show error
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id]);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <Button variant="outline" className="mb-6" onClick={() => navigate('/search-leads')}>
          &larr; Back to Search
        </Button>
        {loading ? (
          <div className="flex-1 flex items-center justify-center h-full">
            <AIThinkingAnimation text="Loading Analysis..." />
          </div>
        ) : analysis && analysis.analysisData ? (
          <div className="max-w-5xl mx-auto">
            <PremiumDashboard analysis={analysis} />
          </div>
        ) : (
          <p className="text-center text-slate-500">Analysis not found.</p>
        )}
      </main>
    </div>
  );
};

export default AnalysisView;
