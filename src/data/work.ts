export type Pair = [label: string, detail: string]

export interface CaseStudy {
  slug: string
  title: string
  note: string
  kind: string
  lede: string
  body: string[]
  steps: Pair[]
  tags: string[]
  facts?: Pair[]
  controls?: Pair[]
  link?: { href: string; label: string }
  source?: { href: string; label: string }
}

export interface Highlight {
  title: string
  detail: string
  metric: string
  href?: string
}

const gh = (repo: string) => `https://github.com/prateekbisht23/${repo}`

export const onexo: CaseStudy = {
  slug: 'onexo',
  title: 'OneXO',
  note: 'agent platform at Fyscal',
  kind: 'internal',
  lede: 'A multi-tenant platform for running AI coding agents, with company controls built in.',
  body: [
    "Describe what you want in a chat. OneXO starts an isolated cloud sandbox where a coding agent, Claude Code, Codex or OpenCode, writes the code and pushes it to the team's Git repo. The same builds can also run on a schedule.",
    "Admins run the whole setup from one dashboard. A desktop app brings developers' own local Claude Code sessions under the same rules.",
  ],
  steps: [
    ['Describe', 'Say what you want in a chat.'],
    ['Build', 'An isolated cloud sandbox starts and the agent writes the code.'],
    ['Push', "The result lands in the team's Git repo."],
    ['Repeat', 'The same build can run on a schedule.'],
  ],
  controls: [
    ['Model traffic', 'Every call goes through one LLM gateway, with budgets, routing, fallbacks and audit logs.'],
    ['Safety', 'Guardrails check what goes into the agents.'],
    ['Shared resources', 'A versioned registry of skills and agents, plus links to SaaS tools.'],
    ['Access', 'Users, roles and tenants.'],
    ['Notifications', 'Alerts and notification templates.'],
    ['Desktop app', "Developers' local Claude Code sessions, under the same governance."],
  ],
  tags: ['TypeScript', 'Bun', 'Kong', 'Claude Code', 'Codex', 'OpenCode'],
}

