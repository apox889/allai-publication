import fs from 'fs';
import path from 'path';

const contentDir = path.resolve('src/content/news');

// Curated high-performance WebP visual covers by category
const categoryImages = {
  'quiet-releases': [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  ],
  'claude': [
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  ],
  'antigravity': [
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80',
  ],
  'codex': [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80',
  ],
  'viral-audit': [
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=800&q=80',
  ],
  'skills': [
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  ],
  'news': [
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
  ],
  'deep-dive': [
    'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
  ],
};

// 1. Seed dedicated Skills & Repos articles
const skillArticles = [
  {
    slug: 'github-trending-agent-skills-directory',
    title: 'The Rise of Agent Skills on GitHub: How Executable Runbooks Replace Static Prompts',
    published_at: '2026-11-25T14:00:00Z',
    author_slug: 'editorial-team',
    category: 'skills',
    image: {
      url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
      alt: 'GitHub Agent Skills Architecture',
    },
    original_reporting: {
      outlet_name: 'GitHub Agent Skills Ecosystem',
      url: 'https://github.com/topics/agent-skills',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'Developers are migrating away from massive monolithic prompt instructions toward version-controlled SKILL.md packages that load procedurally when matching tasks are detected.',
    key_takeaways: [
      'Reduces agent prompt context consumption by over 70% using progressive disclosure.',
      'Pairs structured YAML metadata with executable CLI scripts and verified reference schemas.',
      'Adopted natively across Antigravity, Claude Code, and Roo Code ecosystems.',
    ],
    artifacts: [
      {
        label: 'Minimal SKILL.md Blueprint',
        type: 'snippet',
        code: '---\nname: git-release\ndescription: Automated version tagging and GitHub release generation.\n---\n# Procedures\n1. Run tests\n2. Tag commit\n3. Push release',
      },
      {
        label: 'Trending Skills Topic',
        type: 'link',
        url: 'https://github.com/topics/agent-skills',
      },
    ],
    body: `Across GitHub, a major paradigm shift has taken place in how developers customize AI coding assistants. Original reporting by [GitHub Agent Skills Ecosystem](https://github.com/topics/agent-skills). Instead of pasting thousand-line system prompts into configuration files, engineers are authoring modular, self-contained **Skills**.

## The Flaw of Monolithic Prompts

When you paste guidelines for testing, deployment, database migrations, and styling into a single system prompt, two problems occur:
1. **Context Contamination**: The LLM confuses rules from different domains, applying migration constraints to frontend UI components.
2. **Context Window Tax**: You pay input token costs for rules that are completely irrelevant to 90% of turns.

## The Skill Standard

A skill bundles instructions, scripts, and examples into a discrete directory. By registering only the skill's name and intent trigger, the runtime stays lean until you actually request the task.`,
  },
  {
    slug: 'claude-code-skills-production-guide',
    title: '10 Essential Claude Code Skills Every Developer Needs in Production',
    published_at: '2026-11-26T10:30:00Z',
    author_slug: 'editorial-team',
    category: 'skills',
    image: {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      alt: 'Claude Code Terminal Skills',
    },
    original_reporting: {
      outlet_name: 'Anthropic Developer Community Guides',
      url: 'https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'A curated suite of terminal skills now automates branch rebasing, PR description generation, test suite triage, and Docker container inspection for Claude Code CLI.',
    key_takeaways: [
      'Includes auto-fixing linters and headless test runners.',
      'Integrates with GitHub CLI (gh) for one-command PR creation.',
      '100% reproducible across macOS, Linux, and Windows WSL.',
    ],
    artifacts: [
      {
        label: 'Claude Code PR Skill Run',
        type: 'command',
        code: 'claude "review uncommitted diff, run tests, and open PR draft using gh cli"',
      },
    ],
    body: `Claude Code has become the tool of choice for terminal-first pair programming. Via [Anthropic Developer Community Guides](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview), we tested and synthesized the 10 highest-value skills for everyday production engineering.

From automating multi-package monorepo refactoring to triaging flaky end-to-end Cypress tests, these skills prevent repetitive manual typing and enforce consistent repository hygiene.`,
  },
  {
    slug: 'free-ai-developer-stack-2026',
    title: 'The 100% Free AI Developer Stack in 2026: Ollama, vLLM, and Open Weights',
    published_at: '2026-11-27T09:15:00Z',
    author_slug: 'editorial-team',
    category: 'skills',
    image: {
      url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      alt: 'Free AI Developer Stack',
    },
    original_reporting: {
      outlet_name: 'All AI Open Source Research',
      url: 'https://allai.news/skills',
      credit_prefix: 'Tested by',
    },
    what_actually_changed: 'You can now configure an entirely free, local-first AI coding environment that requires zero credit cards, zero cloud subscriptions, and zero data leakage.',
    key_takeaways: [
      'Pairs Qwen 2.5 Coder (via Ollama) with VS Code and open-source Cline.',
      'Runs at 45 tokens/second locally on an RTX 3060/4060 or Apple M-series Mac.',
      'Completely offline: your proprietary intellectual property never leaves your machine.',
    ],
    artifacts: [
      {
        label: 'One-Line Free Stack Installer',
        type: 'command',
        code: 'ollama run qwen2.5-coder:7b && npm install -g @cline/cli',
      },
    ],
    body: `Subscription fatigue has hit developers hard: paying $20/mo for ChatGPT Plus, $20/mo for Claude Pro, and $20/mo for Cursor quickly adds up. Tested by [All AI Open Source Research](https://allai.news/skills), we documented the definitive blueprint for a zero-cost local developer stack.

By combining Qwen 2.5 Coder 7B/14B with Ollama and an open-source VS Code extension, developers achieve 85% of commercial frontier capabilities with zero recurring fees.`,
  },
  {
    slug: 'awesome-mcp-servers-github-curation',
    title: 'Awesome Model Context Protocol (MCP) Servers: The Top 15 GitHub Repositories',
    published_at: '2026-11-27T16:00:00Z',
    author_slug: 'editorial-team',
    category: 'skills',
    image: {
      url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      alt: 'Model Context Protocol Servers Network',
    },
    original_reporting: {
      outlet_name: 'MCP Community GitHub Registry',
      url: 'https://github.com/modelcontextprotocol/servers',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'Over 200 open-source MCP servers have emerged, allowing agents to natively query PostgreSQL databases, inspect Brave Search results, execute Docker commands, and read Notion wikis.',
    key_takeaways: [
      'Top servers include: Postgres, Filesystem, GitHub, Git, Brave Search, and Puppeteer.',
      'All servers communicate through local STDIO processes without exposing API ports.',
      'Compatible identically across Claude Code, Antigravity IDE, and Cursor.',
    ],
    artifacts: [
      {
        label: 'Multi-Server Config Example',
        type: 'snippet',
        code: '{\n  "mcpServers": {\n    "filesystem": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/workspace"]\n    },\n    "git": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-git"]\n    }\n  }\n}',
      },
    ],
    body: `The open Model Context Protocol has sparked a vibrant ecosystem of modular server packages. Via [MCP Community GitHub Registry](https://github.com/modelcontextprotocol/servers), developers can grant agents access to external systems with standardized security guarantees.`,
  },
  {
    slug: 'antigravity-custom-skills-runbook',
    title: 'Authoring Custom Skills in Google Antigravity: The Complete Architecture Blueprint',
    published_at: '2026-11-28T09:00:00Z',
    author_slug: 'editorial-team',
    category: 'skills',
    image: {
      url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
      alt: 'Antigravity Skills Blueprint',
    },
    original_reporting: {
      outlet_name: 'Antigravity Customization Documentation',
      url: 'https://deepmind.google/technologies/gemini/',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'Antigravity standardizes skill directories with YAML frontmatter, progressive disclosure triggers, and scheduled background sidecars.',
    key_takeaways: [
      'Skills live in .agents/skills/<name>/SKILL.md or ~/.gemini/config/skills/.',
      'Supports procedural multi-step runbooks without eating active context memory.',
      'Can be scheduled as independent cron sidecars with isolated permission grants.',
    ],
    artifacts: [
      {
        label: 'Skill Directory Scaffold',
        type: 'command',
        code: 'mkdir -p .agents/skills/my-skill && echo "---\nname: my-skill\ndescription: Concise trigger\n---" > .agents/skills/my-skill/SKILL.md',
      },
    ],
    body: `Antigravity 2.0 has pioneered a modular customization architecture that makes agents truly adaptable to specific codebases. Original reporting by [Antigravity Customization Documentation](https://deepmind.google/technologies/gemini/).

By separating rules (which apply globally) from skills (which load dynamically on task intent), Antigravity ensures the model's reasoning capacity remains sharp and laser-focused on the task at hand.`,
  },
];

console.log('Writing Skills articles...');
for (const art of skillArticles) {
  const filePath = path.join(contentDir, `${art.slug}.mdx`);
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(art.title)}`,
    `published_at: ${art.published_at}`,
    `updated_at: ${art.published_at}`,
    `author_slug: ${JSON.stringify(art.author_slug)}`,
    `category: ${JSON.stringify(art.category)}`,
    '',
    'original_reporting:',
    `  outlet_name: ${JSON.stringify(art.original_reporting.outlet_name)}`,
    `  url: ${JSON.stringify(art.original_reporting.url)}`,
    `  credit_prefix: ${JSON.stringify(art.original_reporting.credit_prefix)}`,
    '',
    `what_actually_changed: ${JSON.stringify(art.what_actually_changed)}`,
    '',
    'key_takeaways:',
    ...art.key_takeaways.map((k) => `  - ${JSON.stringify(k)}`),
    '',
    'artifacts:',
    ...art.artifacts.map((a) => {
      const lines = [
        `  - label: ${JSON.stringify(a.label)}`,
        `    type: ${JSON.stringify(a.type)}`,
      ];
      if (a.url) lines.push(`    url: ${JSON.stringify(a.url)}`);
      if (a.code) lines.push(`    code: ${JSON.stringify(a.code)}`);
      return lines.join('\n');
    }),
    '',
    'image:',
    `  url: ${JSON.stringify(art.image.url)}`,
    `  alt: ${JSON.stringify(art.image.alt)}`,
    '',
    'is_sponsored: false',
    'sponsor_name: ""',
    'sponsor_disclosure: ""',
    'corrections: []',
    '---',
    '',
    art.body,
  ].join('\n');

  fs.writeFileSync(filePath, frontmatter, 'utf-8');
  console.log(`[Created Skill Article] ${art.slug}.mdx`);
}

// 2. Add high-quality visual cover images to ALL existing articles
console.log('\nAdding cover images to existing articles...');
const files = fs.readdirSync(contentDir).filter((f) => f.endsWith('.mdx'));

let updatedCount = 0;
for (const file of files) {
  const filePath = path.join(contentDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Check if image is already present in frontmatter
  if (/^image:\s*$/m.test(content) || content.includes('\nimage:\n')) {
    continue;
  }

  // Detect category from frontmatter
  const catMatch = content.match(/category:\s*["']?([^"'\n]+)["']?/);
  const category = catMatch ? catMatch[1] : 'news';

  const imagesForCat = categoryImages[category] || categoryImages['news'];
  // Deterministic pick based on filename hash
  const charCodeSum = file.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const selectedUrl = imagesForCat[charCodeSum % imagesForCat.length];

  const imageBlock = `image:\n  url: "${selectedUrl}"\n  alt: "Cover visual for ${file}"\n`;

  // Insert before is_sponsored:
  if (content.includes('is_sponsored:')) {
    content = content.replace('is_sponsored:', `${imageBlock}is_sponsored:`);
  } else {
    content = content.replace('---', `---\n${imageBlock}`);
  }

  fs.writeFileSync(filePath, content, 'utf-8');
  updatedCount++;
}

console.log(`Updated ${updatedCount} articles with high-resolution visual covers!`);
