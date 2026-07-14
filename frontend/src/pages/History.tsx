import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import api from '../api';

const History = () => {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/leads/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Global Ambient Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000 pointer-events-none"></div>

      <Sidebar />
      <main className="flex-1 overflow-y-auto p-10 relative z-10">
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="mb-10">
            <h1 className="text-4xl font-black mb-2 tracking-tight text-white">Analysis History</h1>
            <p className="text-slate-400 text-lg">Review your previously generated intelligence dossiers.</p>
          </header>

          {loading ? (
            <div className="flex justify-center py-20">
              <span className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></span>
            </div>
          ) : history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-2">No history found</h3>
              <p className="text-slate-400 mb-6 max-w-sm">Start searching for leads to generate intelligence dossiers.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.map((item, i) => (
                <Card key={item.id} className="bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-indigo-500/50 transition-all group overflow-hidden rounded-2xl cursor-pointer">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-white group-hover:text-indigo-400 transition-colors">{item.lead.companyName}</CardTitle>
                    <CardDescription className="text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">{item.companySummary}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;