export const projects: CaseStudy[] = [
  {
    slug: 'video-editing-agent',
    title: 'Self-Improving Video Editing Agent',
    note: 'agent that grades itself',
    kind: 'agents',
    lede: 'Raw footage and one sentence in, a captioned vertical short out, graded by an evaluator the editor cannot sway.',
    body: [
      'Give it raw footage and a plain-English brief. The LLM never writes FFmpeg commands: it plans the edit and emits typed timeline operations that are validated before they touch anything, and the timeline compiles to one FFmpeg filtergraph. Same timeline, same file, every time.',
      "A separate evaluator scores the rendered file with technical, timing, caption, audio and style checks, each tied to timestamped evidence. Creator feedback becomes preferences with confidence, scope and an audit trail, confirmed before they stick. When failures pile up, an improvement loop proposes a new agent version and tests it against the current one. It ships only after a no-change control, a holdout set and a person's sign-off.",
    ],
    steps: [
      ['Understand', 'Scenes, word-timed transcripts, loudness and a vision pass, indexed for search.'],
      ['Edit', 'The LLM plans and emits typed, validated operations. Rejected ones go to a repair loop.'],
      ['Render', 'The timeline compiles to one deterministic FFmpeg filtergraph.'],
      ['Evaluate', 'An independent evaluator checks the rendered file and links evidence.'],
      ['Improve', 'Candidate versions face an A/A control, a holdout set and human approval.'],
    ],
    facts: [
      ['Audio dropouts caught', '8 of 8'],
      ['Caption-style match', '0% → 100%'],
      ['Next-action predictor, top-1', '0.80 vs 0.28 LLM'],
      ['Predictor latency', '~0.1 ms'],
    ],
    tags: ['Python', 'LangGraph', 'FastAPI', 'pgvector', 'Redis', 'FFmpeg', 'Next.js'],
    link: { href: gh('self-improving-video-generation'), label: 'GitHub' },
  },
  {
    slug: 'claude-code-microvm',
    title: 'claude-code-microVM',
    note: 'agent sandboxes',
    kind: 'agents',
    lede: 'Every chat gets its own coding agent, inside its own throwaway microVM.',
    body: [
      'Agents are most useful when they can run anything, and safest when nothing they run can escape. Each conversation boots a KVM microVM on EC2 through a self-hosted CubeSandbox, so the agent gets full tool access and the blast radius stays one disposable VM.',
      'Files and session state live on a per-chat S3 volume. Idle VMs are torn down and the chat picks up later on a fresh one, which lets a single box carry several sessions at once. Teammates plug in their own MCP tools with one-click OAuth and watch the agent work live in the browser.',
    ],
    steps: [
      ['Boot', 'A microVM starts in about 0.3 s, for that chat only.'],
      ['Run', 'Claude Code works with full tool access, isolated from the host and other chats.'],
      ['Park', 'After 5 idle minutes the VM is destroyed. Files stay on S3.'],
      ['Resume', 'The next message restores the session on a fresh VM.'],
    ],
    facts: [
      ['Cold start', '~0.3 s'],
      ['Idle teardown', '5 min'],
      ['Sessions per box', '3–4'],
      ['OAuth providers verified', '10'],
    ],
    tags: ['Bun', 'TypeScript', 'React', 'KVM', 'AWS EC2', 'S3', 'MCP'],
    link: { href: gh('claude-code-microVM'), label: 'GitHub' },
  },
  {
    slug: 'headroom',
    title: 'Headroom',
    note: 'a DJ that listens first',
    kind: 'web audio',
    lede: 'An auto-DJ that tries out each mix before you hear it, and an illustrated crowd that reacts to it.',
    body: [
      'Press play and Headroom mixes like a DJ: it matches tempo and key, picks where to leave one song and enter the next, and keeps one bassline and one voice in front. It scores a few thousand possible settings on paper, renders the best few as real audio, listens to those and plays the winner.',
      'The crowd follows the music. It sways through quiet stretches, nods to a groove, goes still before a drop and goes off when it lands, in five venues from an underground club to an underwater party. The app is one HTML file on Canvas and Web Audio, with no build step and no account. Your own files stay in your browser.',
    ],
    steps: [
      ['Analyse', 'Tempo, beat grid, key, energy, vocals and choruses, worked out for each song.'],
      ['Search', 'A few thousand mix settings are scored for clashing notes, doubled bass and overlapping voices.'],
      ['Listen', 'The best ones are rendered as real audio and scored again.'],
      ['Mix', 'The winner plays, and drums that drift are nudged back as it goes.'],
      ['React', 'Each bar is checked for a beat, and the crowd moves to match.'],
    ],
    facts: [
      ['Songs ready to play', '100'],
      ['Venues', '5'],
      ['Build step', 'none, one HTML file'],
      ['AI models needed', 'none'],
    ],
    tags: ['JavaScript', 'Web Audio', 'Canvas', 'Web Workers', 'IndexedDB', 'Audius API'],
    link: { href: 'https://headroom.bishh.dev', label: 'headroom.bishh.dev' },
    source: { href: gh('headroom'), label: 'GitHub' },
  },
  {
    slug: 'plan-out',
    title: 'plan-out',
    note: 'spec planning',
    kind: 'plugin',
    lede: 'Large features, cut into small spec modules an agent can finish.',
    body: [
      "Long AI planning sessions drift: Tuesday's doc quietly contradicts Monday's. plan-out is a Claude Code plugin that plans a feature as small spec modules and records every decision with its reason.",
      "A standard-library Python checker keeps the set honest. It catches broken links, stale decisions and duplicate definitions, and its cleanup mode confirms nothing was lost when old docs are migrated. Consistency stops depending on the model's judgment.",
    ],
    steps: [
      ['Split', 'One feature becomes small spec modules, each shippable alone.'],
      ['Decide', 'Every choice lands in a decision log with its reason.'],
      ['Check', 'The checker flags broken links, stale decisions and duplicates.'],
      ['Migrate', 'Cleanup mode verifies no content is lost when docs move.'],
    ],
    facts: [
      ['Checker', 'Python, stdlib only'],
      ['Catches', 'links · decisions · duplicates'],
    ],
    tags: ['Claude Code', 'Python'],
    link: { href: gh('plan-out'), label: 'GitHub' },
  },
  {
    slug: 'cloudpad',
    title: 'CloudPad',
    note: 'realtime pads',
    kind: 'web',
    lede: 'Text and files on a pad you open by URL.',
    body: [
      'Type a path, get a pad. Anyone on the same URL sees text and files change as they happen. Yjs and Supabase handle multi-user sync, so edits reach everyone in under 50 ms.',
      'Pads can be locked to the people who should see them and expire on their own. Both rules live in PostgreSQL, so stale data clears itself without anyone cleaning up.',
    ],
    steps: [
      ['Open', 'Any URL path is a pad.'],
      ['Write or drop', 'Type text or drop a file onto the pad.'],
      ['Sync', 'Everyone on that URL sees it in under 50 ms.'],
      ['Expire', 'Access and expiry are enforced in the database.'],
    ],
    facts: [
      ['Sync latency', '< 50 ms'],
      ['Access', 'per pad, with expiry'],
    ],
    tags: ['Django', 'Supabase', 'PostgreSQL', 'Yjs'],
    link: { href: gh('CloudPad'), label: 'GitHub' },
  },
  {
    slug: 'code-focus',
    title: 'Code Focus',
    note: 'dependency view',
    kind: 'extension',
    lede: 'One panel for what a file depends on, and what depends on it.',
    body: [
      'A VS Code extension for TypeScript and JavaScript codebases. Open a file and one panel lists what it imports and what imports it, so you can see the blast radius of a change without clicking through files.',
      'It opens from the right-click menu or the command palette on .ts, .tsx, .js and .jsx files, wherever you happen to be.',
    ],
    steps: [
      ['Open a file', 'Right-click it, or use the command palette.'],
      ['Read both ways', 'Dependencies and dependents, in one panel.'],
      ['Jump', 'Click any entry to open it.'],
    ],
    facts: [
      ['Marketplace downloads', '40+'],
      ['Works on', '.ts .tsx .js .jsx'],
    ],
    tags: ['TypeScript', 'VS Code API'],
    link: { href: 'https://marketplace.visualstudio.com/items?itemName=prateekbisht.code-focus', label: 'Marketplace' },
  },
]

