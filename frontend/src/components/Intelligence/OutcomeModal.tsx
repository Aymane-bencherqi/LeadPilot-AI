import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import api from '../../api';

interface OutcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunityId: number;
  stage: string;
  onSuccess: () => void;
}

export const OutcomeModal = ({ isOpen, onClose, opportunityId, stage, onSuccess }: OutcomeModalProps) => {
  const [serviceOffered, setServiceOffered] = useState('');
  const [dealValue, setDealValue] = useState('');
  const [reasonLost, setReasonLost] = useState('');
  const [primaryChannel, setPrimaryChannel] = useState('');
  const [daysToClose, setDaysToClose] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/intelligence/record/${opportunityId}`, {
        serviceOffered,
        dealValue: dealValue ? parseFloat(dealValue) : null,
        reasonLost,
        primaryChannel,
        daysToClose: daysToClose ? parseInt(daysToClose) : null,
        stageReached: stage
      });
      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          <div className="p-6 border-b border-white/5 bg-slate-800/50">
            <h2 className="text-xl font-bold text-white">Record Outcome ({stage})</h2>
            <p className="text-sm text-slate-400 mt-1">
              Your anonymous experience helps improve LeadPilot's Intelligence Network. No private data is ever shared.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Service Offered</label>
              <Input 
                value={serviceOffered}
                onChange={(e) => setServiceOffered(e.target.value)}
                placeholder="e.g. SEO Audit, Web Design"
                className="bg-slate-950 border-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Primary Channel Used</label>
              <select 
                value={primaryChannel}
                onChange={(e) => setPrimaryChannel(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="">Select a channel...</option>
                <option value="Email">Cold Email</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Instagram">Instagram</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Phone">Phone</option>
              </select>
            </div>

            {stage === 'WON' && (
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Deal Value (€)</label>
                <Input 
                  type="number"
                  value={dealValue}
                  onChange={(e) => setDealValue(e.target.value)}
                  placeholder="e.g. 1500"
                  className="bg-slate-950 border-white/10"
                />
              </div>
            )}

            {stage === 'LOST' && (
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Reason Lost</label>
                <Input 
                  value={reasonLost}
                  onChange={(e) => setReasonLost(e.target.value)}
                  placeholder="e.g. Too expensive, No budget"
                  className="bg-slate-950 border-white/10"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Days to Close/Decision</label>
              <Input 
                type="number"
                value={daysToClose}
                onChange={(e) => setDaysToClose(e.target.value)}
                placeholder="e.g. 14"
                className="bg-slate-950 border-white/10"
              />
            </div>

            <div className="pt-4 flex gap-3">
              <Button type="button" onClick={onClose} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white">Skip</Button>
              <Button type="submit" disabled={submitting} className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                {submitting ? 'Saving...' : 'Record Outcome'}
              </Button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
