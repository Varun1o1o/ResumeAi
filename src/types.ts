export interface ResumeData {
  id: string;
  userId: string;
  fileName: string;
  content: string;
  atsScore: number;
  analysis: ResumeAnalysis;
  createdAt: number;
}

export interface ResumeAnalysis {
  sections: {
    skills: SectionFeedback;
    experience: SectionFeedback;
    projects: SectionFeedback;
    education: SectionFeedback;
  };
  keywords: {
    found: string[];
    missing: string[];
    suggestions: string[];
  };
  jobMatch?: {
    role: string;
    score: number;
    feedback: string;
  };
  enhancements: {
    original: string;
    improved: string;
    actionVerbs: string[];
  }[];
  interviewQuestions: string[];
  skillGap?: {
    missingSkills: { name: string, importance: number, resource: string, url?: string }[];
    roadmap: { step: string, description: string, duration: string, link?: string }[];
  };
  resources?: {
    title: string;
    description: string;
    url: string;
    type: 'job' | 'course' | 'article';
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  botName: string;
  messages: ChatMessage[];
  lastMessage: string;
  timestamp: number;
}

export interface SectionFeedback {
  score: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
}

export type TemplateType = 'modern' | 'minimal' | 'corporate' | 'creative';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  resumeHistory: string[]; // IDs of ResumeData
}