export const caseStudies = [onexo, ...projects]

export const earlier = [
  { title: 'Random Excuse Generator', note: 'leave and WFH notes for Slack and Gmail', kind: 'web', href: gh('excuse-generator') },
  { title: 'foodScroll', note: 'short-video food discovery', kind: 'web', href: gh('foodScroll') },
  { title: 'url_shortner', note: 'MERN, auth and dashboard', kind: 'web', href: gh('url_shortner') },
  { title: 'vahan_investor_dashboard', note: 'vehicle registrations 2020–25', kind: 'data', href: gh('vahan_investor_dashboard') },
  { title: 'task_manager', note: 'Supabase and Riverpod', kind: 'flutter', href: gh('task_manager') },
  { title: 'WeatherApp', note: 'React', kind: 'web', href: 'https://weather-app-three-gilt-25.vercel.app' },
]

export const fyscal = {
  role: 'Software engineer',
  company: 'Fyscal Technologies',
  location: 'Noida',
  period: 'Nov 2025 – now',
  highlights: [
    { title: 'OneXO', detail: 'Multi-tenant platform for running coding agents under company controls', metric: 'agents', href: '/work/onexo' },
    { title: 'LLM gateway', detail: 'Every model call under company control: budgets, routing, fallbacks, audit logs', metric: 'one gateway', href: '/work/onexo' },
    { title: 'Service calls', detail: 'Moved 5+ core services from REST to gRPC', metric: '20 → 2 ms' },
    { title: 'Financial APIs', detail: '30+ Go REST APIs, traced end to end in Grafana, CloudWatch and Jaeger', metric: '~8M req / mo' },
    { title: 'Provider routing', detail: 'One Go connector framework for notification, AI and data providers: weighted split, fallback, volume caps', metric: 'failover' },
    { title: 'Support automation', detail: 'A Bedrock-backed proof of concept for customer queries', metric: '−25% queries' },
  ] satisfies Highlight[],
}
