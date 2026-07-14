import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import api from '../../api';

interface AdaptiveOnboardingModalProps {
  isOpen: boolean;
  userService: string;
  onComplete: () => void;
  onClose: () => void;
}

export const AdaptiveOnboardingModal = ({ isOpen, userService, onComplete, onClose }: AdaptiveOnboardingModalProps) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [category, setCategory] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (isOpen && userService) {
      loadQuestions();
    }
  }, [isOpen, userService]);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const res = await api.get('/profile/classify', { params: { service: userService } });
      setCategory(res.data);
      // Pre-fill empty data
      const initialData: Record<string, any> = {};
      res.data.questions?.forEach((q: any) => {
        initialData[q.key] = q.type === 'boolean' ? false : '';
      });
      setFormData(initialData);
    } catch (err) {
      console.error('Failed to load questions', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/profile', {
        categoryId: category.id,
        profileData: JSON.stringify(formData)
      });
      onComplete();
    } catch (err) {
      console.error('Failed to save profile', err);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] text-slate-900"
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Adaptive Sales Profile</h2>
              <p className="text-sm text-slate-500 mt-1">To generate a personalized sales strategy, answer these quick questions.</p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4 text-indigo-600">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="font-medium text-sm">Classifying your business & generating questions...</p>
              </div>
            ) : category ? (
              <form id="profileForm" onSubmit={handleSave} className="space-y-5">
                <div className="bg-indigo-50 text-indigo-800 px-4 py-3 rounded-lg text-sm font-medium border border-indigo-100 mb-6 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Category Detected: {category.name}
                </div>

                {category.questions?.map((q: any) => (
                  <div key={q.key}>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      {q.label} {!q.optional && <span className="text-red-500">*</span>}
                    </label>
                    {q.type === 'boolean' ? (
                      <select 
                        required={!q.optional}
                        className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData[q.key] ? 'true' : 'false'}
                        onChange={(e) => setFormData({...formData, [q.key]: e.target.value === 'true'})}
                      >
                        <option value="false">No</option>
                        <option value="true">Yes</option>
                      </select>
                    ) : (
                      <Input
                        type={q.type === 'number' ? 'number' : q.type === 'url' ? 'url' : 'text'}
                        required={!q.optional}
                        placeholder={`Enter ${q.label.toLowerCase()}`}
                        value={formData[q.key]}
                        onChange={(e) => setFormData({...formData, [q.key]: e.target.value})}
                      />
                    )}
                  </div>
                ))}
              </form>
            ) : (
              <div className="text-center text-red-500 py-8">Failed to load questions. Please try again.</div>
            )}
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
            <Button type="submit" form="profileForm" disabled={loading || saving}>
              {saving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</> : 'Save & Continue Analysis'}
            </Button>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
