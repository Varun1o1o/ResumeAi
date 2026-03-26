import React from 'react';
import { motion } from 'motion/react';
import { FileText, Clock, TrendingUp, ChevronRight, Sparkles, AlertCircle, CheckCircle2, MoreVertical, Trash2 } from 'lucide-react';
import { ResumeData } from '../types';
import { formatDate, cn } from '../lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface DashboardProps {
  history: ResumeData[];
  onSelect: (resume: ResumeData) => void;
  onDelete: (id: string) => void;
}

export function Dashboard({ history, onSelect, onDelete }: DashboardProps) {
  const chartData = history.slice().reverse().map(r => ({
    date: formatDate(r.createdAt),
    score: r.atsScore
  }));

  const latestScore = history[0]?.atsScore || 0;
  const previousScore = history[1]?.atsScore || 0;
  const scoreTrend = latestScore - previousScore;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-4 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full -mr-16 -mt-16 group-hover:bg-indigo-500/20 transition-all" />
          <div className="flex items-center justify-between relative">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-indigo-400" />
            </div>
            <div className={cn(
              "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
              scoreTrend >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
            )}>
              {scoreTrend >= 0 ? '+' : ''}{scoreTrend}%
            </div>
          </div>
          <div className="relative">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Latest Score</p>
            <h3 className="text-4xl font-bold text-white tracking-tighter">{latestScore}%</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-4 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[40px] rounded-full -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all" />
          <div className="flex items-center justify-between relative">
            <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div className="relative">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Total Resumes</p>
            <h3 className="text-4xl font-bold text-white tracking-tighter">{history.length}</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-4 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[40px] rounded-full -mr-16 -mt-16 group-hover:bg-amber-500/20 transition-all" />
          <div className="flex items-center justify-between relative">
            <div className="w-12 h-12 bg-amber-500/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div className="relative">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">AI Improvements</p>
            <h3 className="text-4xl font-bold text-white tracking-tighter">{history.reduce((acc, r) => acc + r.analysis.enhancements.length, 0)}</h3>
          </div>
        </motion.div>
      </div>

      {/* Chart & History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white tracking-tight">Score Trends</h3>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                ATS Score
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  domain={[0, 100]}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white tracking-tight">Recent Activity</h3>
            <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest">View All</button>
          </div>
          
          <div className="space-y-4">
            {history.length > 0 ? history.map((r, i) => (
              <motion.div 
                key={r.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => onSelect(r)}
                className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-white/10 hover:border-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileText className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white truncate max-w-[120px]">{r.fileName}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{formatDate(r.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "text-sm font-bold",
                    r.atsScore > 75 ? "text-emerald-400" : r.atsScore > 50 ? "text-amber-400" : "text-rose-400"
                  )}>
                    {r.atsScore}%
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                </div>
              </motion.div>
            )) : (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Clock className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-slate-500 text-sm max-w-[200px]">No resume history yet. Upload your first resume to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
