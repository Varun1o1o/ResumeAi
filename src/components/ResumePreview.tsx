import React from 'react';
import { ResumeAnalysis } from '../types';
import { TemplateId, templates } from '../lib/resumeTemplates';
import { cn } from '../lib/utils';
import { FileText, User, Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Code } from 'lucide-react';

interface ResumePreviewProps {
  analysis: ResumeAnalysis;
  templateId: TemplateId;
  customEnhancements?: { original: string; improved: string; actionVerbs: string[] }[];
}

export function ResumePreview({ analysis, templateId, customEnhancements }: ResumePreviewProps) {
  const template = templates.find(t => t.id === templateId) || templates[0];
  const enhancements = customEnhancements || analysis.enhancements;

  return (
    <div className="bg-white text-slate-900 w-full aspect-[1/1.414] shadow-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div 
        className="p-8 text-white flex flex-col justify-center"
        style={{ backgroundColor: template.color }}
      >
        <h1 className="text-3xl font-bold tracking-tighter uppercase">Resume AI Enhanced</h1>
        <p className="text-lg opacity-90 font-medium">{analysis.jobMatch?.role || 'Professional Candidate'}</p>
        
        <div className="flex flex-wrap gap-4 mt-4 text-[10px] opacity-80">
          <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> candidate@example.com</div>
          <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> +1 (555) 000-0000</div>
          <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> San Francisco, CA</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 grid grid-cols-12 gap-8 overflow-y-auto">
        {/* Left Column */}
        <div className="col-span-8 space-y-8">
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1" style={{ color: template.color, borderColor: `${template.color}20` }}>
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-slate-600">
              {analysis.jobMatch?.feedback || 'Highly motivated professional with a strong background in the field, looking to leverage expertise in a challenging new role.'}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1" style={{ color: template.color, borderColor: `${template.color}20` }}>
              Experience (AI Enhanced)
            </h2>
            <div className="space-y-6">
              {enhancements.map((e, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold">Key Achievement {i + 1}</h3>
                    <span className="text-[10px] text-slate-400">2020 - Present</span>
                  </div>
                  <p className="text-[10px] text-slate-600 leading-relaxed">
                    {e.improved}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="col-span-4 space-y-8">
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1" style={{ color: template.color, borderColor: `${template.color}20` }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords.found.slice(0, 10).map((skill, i) => (
                <span 
                  key={i} 
                  className="px-2 py-1 rounded text-[9px] font-medium"
                  style={{ backgroundColor: `${template.color}10`, color: template.color }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1" style={{ color: template.color, borderColor: `${template.color}20` }}>
              Education
            </h2>
            <div className="space-y-2">
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold">Bachelor of Science</p>
                <p className="text-[9px] text-slate-500">University of Technology</p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1" style={{ color: template.color, borderColor: `${template.color}20` }}>
              Languages
            </h2>
            <div className="space-y-1 text-[10px] text-slate-600">
              <p>English (Native)</p>
              <p>Spanish (Professional)</p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t text-center">
        <p className="text-[8px] text-slate-400 uppercase tracking-widest">
          Generated by ResumeAI • {template.name} Template
        </p>
      </div>
    </div>
  );
}
