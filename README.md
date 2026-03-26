# ResumeAI - AI-Powered Career Growth Platform

ResumeAI is a comprehensive, AI-driven platform designed to help job seekers optimize their resumes, identify skill gaps, and prepare for interviews using advanced generative AI.

## 🚀 Key Features

- **AI Resume Analysis**: Instant scoring and feedback on skills, experience, projects, and education.
- **Job Match Score**: Compare your resume against specific job descriptions to see your compatibility.
- **AI Resume Enhancer**: 
  - Automatically improves bullet points with strong action verbs and quantifiable results.
  - Live preview with multiple professional templates (Modern, Minimal, Corporate).
  - One-click PDF download of the enhanced resume.
- **Skill Gap & Roadmap**: 
  - Identifies missing skills for your target role.
  - Provides a step-by-step learning roadmap with direct links to learning resources.
- **Omnichannel Career Bots**: 
  - Simulated Telegram, Discord, and WhatsApp bots for career advice and mock interviews.
  - Persistent chat history (saved locally) for continuous learning.
- **Mock Interview Simulator**: Practice answering common interview questions with real-time AI feedback.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite.
- **Styling**: Tailwind CSS (Utility-first styling).
- **Animations**: Framer Motion (Smooth transitions and interactive UI).
- **AI Engine**: Google Gemini API (`gemini-3-flash-preview`).
- **Icons**: Lucide React.
- **PDF Generation**: jsPDF.
- **State Management**: React Hooks (useState, useEffect, useMemo).
- **Persistence**: LocalStorage (for chat sessions).

---

## 💻 Local Setup (VS Code)

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed.
2. **Clone the Repository**:
   ```bash
   git clone <your-github-repo-url>
   cd resume-ai
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Environment Variables**:
   - Create a `.env` file in the root directory.
   - Add your Gemini API Key:
     ```env
     GEMINI_API_KEY=your_api_key_here
     ```
5. **Run the Development Server**:
   ```bash
   npm run dev
   ```
6. **Open in Browser**: Navigate to `http://localhost:3000`.

---

## 📤 How to Push to GitHub

1. **Create a New Repository** on [GitHub](https://github.com/new).
2. **Initialize Git** in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ResumeAI Platform"
   ```
3. **Link to GitHub**:
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

---

## 🌐 How to Deploy to Vercel

1. **Push your code to GitHub** (see steps above).
2. **Log in to [Vercel](https://vercel.com/)** and click **"Add New" > "Project"**.
3. **Import your GitHub repository**.
4. **Configure Project**:
   - Framework Preset: **Vite**.
   - Root Directory: `./`.
5. **Environment Variables**:
   - Add `GEMINI_API_KEY` with your actual API key.
6. **Deploy**: Click **"Deploy"**. Your app will be live in seconds!

---

## 🏆 Hackathon Q&A Guide

### 1. What problem does ResumeAI solve?
Job seekers often struggle to understand why their resumes aren't getting past Applicant Tracking Systems (ATS) or how to improve their bullet points. ResumeAI provides instant, actionable feedback and uses AI to rewrite experience sections to be more impactful, while also providing a roadmap to bridge skill gaps.

### 2. How does the AI integration work?
We use the **Google Gemini API** to perform multi-stage analysis. 
- **Stage 1**: Parses the resume text and job description to generate scores and feedback.
- **Stage 2**: Enhances specific bullet points using professional action verbs.
- **Stage 3**: Generates a personalized learning roadmap based on identified skill gaps.

### 3. What makes this project unique?
Unlike basic resume builders, ResumeAI is an **all-in-one career growth platform**. It doesn't just build a resume; it provides a learning roadmap, mock interviews, and omnichannel bot support, creating a continuous feedback loop for the user.

### 4. How do you handle data privacy?
Currently, all resume data and chat histories are processed in real-time and stored locally in the user's browser (`localStorage`). No personal data is stored on our servers, ensuring user privacy.

### 5. What are the future plans for this project?
- **Real Backend Integration**: Move from LocalStorage to a secure database (like Firebase or Supabase) for cross-device syncing.
- **Direct Job Applications**: Integrate with job boards to allow users to apply directly with their enhanced resumes.
- **Voice-based Mock Interviews**: Use Web Speech API for real-time voice interaction during interviews.
