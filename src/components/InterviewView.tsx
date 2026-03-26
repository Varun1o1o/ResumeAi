import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ChevronRight, Sparkles, Send, User, Bot, RefreshCw } from 'lucide-react';
import { ResumeAnalysis } from '../types';
import { cn } from '../lib/utils';
import { getChatResponse } from '../services/geminiService';
import { toast } from 'sonner';

interface InterviewViewProps {
  analysis: ResumeAnalysis;
  onBack: () => void;
}

export function InterviewView({ analysis, onBack }: InterviewViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: `Hi! I'm your AI Interviewer. Based on your resume, let's start with this question: ${analysis.interviewQuestions[0]}` }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat, isTyping]);

  const handleSend = async () => {
    if (!answer.trim() || isTyping) return;

    const userMessage = answer.trim();
    const newChat = [...chat, { role: 'user' as const, text: userMessage }];
    setChat(newChat);
    setAnswer('');
    setIsTyping(true);

    try {
      const history = chat.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const systemInstruction = `
        You are an expert AI Interviewer. You are conducting a mock interview based on the user's resume.
        Current Question: ${analysis.interviewQuestions[currentQuestionIndex]}
        
        Your task:
        1. Briefly evaluate the user's answer (provide constructive feedback).
        2. Ask the next question from the list or a follow-up question if appropriate.
        
        Interview Questions List:
        ${analysis.interviewQuestions.join('\n')}
        
        Keep your responses professional, realistic, and helpful.
      `;

      const response = await getChatResponse(userMessage, history, systemInstruction);
      
      // Update question index if we move forward
      if (currentQuestionIndex < analysis.interviewQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      }

      setChat(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error(error);
      toast.error("Failed to get interview feedback.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24 h-[calc(100vh-12rem)] flex flex-col">
      <div className="space-y-4 flex-none">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          Back to Analysis
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">AI Mock Interview</h1>
        </div>
      </div>

      <div className="flex-1 bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col relative">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        
        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-6 relative"
        >
          <AnimatePresence mode="popLayout">
            {chat.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex items-start gap-4 max-w-[80%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center flex-none",
                  msg.role === 'user' ? "bg-indigo-600" : "bg-white/10 border border-white/10"
                )}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-indigo-400" />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'user' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white/5 border border-white/10 text-slate-300 rounded-tl-none"
                )}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-slate-500 text-xs font-medium ml-14"
              >
                <RefreshCw className="w-3 h-3 animate-spin" />
                AI is thinking...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white/5 border-t border-white/10 relative">
          <div className="relative flex items-center gap-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your answer here..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!answer.trim() || isTyping}
              className="w-14 h-14 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white rounded-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/25"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
