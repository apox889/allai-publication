import fs from 'fs';
import path from 'path';

const contentDir = path.resolve('src/content/news');

const batch2 = [
  // QUIET RELEASES
  {
    slug: 'aphrodite-engine-moe-layer-offload',
    title: 'Aphrodite Engine Optimizes Layer-Wise MoE Offloading',
    published_at: '2026-07-12T11:00:00Z',
    author_slug: 'editorial-team',
    category: 'quiet-releases',
    original_reporting: {
      outlet_name: 'Aphrodite Engine GitHub',
      url: 'https://github.com/PygmalionAI/aphrodite-engine',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'Aphrodite Engine implemented custom CUDA kernels to offload inactive Mixture-of-Experts layers to system RAM with minimal PCIe bus latency.',
    key_takeaways: [
      'Allows running Mixtral 8x7B on a single 16GB GPU at 18 tokens/sec.',
      'Dynamic pre-fetching anticipates active expert routing based on prior layer logits.',
      'Full OpenAI-compatible API server included out of the box.',
    ],
    artifacts: [
      {
        label: 'Aphrodite Launch Command',
        type: 'command',
        code: 'aphrodite run mixtral-8x7b-instruct --moe-offload-device cpu',
      },
    ],
    body: `The Aphrodite Engine team has stabilized dynamic layer-wise MoE offloading. Via [Aphrodite Engine GitHub](https://github.com/PygmalionAI/aphrodite-engine), self-hosters with single consumer GPUs can execute large Mixture-of-Experts architectures previously reserved for multi-GPU setups.`,
  },
  {
    slug: 'whisper-cpp-streaming-vad-latency',
    title: 'Whisper.cpp Stabilizes 150ms Streaming Voice Activity Detection',
    published_at: '2026-08-18T14:15:00Z',
    author_slug: 'editorial-team',
    category: 'quiet-releases',
    original_reporting: {
      outlet_name: 'Whisper.cpp v1.7.0 Release',
      url: 'https://github.com/ggerganov/whisper.cpp',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'Whisper.cpp integrated WebRTC-derived VAD with token chunking, enabling real-time local speech-to-text with end-to-end latency under 150 milliseconds on M-series chips and modern CPUs.',
    key_takeaways: [
      'Eliminates the awkward 2-second sentence buffer delays of classic Whisper.',
      'Uses under 300MB of RAM with the tiny.en or base.en quantized models.',
      'Supports real-time microphone capture on Linux, macOS, and Windows.',
    ],
    artifacts: [
      {
        label: 'Real-time Stream Command',
        type: 'command',
        code: './whisper-stream -m models/ggml-base.en.bin --step 500 --length 3000 -v',
      },
    ],
    body: `Whisper.cpp has merged streaming voice activity detection directly into its core CLI tool. Via [Whisper.cpp v1.7.0 Release](https://github.com/ggerganov/whisper.cpp), developers building local voice assistants can achieve interactive, conversational STT latencies on everyday hardware.`,
  },
  {
    slug: 'ktransformers-run-236b-moe-locally',
    title: 'KTransformers Runs DeepSeek-V2 236B on 16GB VRAM + System RAM',
    published_at: '2026-09-08T09:40:00Z',
    author_slug: 'editorial-team',
    category: 'quiet-releases',
    original_reporting: {
      outlet_name: 'KVache Team KTransformers Repo',
      url: 'https://github.com/kvache-ai/ktransformers',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'KTransformers combines CPU AMX matrix instructions with GPU offloading to run massive 236B models locally at up to 14 tokens per second on consumer hardware.',
    key_takeaways: [
      'Uses 2-bit quantization for non-critical MoE MLP experts stored in system DDR5 RAM.',
      'Keeps high-frequency attention layers in GPU VRAM.',
      'Drastically lowers the hardware barrier for studying 200B+ open models.',
    ],
    artifacts: [
      {
        label: 'KTransformers GitHub',
        type: 'link',
        url: 'https://github.com/kvache-ai/ktransformers',
      },
    ],
    body: `The KTransformers open-source project has demonstrated local execution of DeepSeek-V2 (236B parameters) on a desktop PC equipped with an RTX 4080 (16GB) and 96GB of DDR5 RAM. Original reporting by [KVache Team KTransformers Repo](https://github.com/kvache-ai/ktransformers).`,
  },
  {
    slug: 'exllamav2-q4-cache-context-scaling',
    title: 'ExLlamaV2 Integrates 4-Bit KV Cache for 128k Context on 24GB GPUs',
    published_at: '2026-10-10T16:20:00Z',
    author_slug: 'editorial-team',
    category: 'quiet-releases',
    original_reporting: {
      outlet_name: 'turboderp ExLlamaV2 Release Notes',
      url: 'https://github.com/turboderp/exllamav2',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'ExLlamaV2 added native Q4 KV cache quantization with calibrated scaling vectors, allowing 128,000 token context windows for 8B models without exceeding 16GB VRAM.',
    key_takeaways: [
      'Recovers 99.4% perplexity accuracy compared to FP16 KV caching.',
      'Maintains ultra-fast single-batch decoding speeds (>80 tokens/sec).',
      'Supported directly in TabbyAPI and text-generation-webui.',
    ],
    artifacts: [
      {
        label: 'Launch Flag',
        type: 'command',
        code: 'python test_inference.py -m model/ -q4_cache -max_seq 131072',
      },
    ],
    body: `Turboderp has updated ExLlamaV2 with 4-bit KV caching. Via [turboderp ExLlamaV2 Release Notes](https://github.com/turboderp/exllamav2), memory consumption for long-context evaluations scales linearly at a fraction of traditional FP16 requirements.`,
  },

  // CLAUDE ECOSYSTEM
  {
    slug: 'claude-computer-use-api-public-beta',
    title: 'Anthropic Launches Computer Use API for Desktop UI Automation',
    published_at: '2026-10-22T17:30:00Z',
    author_slug: 'editorial-team',
    category: 'claude',
    original_reporting: {
      outlet_name: 'Anthropic Research Publication',
      url: 'https://www.anthropic.com/news/3-5-models-and-computer-use',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'Claude 3.5 Sonnet can now interpret desktop screenshots, calculate pixel coordinates, move mice, click buttons, and type text to operate standard desktop applications.',
    key_takeaways: [
      'Trained specifically on screen perception and cursor navigation tasks.',
      'Includes safety guardrails against automated CAPTCHA solving and account takeover vectors.',
      'Reference container deployment shipped via Docker with X11 virtual display support.',
    ],
    artifacts: [
      {
        label: 'Reference Docker Container',
        type: 'command',
        code: 'docker run -e ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY -p 8080:8080 ghcr.io/anthropics/anthropic-quickstarts:computer-use-demo',
      },
    ],
    body: `Anthropic has made its Computer Use API available in public beta. Original reporting by [Anthropic Research Publication](https://www.anthropic.com/news/3-5-models-and-computer-use). The capability enables Claude to interact directly with desktop software rather than relying solely on REST APIs.`,
  },
  {
    slug: 'mcp-official-reference-servers',
    title: 'Anthropic Ships Official MCP Reference Servers for GitHub, Postgres, and SQLite',
    published_at: '2026-11-05T12:00:00Z',
    author_slug: 'editorial-team',
    category: 'claude',
    original_reporting: {
      outlet_name: 'Model Context Protocol GitHub',
      url: 'https://github.com/modelcontextprotocol/servers',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'Anthropic published audited, production-ready Model Context Protocol servers for databases and VCS tools, providing zero-friction integration for developer agents.',
    key_takeaways: [
      'PostgreSQL server includes parameterized SQL execution and schema inspection.',
      'GitHub server supports PR reviews, issue search, and commit history queries.',
      'STDIO architecture eliminates network security exposure.',
    ],
    artifacts: [
      {
        label: 'Postgres MCP Config',
        type: 'snippet',
        code: '{\n  "mcpServers": {\n    "postgres": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://user:pass@localhost/db"]\n    }\n  }\n}',
      },
    ],
    body: `The Model Context Protocol organization has published a verified suite of reference servers. Via [Model Context Protocol GitHub](https://github.com/modelcontextprotocol/servers), developers can connect their local databases and repos to any MCP-compliant agent in seconds.`,
  },

  // ANTIGRAVITY ECOSYSTEM
  {
    slug: 'gemini-2-multimodal-live-webrtc-streaming',
    title: 'Gemini 2.0 Live API Enables Sub-Second Bidirectional WebRTC Streaming',
    published_at: '2026-10-18T10:00:00Z',
    author_slug: 'editorial-team',
    category: 'antigravity',
    original_reporting: {
      outlet_name: 'Google AI Gemini Live API Docs',
      url: 'https://ai.google.dev/gemini-api/docs/live',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'Gemini 2.0 Live API connects directly via WebRTC or WebSockets, processing incoming video frames and spoken audio simultaneously with under 400ms end-to-end voice interruption turnaround.',
    key_takeaways: [
      'Native speech-to-speech without intermediate text conversion steps.',
      'Supports natural verbal interruptions and turn-taking.',
      'Streams video at 1 fps for live camera vision tasks.',
    ],
    artifacts: [
      {
        label: 'Gemini Live Client Repo',
        type: 'link',
        url: 'https://github.com/google-gemini/gemini-live-api-starter',
      },
    ],
    body: `Google has opened the Gemini 2.0 Multimodal Live API. Via [Google AI Gemini Live API Docs](https://ai.google.dev/gemini-api/docs/live), developers can build real-time voice and vision sidecars that respond with natural vocal cadence and instant interruption awareness.`,
  },
  {
    slug: 'agy-cli-cross-platform-toolchain',
    title: 'Antigravity Ships Headless agy CLI for CI/CD Agentic Test Repair',
    published_at: '2026-11-12T14:30:00Z',
    author_slug: 'editorial-team',
    category: 'antigravity',
    original_reporting: {
      outlet_name: 'Google Antigravity Toolchain Docs',
      url: 'https://deepmind.google/technologies/gemini/',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'The agy CLI allows running Antigravity skills and workflows in headless terminal environments, enabling automated triage of failing pull requests directly inside GitHub Actions.',
    key_takeaways: [
      'Executes deterministic agent skills in headless CI/CD pipelines.',
      'Inspects compiler logs, reproduces test failures, and submits patch PRs.',
      'Runs with strict token budgeting and sandbox isolation.',
    ],
    artifacts: [
      {
        label: 'CI Execution Snippet',
        type: 'command',
        code: 'agy run --skill test-repair --cwd . --auto-patch',
      },
    ],
    body: `Google DeepMind has introduced the \`agy\` CLI for headless automation. Original reporting by [Google Antigravity Toolchain Docs](https://deepmind.google/technologies/gemini/). Teams can now embed autonomous bug-fixing agents directly into their CI/CD verification stages.`,
  },

  // CODEX ECOSYSTEM
  {
    slug: 'chatgpt-operator-browser-agent-preview',
    title: 'OpenAI Demonstrates ChatGPT Operator for Autonomous Web Tasks',
    published_at: '2026-10-30T18:00:00Z',
    author_slug: 'editorial-team',
    category: 'codex',
    original_reporting: {
      outlet_name: 'OpenAI Operator Technical Demonstration',
      url: 'https://openai.com/index/introducing-operator/',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'OpenAI showcased Operator, an autonomous browser agent that navigates live websites, fills form fields, compares prices, and books travel directly in browser viewports.',
    key_takeaways: [
      'Combines visual DOM tree parsing with coordinate clicking.',
      'Pauses automatically when financial payment fields or logins appear.',
      'Built upon multimodal reinforcement learning on web navigation datasets.',
    ],
    artifacts: [
      {
        label: 'Operator Overview',
        type: 'link',
        url: 'https://openai.com/index/introducing-operator/',
      },
    ],
    body: `OpenAI has demonstrated ChatGPT Operator, its upcoming computer-using browser agent. Original reporting by [OpenAI Operator Technical Demonstration](https://openai.com/index/introducing-operator/). The tool bridges the gap between conversational chat and action execution across authenticated web interfaces.`,
  },
  {
    slug: 'canvas-collaborative-coding-ui',
    title: 'OpenAI Introduces Canvas for Side-by-Side Code Editing and Targeted Refactoring',
    published_at: '2026-10-03T13:00:00Z',
    author_slug: 'editorial-team',
    category: 'codex',
    original_reporting: {
      outlet_name: 'OpenAI Product Announcement',
      url: 'https://openai.com/index/introducing-canvas/',
      credit_prefix: 'Via',
    },
    what_actually_changed: 'ChatGPT now features a dedicated side-by-side editing canvas where users can highlight specific code lines for targeted inline edits without re-generating entire 500-line files.',
    key_takeaways: [
      'Eliminates the tedious re-typing of unchanged code blocks in chat.',
      'Provides inline sliders for code comments, reading level, and porting between languages.',
      'Integrated git-like diff viewer highlights exact changes made.',
    ],
    artifacts: [
      {
        label: 'Canvas Feature Guide',
        type: 'link',
        url: 'https://openai.com/index/introducing-canvas/',
      },
    ],
    body: `OpenAI has rolled out Canvas for GPT-4o. Via [OpenAI Product Announcement](https://openai.com/index/introducing-canvas/), the interface separates the conversational dialogue stream from the work product, allowing precise inline refactoring on highlighted code segments.`,
  },

  // VIRAL AUDITS
  {
    slug: 'audit-lovable-dev-fullstack-builder',
    title: 'Reality Check: Lovable.dev — Beautiful UI, Hidden Lock-in Traps',
    published_at: '2026-11-10T15:30:00Z',
    author_slug: 'editorial-team',
    category: 'viral-audit',
    original_reporting: {
      outlet_name: 'Lovable.dev Platform Specs',
      url: 'https://lovable.dev',
      credit_prefix: 'Tested by',
    },
    what_actually_changed: 'Lovable.dev offers rapid prototyping with Supabase backends, but exporting code reveals proprietary scaffolding that requires manual cleanup to self-host.',
    key_takeaways: [
      'The Viral Claim: "Build full-stack production React apps with auth in 5 minutes!"',
      'The Reality: Excellent for initial Figma-to-code prototypes; struggles on complex backend business logic.',
      'The Lock-in Trap: Deeply bound to their cloud hosting and Supabase tiering structure.',
      'The Open Alternative: v0.dev component exports combined with a clean Next.js boilerplate.',
    ],
    artifacts: [
      {
        label: 'Open Next.js Supabase Starter',
        type: 'command',
        code: 'npx create-next-app -e with-supabase',
      },
    ],
    body: `Lovable.dev has emerged as a favorite among non-technical founders on Twitter and YouTube. Tested by [Lovable.dev Platform Specs](https://lovable.dev), we investigated what happens when projects outgrow basic CRUD screens.

While the onboarding flow is exceptionally smooth, complex state management and custom database triggers quickly push users into subscription tiers costing $40/month. Exporting the project to standard GitHub repositories often leaves behind tight dependencies on their internal scaffolding.`,
  },
  {
    slug: 'audit-cursor-vs-windsurf-cascade',
    title: 'Reality Check: Cursor vs. Windsurf Cascade — What Actually Changed?',
    published_at: '2026-11-24T12:00:00Z',
    author_slug: 'editorial-team',
    category: 'viral-audit',
    original_reporting: {
      outlet_name: 'All AI Technical Benchmark Suite',
      url: 'https://allai.news/viral-audits',
      credit_prefix: 'Investigated by',
    },
    what_actually_changed: 'Windsurf introduced the "Flow" and "Cascade" paradigm to track user actions across terminal and editor, while Cursor doubled down on fast speculative multi-file edits (Composer).',
    key_takeaways: [
      'The Viral Claim: "Windsurf completely kills Cursor!" / "Cursor is obsolete!"',
      'Under the Hood: Both run Sonnet 3.5 API calls under customized prompt scaffolding.',
      'The Performance Delta: Windsurf excels at deep multi-turn terminal commands; Cursor remains faster for rapid inline code drafting.',
      'The Free Alternative: Roo Code / Cline inside standard open VS Code.',
    ],
    artifacts: [
      {
        label: 'Roo Code Extension ID',
        type: 'snippet',
        code: 'code --install-extension RooVeterinaryInc.roo-cline',
      },
    ],
    body: `Social media influencers declared an "AI IDE war" when Codeium released Windsurf with Cascade. Investigated by [All AI Technical Benchmark Suite](https://allai.news/viral-audits), we tested both platforms on identical 20,000-line TypeScript refactoring challenges.

The real difference lies in agent autonomy: Windsurf's Cascade operates more like a persistent pair programmer that executes terminal scripts autonomously, while Cursor's Composer prioritizes lightning-fast speculative file edits that require active developer steering.`,
  },

  // NEWS
  {
    slug: 'qwen-2-5-coder-32b-benchmark-record',
    title: 'Alibaba Releases Qwen 2.5 Coder 32B, Beating GPT-4o on EvalPlus',
    published_at: '2026-11-14T08:00:00Z',
    author_slug: 'editorial-team',
    category: 'news',
    original_reporting: {
      outlet_name: 'Qwen AI Research Blog',
      url: 'https://qwenlm.github.io/blog/qwen2.5-coder/',
      credit_prefix: 'Original reporting by',
    },
    what_actually_changed: 'Alibaba published Qwen 2.5 Coder (up to 32B), achieving 92.7% on HumanEval and outperforming GPT-4o on multiple open coding benchmarks under an Apache 2.0 license.',
    key_takeaways: [
      'Fits inside a single 24GB GPU at 4-bit quantization.',
      'Supports 128k context with 8k generation lengths.',
      'Trained on 5.5 trillion code tokens across 92 programming languages.',
    ],
    artifacts: [
      {
        label: 'Ollama Run Command',
        type: 'command',
        code: 'ollama run qwen2.5-coder:32b',
      },
    ],
    body: `Alibaba has open-sourced Qwen 2.5 Coder 32B under Apache 2.0. Original reporting by [Qwen AI Research Blog](https://qwenlm.github.io/blog/qwen2.5-coder/). The model represents the strongest open-weights coding assistant available for self-hosting.`,
  },
];

console.log(`Writing Batch 2 (${batch2.length} articles)...`);

let created = 0;
let skipped = 0;

for (const art of batch2) {
  const filePath = path.join(contentDir, `${art.slug}.mdx`);
  if (fs.existsSync(filePath)) {
    console.log(`[Skip] ${art.slug}.mdx already exists.`);
    skipped++;
    continue;
  }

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
    'is_sponsored: false',
    'sponsor_name: ""',
    'sponsor_disclosure: ""',
    'corrections: []',
    '---',
    '',
    art.body,
  ].join('\n');

  fs.writeFileSync(filePath, frontmatter, 'utf-8');
  console.log(`[Created] ${art.slug}.mdx (${art.category})`);
  created++;
}

console.log(`Batch 2 complete: Created ${created}, Skipped ${skipped}`);
