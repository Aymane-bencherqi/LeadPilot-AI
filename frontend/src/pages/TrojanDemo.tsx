import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { Bot, Send, User, ChevronRight } from 'lucide-react';

const TrojanDemo: React.FC = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState<{role: 'bot' | 'user', text: string}[]>([
    { role: 'bot', text: 'Hi there! I am the automated booking assistant for this clinic. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    // Ping backend on load (simulates the tracking pixel)
    if (id && !tracked) {
      api.post(`/demo/${id}/track-visit`).catch(console.error);
      setTracked(true);
    }
  }, [id, tracked]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');

    // Ping backend on action
    if (id) {
      api.post(`/demo/${id}/track-action`, { action: `User sent message: ${userMessage}` }).catch(console.error);
    }

    // Simulate bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: 'Thanks for reaching out! Since this is a demo environment, I am just showing you how fast and effectively I can respond to your patients.' }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-indigo-600 p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold">Clinic Assistant</h2>
              <span className="text-xs text-indigo-200 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Online
              </span>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-sm' 
                  : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center gap-2">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 rounded-xl px-4 py-3 text-sm transition-all outline-none"
            />
            <button 
              onClick={handleSend}
              className="w-12 h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-indigo-500/30 shrink-0"
            >
              <Send className="w-5 h-5 ml-1" />
            </button>
          </div>
          <div className="text-center mt-3">
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Powered by LeadPilot Demo Engine</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrojanDemo;
