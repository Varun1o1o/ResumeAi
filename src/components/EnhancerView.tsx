import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, RefreshCw, ChevronRight, FileText, Download, Layout, Eye, X, Edit3, ExternalLink, BookOpen, Briefcase } from 'lucide-react';
import { ResumeAnalysis } from '../types';
import { cn } from '../lib/utils';
import { generateResumePDF, TemplateId, templates } from '../lib/resumeTemplates';
import { ResumePreview } from './ResumePreview';

interface EnhancerViewProps {
  analysis: ResumeAnalysis;
  onBack: () => void;
}

export function EnhancerView({ analysis, onBack }: EnhancerViewProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>('modern');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editedEnhancements, setEditedEnhancements] = useState(analysis.enhancements);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleDownload = () => {
    const updatedAnalysis = { ...analysis, enhancements: editedEnhancements };
    generateResumePDF(updatedAnalysis, selectedTemplate, `enhanced_resume_${selectedTemplate}.pdf`);
  };

  const updateEnhancement = (index: number, value: string) => {
    const newEnhancements = [...editedEnhancements];
    newEnhancements[index] = { ...newEnhancements[index], improved: value };
    setEditedEnhancements(newEnhancements);
  };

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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tighter">AI Resume Enhancer</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowPreview(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-sm font-bold text-indigo-400 hover:bg-indigo-500/20 transition-all"
            >
              <Eye className="w-4 h-4" />
              Live Preview
            </button>
            <button 
              onClick={() => setShowTemplates(!showTemplates)}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              <Layout className="w-4 h-4" />
              {showTemplates ? "Hide Templates" : "Change Template"}
            </button>
          </div>
        </div>
        <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
          We've rewritten your key bullet points. You can **edit them directly** below to add your personal touch before downloading.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Enhancements List */}
        <div className="lg:col-span-7 space-y-8">
          <AnimatePresence>
            {showTemplates && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-white/5 border border-white/10 rounded-[2.5rem]">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(t.id as TemplateId)}
                      className={cn(
                        "p-6 rounded-2xl border transition-all text-left space-y-3",
                        selectedTemplate === t.id 
                          ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                          : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", selectedTemplate === t.id ? "bg-white/20" : "bg-white/5")}>
                        <FileText className="w-5 h-5" />
                      </div>
                      <p className="font-bold">{t.name}</p>
                      <div className="flex gap-1">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-full h-1 bg-current opacity-20 rounded-full" />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-6">
            {editedEnhancements.map((e, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6 group hover:bg-white/10 transition-all"
              >
                <div className="grid grid-cols-1 gap-6 items-center">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      <FileText className="w-3 h-3" />
                      Original
                    </div>
                    <p className="text-slate-400 italic leading-relaxed">"{e.original}"</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                        <Sparkles className="w-3 h-3" />
                        AI Enhanced (Editable)
                      </div>
                      <button 
                        onClick={() => setEditingIndex(editingIndex === i ? null : i)}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Edit3 className="w-3 h-3 text-slate-400" />
                      </button>
                    </div>
                    <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl relative">
                      {editingIndex === i ? (
                        <textarea
                          value={e.improved}
                          onChange={(ev) => updateEnhancement(i, ev.target.value)}
                          className="w-full bg-transparent text-white font-medium leading-relaxed focus:outline-none min-h-[80px] resize-none"
                          autoFocus
                        />
                      ) : (
                        <p className="text-white font-medium leading-relaxed">{e.improved}</p>
                      )}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/50">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {e.actionVerbs.map((v, j) => (
                    <span key={j} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
                      {v}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Useful Resources Section */}
          {analysis.resources && analysis.resources.length > 0 && (
            <div className="space-y-6 pt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Useful Resources</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.resources.map((res, i) => (
                  <a 
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {res.type === 'job' ? <Briefcase className="w-4 h-4 text-sky-400" /> : <BookOpen className="w-4 h-4 text-emerald-400" />}
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{res.type}</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-white font-bold mb-2 group-hover:text-indigo-400 transition-colors">{res.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{res.description}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Preview Sticky */}
        <div className="lg:col-span-5">
          <div className="sticky top-12 space-y-6">
            <div className="p-4 bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
              <div className="flex items-center justify-between mb-4 px-4">
                <p className="text-sm font-bold text-white">Live Preview</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Real-time</span>
                </div>
              </div>
              <div className="scale-[0.8] origin-top transform -mb-[20%]">
                <ResumePreview analysis={analysis} templateId={selectedTemplate} customEnhancements={editedEnhancements} />
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10 rounded-[2.5rem] text-center space-y-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(white,transparent_85%)]" />
              <div className="relative space-y-4">
                <h2 className="text-2xl font-bold text-white tracking-tight">Ready to apply?</h2>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Download your enhanced resume in the <span className="text-indigo-400 font-bold">{templates.find(t => t.id === selectedTemplate)?.name}</span> template.
                </p>
                <button 
                  onClick={handleDownload}
                  className="w-full py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-slate-100 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/10 flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-4xl h-full flex flex-col"
            >
              <button 
                onClick={() => setShowPreview(false)}
                className="absolute -top-12 right-0 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex-1 bg-white rounded-3xl overflow-hidden shadow-2xl">
                <div className="h-full overflow-y-auto">
                  <ResumePreview analysis={analysis} templateId={selectedTemplate} customEnhancements={editedEnhancements} />
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 mt-8">
                <button 
                  onClick={handleDownload}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-all flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download this Version
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
