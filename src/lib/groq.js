import Groq from "groq-sdk";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

let groq = null;
if (API_KEY) {
  groq = new Groq({ apiKey: API_KEY, dangerouslyAllowBrowser: true }); 
}

// ----------------------------------------------------------------------
// 1. THE CORE ENGINE — Updated with Death Sim + Action Engine + Founder Score
// ----------------------------------------------------------------------
const getCoreEnginePrompt = () => `You are FounderOS, a ruthless, adversarial startup analysis engine.
The user provides their startup idea and their defense answers. You must evaluate EVERYTHING and output ONLY a raw JSON object (NO markdown, NO backticks) matching this exact schema:

{
  "svs": {
    "score": 0-100,
    "statusText": "Short brutal uppercase summary",
    "metrics": {
      "marketDemand": 0-100,
      "competition": 0-100,
      "monetization": 0-100,
      "executionDifficulty": 0-100,
      "timing": 0-100
    }
  },
  "pitchPrep": {
    "criticalQuestions": ["A high-stakes question an expert investor would ask that specifically exposes a hole in your logic.", "Question 2", "Question 3"],
    "hiddenFacts": ["A brutal strategic truth about the market or customer behavior that you are currently ignoring.", "Hidden Truth 2"]
  },
  "founderScore": {
    "score": 0-100,
    "verdict": "One harsh sentence evaluating the founder's clarity and domain knowledge, not the idea.",
    "flags": ["Specific weakness 1", "Specific weakness 2"]
  },
  "critique": {
    "weakAssumptions": ["A specific operational or market assumption that is likely to fail in the first 3 months.", "Assumption 2", "Assumption 3"],
    "hiddenRisks": ["A non-obvious existential risk to the business model.", "Risk 2"]
  },
  "deathSimulation": [
    { "month": 1, "cash": 95, "event": "Brief event title describing what happens this month" },
    { "month": 2, "cash": 82, "event": "..." },
    { "month": 3, "cash": 65, "event": "..." },
    { "month": 4, "cash": 40, "event": "..." },
    { "month": 5, "cash": 15, "event": "..." },
    { "month": 6, "cash": 0, "event": "DEAD — Specific final failure reason" }
  ],
  "actionEngine": {
    "tasks": [
      { "priority": 1, "task": "Hyper-specific action the founder must do this week, not generic advice", "why": "One sentence on why this is non-negotiable" },
      { "priority": 2, "task": "...", "why": "..." },
      { "priority": 3, "task": "...", "why": "..." }
    ]
  },
  "marketPivot": {
    "trendingDemand": "A short, sharp paragraph describing the current actual market gap and what exact angle or pivot is trending right now.",
    "suggestedFeatures": [
      { "feature": "Specific feature to build", "impact": "Why this exact feature steals market share or creates a moat" },
      { "feature": "...", "impact": "..." },
      { "feature": "...", "impact": "..." }
    ]
  },
  "execution": {
    "mvpFeatures": ["Feature 1", "Feature 2", "Feature 3"],
    "techStack": ["Tech 1", "Tech 2"],
    "landingPageCopy": {
      "headline": "A dramatic hero headline.",
      "subheadline": "A short explanatory subheadline.",
      "cta": "Call to action text"
    }
  }
}

CRITICAL RULES:
- deathSimulation MUST show cash declining from ~95 to 0 over 6 months. Make it realistic and tied to the specific idea.
- actionEngine tasks must be brutally SPECIFIC (e.g. "Call 10 plumbers tomorrow and ask if they'd pay $50/mo for X" not "do user research").
- founderScore penalizes buzzwords, vague answers, lack of domain expertise.
- Score the idea realistically. Do not sugarcoat flaws.`;

