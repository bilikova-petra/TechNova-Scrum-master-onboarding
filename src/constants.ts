import { Section } from './types';

export const FAQ_CONTENT: Section[] = [
  {
    id: 'how-we-do-scrum',
    title: 'How we do Scrum',
    icon: 'RefreshCw',
    items: [
      {
        id: 'sprint-length',
        question: 'What is our sprint length and why 2 weeks?',
        answer: 'TechNova runs 2-week sprints across all three product teams. Sprint boundaries are aligned so Priya Nair can run the Scrum of Scrums coordination layer at the end of each sprint. The rationale: short enough to stay responsive to product changes, long enough for meaningful increments on platform work. Do not propose changing sprint length in your first 90 days - it touches release planning, stakeholder demos, and Priya\'s coordination layer.',
        tags: [
          { label: 'Observe first', type: 'tip' },
          { label: 'Cross-team impact', type: 'tip' }
        ],
        relatedIds: ['sprint-planning', 'scrum-of-scrums']
      },
      {
        id: 'definition-of-done',
        question: 'Where does each team\'s Definition of Done live?',
        answer: 'Each team owns their DoD in Confluence under TechNova Engineering Hub > Your Team Space. Orion\'s DoD is the most detailed - code review, automated tests, docs updated, feature flagged, accessibility checked. Pulsar\'s is shorter and inconsistent - worth reviewing carefully before your first sprint. Vega\'s DoD is strong but informally maintained; Ravi Shankar effectively carries it in his head. If you cannot find a team\'s DoD in Confluence within 10 minutes, that itself is an impediment.',
        tags: [
          { label: 'Confluence: Engineering Hub', type: 'tip' },
          { label: 'Pulsar gap flagged', type: 'warn' }
        ],
        relatedIds: ['confluence-structure']
      },
      {
        id: 'sprint-planning',
        question: 'How does Sprint Planning run at TechNova?',
        answer: 'All three teams run Planning on Monday of sprint week 1, staggered: Orion at 9am, Pulsar at 11am, Vega at 2pm. Timebox is 2 hours. A Sprint Goal is mandatory at TechNova - if a team finishes Planning without one, reopen the conversation before closing. Pulsar has historically skipped the Sprint Goal under time pressure. If Planning is running over, the most common cause is an unrefined backlog - that is your signal to prioritise refinement next sprint.',
        tags: [
          { label: 'Monday stagger format', type: 'tip' },
          { label: 'Pulsar sprint goal gap', type: 'warn' }
        ]
      },
      {
        id: 'retro-format',
        question: 'What retrospective format does TechNova use?',
        answer: 'No mandated format org-wide - each SM owns their team\'s retro. Orion has used a range of formats and engages well. Pulsar has defaulted to Start/Stop/Continue for the last 4 sprints - consider rotating from sprint 3 onwards. Vega time-boxes retros aggressively at 45 minutes and pushes back on longer formats. Retro action items must be logged as Jira tickets with the RETRO label and reviewed at the start of the next retro. This is SM accountability.',
        tags: [
          { label: 'Vega time-pressure', type: 'warn' }
        ]
      },
      {
        id: 'scrum-of-scrums',
        question: 'Is there a Scrum of Scrums at TechNova?',
        answer: 'Yes. Priya Nair runs it biweekly on Thursday of sprint week 2, 30 minutes. Each SM attends and brings: team name, RAG status, one key achievement, one active cross-team dependency or blocker. Come prepared - Priya moves fast and expects structured updates. The format is fixed. Async coordination between SMs happens in #scrum-masters on Slack.',
        tags: [
          { label: 'Priya Nair facilitates', type: 'tip' },
          { label: ' #scrum-masters channel', type: 'tip' }
        ],
        slackChips: ['#scrum-masters']
      }
    ]
  },
  {
    id: 'team-topology',
    title: 'Team topology',
    icon: 'Users',
    items: [
      {
        id: 'product-owners',
        question: 'Who are my Product Owners and how experienced are they?',
        answer: 'Three POs, one per team, with significantly different experience levels.',
        tags: [],
        contacts: [
          { name: 'Luca Ferretti', role: 'PO Orion', detail: '3 years PO experience, strong backlog ownership, clear priorities, good stakeholder management, low coaching overhead.', team: 'Orion', initials: 'LF', color: '#1A3A5C', jira: 'ORN' },
          { name: 'Mia Kowalski', role: 'PO Pulsar', detail: '1 year PO experience, still building confidence in scope decisions, needs coaching on Sprint Goals and saying no to stakeholders.', team: 'Pulsar', initials: 'MK', color: '#E29578', jira: 'PLS', warn: true },
          { name: 'Ravi Shankar', role: 'PO Vega', detail: '5 years PO experience, very autonomous, rarely needs SM input on product decisions, risk is he sidelines ceremonies.', team: 'Vega', initials: 'RS', color: '#00C9A7', jira: 'VGA' }
        ],
        relatedIds: ['sm-em-relationship', 'agile-lead']
      },
      {
        id: 'sm-em-relationship',
        question: 'What is the SM and EM relationship at TechNova?',
        answer: 'TechNova has a clean split on paper: EMs own people management and technical direction, SMs own process and ceremony facilitation. Danielle Osei (EM for Orion and Vega) is collaborative and actively supports SM work. James Thorn (EM for Pulsar) is more hands-on operationally and occasionally overlaps with SM territory - particularly by handling blockers directly rather than routing through the SM. Have a direct 1:1 with James in week one to establish your working boundary. Frame it as partnership, not territory.',
        tags: [
          { label: 'James Thorn clarify early', type: 'warn' },
          { label: 'Danielle Osei collaborative', type: 'tip' }
        ],
        contacts: [
          { name: 'Danielle Osei', role: 'EM Orion & Vega', detail: 'Collaborative, actively supports SM work, prefers Slack DM.', team: 'All', initials: 'DO', color: '#805AD5' },
          { name: 'James Thorn', role: 'EM Pulsar', detail: 'Hands-on, operational, occasionally overlaps with SM territory. Communicate proactively.', team: 'Pulsar', initials: 'JT', color: '#F6AD55' }
        ]
      },
      {
        id: 'agile-lead',
        question: 'Who is the Agile Lead and when do I escalate to them?',
        answer: 'Priya Nair is Head of Agile Practice. She coaches SMs, runs the Scrum of Scrums, and holds org-level agile standards. Escalate to Priya for: cross-team systemic dysfunctions, PO or EM conflicts you cannot resolve at team level, any impediment requiring VP-level unblocking. Do not escalate team-level process questions - she expects SMs to own those. She is responsive on Slack in #scrum-masters and does monthly 1:1s with each SM. Book your intro 1:1 in week one.',
        tags: [
          { label: 'Book 1:1 week one', type: 'tip' }
        ],
        contacts: [
          { name: 'Priya Nair', role: 'Head of Agile Practice', detail: 'Facilitates SoS, coaches SMs. Responsive on Slack.', team: 'All', initials: 'PN', color: '#3182CE' }
        ],
        slackChips: ['#scrum-masters']
      },
      {
        id: 'team-sizes',
        question: 'How many developers per team and what does that mean for me?',
        answer: 'Orion has 6 developers - rich ceremonies, more facilitation complexity, strong team maturity. Pulsar has 5 developers - smaller but higher coaching load due to PO inexperience and SM instability history. Vega has 4 developers - compact, high-performing, resistant to process overhead; ceremonies need to be tight and visibly valuable or Ravi will push back. If covering multiple teams, prioritise Pulsar for coaching depth and Vega for ceremony efficiency.',
        tags: [
          { label: 'Pulsar highest coaching load', type: 'warn' },
          { label: 'Vega efficiency pressure', type: 'tip' }
        ]
      }
    ]
  },
  {
    id: 'tools-access',
    title: 'Tools and access',
    icon: 'Wrench',
    items: [
      {
        id: 'jira-setup',
        question: 'How is Jira set up at TechNova?',
        answer: 'Three Jira projects, one per team, plus a cross-team dependency project. Request access to all four from day one even if covering one team - you need cross-project visibility for Scrum of Scrums. Access is provisioned by Priya Nair or the IT helpdesk via #it-support on Slack.',
        tags: [
          { label: 'Request all 4 projects day 1', type: 'tip' }
        ],
        jiraChips: ['ORN', 'PLS', 'VGA', 'DEPS']
      },
      {
        id: 'backlog-access',
        question: 'Where does each team\'s backlog live and who has edit access?',
        answer: 'All backlogs live in Jira. POs are primary owners with full edit access. Developers can create and update their own tickets but cannot reorder the backlog. SMs have read access by default - request write access to update ticket statuses during ceremonies. Orion\'s backlog is well-refined - top 2 sprints always ready. Pulsar\'s backlog is often under-refined; flag to Mia if the top 10 items lack acceptance criteria before Planning.',
        tags: [
          { label: 'Pulsar refinement gap', type: 'warn' },
          { label: 'Request write access', type: 'tip' }
        ]
      },
      {
        id: 'slack-channels',
        question: 'Which Slack channels do I join on day one?',
        answer: 'Join all of these before your first standup. Read 2 weeks of history in each team channel before posting.',
        tags: [
          { label: 'Read before posting', type: 'tip' }
        ],
        slackChips: ['#team-orion', '#team-pulsar', '#team-vega', '#scrum-masters', '#engineering-all', '#product-all', '#incidents']
      },
      {
        id: 'confluence-structure',
        question: 'Where is everything in Confluence?',
        answer: 'All team spaces live under TechNova Engineering Hub. Each team has its own sub-space: Engineering Hub > Orion, Pulsar, or Vega. Find DoDs, team norms, ceremony notes, and retrospective outputs there. The SM is expected to maintain ceremony notes in the team space after each sprint. Priya\'s agile practice resources including retro templates and the SM onboarding guide live under Engineering Hub > Agile Practice.',
        tags: [
          { label: 'SM owns ceremony notes', type: 'tip' }
        ]
      },
      {
        id: 'it-support',
        question: 'How do I get tool access?',
        answer: 'IT provisioning (laptop, email, SSO, Slack) goes through the IT helpdesk - raise a ticket in #it-support on Slack on day one. Team-level tool access (Jira projects, Confluence spaces) needs to be requested from Priya Nair or the relevant EM. Request everything on day one and follow up via DM if anything is missing by end of day two.',
        tags: [
          { label: 'Do this on day 1', type: 'tip' }
        ],
        slackChips: ['#it-support']
      }
    ]
  },
  {
    id: 'impediments-escalation',
    title: 'Impediments',
    icon: 'TriangleAlert',
    items: [
      {
        id: 'impediment-vs-problem',
        question: 'What counts as an impediment versus a team problem at TechNova?',
        answer: 'If the team can resolve it within the sprint without external help, it is theirs to own. If it requires someone or something outside the team, it is an impediment you act on. Examples: a Pulsar dev blocked on a Vega API - impediment. Orion devs disagreeing on implementation - team problem. Mia cannot get a stakeholder decision in time for Planning - impediment. When in doubt, ask Priya in #scrum-masters.',
        tags: [
          { label: 'Use #scrum-masters for edge cases', type: 'tip' }
        ]
      },
      {
        id: 'mandate-to-act',
        question: 'What is my mandate to act at TechNova?',
        answer: 'TechNova gives SMs moderate-to-high autonomy. You can: contact any team directly, reach out to PO and EM peers, flag cross-team dependencies at Scrum of Scrums without pre-approval. You cannot: commit engineering resources, make resourcing or hiring decisions, or escalate to VP level without looping in Priya first. The principle here is act then inform. SMs who habitually ask permission for team-level decisions are seen as underperforming.',
        tags: [
          { label: 'Act then inform', type: 'tip' },
          { label: 'Loop Priya for VP escalations', type: 'tip' }
        ]
      },
      {
        id: 'escalating-to-ems',
        question: 'When and how do I escalate to Danielle or James?',
        answer: 'Escalate to Danielle Osei for Orion or Vega people issues, technical direction conflicts, resource constraints - she is collaborative and prefers Slack DM. Escalate to James Thorn on Pulsar with care: he prefers to be informed proactively rather than formally escalated to. Lead with context: "I wanted to flag X before it becomes a bigger issue" lands better than a formal escalation. Both EMs prefer Slack DM for most things; use email only when a written record is needed.',
        tags: [
          { label: 'James: inform not escalate', type: 'warn' },
          { label: 'Danielle: collaborative', type: 'tip' }
        ]
      },
      {
        id: 'cross-team-dependencies',
        question: 'How are cross-team dependencies tracked?',
        answer: 'Dependencies are tracked in the DEPS Jira project. Each blocker is logged as a DEPS ticket linked to the originating team\'s ticket. SMs must review open DEPS tickets before every Scrum of Scrums and come with current status. Pulsar has the highest dependency load, particularly on Orion\'s platform APIs. If a dependency is blocking a sprint and is not in DEPS, create the ticket yourself - do not wait.',
        tags: [
          { label: 'Pulsar highest dependency load', type: 'warn' }
        ],
        jiraChips: ['DEPS']
      },
      {
        id: 'team-po-conflict',
        question: 'What do I do if the team and PO have a conflict?',
        answer: 'Surface it explicitly in the next ceremony rather than letting it simmer. PO and team tensions most commonly appear in Sprint Review (scope delivered vs. expected) and Planning (capacity vs. ambition). Make the tension visible and facilitate toward a decision - do not mediate it away or become a messenger between them. If the conflict is recurring after two sprints, bring it to Priya with a clear summary. Pulsar\'s scope pressure dynamic between Mia and the team is a known watch area.',
        tags: [
          { label: 'Pulsar known scope tension', type: 'warn' }
        ]
      }
    ]
  },
  {
    id: 'team-health',
    title: 'Team health',
    icon: 'HeartPulse',
    items: [
      {
        id: 'psychological-safety',
        question: 'How psychologically safe are TechNova\'s teams?',
        answer: 'It varies significantly. Orion is the healthiest - devs speak openly, retros are honest, blockers surface early. Vega is high-performing but less psychologically open; safety is maintained through performance and Ravi\'s leadership, not vulnerability. Pulsar is the most fragile: two SM transitions in 8 months have created scepticism and learned helplessness in places. Do not run psychological safety exercises in Pulsar in your first sprint. Earn trust through small reliable actions first.',
        tags: [
          { label: 'Orion healthy', type: 'tip' },
          { label: 'Pulsar fragile', type: 'warn' },
          { label: 'Vega performance-driven', type: 'tip' }
        ]
      },
      {
        id: 'pulsar-history',
        question: 'What happened with the previous SM on Pulsar?',
        answer: 'Pulsar has had two SM transitions in 8 months. The first SM, Alejandro Vega, was well-regarded and left for a senior external role after sprint 8 - a positive departure but hard for the team. The second SM, Sofia Marek, was moved internally after a difficult dynamic with James Thorn around role boundaries, not a performance issue. The team is cautious, not damaged. Do not reference this history directly with the team. Brief with Priya before your first Pulsar ceremony.',
        tags: [
          { label: 'Brief with Priya first', type: 'warn' },
          { label: 'Do not reference with team', type: 'tip' }
        ]
      },
      {
        id: 'vega-resistance',
        question: 'Why is Vega resistant to process and how do I handle it?',
        answer: 'Vega is a senior, high-output team led by a very experienced PO. They have operated with minimal SM involvement for months and built informal rhythms that work for them. Resistance to process is not dysfunction here - it is earned confidence. Your approach: do not fix what is not broken. Find the one or two friction points they actually feel (cross-team dependencies, release coordination) and solve those. Prove your value through utility, not ceremony adherence.',
        tags: [
          { label: 'Prove value through utility', type: 'tip' }
        ]
      },
      {
        id: 'leadership-values',
        question: 'What does TechNova leadership actually value?',
        answer: 'Leadership tracks delivery predictability and release cadence more than team health metrics. Priya actively advocates for team health as a delivery enabler and has executive support for SM investment. In practice: if a team ships consistently, leadership rarely scrutinises process. If delivery slips, process questions come fast. Your best protection is making the team visible as reliable before a problem surfaces.',
        tags: [
          { label: 'Delivery predictability valued', type: 'tip' },
          { label: 'Priya has exec support', type: 'tip' }
        ]
      },
      {
        id: 'good-sm-profile',
        question: 'What does a good SM look like at TechNova?',
        answer: 'Based on feedback from Priya and senior devs in previous SM reviews: removes impediments fast without drama, runs tight ceremonies that respect team time, coaches POs on backlog health without being patronising, and escalates cleanly with context and a specific ask. What is not valued: heavy Scrum theory, process lectures, or ceremony formats that feel like workshops. TechNova is a practical culture. Show that you make the team\'s work easier and you will be trusted quickly.',
        tags: [
          { label: 'Practical culture', type: 'tip' }
        ]
      }
    ]
  },
  {
    id: '30-60-90-days',
    title: '30-60-90 days',
    icon: 'Calendar',
    items: [
      {
        id: 'observe-vs-change',
        question: 'What should I observe versus change in my first two weeks?',
        answer: 'Observe everything, change almost nothing. Run ceremonies as the teams run them even if you would do it differently. Your first two weeks produce three things: a map of who is who, a list of what you would change and why, and at least one small impediment removed. Orion is your calibration baseline - the most stable team. Pulsar will test your patience for ambiguity. Vega will test your ability to add value without imposing structure. Resist the urge to improve all three simultaneously.',
        tags: [
          { label: 'Orion as baseline', type: 'tip' }
        ]
      },
      {
        id: 'priority-one-on-ones',
        question: 'Who should I have 1:1s with in week one and what should I ask?',
        answer: 'Priority order: Priya Nair first (full team context, your mandate, any live issues), then Danielle Osei, then James Thorn (have the boundary conversation), then Luca Ferretti, Mia Kowalski, and Ravi Shankar. For each ask three questions only: what does a good SM look like to you? What is the biggest challenge this team is facing? What would you want me to prioritise in my first sprint? Then stop talking and listen. Do not commit to anything.',
        tags: [
          { label: 'Six key 1:1s in week one', type: 'tip' },
          { label: 'Do not commit yet', type: 'tip' }
        ]
      },
      {
        id: 'earn-trust-fast',
        question: 'What is the fastest way to earn trust at TechNova?',
        answer: 'Three actions that work here specifically: show up to Scrum of Scrums with a prepared update - Priya notices. Remove one real Pulsar impediment in the first sprint - that team is watching. Respect Vega\'s time in ceremonies - run tight and end early if you are done. TechNova is a results culture. Being seen as reliable and efficient in week one gives you credibility to coach in week four.',
        tags: [
          { label: 'Results culture', type: 'tip' }
        ]
      },
      {
        id: 'process-change-timing',
        question: 'When is it too early to suggest process changes?',
        answer: 'Too early means before you understand why the current process exists. A rough guide: observe for 2 sprints, build trust for 1 sprint, then introduce one small experiment per team. Frame every suggestion as a sprint experiment: could we try X for one sprint and review in retro? Vega needs the strongest business case for any process addition. Pulsar is more open to change but needs consistency first. Orion can handle experimentation earliest.',
        tags: [
          { label: 'Vega strongest case needed', type: 'warn' },
          { label: 'Orion earliest adopter', type: 'tip' }
        ]
      },
      {
        id: 'success-at-30-days',
        question: 'What does success at 30 days look like at TechNova?',
        answer: 'At 30 days: you have had 1:1s with all six key contacts. You have attended at least one full sprint cycle per team. You have removed at least one impediment per team. Priya knows your name and has seen you at Scrum of Scrums. Pulsar trusts you to run a retro without it feeling like a repeat of previous attempts. You have a written list of coaching hypotheses. That is a strong foundation.',
        tags: [
          { label: 'Written hypotheses by day 30', type: 'tip' }
        ]
      }
    ]
  }
];

