import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Sparkles, Target, Briefcase, GraduationCap, Code, FileText, Download, MessageSquare, ChevronRight, Map, Globe, ExternalLink } from 'lucide-react';
import { ResumeAnalysis, SectionFeedback } from '../types';
import { Gauge } from './Gauge';
import { cn } from '../lib/utils';

interface AnalysisViewProps {
  analysis: ResumeAnalysis;
  onEnhance: () => void;
  onInterview: () => void;
  onRoadmap: () => void;
}

function SectionCard({ title, icon: Icon, data }: { title: string, icon: any, data: SectionFeedback }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-4 hover:bg-white/10 transition-all group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5 text-indigo-400" />
          </div>
          <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
        </div>
        <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-xs font-bold text-indigo-400">
          {data.score}%
        </div>
      </div>
      
      <p className="text-sm text-slate-400 leading-relaxed">{data.feedback}</p>
      
      <div className="space-y-3 pt-2">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest font-bold text-emerald-400/70">Strengths</p>
          <div className="flex flex-wrap gap-2">
            {data.strengths.map((s, i) => (
              <span key={i} className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-[10px] text-emerald-400 font-medium">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest font-bold text-amber-400/70">Areas for Improvement</p>
          <div className="flex flex-wrap gap-2">
            {data.weaknesses.map((w, i) => (
              <span key={i} className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded-md text-[10px] text-amber-400 font-medium">
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AnalysisView({ analysis, onEnhance, onInterview, onRoadmap }: AnalysisViewProps) {
  const overallScore = (
    analysis.sections.skills.score + 
    analysis.sections.experience.score + 
    analysis.sections.projects.score + 
    analysis.sections.education.score
  ) / 4;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-1 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-12 bg-indigo-500/20 blur-[100px] rounded-full animate-pulse" />
            <Gauge value={overallScore} size={240} strokeWidth={16} />
          </div>
        </div>
        
        <div className="lg:col-span-2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
            <Sparkles className="w-3 h-3" />
            AI Analysis Complete
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter leading-tight">
            Your resume is <span className="text-indigo-400">{overallScore > 75 ? 'Strong' : 'Getting There'}</span>.
          </h1>
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            We've analyzed your resume against industry standards. Here's how you can optimize it for your next big role.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={onEnhance}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/25"
            >
              <Sparkles className="w-4 h-4" />
              AI Resume Enhancer
            </button>
            <button 
              onClick={onRoadmap}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/25"
            >
              <Map className="w-4 h-4" />
              Skill Roadmap
            </button>
            <button 
              onClick={onInterview}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              Mock Interview
            </button>
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="Skills & Keywords" icon={Code} data={analysis.sections.skills} />
        <SectionCard title="Work Experience" icon={Briefcase} data={analysis.sections.experience} />
        <SectionCard title="Projects & Impact" icon={Target} data={analysis.sections.projects} />
        <SectionCard title="Education" icon={GraduationCap} data={analysis.sections.education} />
      </div>

      {/* Keywords & Job Match */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white tracking-tight">Keyword Optimization</h3>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Missing Keywords</p>
              <div className="flex flex-wrap gap-2">
                {analysis.keywords.missing.map((k, i) => (
                  <span key={i} className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-400 font-medium">
                    {k}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Suggestions</p>
              <div className="space-y-2">
                {analysis.keywords.suggestions.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="mt-1 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    <p className="text-sm text-slate-300">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full -mr-32 -mt-32 group-hover:bg-indigo-500/20 transition-all" />
          
          <div className="relative space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold text-white tracking-tight">Job Match Score</h3>
              </div>
              {analysis.jobMatch && (
                <div className="text-3xl font-bold text-indigo-400">{analysis.jobMatch.score}%</div>
              )}
            </div>

            {analysis.jobMatch ? (
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Target Role</p>
                  <p className="text-lg font-semibold text-white">{analysis.jobMatch.role}</p>
                </div>
                <p className="text-slate-400 leading-relaxed">{analysis.jobMatch.feedback}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <FileText className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-slate-500 text-sm max-w-[200px]">Paste a job description to see your compatibility score.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resources Section */}
      {analysis.resources && analysis.resources.length > 0 && (
        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white tracking-tight">Recommended Resources</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analysis.resources.map((resource, i) => (
              <motion.a
                key={i}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                      {resource.type}
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-indigo-400 transition-colors line-clamp-2">{resource.title}</h4>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{resource.description}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