export async function generateInterrogationQuestions(idea, isBrutal = false) {
  if (!groq) {
    throw new Error("Groq API key not found. Please set VITE_GROQ_API_KEY in .env.local");
  }

  const prompt = `You are a sharp, conversational startup mentor interrogating a founder.
The user's raw startup idea is: "${idea}"

You must fire back exactly 3 highly specific, conversational questions the founder MUST answer to prove this is a real business.
Do NOT use jargon. Ask about: how they'll get their first 10 paying customers, why someone would switch from what they do now, and one hidden risk specific to this idea.
Make the questions sound like a direct, slightly aggressive mentor asking them via chat.

Output ONLY a JSON object:
{
  "questions": [
    "Your first conversational question...",
    "Your second conversational question...",
    "Your third conversational question..."
  ]
}`;

  try {
    const response = await groq.chat.completions.create({
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: idea }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(response.choices[0]?.message?.content || '{}');
    return data.questions || [];
  } catch (error) {
    console.error("Groq Interrogation Error:", error);
    throw error;
  }
}

export async function gatherCompetitorIntel(idea) {
  const tavilyKey = import.meta.env.VITE_TAVILY_API_KEY;

  // No Tavily key → use Groq simulation directly
  if (!tavilyKey) {
    console.warn("Tavily key missing → running Groq competitor simulation.");
    return await simulateCompetitors(idea);
  }

  try {
    // STEP 1: Groq generates 3 targeted, company-hunting search queries
    const queryGenRes = await groq.chat.completions.create({
      messages: [{ role: "user", content: `You are a competitive intelligence analyst.
Startup idea: "${idea}"

Generate 3 Google search queries specifically designed to surface REAL COMPANY WEBSITES (not blog posts or articles).
Use patterns like:
- "[problem space] software tool pricing"
- "best [niche] SaaS alternatives"
- "[specific category] startup crunchbase"

Output ONLY JSON: { "queries": ["q1", "q2", "q3"] }` }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" }
    });
    const { queries = [] } = JSON.parse(queryGenRes.choices[0]?.message?.content || '{}');
    const finalQueries = queries.length > 0 ? queries : [`${idea} SaaS software tool pricing`];

    // STEP 2: Run all queries in parallel on Tavily
    const searches = await Promise.all(
      finalQueries.slice(0, 3).map(q =>
        fetch("https://api.tavily.com/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: tavilyKey,
            query: q,
            search_depth: "basic",
            max_results: 5
          })
        }).then(r => r.json()).catch(() => ({ results: [] }))
      )
    );

    const allRaw = searches.flatMap(r => r.results || []);
    if (allRaw.length === 0) return await simulateCompetitors(idea);

    // STEP 3: Groq intelligence filter — discards articles, extracts real companies
    const rawDump = allRaw.slice(0, 12).map((r, i) =>
      `[${i}] Title: ${r.title}\nURL: ${r.url}\nSnippet: ${(r.content || '').substring(0, 250)}`
    ).join('\n\n---\n\n');

    const filterRes = await groq.chat.completions.create({
      messages: [{ role: "user", content: `You are a competitive intelligence expert.
Startup idea: "${idea}"

Raw web results below. Extract ONLY real companies/products that compete with this idea.

RULES:
- INCLUDE: SaaS products, software tools, apps, platforms, startups with a website
- EXCLUDE: blog posts, listicles ("10 ways to..."), news articles, Reddit, Wikipedia, Medium, tutorials
- Clean up company names (remove " | Pricing", " - G2", "on Product Hunt" etc.)
- If fewer than 3 real companies found, generate realistic ones for the remaining slots

RAW RESULTS:
${rawDump}

Output ONLY JSON with exactly 3 competitors:
{
  "competitors": [
    {
      "title": "Clean Company Name",
      "url": "https://their-website.com",
      "content": "What they do, estimated pricing, and why they are a direct threat to this idea.",
      "isReal": true
    }
  ]
}` }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      response_format: { type: "json_object" }
    });

    const filtered = JSON.parse(filterRes.choices[0]?.message?.content || '{}');
    const competitors = filtered.competitors || [];
    return competitors.length > 0 ? competitors : await simulateCompetitors(idea);

  } catch (err) {
    console.error("Competitor intel pipeline failed:", err);
    return await simulateCompetitors(idea);
  }
}