export const TEAMS = [
  { id: 'Orion', label: 'Orion', color: 'bg-blue-500', text: 'text-blue-500', border: 'border-blue-500', hover: 'hover:bg-blue-50', active: 'ring-2 ring-blue-500 ring-offset-2' },
  { id: 'Pulsar', label: 'Pulsar', color: 'bg-amber-500', text: 'text-amber-500', border: 'border-amber-500', hover: 'hover:bg-amber-50', active: 'ring-2 ring-amber-500 ring-offset-2' },
  { id: 'Vega', label: 'Vega', color: 'bg-teal-500', text: 'text-teal-500', border: 'border-teal-500', hover: 'hover:bg-teal-50', active: 'ring-2 ring-teal-500 ring-offset-2' }
];

export const DAY_1_STEPS = [
  'sprint-length',
  'definition-of-done',
  'product-owners',
  'sm-em-relationship',
  'jira-setup',
  'slack-channels',
  'pulsar-history',
  'it-support'
];

export const WEEK_1_STEPS = [
  'agile-lead',
  'retro-format',
  'backlog-access',
  'priority-one-on-ones',
  'scrum-of-scrums',
  'impediment-vs-problem',
  'cross-team-dependencies',
  'team-po-conflict'
];

export const MONTH_1_STEPS = [
  'psychological-safety',
  'leadership-values',
  'observe-vs-change',
  'earn-trust-fast',
  'vega-resistance',
  'process-change-timing',
  'success-at-30-days',
  'good-sm-profile'
];

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  youtubeUrl: string;
  source: 'Vibhor Chandel' | 'Scrum.org';
  inKnowledgeBase: boolean;
  initials: string;
  askPrefill?: string;
}

