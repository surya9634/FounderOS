import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const port = process.env.PORT || 3001;
const db = new Database('battlefield.sqlite');

app.use(cors());
app.use(express.json());

// Initialize Table
db.prepare(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    role TEXT NOT NULL,
    avatar TEXT NOT NULL,
    time TEXT NOT NULL,
    isVerified INTEGER DEFAULT 0,
    tags TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    build_votes INTEGER DEFAULT 0,
    pivot_votes INTEGER DEFAULT 0,
    kill_votes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0
  )
`).run();

// Seed initial premium dummy data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM posts').get().count;
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO posts (author, role, avatar, time, isVerified, tags, title, content, build_votes, pivot_votes, kill_votes, comments)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialPosts = [
    {
      author: "Elena Rodriguez", role: "Technical Founder", avatar: "👩‍💻", time: "2h ago", isVerified: 1, tags: JSON.stringify(["AI", "SaaS", "Execution"]),
      title: "Is renting H100s for a basic wrapper MVP financial suicide?",
      content: "Building an audio-to-text pipeline for enterprise legal teams. AWS is quoting us $4k/mo minimum for continuous inference. Can we survive using Groq's API for the MVP before scaling our own infra, or will data privacy complaints instantly kill our enterprise sales cycle?\n\nNeed ruthless technical feedback.",
      build_votes: 8, pivot_votes: 142, kill_votes: 89, comments: 24
    },
    {
      author: "Marcus Chen", role: "Solo Capitalist", avatar: "♟️", time: "4h ago", isVerified: 1, tags: JSON.stringify(["D2C", "Market Demand", "Roast"]),
      title: "Subscription matcha targeting e-sports players.",
      content: "Gamers are burning out on G-Fuel and RedBull. Entering the market with a premium, L-theanine heavy matcha product branded specifically for high-APM games (Starcraft, Valorant). \n\nCAC currently tracking at $45 on TikTok. Break-even requires them to stay subbed for 3 months. Am I crazy?",
      build_votes: 56, pivot_votes: 210, kill_votes: 14, comments: 89
    },
    {
      author: "Sarah Jenkins", role: "Post-Exit Founder", avatar: "🦄", time: "5h ago", isVerified: 1, tags: JSON.stringify(["Hiring", "DevOps"]),
      title: "Need a ruthless DevOps lead who has scaled beyond 10M events/day.",
      content: "We just closed our Series A. Our current Kafka pipeline is melting down under load. I don't need a manager, I need a killer who can rewrite our ingestion architecture this weekend. Paying top of market + heavy equity. \n\nIf you prefer \"work-life balance\" over winning, do not reply.",
      build_votes: 340, pivot_votes: 12, kill_votes: 4, comments: 15
    },
    {
      author: "David Kim", role: "Growth Hacker", avatar: "🚀", time: "7h ago", isVerified: 0, tags: JSON.stringify(["SaaS", "GTM", "Roast"]),
      title: "Giving away our core product for free to destroy Incumbent X.",
      content: "Our competitor charges $500/mo for basic CRM integrations. We built the exact same thing but better. I want to open-source the core engine and only monetize enterprise SSO and audit logs just to bankrupt them.\n\nIs this mutually assured destruction or a genius wedge?",
      build_votes: 410, pivot_votes: 25, kill_votes: 60, comments: 112
    },
    {
      author: "Jessica Alba", role: "AI Researcher", avatar: "🧠", time: "10h ago", isVerified: 1, tags: JSON.stringify(["AI", "Pivot"]),
      title: "Our entire moat just got wiped out by GPT-4o.",
      content: "We spent 8 months fine-tuning a multimodal vision model for identifying manufacturing defects. OpenAI just released an update that does it zero-shot with 99% accuracy for a fraction of our API cost.\n\nDo we hard pivot to on-prem deployment or just return the VC money?",
      build_votes: 12, pivot_votes: 480, kill_votes: 520, comments: 345
    },
    {
      author: "Sam O.", role: "Solo Dev", avatar: "⚡", time: "12h ago", isVerified: 0, tags: JSON.stringify(["Execution", "Market Demand"]),
      title: "Should I build a dating app that uses your credit score?",
      content: "Hear me out. Tinder is broken. Hinge is exhausted. I want to build an exclusive dating app where you have to connect Plaid and verify a credit score above 720 to even make an account.\n\nHighly viral marketing angle. But will Apple reject this immediately?",
      build_votes: 890, pivot_votes: 12, kill_votes: 5, comments: 88
    },
    {
      author: "Omar Tariq", role: "Fintech Lead", avatar: "🏦", time: "1d ago", isVerified: 1, tags: JSON.stringify(["Fintech", "Hiring"]),
      title: "Plumbing legacy banking APIs is killing my soul.",
      content: "We are trying to build a modern ledger on top of 1980s COBOL banking infrastructure. Every integration takes 4 months of compliance reviews. I am half tempted to just buy a shell bank rather than integrate with one.\n\nAnyone successfully bypassed this?",
      build_votes: 110, pivot_votes: 50, kill_votes: 12, comments: 45
    },
    {
      author: "Avery Chen", role: "Designer", avatar: "🎨", time: "2d ago", isVerified: 1, tags: JSON.stringify(["Design", "Roast"]),
      title: "Stop using Tailwind for everything. It looks generic.",
      content: "Every startup dashboard looks exactly the same now. Gray borders, inter font, 8px radius. We are rewriting our entire design system in vanilla CSS to actually stand out. Engineering team is threatening to quit. \n\nAm I pushing aesthetics over shipping speed too hard?",
      build_votes: 45, pivot_votes: 600, kill_votes: 890, comments: 401
    }
  ];

  initialPosts.forEach(p => insert.run(
    p.author, p.role, p.avatar, p.time, p.isVerified, p.tags, p.title, p.content, p.build_votes, p.pivot_votes, p.kill_votes, p.comments
  ));
  console.log("Seeded database with dummy Founder Posts.");
}

// Routes
app.get('/api/posts', (req, res) => {
  const stmt = db.prepare('SELECT * FROM posts ORDER BY id DESC');
  const rows = stmt.all();
  // Decode tags and group votes
  const formatted = rows.map(r => ({
    id: r.id,
    author: r.author,
    role: r.role,
    avatar: r.avatar,
    time: r.time,
    isVerified: Boolean(r.isVerified),
    tags: JSON.parse(r.tags),
    title: r.title,
    content: r.content,
    votes: {
      build: r.build_votes,
      pivot: r.pivot_votes,
      kill: r.kill_votes
    },
    comments: r.comments
  }));
  res.json(formatted);
});

app.post('/api/posts', (req, res) => {
  const { title, content, tags } = req.body;
  if (!title || !content) return res.status(400).json({ error: "Title and content required." });

  const stmt = db.prepare(`
    INSERT INTO posts (author, role, avatar, time, isVerified, tags, title, content)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const info = stmt.run(
    "You", "Founder", "👤", "Just now", 0, JSON.stringify(tags || []), title, content
  );

  res.json({ id: info.lastInsertRowid, success: true });
});

app.post('/api/posts/:id/vote', (req, res) => {
  const { voteType } = req.body; // 'build', 'pivot', or 'kill'
  if (!['build', 'pivot', 'kill'].includes(voteType)) {
    return res.status(400).json({ error: "Invalid vote type." });
  }

  const column = `${voteType}_votes`;
  const stmt = db.prepare(`UPDATE posts SET ${column} = ${column} + 1 WHERE id = ?`);
  const info = stmt.run(req.params.id);

  if (info.changes > 0) {
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Post not found." });
  }
});

app.listen(port, () => {
  console.log(`Battlefield Backend API running on http://localhost:${port}`);
});
