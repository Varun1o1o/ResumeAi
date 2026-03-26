import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  Sparkles, 
  MessageSquare, 
  Bot, 
  LogOut, 
  LogIn, 
  User as UserIcon,
  Search,
  ChevronRight,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { ResumeData, ResumeAnalysis } from './types';
import { analyzeResume } from './services/geminiService';
import { parseFile } from './services/parserService';
import { ThreeBackground } from './components/ThreeBackground';
import { Dropzone } from './components/Dropzone';
import { AnalysisView } from './components/AnalysisView';
import { Dashboard } from './components/Dashboard';
import { EnhancerView } from './components/EnhancerView';
import { InterviewView } from './components/InterviewView';
import { BotPreview } from './components/BotPreview';
import { SkillRoadmapView } from './components/SkillRoadmapView';
import { cn } from './lib/utils';

type View = 'upload' | 'analysis' | 'dashboard' | 'enhancer' | 'interview' | 'bots' | 'roadmap';

interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export default function App() {
  const [user, setUser] = useState<MockUser | null>(null);
  const [currentView, setCurrentView] = useState<View>('upload');
  const [history, setHistory] = useState<ResumeData[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [targetRole, setTargetRole] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Load history from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('resume_ai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedHistory = localStorage.getItem('resume_ai_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('resume_ai_history', JSON.stringify(history));
  }, [history]);

  const handleSignIn = () => {
    const mockUser: MockUser = {
      uid: 'guest_user',
      email: 'guest@example.com',
      displayName: 'Guest User'
    };
    setUser(mockUser);
    localStorage.setItem('resume_ai_user', JSON.stringify(mockUser));
    toast.success("Signed in as Guest");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('resume_ai_user');
    toast.success("Signed out");
  };

  const handleFileSelect = async (file: File) => {
    if (!user) {
      handleSignIn(); // Auto sign-in for local use
    }

    setIsAnalyzing(true);
    try {
      const text = await parseFile(file);
      const analysis = await analyzeResume(text, targetRole);
      
      const overallScore = (
        analysis.sections.skills.score + 
        analysis.sections.experience.score + 
        analysis.sections.projects.score + 
        analysis.sections.education.score
      ) / 4;

      const resumeData: ResumeData = {
        id: crypto.randomUUID(),
        userId: user?.uid || 'guest_user',
        fileName: file.name,
        content: text,
        atsScore: Math.round(overallScore),
        analysis,
        createdAt: Date.now()
      };

      setHistory(prev => [resumeData, ...prev]);
      setCurrentAnalysis(analysis);
      setCurrentView('analysis');
      toast.success("Analysis complete!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to analyze resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDeleteResume = (id: string) => {
    setHistory(prev => prev.filter(r => r.id !== id));
    toast.success("Resume deleted from history");
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group",
        currentView === view 
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25" 
          : "text-slate-400 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", currentView === view ? "text-white" : "text-slate-500")} />
      {isSidebarOpen && <span className="font-semibold tracking-tight">{label}</span>}
    </button>
  );

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-indigo-500/30">
      <ThreeBackground />
      <Toaster position="top-center" theme="dark" />

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-full bg-slate-950/50 backdrop-blur-3xl border-r border-white/5 transition-all duration-500 z-50",
        isSidebarOpen ? "w-72" : "w-20"
      )}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              {isSidebarOpen && <span className="text-xl font-bold text-white tracking-tighter">ResumeAI</span>}
            </div>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-colors">
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem view="upload" icon={Plus} label="New Analysis" />
            <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem view="bots" icon={Bot} label="Bot Integration" />
            
            {currentAnalysis && (
              <div className="pt-8 space-y-2">
                <p className={cn("px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2", !isSidebarOpen && "hidden")}>Current Session</p>
                <NavItem view="analysis" icon={FileText} label="Analysis Result" />
                <NavItem view="enhancer" icon={Sparkles} label="AI Enhancer" />
                <NavItem view="roadmap" icon={Plus} label="Skill Roadmap" />
                <NavItem view="interview" icon={MessageSquare} label="Mock Interview" />
              </div>
            )}
          </nav>

          <div className="pt-6 border-t border-white/5">
            {user ? (
              <div className="space-y-4">
                <div className={cn("flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/5", !isSidebarOpen && "justify-center")}>
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full border border-white/10" />
                  ) : (
                    <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center">
                      <UserIcon className="w-4 h-4 text-indigo-400" />
                    </div>
                  )}
                  {isSidebarOpen && (
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-bold text-white truncate">{user.displayName || 'User'}</p>
                      <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                    </div>
                  )}
                </div>
                <button 
                  onClick={handleLogout}
                  className={cn("w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-2xl transition-all", !isSidebarOpen && "justify-center")}
                >
                  <LogOut className="w-5 h-5" />
                  {isSidebarOpen && <span className="font-semibold">Sign Out</span>}
                </button>
              </div>
            ) : (
              <button 
                onClick={handleSignIn}
                className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20"
              >
                <LogIn className="w-5 h-5" />
                {isSidebarOpen && <span>Sign In</span>}
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "transition-all duration-500 pt-12 px-8 min-h-screen",
        isSidebarOpen ? "pl-80" : "pl-28"
      )}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {currentView === 'upload' && (
              <div className="max-w-4xl mx-auto space-y-12 py-12">
                <div className="text-center space-y-4">
                  <h1 className="text-7xl font-bold text-white tracking-tighter leading-tight">
                    Optimize your <span className="text-indigo-400">Future</span>.
                  </h1>
                  <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Upload your resume and let our AI analyze your ATS score, suggest improvements, and prepare you for interviews.
                  </p>
                </div>

                <div className="max-w-xl mx-auto space-y-6">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                      <Search className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                    </div>
                    <input
                      type="text"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      placeholder="Target Job Role (e.g. Software Engineer)"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <Dropzone onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
                  {[
                    { icon: Sparkles, title: "ATS Optimization", desc: "Get your resume past the bots with keyword analysis." },
                    { icon: MessageSquare, title: "Mock Interviews", desc: "Practice with AI-generated questions for your role." },
                    { icon: Bot, title: "Bot Integration", desc: "Analyze resumes via Telegram, Discord, or WhatsApp." }
                  ].map((feature, i) => (
                    <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-3 hover:bg-white/10 transition-all">
                      <feature.icon className="w-8 h-8 text-indigo-400" />
                      <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentView === 'analysis' && currentAnalysis && (
              <AnalysisView 
                analysis={currentAnalysis} 
                onEnhance={() => setCurrentView('enhancer')}
                onInterview={() => setCurrentView('interview')}
                onRoadmap={() => setCurrentView('roadmap')}
              />
            )}

            {currentView === 'dashboard' && (
              <Dashboard 
                history={history} 
                onSelect={(r) => {
                  setCurrentAnalysis(r.analysis);
                  setCurrentView('analysis');
                }}
                onDelete={handleDeleteResume}
              />
            )}

            {currentView === 'enhancer' && currentAnalysis && (
              <EnhancerView 
                analysis={currentAnalysis} 
                onBack={() => setCurrentView('analysis')} 
              />
            )}

            {currentView === 'interview' && currentAnalysis && (
              <InterviewView 
                analysis={currentAnalysis} 
                onBack={() => setCurrentView('analysis')} 
              />
            )}

            {currentView === 'roadmap' && currentAnalysis && (
              <SkillRoadmapView 
                analysis={currentAnalysis} 
                onBack={() => setCurrentView('analysis')} 
              />
            )}

            {currentView === 'bots' && <BotPreview resumeText={history[0]?.content} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
