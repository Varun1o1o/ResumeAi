import React from 'react';
import { motion } from 'motion/react';
import { Map, Target, BookOpen, Clock, ChevronRight, Sparkles, ExternalLink, TrendingUp } from 'lucide-react';
import { ResumeAnalysis } from '../types';
import { cn } from '../lib/utils';

interface SkillRoadmapViewProps {
  analysis: ResumeAnalysis;
  onBack: () => void;
}

export function SkillRoadmapView({ analysis, onBack }: SkillRoadmapViewProps) {
  if (!analysis.skillGap) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      <div className="space-y-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          Back to Analysis
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
            <Map className="w-6 h-6 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">Skill Gap & Learning Roadmap</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
          We've identified the gap between your current profile and the <span className="text-emerald-400 font-bold">{analysis.jobMatch?.role}</span> role. 
          Follow this personalized roadmap to bridge the gap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Skill Gap Analysis */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Missing Skills
              </h2>
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                Priority Analysis
              </span>
            </div>
            
            <div className="space-y-6">
              {analysis.skillGap.missingSkills.map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white font-medium">{skill.name}</span>
                    <span className="text-slate-500 text-xs">Importance: {skill.importance}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.importance}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <BookOpen className="w-3 h-3" />
                    Recommended: {skill.url ? (
                      <a href={skill.url} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1">
                        {skill.resource}
                        <ExternalLink className="w-2 h-2" />
                      </a>
                    ) : (
                      <span className="text-indigo-400">{skill.resource}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-white/10 rounded-[2.5rem] space-y-4">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Career Growth Potential</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              By mastering these {analysis.skillGap.missingSkills.length} skills, you increase your match score for <span className="text-white font-bold">{analysis.jobMatch?.role}</span> roles by approximately <span className="text-emerald-400 font-bold">35%</span>.
            </p>
          </div>
        </div>

        {/* Right: The Roadmap */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-px bg-white/10" />
            
            <div className="space-y-12">
              {analysis.skillGap.roadmap.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-4 top-0 w-8 h-8 bg-slate-900 border-2 border-emerald-500 rounded-full flex items-center justify-center z-10 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <span className="text-xs font-bold text-emerald-400">{i + 1}</span>
                  </div>
                  
                  <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-4 hover:bg-white/10 transition-all group">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{step.step}</h3>
                      <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        {step.duration}
                      </div>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                    {step.link && (
                      <a 
                        href={step.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest hover:text-indigo-300 transition-colors"
                      >
                        Start Learning
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
