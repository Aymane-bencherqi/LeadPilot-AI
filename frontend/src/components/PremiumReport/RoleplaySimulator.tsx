import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Send, User, Bot, AlertTriangle, StopCircle } from 'lucide-react';
import api from '../../api';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

export const RoleplaySimulator = ({ opportunityId, companyName, onFinish }: { opportunityId: string, companyName: string, onFinish: (feedback: any) => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: `Hi, I'm the owner of ${companyName}. What can I do for you today?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [ending, setEnding] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const newMessages = [...messages, { role: 'user', text: input } as Message];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post(`/opportunities/${opportunityId}/simulate`, newMessages);
      setMessages([...newMessages, { role: 'ai', text: res.data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: 'ai', text: 'Sorry, I got disconnected. Can we continue this later?' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleEndSimulation = async () => {
    setEnding(true);
    try {
      const res = await api.post(`/opportunities/${opportunityId}/simulate/feedback`, messages);
      onFinish(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to generate feedback.');
      setEnding(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl flex flex-col h-[600px] overflow-hidden">
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
        <div>
          <h3 className="text-white font-bold flex items-center gap-2">
            <Bot className="w-5 h-5 text-indigo-400" />
            Live Simulation: {companyName}
          </h3>
          <p className="text-slate-400 text-xs mt-1">The AI is playing the role of the prospect. Pitch your services.</p>
        </div>
        <Button 
          variant="outline" 
          className="border-rose-500/50 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 gap-2"
          onClick={handleEndSimulation}
          disabled={ending || messages.length < 3}
        >
          {ending ? 'Grading...' : <><StopCircle className="w-4 h-4"/> End & Get Feedback</>}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'}`}>
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl p-4 text-sm ${msg.role === 'user' ? 'bg-amber-500/20 text-amber-100 border border-amber-500/30 rounded-tr-sm' : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-slate-800 text-slate-400 border border-slate-700 rounded-2xl rounded-tl-sm p-4 text-sm italic">
              Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={loading || ending}
          />
          <Button 
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl px-6 h-auto"
            onClick={handleSend}
            disabled={loading || !input.trim() || ending}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
