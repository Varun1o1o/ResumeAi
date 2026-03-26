import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, MessageCircle, Send, Bot, CheckCircle2, Sparkles, Download, ArrowRight, X, User, History, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';
import { getChatResponse } from '../services/geminiService';
import { ChatSession, ChatMessage } from '../types';

interface BotPreviewProps {
  resumeText?: string;
}

export function BotPreview({ resumeText }: BotPreviewProps) {
  const bots = [
    { name: 'Telegram', icon: MessageCircle, color: 'bg-sky-500', accent: 'text-sky-400', border: 'border-sky-500/20', bg: 'bg-sky-600', text: 'Send /start to begin' },
    { name: 'Discord', icon: MessageSquare, color: 'bg-indigo-500', accent: 'text-indigo-400', border: 'border-indigo-500/20', bg: 'bg-indigo-600', text: 'Join our server' },
    { name: 'WhatsApp', icon: MessageCircle, color: 'bg-emerald-500', accent: 'text-emerald-400', border: 'border-emerald-500/20', bg: 'bg-emerald-600', text: 'Message +1 (555) 000-0000' }
  ];

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('resume_ai_chats');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [activeBot, setActiveBot] = useState(bots[1]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  useEffect(() => {
    localStorage.setItem('resume_ai_chats', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeSession?.messages, isTyping]);

  const createNewSession = (bot: typeof bots[0]) => {
    const newSession: ChatSession = {
      id: Math.random().toString(36).substring(7),
      botName: bot.name,
      messages: [
        { 
          role: 'model', 
          text: `Welcome to the ${bot.name} ResumeAI Bot! 🤖\n\n${resumeText ? "I've loaded your resume. Ask me anything about it!" : "I can help you analyze your resume. How can I help you today?"}`,
          timestamp: Date.now()
        }
      ],
      lastMessage: 'Welcome message',
      timestamp: Date.now()
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setActiveBot(bot);
    setShowChat(true);
    setShowHistory(false);
  };

  const handleConnect = (bot: typeof bots[0]) => {
    setIsConnecting(bot.name);
    setTimeout(() => {
      setIsConnecting(null);
      createNewSession(bot);
      toast.success(`Connected to ${bot.name} Bot!`);
    }, 1500);
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(null);
      setShowChat(false);
    }
    toast.success('Chat history deleted');
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isTyping || !activeSessionId) return;

    const userMessage = input.trim();
    setInput('');
    
    const newMessage: ChatMessage = { role: 'user', text: userMessage, timestamp: Date.now() };
    
    setSessions(prev => prev.map(s => 
      s.id === activeSessionId 
        ? { ...s, messages: [...s.messages, newMessage], lastMessage: userMessage, timestamp: Date.now() }
        : s
    ));
    
    setIsTyping(true);

    try {
      const history = activeSession!.messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const systemInstruction = `
        You are the ResumeAI ${activeBot.name} Bot. 
        You help users with their resumes, career advice, and interview prep. 
        You are professional, encouraging, and concise.
        
        ${resumeText ? `The user has uploaded their resume. Here is the content for your reference:\n\n${resumeText}` : "The user has not uploaded a resume yet. Encourage them to do so for personalized advice."}
        
        Always refer to the resume content if available when answering questions.
      `;

      const response = await getChatResponse(
        userMessage,
        history,
        systemInstruction
      );

      const botMessage: ChatMessage = { role: 'model', text: response, timestamp: Date.now() };
      
      setSessions(prev => prev.map(s => 
        s.id === activeSessionId 
          ? { ...s, messages: [...s.messages, botMessage], lastMessage: response.substring(0, 50) + '...', timestamp: Date.now() }
          : s
      ));
    } catch (error) {
      console.error(error);
      toast.error("Failed to get response from bot.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      <div className="flex items-center justify-between">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
            <Bot className="w-3 h-3" />
            Omnichannel Integration
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter leading-tight">
            Analyze on the <span className="text-indigo-400">Go</span>.
          </h1>
        </div>
        
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold transition-all"
        >
          <History className="w-4 h-4" />
          Chat History
          <span className="ml-2 px-2 py-0.5 bg-indigo-500 rounded-full text-[10px]">{sessions.length}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {bots.map((bot, i) => (
          <motion.div 
            key={bot.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6 group hover:bg-white/10 transition-all text-center relative overflow-hidden"
          >
            <div className={cn("absolute top-0 right-0 w-32 h-32 blur-[60px] rounded-full -mr-16 -mt-16 opacity-20 group-hover:opacity-40 transition-all", bot.color)} />
            
            <div className={cn("w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500", bot.color)}>
              <bot.icon className="w-8 h-8 text-white" />
            </div>
            
            <div className="space-y-2 relative">
              <h3 className="text-2xl font-bold text-white tracking-tight">{bot.name} Bot</h3>
              <p className="text-sm text-slate-400">{bot.text}</p>
            </div>

            <button 
              onClick={() => handleConnect(bot)}
              disabled={isConnecting !== null}
              className="w-full py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all group-hover:border-white/20 disabled:opacity-50"
            >
              {isConnecting === bot.name ? "Connecting..." : "Connect Now"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Chat History Sidebar/Modal */}
      <AnimatePresence>
        {showHistory && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-y-0 right-0 w-80 bg-slate-900 border-l border-white/10 p-6 z-50 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white">Previous Chats</h2>
              <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-white/10 rounded-full">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              {sessions.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                    <MessageSquare className="w-6 h-6 text-slate-600" />
                  </div>
                  <p className="text-sm text-slate-500">No previous chats found.</p>
                </div>
              ) : (
                sessions.map(session => (
                  <div
                    key={session.id}
                    onClick={() => {
                      setActiveSessionId(session.id);
                      setActiveBot(bots.find(b => b.name === session.botName) || bots[1]);
                      setShowChat(true);
                      setShowHistory(false);
                    }}
                    className={cn(
                      "w-full p-4 rounded-2xl border text-left transition-all group relative cursor-pointer",
                      activeSessionId === session.id 
                        ? "bg-indigo-600 border-indigo-500 text-white" 
                        : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Bot className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{session.botName}</span>
                    </div>
                    <p className="text-sm font-bold truncate pr-6">{session.lastMessage}</p>
                    <p className="text-[10px] opacity-50 mt-1">{new Date(session.timestamp).toLocaleDateString()}</p>
                    
                    <button 
                      onClick={(e) => deleteSession(session.id, e)}
                      className="absolute top-4 right-4 p-1 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulated Chat Interface */}
      <AnimatePresence>
        {showChat && activeSession && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md mx-auto p-6 bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={() => setShowChat(false)}
              className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
            <div className={cn("absolute top-0 left-0 w-full h-1", activeBot.bg)} />
            <div className="flex items-center gap-3 pb-4 border-b border-white/5">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", activeBot.bg)}>
                <activeBot.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{activeBot.name} Bot</p>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Online</p>
              </div>
            </div>

            <div 
              ref={scrollRef}
              className="space-y-4 py-4 h-[400px] overflow-y-auto scrollbar-hide"
            >
              {activeSession.messages.map((msg, i) => (
                <div key={i} className={cn("flex gap-2", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center flex-none">
                      <Bot className={cn("w-4 h-4", activeBot.accent)} />
                    </div>
                  )}
                  <div className={cn(
                    "p-3 rounded-2xl text-xs max-w-[80%] whitespace-pre-wrap",
                    msg.role === 'user' 
                      ? cn(activeBot.bg, "text-white rounded-tr-none") 
                      : "bg-white/5 border border-white/10 text-slate-300 rounded-tl-none"
                  )}>
                    {msg.text}
                  </div>
                  {msg.role === 'user' && (
                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-none", activeBot.bg)}>
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start gap-2">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center flex-none">
                    <Bot className={cn("w-4 h-4", activeBot.accent)} />
                  </div>
                  <div className="bg-white/5 border border-white/10 text-slate-500 p-3 rounded-2xl rounded-tl-none text-xs">
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      AI is typing...
                    </motion.div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className={cn(
                  "flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 transition-all",
                  activeBot.name === 'Telegram' ? "focus:ring-sky-500" : 
                  activeBot.name === 'Discord' ? "focus:ring-indigo-500" : "focus:ring-emerald-500"
                )}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping}
                className={cn(
                  "w-10 h-10 disabled:opacity-50 rounded-xl flex items-center justify-center transition-all",
                  activeBot.bg,
                  activeBot.name === 'Telegram' ? "hover:bg-sky-500" : 
                  activeBot.name === 'Discord' ? "hover:bg-indigo-500" : "hover:bg-emerald-500"
                )}
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
