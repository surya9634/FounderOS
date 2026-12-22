<img src="docs/banner.svg" width="100%" alt="FounderOS: tests your startup idea before you build it">

# FounderOS: The Execution System

<p align="center">
  <em>An AI operating system that tests your startup idea using real market data and shows you exactly what to do next to reach your first revenue faster.</em>
</p>

---

## 🛑 The Problem

Every AI assistant right now acts as a "yes-man". If you say, *"I want to build a marketplace for dog walkers,"* a standard AI will say, *"Great idea! Let's write the React code!"* It doesn't tell you that Rover already owns the market, or that your Customer Acquisition Cost (CAC) will bankrupt you.

Founders waste months building in the dark because AI lacks the market context to guide their execution strategy.

## 🚀 The Solution: FounderOS

FounderOS helps founders reach first revenue faster. It evaluates your idea by pulling live market data, pricing structures, and real competitors. If the economics and positioning make sense, it generates the exact next step you need: a concrete, actionable first-customers strategy.

---

### 🔥 Core Features

#### 1. The Evaluation Engine
Instead of a static form, an **AI Mentor** guides you through specific questions requiring you to defend your go-to-market strategy, customer acquisition, and technical feasibility in real-time.

#### 2. Live Market Data (Tavily Intelligence)
FounderOS actively connects to the web (via Tavily), searches for your exact value proposition, and pulls the **top 3 live, existing competitors** straight into the dashboard. We grade your idea based on actual market saturation, not historical training data.

#### 3. Multi-Agent Analysis
Your startup is evaluated in a live, concurrent analysis by three distinct LLaMA-3 personas:
*   **The Builder:** Analyzing technical feasibility and infrastructure costs.
*   **The Investor:** Evaluating market size and competitive moats.
*   **The Marketer:** Testing your customer acquisition strategy and CAC.

#### 4. The Actionable Outcome
Most tools give you a generic to-do list. FounderOS generates an **Execution Master Plan**. If your idea survives the evaluation, the system outputs your exact first-customers strategy and outreach plan so you know exactly what to execute today.

#### 5. The Founder Network
Push your validated idea to the Founder Network—a live, multiplayer feed powered by a local database. The community votes on execution paths (Build / Pivot / Kill) based on real data.

---

### 💻 Tech Stack
- **Frontend**: React, Vite, Framer Motion, Recharts
- **Aesthetic**: $10M SaaS Command Center (Matte Dark Mode, High-Density Hierarchy)
- **Intelligence**: Groq API (LLaMA-3.3-70b-versatile)
- **Search Engine**: Tavily API

### 🛠️ How to Run Locally

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your API keys in a `.env.local` file:
   ```env
   VITE_GROQ_API_KEY=your_groq_key
   VITE_TAVILY_API_KEY=your_tavily_key
   ```
4. Start the engine:
   ```bash
   npm run dev
   ```