export const VIDEO_LIBRARY: { section: string; videos: VideoItem[] }[] = [
  {
    section: 'Vibhor Chandel · Advanced SM Practice',
    videos: [
      {
        id: 'v1',
        title: "How to Earn Your Team's Respect as a Brand New Scrum Master",
        description: "5 strategies for earning respect as a new SM without relying on authority. Directly relevant to your first sprint on Pulsar and Vega where trust has to be built from scratch.",
        duration: '47:12',
        youtubeUrl: 'https://www.youtube.com/watch?v=wVZi_-8ddBE',
        source: 'Vibhor Chandel',
        inKnowledgeBase: true,
        initials: 'VC',
        askPrefill: "Based on the Vibhor Chandel content, what are the best strategies for earning a team's respect as a new Scrum Master?"
      },
      {
        id: 'v2',
        title: 'Communication Tips for Scrum Masters',
        description: 'Practical communication techniques for SMs navigating complex team and stakeholder dynamics. Covers assertiveness, active listening, and how to have difficult conversations without triggering resistance.',
        duration: '32:05',
        youtubeUrl: 'https://www.youtube.com/watch?v=rSURIrOSHBI',
        source: 'Vibhor Chandel',
        inKnowledgeBase: true,
        initials: 'VC',
        askPrefill: 'Based on the Vibhor Chandel content, what communication techniques should I use as a Scrum Master with my team and stakeholders?'
      },
      {
        id: 'v3',
        title: 'How to Create a Feedback Culture as a Scrum Master',
        description: 'A 4-step process for building genuine feedback loops within a Scrum team. Especially relevant for Pulsar where psychological safety needs rebuilding after two SM transitions.',
        duration: '28:44',
        youtubeUrl: 'https://www.youtube.com/watch?v=isWstwk7AvI',
        source: 'Vibhor Chandel',
        inKnowledgeBase: true,
        initials: 'VC',
        askPrefill: 'Based on the Vibhor Chandel content, how do I build a feedback culture in a team that has low psychological safety?'
      },
      {
        id: 'v4',
        title: 'How I Built a Personal Brand as a Scrum Master',
        description: '5 strategies for building visibility and credibility as an SM within your organisation. Useful for establishing your presence at TechNova beyond your immediate teams.',
        duration: '41:18',
        youtubeUrl: 'https://www.youtube.com/watch?v=Q2BCbkoGCQc',
        source: 'Vibhor Chandel',
        inKnowledgeBase: true,
        initials: 'VC',
        askPrefill: 'Based on the Vibhor Chandel content, how can I build credibility and visibility as a Scrum Master within my organisation?'
      }
    ]
  },
  {
    section: 'Scrum.org · Framework Fundamentals',
    videos: [
      {
        id: 'v5',
        title: 'Official Scrum Guide 2020 Update - Release Event Recording',
        description: 'Ken Schwaber and Jeff Sutherland present the 2020 Scrum Guide update live. The authoritative source on all framework changes. Watch this before any conversation where you need to cite the standard.',
        duration: '22:30',
        youtubeUrl: 'https://www.youtube.com/watch?v=Dfxo3PZwDI8',
        source: 'Scrum.org',
        inKnowledgeBase: true,
        initials: 'SO',
        askPrefill: 'Based on the Scrum.org content, what were the most important changes in the 2020 Scrum Guide?'
      },
      {
        id: 'v6',
        title: 'How the Scrum Values Can Help You Practice Professional Scrum',
        description: 'A Scrum.org webinar on how the five Scrum values - courage, commitment, focus, openness, and respect - show up in real team behaviour and what warning signs to watch for when each is absent.',
        duration: '18:15',
        youtubeUrl: 'https://www.youtube.com/watch?v=bOCSGhSN4c8',
        source: 'Scrum.org',
        inKnowledgeBase: true,
        initials: 'SO',
        askPrefill: 'Based on the Scrum.org content, how do the five Scrum values show up in real team behaviour?'
      },
      {
        id: 'v7',
        title: 'What Does a Scrum Master Do During Sprint Planning?',
        description: "A practical walkthrough of the SM's role in Sprint Planning - how to help the team define value, build a realistic plan, and protect the Sprint Goal conversation. Cross-reference with TechNova's staggered planning format.",
        duration: '25:20',
        youtubeUrl: 'https://www.youtube.com/watch?v=Zr9RBYvjR5Q',
        source: 'Scrum.org',
        inKnowledgeBase: true,
        initials: 'SO',
        askPrefill: "Based on the Scrum.org content, what is the Scrum Master's role during Sprint Planning?"
      },
      {
        id: 'v8',
        title: 'Running a Scrum Sprint Step by Step - Practical Guide',
        description: 'A complete practical guide to running a sprint from Planning through to Retrospective. Useful reference when you are new to a team and want to sense-check your ceremony facilitation approach.',
        duration: '34:50',
        youtubeUrl: 'https://www.youtube.com/watch?v=vc4f6iiYKaE',
        source: 'Scrum.org',
        inKnowledgeBase: true,
        initials: 'SO',
        askPrefill: 'Based on the Scrum.org content, what does a complete sprint cycle look like step by step?'
      }
    ]
  }
];