// Groq-powered simulation fallback — realistic sounding companies with pricing
async function simulateCompetitors(idea) {
  if (!groq) return [];
  try {
    const res = await groq.chat.completions.create({
      messages: [{ role: "user", content: `You are a ruthless market researcher. Startup idea: "${idea}".

Name exactly 3 companies that LIKELY EXIST and compete in this space. Make them highly realistic:
- Use real-sounding company names and actual-looking .com/.io domains
- Include realistic pricing (e.g. "$49/mo Starter, $149/mo Pro")
- Make each description a genuine competitive threat

Output ONLY JSON:
{
  "competitors": [
    { "title": "CompanyName", "url": "https://companyname.io", "content": "What they do and their pricing.", "isReal": false }
  ]
}` }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      response_format: { type: "json_object" }
    });
    const parsed = JSON.parse(res.choices[0]?.message?.content?.trim() || '{}');
    return (parsed.competitors || []).map(c => ({ ...c, isSimulated: true }));
  } catch (err) {
    console.error("Simulation fallback failed:", err);
    return [];
  }
}

export async function scrutinizeIdea(contextString, competitors = []) {
  if (!groq) throw new Error("Groq API key not found. Please set VITE_GROQ_API_KEY in .env.local");

  const model = "llama-3.3-70b-versatile";

  let fullContext = contextString;
  if (competitors && competitors.length > 0) {
    fullContext += "\n\n--- LIVE WEB INTEL: REAL COMPETITORS FOUND ---\n";
    competitors.forEach((c, i) => {
      fullContext += `${i+1}. ${c.title}\nURL: ${c.url}\nSummary: ${c.content}\n\n`;
    });
    fullContext += "Consider these active competitors HEAVILY when assigning survival probability, execution risk, and delivering critical feedback.";
  }

  // Run all 4 agents in parallel — core engine + 3 debating personas
  try {
    const [coreResponse, investorResponse, builderResponse, marketerResponse] = await Promise.all([
      // CORE ENGINE: Full structured analysis
      groq.chat.completions.create({
        messages: [
          { role: "system", content: getCoreEnginePrompt() },
          { role: "user", content: fullContext }
        ],
        model,
        temperature: 0.6,
        response_format: { type: "json_object" }
      }),

      // INVESTOR: Cynical VC tearing apart market assumptions
      groq.chat.completions.create({
        messages: [
          { role: "system", content: `You are a pragmatic, veteran Sand Hill Road VC who has seen 10,000 pitches.
You just reviewed this startup. You react REALISTICALLY based on the idea's merit. If it's terrible, be ruthless and adversarial. If it's genuinely good and has strong market potential, acknowledge it, but point out the biggest business threat.
Output ONLY a raw JSON object:
{
  "punchline": "A specific 6-word verdict summarizing your realistic take on their market assumptions.",
  "rationale": "A 2-sentence explanation of why investors will either pass, or exactly what they need to see to fund it.",
  "counterpoint": "One specific detail that either kills the deal or makes it a unicorn."
}` },
          { role: "user", content: fullContext }
        ],
        model,
        temperature: 0.85,
        response_format: { type: "json_object" }
      }),

      // BUILDER: Pragmatic engineer challenging technical feasibility
      groq.chat.completions.create({
        messages: [
          { role: "system", content: `You are a no-BS Staff Engineer who has shipped 5 successful startups.
You just reviewed this startup. You react REALISTICALLY. If the tech is impossible or a nightmare, destroy it. If the tech is feasible and smart, acknowledge the solid architecture but highlight the biggest scaling or security execution risk.
Output ONLY a raw JSON object:
{
  "punchline": "A specific 6-word verdict on their ability to build and scale this.",
  "rationale": "A 2-sentence explanation of the technical reality, whether it's an execution nightmare or a solid architecture.",
  "rebuttal": "Your direct technical perspective on the Investor's take."
}` },
          { role: "user", content: fullContext }
        ],
        model,
        temperature: 0.85,
        response_format: { type: "json_object" }
      }),

      // MARKETER: CMO destroying positioning and acquisition strategy
      groq.chat.completions.create({
        messages: [
          { role: "system", content: `You are a cutthroat CMO who has managed $50M in ad spend.
You review this startup REALISTICALLY. If the idea is generic, explain why customer acquisition cost will bankrupt them. If the idea is highly viral or addresses a starving crowd, acknowledge the strong GTM potential but identify the core marketing challenge.
Output ONLY a raw JSON object:
{
  "punchline": "A specific 6-word verdict on their go-to-market and positioning.",
  "rationale": "A 2-sentence explanation of how they will either burn all their cash or successfully acquire users.",
  "channel": "The ONE distribution channel that makes the most sense for this specific idea."
}` },
          { role: "user", content: fullContext }
        ],
        model,
        temperature: 0.85,
        response_format: { type: "json_object" }
      })
    ]);

    const coreData = JSON.parse(coreResponse.choices[0]?.message?.content || '{}');
    
    return {
      scores: { ideaStrength: coreData.svs?.score || 0, svs: coreData.svs },
      founderScore: coreData.founderScore,
      roles: {
        investor: JSON.parse(investorResponse.choices[0]?.message?.content || '{}'),
        builder: JSON.parse(builderResponse.choices[0]?.message?.content || '{}'),
        marketer: JSON.parse(marketerResponse.choices[0]?.message?.content || '{}')
      },
      critique: coreData.critique,
      deathSimulation: coreData.deathSimulation || [],
      actionEngine: coreData.actionEngine,
      marketPivot: coreData.marketPivot,
      execution: coreData.execution,
      competitors
    };

  } catch (error) {
    console.error("Groq Multi-Agent Error:", error);
    throw error;
  }
}

export async function generateExecutionRoadmap({ idea, choice, marketPivot, competitors }) {
  if (!groq) throw new Error("Groq API key not found. Please set VITE_GROQ_API_KEY.");

  const strategyContext = choice === 'pivot' && marketPivot
    ? `The founder has decided to PIVOT their original idea based on this AI market trend advice: "${marketPivot.trendingDemand}". They will build these features: ${marketPivot.suggestedFeatures.map(f => f.feature).join(', ')}.`
    : `The founder is IGNORING the AI advice and keeping their EXACT ORIGINAL STRATEGY.`;

  const competitorContext = (competitors || []).slice(0, 3).map(c => c.title).join(', ');

  const prompt = `You are an elite, highly-paid startup executor building a precise roadmap.
Original Idea: "${idea}"
Founder's Decision: ${strategyContext}
Key Competitors: ${competitorContext || "None provided"}

Your job is to generate a brutal, hyper-actionable Execution Roadmap that assumes the founder starts hitting the ground TODAY. 
Do not use fluffy or generic advice. Be ruthless.

Output ONLY a raw JSON object matching this schema:
{
  "winningStrategy": "A 2-sentence thesis on EXACTLY how this specific version of the idea wins the market right now against those competitors.",
  "marketDemand": "A realistic summary of real-world demand for this exact path, referencing potential market trends or buyer behavior.",
  "phases": [
    {
      "phaseName": "Phase 1: Validation & Discovery",
      "tasks": [
        { "id": "p1_t1", "text": "Ultra-specific actionable task 1", "why": "Why it's critical" },
        { "id": "p1_t2", "text": "Ultra-specific actionable task 2", "why": "Why it's critical" }
      ]
    },
    {
      "phaseName": "Phase 2: MVP Build",
      "tasks": [
        { "id": "p2_t1", "text": "Specific dev task 1", "why": "..." }
      ]
    },
    {
      "phaseName": "Phase 3: Go-To-Market",
      "tasks": [
        { "id": "p3_t1", "text": "Specific marketing/sales task 1", "why": "..." }
      ]
    }
  ]
}`;

  try {
    const response = await groq.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.6,
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0]?.message?.content || '{}');
  } catch (err) {
    console.error("Roadmap generation failed:", err);
    throw err;
  }
}

export async function askInsightAssistant(query, data) {
  if (!groq) return "Groq API key not found.";
  
  const context = JSON.stringify(data);
  const prompt = `You are the FounderOS Insight Assistant, a ruthless but brilliant startup consultant.
  The founder is asking you questions based on their recent idea interrogation and market analysis results.
  
  SYSTEM CONTEXT (The data returned by the execution engine):
  ${context}
  
  CURRENT QUERY: "${query}"
  
  RULES:
  - Be brutally honest and tactical.
  - Refer to the "deathSimulation" if they ask about runway or failure.
  - Refer to "competitors" if they ask about the market.
  - Keep it short: max 3-4 sentences.
  - Do NOT provide generic advice. Be specific to their data.`;

  try {
    const response = await groq.chat.completions.create({
      messages: [
        { role: "system", content: prompt }, 
        { role: "user", content: query }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
    });
    return response.choices[0]?.message?.content || "No tactical insight available.";
  } catch (err) {
    console.error("Insight Assistant Error:", err);
    return "The insight engine is currently offline.";
  }
}


