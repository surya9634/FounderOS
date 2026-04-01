// Pre-built demo datasets — complete analysis results that bypass the interrogation
// These load instantly so you can demo the full dashboard in seconds

export const DEMO_TEMPLATES = [
  {
    id: 'bookkeeping',
    label: 'AI Bookkeeping',
    emoji: '📊',
    description: 'AI that automates bookkeeping for small businesses',
    idea: 'An AI that helps small businesses automate their bookkeeping and financial reporting',
    defenseLog: [
      { question: 'How will you get your first 10 paying customers?', answer: 'Reach out directly to my network of 50+ small business owners and offer a 3-month free trial in exchange for feedback.' },
      { question: 'Why would someone switch from QuickBooks?', answer: 'QuickBooks requires an accountant to interpret it. Ours speaks plain English and proactively flags issues before they become problems.' },
      { question: 'What happens when the AI makes a mistake with someone\'s finances?', answer: 'We maintain a human review layer for all transactions above $500 and carry E&O insurance.' },
    ],
    result: {
      scores: {
        ideaStrength: 62,
        svs: {
          score: 62,
          statusText: 'MODERATE VIABILITY — CROWDED MARKET, STRONG DEMAND',
          metrics: { marketDemand: 88, competition: 30, monetization: 75, executionDifficulty: 68, timing: 70 }
        }
      },
      founderScore: {
        score: 58,
        verdict: 'Solid domain knowledge but no clear unfair advantage over Intuit\'s war chest.',
        flags: ['No mentioned technical co-founder', 'Relies on network for GTM — doesn\'t scale']
      },
      roles: {
        investor: {
          punchline: 'Intuit will clone this in six months.',
          rationale: 'QuickBooks has 7M paying customers and a $12B market cap. They will acquire or replicate any feature that gains traction. Your moat is nonexistent.',
          counterpoint: 'Unless you target a niche QuickBooks ignores — like sole proprietors under $50K revenue.'
        },
        builder: {
          punchline: 'AI accuracy in finance is career-ending liability.',
          rationale: 'Any accounting error creates legal exposure. You need SOC 2 compliance, audit trails, and a legal team before you touch a single real transaction.',
          rebuttal: 'The investor is right about the niche — but only if you build the compliance layer first.'
        },
        marketer: {
          punchline: 'Nobody Googles "AI bookkeeping software".',
          rationale: 'Small business owners search for "cheap accountant" and "QuickBooks alternative." Your SEO and content strategy needs to intercept those searches, not create new behavior.',
          channel: 'Partner with accounting firms who want to offer white-labelled AI tools to their clients.'
        }
      },
      critique: {
        weakAssumptions: [
          'Assumes accuracy is achievable without massive labeled training data specific to your target verticals',
          'Assumes SMBs will trust AI with their finances without heavy social proof and case studies first',
          'Assumes you can compete on price when Intuit can drop their price to $0 overnight'
        ],
        hiddenRisks: [
          'Regulatory risk: AI financial advice triggers SEC/FINRA scrutiny in many jurisdictions',
          'Data liability: A breach exposes your entire customer base\'s financial records'
        ]
      },
      deathSimulation: [
        { month: 1, cash: 95, event: 'MVP launched, 12 free beta users, no paying customers yet' },
        { month: 2, cash: 85, event: 'First 3 paying customers at $49/mo — $147 MRR vs $8K burn' },
        { month: 3, cash: 70, event: 'AI error causes $3K discrepancy for a customer — churn + bad review' },
        { month: 4, cash: 52, event: 'QuickBooks launches free AI assistant. Pipeline stalls completely.' },
        { month: 5, cash: 28, event: 'Pivot attempt to accounting firms — 4 month sales cycle begins' },
        { month: 6, cash: 0, event: 'DEAD — Ran out of runway before any enterprise deal closed' }
      ],
      actionEngine: {
        tasks: [
          { priority: 1, task: 'Call 15 sole proprietors under $100K revenue this week and ask if they\'d pay $29/mo to never touch a spreadsheet again. Record every call.', why: 'This is your only defensible niche. Validate it before writing a line of code.' },
          { priority: 2, task: 'Get a letter of intent from at least one mid-sized accounting firm willing to white-label your tool.', why: 'B2B2C through accountants is your only scalable distribution channel that bypasses Intuit.' },
          { priority: 3, task: 'Hire a part-time CPA to review every AI output during beta — and advertise this publicly.', why: 'Trust is your product. Without a human backstop, no SMB will give you access to their financial data.' }
        ]
      },
      execution: {
        mvpFeatures: ['Bank connection & transaction categorization', 'Plain-English monthly summary generation', 'Anomaly detection & proactive alerts'],
        techStack: ['Plaid API', 'OpenAI GPT-4o', 'Next.js', 'Supabase', 'Stripe'],
        landingPageCopy: {
          headline: 'Your AI Accountant. No Jargon.',
          subheadline: 'Connect your bank. Get a plain-English summary of your finances every Monday morning.',
          cta: 'Start Free — No Credit Card'
        }
      },
      competitors: [
        { title: 'Bench Accounting', url: 'https://bench.co', content: 'Bench pairs human bookkeepers with software at $299/mo. They have 7,000+ customers and raised $110M. Direct threat on the SMB segment.', isReal: true },
        { title: 'Botkeeper', url: 'https://botkeeper.com', content: 'AI-powered bookkeeping for accounting firms at $200-500/mo per client. Raised $42M and already targeting your exact white-label channel.', isReal: true },
        { title: 'Digits', url: 'https://digits.com', content: 'YC-backed AI financial intelligence platform backed by $22M. Focuses on real-time financial insights for growing companies.', isReal: true }
      ]
    }
  },

  {
    id: 'sales-agent',
    label: 'AI Sales Agent',
    emoji: '🤖',
    description: 'Autonomous AI that handles outbound sales calls',
    idea: 'An AI sales agent that autonomously handles outbound cold calls and qualifies leads for B2B companies',
    defenseLog: [
      { question: 'How will you get your first 10 paying customers?', answer: 'I have 3 former colleagues at mid-size SaaS companies who are already interested. I\'ll start with them at a discounted rate.' },
      { question: 'Why would SDRs let you replace them?', answer: 'We\'re not replacing SDRs — we\'re handling the calls they don\'t want to make. The AI handles volume, humans handle hot leads.' },
      { question: 'What happens when the AI says something wrong on a call?', answer: 'We have a compliance recording review system and strict script guardrails. We\'ll also only target companies that don\'t have strict call script requirements initially.' },
    ],
    result: {
      scores: {
        ideaStrength: 71,
        svs: {
          score: 71,
          statusText: 'HIGH VIABILITY — FAST-MOVING SPACE, FIRST-MOVER CRITICAL',
          metrics: { marketDemand: 92, competition: 45, monetization: 85, executionDifficulty: 75, timing: 90 }
        }
      },
      founderScore: {
        score: 72,
        verdict: 'Strong network GTM and realistic positioning — loses points for no technical depth in voice AI stack.',
        flags: ['Hasn\'t mentioned LLM fine-tuning or latency handling for real-time voice calls', 'Depends on 3 personal contacts — not a repeatable sales process']
      },
      roles: {
        investor: {
          punchline: 'Eleven and Bland are already funded.',
          rationale: 'Bland.ai raised $22M. ElevenLabs has enterprise voice APIs. You\'re entering a space where well-funded teams have 18 months of head start on voice model quality.',
          counterpoint: 'The wedge is vertical-specific compliance — nobody owns AI sales for HIPAA or FINRA regulated industries.'
        },
        builder: {
          punchline: 'Voice latency will destroy your demos.',
          rationale: 'Real-time AI voice needs sub-300ms response time or it sounds broken. That requires custom inference infrastructure — not an OpenAI API wrapper. This technically is harder than it looks.',
          rebuttal: 'Disagree with investor — regulated verticals are even harder to build for. Start with unregulated SMBs first.'
        },
        marketer: {
          punchline: 'Every SDR team will fear and ban this.',
          rationale: 'Your primary buyer is RevOps leaders, but SDRs will sabotage adoption internally. You\'ll lose deals post-pilot when SDRs complain to procurement. Build SDR buy-in into your sales process.',
          channel: 'Get one viral case study showing a 10x pipeline increase. That\'s your entire marketing strategy for year one.'
        }
      },
      critique: {
        weakAssumptions: [
          'Assumes voice AI quality is good enough for B2B prospects to not hang up',
          'Assumes companies won\'t receive regulatory pushback for undisclosed AI calls in their state',
          'Assumes SDR teams will cooperate with a tool that threatens their headcount'
        ],
        hiddenRisks: [
          'FTC and TRACED Act compliance — AI calls require disclosure in several US states',
          'Enterprise procurement takes 4-6 months — you will run out of runway before closing deals'
        ]
      },
      deathSimulation: [
        { month: 1, cash: 95, event: 'Voice prototype built on ElevenLabs + GPT-4o. 3 beta clients from personal network.' },
        { month: 2, cash: 84, event: 'First demo day — model sounds robotic. 2 of 3 pilots pause.' },
        { month: 3, cash: 70, event: 'Latency fixed. One client re-engages but procurement cycle starts (4 months).' },
        { month: 4, cash: 54, event: 'Bland.ai drops price by 40%. Your pricing advantage evaporates.' },
        { month: 5, cash: 33, event: 'Cold outreach to fortune 500s fails — 6-month procurement timelines.' },
        { month: 6, cash: 0, event: 'DEAD — Burned out waiting for enterprise deals that never closed in time' }
      ],
      actionEngine: {
        tasks: [
          { priority: 1, task: 'Build a 90-second demo call recording where the AI successfully books a meeting and post it on LinkedIn this week.', why: 'Social proof of working tech is the only thing that opens doors at this stage. One viral video beats a thousand cold emails.' },
          { priority: 2, task: 'Research FTC and state-specific AI call disclosure laws and add compliance language to your script before any live calls.', why: 'One lawsuit kills a startup. Get this done before your first paid pilot.' },
          { priority: 3, task: 'Target SMBs with 2-5 person sales teams under $2M ARR — close in 2 weeks, not 6 months.', why: 'Enterprise is a death trap. SMBs can decide in one call and give you the revenue to survive long enough to scale.' }
        ]
      },
      execution: {
        mvpFeatures: ['Outbound call automation with booking flow', 'Real-time objection handling scripts', 'CRM sync (HubSpot/Salesforce)'],
        techStack: ['Bland.ai or Vapi for voice', 'Groq for low-latency responses', 'Next.js', 'Supabase', 'HubSpot API'],
        landingPageCopy: {
          headline: 'Your AI SDR Never Sleeps.',
          subheadline: '200 qualified cold calls a day, on autopilot. Your human reps close — AI does the grind.',
          cta: 'See It Call a Lead Now'
        }
      },
      competitors: [
        { title: 'Bland.ai', url: 'https://bland.ai', content: 'The most well-funded AI phone agent, raised $22M. Offers enterprise plans from $0.09/min. Direct competitor targeting the exact same B2B sales use case.', isReal: true },
        { title: 'Orum', url: 'https://orum.io', content: 'AI-powered parallel dialing with live coaching. Used by 500+ revenue teams. Raised $50M. Focuses on helping human SDRs, not replacing them.', isReal: true },
        { title: 'AiSDR', url: 'https://aisdr.com', content: 'Fully automated AI SDR handling email + LinkedIn outreach at $750/mo. Growing 40% MoM and already displacing traditional SDR roles at Series A companies.', isReal: true }
      ]
    }
  },

  {
    id: 'marketplace',
    label: 'Freelance Marketplace',
    emoji: '🌐',
    description: 'AI-powered marketplace for vetted freelance developers',
    idea: 'A marketplace that uses AI to vet and match freelance developers with startups — cutting hiring time from weeks to hours',
    defenseLog: [
      { question: 'How will you get your first 10 paying customers?', answer: 'I\'ll manually source the first 50 developers through my LinkedIn network and charge the first 10 startups nothing — just take a 15% commission when they hire.' },
      { question: 'Why wouldn\'t they just use Toptal or Upwork?', answer: 'Toptal takes 6 weeks to vet developers. We use AI to do it in 48 hours through automated code challenges and live pair programming sessions.' },
      { question: 'What if the AI vetting passes bad developers through?', answer: 'We offer a 2-week money-back guarantee and keep a human reviewer for the final interview step before any placement.' },
    ],
    result: {
      scores: {
        ideaStrength: 54,
        svs: {
          score: 54,
          statusText: 'MODERATE RISK — CHICKEN-AND-EGG PROBLEM WILL STALL YOU',
          metrics: { marketDemand: 75, competition: 28, monetization: 70, executionDifficulty: 82, timing: 55 }
        }
      },
      founderScore: {
        score: 49,
        verdict: 'Thinks like a product manager, not a marketplace founder. Hasn\'t solved the cold start problem.',
        flags: ['No plan for developer supply side beyond personal LinkedIn', 'Commission model won\'t survive Upwork\'s pricing power']
      },
      roles: {
        investor: {
          punchline: 'Toptal has been trying this since 2011.',
          rationale: 'The developer marketplace space has $2B+ in annual GMV and has been around for 15 years. The incumbents have massive liquidity advantages. You need a reason to exist that isn\'t speed.',
          counterpoint: 'The only defensible angle is an extreme niche — like AI/ML engineers only, or a specific geography like LATAM.'
        },
        builder: {
          punchline: 'AI vetting produces false confidence, not quality.',
          rationale: 'LeetCode-style AI challenges predict interview skills, not job performance. The best engineers often fail automated vetting. You\'ll either pass bad devs or reject great ones.',
          rebuttal: 'A niche focus (e.g., only React Native developers) would let you build much more specific vetting criteria that actually works.'
        },
        marketer: {
          punchline: 'Developers hate being ranked by algorithms.',
          rationale: 'Your supply side (developers) will resist AI vetting publicly on Twitter. This kills your supply-side acquisition. You need a narrative that makes developers feel empowered, not judged.',
          channel: 'Developer Discord communities and specific GitHub repos are your only cost-effective acquisition channels.'
        }
      },
      critique: {
        weakAssumptions: [
          'Assumes AI vetting will be accurate enough in year one to avoid damaging placements',
          'Assumes startups will trust a new marketplace over Toptal\'s established reputation',
          'Assumes you can build liquidity on both sides simultaneously without massive capital'
        ],
        hiddenRisks: [
          'Regulatory risk: Freelancer misclassification laws (AB5) could reclassify your workers',
          'Disintermediation: Once a startup hires a developer, they\'ll go direct the next time'
        ]
      },
      deathSimulation: [
        { month: 1, cash: 95, event: '50 developers onboarded from LinkedIn. 3 startups sign up for free.' },
        { month: 2, cash: 86, event: 'First placement at $8K. Commission = $1,200. Burn = $12K. Math doesn\'t work.' },
        { month: 3, cash: 72, event: 'AI vetting passes a developer who turns out to be bad. Startup demands refund.' },
        { month: 4, cash: 55, event: 'Developer supply starts demanding payment upfront. Supply side stalls.' },
        { month: 5, cash: 31, event: 'Toptal cuts prices by 25% in response to AI competitors entering market.' },
        { month: 6, cash: 0, event: 'DEAD — Marketplace liquidity never achieved on either side of the market' }
      ],
      actionEngine: {
        tasks: [
          { priority: 1, task: 'Narrow to ONE niche: AI/ML engineers in India for US startups. This week, source 20 of them and charge $500 flat for a 48-hour placement.', why: 'A focused niche lets you build genuine expertise in vetting and gives you a story that\'s defensible against Toptal.' },
          { priority: 2, task: 'Call 5 Series A startup CTOs today and ask: "What\'s the single most painful part of hiring a senior engineer right now?"', why: 'You haven\'t validated the real pain point yet. You\'re solving "slow vetting" but the real pain might be "bad cultural fit" or "immigration paperwork."' },
          { priority: 3, task: 'Before spending another hour on the platform, get a signed LOI from 3 startups committing to pay $500 for a placement if you deliver in 48 hours.', why: 'No signed commitment means no real demand. A marketplace with no committed demand is a side project, not a startup.' }
        ]
      },
      execution: {
        mvpFeatures: ['Developer profile + AI code challenge system', 'AI-powered startup-developer matching', 'Escrow payment + milestone system'],
        techStack: ['Next.js', 'Supabase', 'OpenAI API for code evaluation', 'Stripe Connect', 'GitHub API'],
        landingPageCopy: {
          headline: 'Hire a Senior Developer in 48 Hours.',
          subheadline: 'AI-vetted. Human-approved. Or your money back.',
          cta: 'Post Your Role Free'
        }
      },
      competitors: [
        { title: 'Toptal', url: 'https://toptal.com', content: 'The gold standard — top 3% of freelancers, 3-6 week vetting. $150-250/hr rates. $200M revenue, profitable. Massive trust advantage over any newcomer.', isReal: true },
        { title: 'Arc.dev', url: 'https://arc.dev', content: 'Remote developer marketplace with AI matching. Raised $30M. Focuses on LATAM engineers for US companies at $50-80/hr — direct price undercutting strategy.', isReal: true },
        { title: 'Contra', url: 'https://contra.com', content: 'Commission-free freelance marketplace raised $40M. Their zero-commission model eliminates your pricing advantage entirely from day one.', isReal: true }
      ]
    }
  }
];
