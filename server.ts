import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Resume AI API is running" });
  });

  // Mock Bot Webhooks (Functional Simulation)
  app.post("/api/webhooks/telegram", (req, res) => {
    const { message } = req.body;
    console.log("Telegram Webhook received:", message);
    
    if (message?.text === '/start') {
      return res.json({ 
        method: "sendMessage",
        text: "Welcome to ResumeAI Bot! 🤖\n\nSend me your resume (PDF, DOCX, or Image) and I'll analyze it for you."
      });
    }
    
    res.json({ status: "received", message: "Webhook processed successfully" });
  });

  app.post("/api/webhooks/discord", (req, res) => {
    const { content, author } = req.body;
    console.log("Discord Webhook received from:", author?.username);
    
    res.json({ 
      content: `Hello ${author?.username || 'there'}! I'm the ResumeAI Bot. Upload a resume to get started.`,
      embeds: [{
        title: "ResumeAI Integration",
        description: "Status: Online and ready to analyze.",
        color: 5814783
      }]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
