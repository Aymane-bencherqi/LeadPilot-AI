import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Button } from '../components/ui/Button';
import {
  User, Briefcase, Code2, Link2, GitBranch, GitFork, ExternalLink,
  FileText, Star, Save, CheckCircle2, Loader2, Plus, X,
  Upload, Globe
} from 'lucide-react';
import api from '../api';

const SKILL_SUGGESTIONS = [
  'React', 'Next.js', 'Vue.js', 'Node.js', 'TypeScript', 'Python',
  'Django', 'Laravel', 'WordPress', 'Webflow', 'SEO', 'Google Ads',
  'Facebook Ads', 'AI Automation', 'ChatGPT API', 'n8n', 'Make.com',
  'Figma', 'UI/UX Design', 'Logo Design', 'Video Editing', 'Copywriting',
  'Email Marketing', 'Shopify', 'WooCommerce',
];

interface Profile {
  bio: string;
  yearsExperience: number | string;
  skills: string;
  githubUrl: string;
  gitlabUrl: string;
  portfolioUrl: string;
  linkedinUrl: string;
  cvText: string;
  notableProjects: string;
  targetMarket: string;
  businessCategory: string;
}

const EMPTY: Profile = {
  bio: '', yearsExperience: '', skills: '', githubUrl: '', gitlabUrl: '',
  portfolioUrl: '', linkedinUrl: '', cvText: '', notableProjects: '',
  targetMarket: '', businessCategory: 'general',
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [skillInput, setSkillInput] = useState('');
  const [skillsList, setSkillsList] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const cvFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api.get('/profile').then(res => {
      const p = res.data;
      setProfile({
        bio: p.bio || '',
        yearsExperience: p.yearsExperience ?? '',
        skills: p.skills || '',
        githubUrl: p.githubUrl || '',
        gitlabUrl: p.gitlabUrl || '',
        portfolioUrl: p.portfolioUrl || '',
        linkedinUrl: p.linkedinUrl || '',
        cvText: p.cvText || '',
        notableProjects: p.notableProjects || '',
        targetMarket: p.targetMarket || '',
        businessCategory: p.businessCategory || 'general',
      });
      if (p.skills) {
        setSkillsList(p.skills.split(',').map((s: string) => s.trim()).filter(Boolean));
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !skillsList.includes(trimmed)) {
      setSkillsList(prev => [...prev, trimmed]);
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    setSkillsList(prev => prev.filter(s => s !== skill));
  };

  const handleCvFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfile(p => ({ ...p, cvText: reader.result as string }));
    reader.readAsText(file);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...profile,
        skills: skillsList.join(', '),
        yearsExperience: profile.yearsExperience === '' ? null : Number(profile.yearsExperience),
      };
      await api.put('/profile/rich', payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error('Failed to save profile', err);
    } finally {
      setSaving(false);
    }
  };

  const set = (field: keyof Profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setProfile(p => ({ ...p, [field]: e.target.value }));

  const inputClass = `w-full bg-slate-950/80 border border-slate-700/60 rounded-xl text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/60 transition-colors resize-none`;

  if (loading) {
    return (
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-slate-900/50 shrink-0">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <User className="w-5 h-5 text-white" />
              </div>
              My Profile
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              LeadPilot reads this before every analysis to calibrate its advice to{' '}
              <span className="text-indigo-400 font-medium">your</span> specific situation.
            </p>
          </div>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
          >
            {saved ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Profile'}
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* AI Notice Banner */}
            <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Star className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-indigo-300 font-bold mb-1">Why this matters</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  LeadPilot's AI will read your profile <strong className="text-white">before</strong> analyzing any lead.
                  The more you fill in, the more accurate and honest its coaching will be. A freelancer with 0 experience
                  gets completely different advice than one with 3 years and a strong portfolio.
                </p>
              </div>
            </div>

            {/* Identity */}
            <Section title="Identity" icon={<User className="w-5 h-5 text-indigo-400" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <Label>Short Bio / Elevator Pitch</Label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    placeholder="e.g. I'm a freelance web developer from Casablanca specializing in local businesses who need their first professional website..."
                    value={profile.bio}
                    onChange={set('bio')}
                  />
                </div>
                <div>
                  <Label>Years of Experience</Label>
                  <input type="number" min={0} max={50} className={inputClass}
                    placeholder="e.g. 2" value={profile.yearsExperience} onChange={set('yearsExperience')} />
                </div>
                <div>
                  <Label>Your Service / Specialty</Label>
                  <input type="text" className={inputClass}
                    placeholder="e.g. AI Automation, Website Design, SEO"
                    value={profile.businessCategory} onChange={set('businessCategory')} />
                </div>
                <div className="md:col-span-2">
                  <Label>Target Market</Label>
                  <input type="text" className={inputClass}
                    placeholder="e.g. Local restaurants and gyms in Morocco looking for their first website"
                    value={profile.targetMarket} onChange={set('targetMarket')} />
                </div>
              </div>
            </Section>

            {/* Skills */}
            <Section title="Skills" icon={<Code2 className="w-5 h-5 text-indigo-400" />}>
              <div>
                <Label>Add Skills (press Enter to add)</Label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    className={inputClass + ' flex-1'}
                    placeholder="Type a skill and press Enter..."
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); } }}
                  />
                  <Button onClick={() => addSkill(skillInput)} variant="outline" className="border-indigo-500/30 text-indigo-400 shrink-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {skillsList.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                    {skillsList.map(skill => (
                      <span key={skill} className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm rounded-full px-3 py-1">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="text-indigo-500 hover:text-red-400 transition-colors ml-1">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-xs text-slate-600 mb-2 uppercase tracking-wider font-medium">Quick Add</p>
                <div className="flex flex-wrap gap-2">
                  {SKILL_SUGGESTIONS.filter(s => !skillsList.includes(s)).map(s => (
                    <button key={s} onClick={() => addSkill(s)}
                      className="text-xs text-slate-500 border border-slate-800 rounded-full px-3 py-1 hover:border-indigo-500/50 hover:text-indigo-400 transition-all">
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            </Section>

            {/* Portfolio & Links */}
            <Section title="Portfolio & Links" icon={<Link2 className="w-5 h-5 text-indigo-400" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <LinkInput icon={<Globe className="w-4 h-4 text-slate-500" />} label="Portfolio Website" placeholder="https://yourportfolio.com" value={profile.portfolioUrl} onChange={set('portfolioUrl')} inputClass={inputClass} />
                <LinkInput icon={<GitBranch className="w-4 h-4 text-slate-500" />} label="GitHub" placeholder="https://github.com/username" value={profile.githubUrl} onChange={set('githubUrl')} inputClass={inputClass} />
                <LinkInput icon={<GitFork className="w-4 h-4 text-slate-500" />} label="GitLab" placeholder="https://gitlab.com/username" value={profile.gitlabUrl} onChange={set('gitlabUrl')} inputClass={inputClass} />
                <LinkInput icon={<ExternalLink className="w-4 h-4 text-slate-500" />} label="LinkedIn" placeholder="https://linkedin.com/in/username" value={profile.linkedinUrl} onChange={set('linkedinUrl')} inputClass={inputClass} />
              </div>
            </Section>

            {/* Notable Projects */}
            <Section title="Notable Projects" icon={<Briefcase className="w-5 h-5 text-indigo-400" />}>
              <Label>Describe 1–3 past projects (real or hypothetical portfolio projects)</Label>
              <textarea
                rows={7}
                className={inputClass}
                placeholder={`Example:\n1. Built a landing page for a local bakery in Casablanca — Result: 40% more calls in first month.\n2. Created a chatbot demo for a dentist clinic to handle appointment requests automatically.\n3. Personal project: Designed 3 concept gym websites to build my portfolio.`}
                value={profile.notableProjects}
                onChange={set('notableProjects')}
              />
            </Section>

            {/* CV / Resume */}
            <Section title="CV / Resume" icon={<FileText className="w-5 h-5 text-indigo-400" />}>
              <Label>Paste your CV text or upload a .txt file — the AI extracts key facts automatically</Label>
              <div
                className="border-2 border-dashed border-slate-700 hover:border-indigo-500/50 rounded-xl p-6 text-center mb-4 cursor-pointer transition-all group"
                onClick={() => cvFileRef.current?.click()}
              >
                <Upload className="w-8 h-8 text-slate-600 group-hover:text-indigo-400 mx-auto mb-2 transition-colors" />
                <p className="text-slate-500 text-sm group-hover:text-indigo-400 transition-colors">Click to upload a .txt CV file</p>
                <input ref={cvFileRef} type="file" accept=".txt" className="hidden" onChange={handleCvFile} />
              </div>
              <textarea
                rows={10}
                className={inputClass + ' font-mono text-sm'}
                placeholder="Or paste your full CV / resume text here..."
                value={profile.cvText}
                onChange={set('cvText')}
              />
            </Section>

            {/* Save button at bottom */}
            <div className="flex justify-end pt-4 pb-10">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-10 py-4 text-lg rounded-xl flex items-center gap-3 shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
              >
                {saved ? <CheckCircle2 className="w-6 h-6 text-emerald-400" /> : saving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
                {saved ? 'Profile Saved!' : saving ? 'Saving...' : 'Save Profile'}
              </Button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-7">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
          {icon}
        </div>
        <h2 className="text-white font-bold text-lg">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-slate-400 font-medium mb-2">{children}</p>;
}

function LinkInput({ icon, label, placeholder, value, onChange, inputClass }: {
  icon: React.ReactNode; label: string; placeholder: string;
  value: string; inputClass: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex items-center bg-slate-950/80 border border-slate-700/60 rounded-xl overflow-hidden focus-within:border-indigo-500/60 transition-colors">
        <span className="pl-4 pr-2 shrink-0">{icon}</span>
        <input
          type="url"
          className="bg-transparent text-white placeholder-slate-600 py-3 pr-4 text-sm w-full focus:outline-none"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
}


