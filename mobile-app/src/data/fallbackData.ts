import { ShortItem } from '../types';

export const FALLBACK_SHORTS: ShortItem[] = [
  {
    id: 'antigravity-2-agentic-ide-launch',
    slug: 'antigravity-2-agentic-ide-launch',
    title: 'Google DeepMind Unveils Antigravity 2.0 with Native Agentic Sidecars',
    published_at: '2026-11-28T14:00:00Z',
    category: 'antigravity',
    author_slug: 'editorial-team',
    what_actually_changed: 'Google DeepMind has introduced Antigravity 2.0, providing native autonomous agentic sidecars directly into the IDE with persistent task memory and multi-agent coordination.',
    key_takeaways: [
      'Built-in swarm coordination for multi-agent workflows without third-party frameworks.',
      'Sidecar processes retain execution traces and rollback points automatically.',
      'Supports asynchronous background subagents for long-running builds and evaluations.'
    ],
    artifacts: [
      { label: 'AGY CLI Toolchain', type: 'command', code: 'npm i -g @google-deepmind/antigravity-cli' }
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'DeepMind Research',
      url: 'https://deepmind.google/technologies/gemini/',
      credit_prefix: 'Tested by All AI via'
    },
    article_url: 'https://allai.news/news/antigravity-2-agentic-ide-launch'
  },
  {
    id: 'claude-code-cli-terminal-agent',
    slug: 'claude-code-cli-terminal-agent',
    title: 'Anthropic Launches Claude Code CLI for Terminal-Native Agentic Coding',
    published_at: '2026-11-27T17:00:00Z',
    category: 'claude',
    author_slug: 'editorial-team',
    what_actually_changed: 'Anthropic has introduced Claude Code, a terminal CLI agent that indexes local git repos, executes shell commands, edits non-adjacent files, and repairs test suites autonomously.',
    key_takeaways: [
      'Integrates directly with local git status, grep, and ripgrep for ultra-fast context retrieval.',
      'Granular permission gates require approval before executing destructive commands.',
      'Supports full project refactoring loops without leaving the terminal.'
    ],
    artifacts: [
      { label: 'Install Command', type: 'command', code: 'npm install -g @anthropic-ai/claude-code' }
    ],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'Anthropic Engineering Blog',
      url: 'https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview',
      credit_prefix: 'Original reporting by'
    },
    article_url: 'https://allai.news/news/claude-code-cli-terminal-agent'
  },
  {
    id: 'openai-o1-preview-reasoning-launch',
    slug: 'openai-o1-preview-reasoning-launch',
    title: 'OpenAI Releases o1 Reasoning Model with Test-Time Compute Scaling',
    published_at: '2026-11-26T18:00:00Z',
    category: 'codex',
    author_slug: 'editorial-team',
    what_actually_changed: 'OpenAI introduced o1, utilizing deliberate reinforcement learning and test-time reasoning tokens to solve complex multi-step math and coding problems before generating output.',
    key_takeaways: [
      'Spends hidden reasoning tokens refining steps before returning the final response.',
      'Achieves top-tier competitive programming scores and PhD-level physics benchmark accuracy.',
      'Developer API provides structured outputs and strict latency budgeting.'
    ],
    artifacts: [
      { label: 'API Model Identifier', type: 'snippet', code: 'model: "o1-preview"' }
    ],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'OpenAI Research',
      url: 'https://openai.com/index/introducing-openai-o1-preview/',
      credit_prefix: 'Verified by All AI via'
    },
    article_url: 'https://allai.news/news/openai-o1-preview-reasoning-launch'
  },
  {
    id: 'model-context-protocol-mcp-open-standard',
    slug: 'model-context-protocol-mcp-open-standard',
    title: 'Model Context Protocol (MCP) Emerges as Open Standard for Agent Tooling',
    published_at: '2026-11-25T12:00:00Z',
    category: 'skills',
    author_slug: 'editorial-team',
    what_actually_changed: 'The Model Context Protocol has been open-sourced, replacing custom LLM plugins with a unified JSON-RPC standard for local and remote server resources, prompts, and tools.',
    key_takeaways: [
      'Eliminates vendor lock-in for AI desktop clients and IDE agent tooling.',
      'Supports stdio and Server-Sent Events (SSE) transports out of the box.',
      'Supported natively by Claude Desktop, Antigravity, and Zed editor.'
    ],
    artifacts: [
      { label: 'MCP SDK Repo', type: 'link', url: 'https://github.com/modelcontextprotocol' }
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'MCP Open Source Initiative',
      url: 'https://modelcontextprotocol.io/',
      credit_prefix: 'Original analysis by'
    },
    article_url: 'https://allai.news/news/model-context-protocol-mcp-open-standard'
  },
  {
    id: 'audit-bolt-new-ai-web-builder',
    slug: 'audit-bolt-new-ai-web-builder',
    title: 'Audit: Bolt.new In-Browser WebContainer AI Stack Stress-Tested',
    published_at: '2026-11-24T16:00:00Z',
    category: 'viral-audit',
    author_slug: 'editorial-team',
    what_actually_changed: 'We evaluated StackBlitz Bolt.new to determine whether its Node WebContainer environment handles full-stack Vite and PostgreSQL apps without terminal crashes.',
    key_takeaways: [
      'Executes full Node runtime in browser WebAssembly without external server dependencies.',
      'Token consumption escalates quickly on heavy full-stack package installations.',
      'Excellent for quick prototypes; requires manual migration for complex monorepos.'
    ],
    artifacts: [
      { label: 'Open Alternative', type: 'repo', url: 'https://github.com/dyndns/webcontainer-core' }
    ],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'StackBlitz Engineering',
      url: 'https://bolt.new',
      credit_prefix: 'Independent Audit by'
    },
    article_url: 'https://allai.news/news/audit-bolt-new-ai-web-builder'
  },
  {
    id: 'reddit-hype-browser-use-web-automation',
    slug: 'reddit-hype-browser-use-web-automation',
    title: 'Reddit Hype Check: Browser-Use Autonomous Agent Reality vs Demos',
    published_at: '2026-11-23T11:00:00Z',
    category: 'reddit-hypes',
    author_slug: 'editorial-team',
    what_actually_changed: 'The viral r/LocalLLaMA and r/artificial project browser-use reached 20k GitHub stars. We tested its DOM tree parsing and CAPTCHA handling across live e-commerce sites.',
    key_takeaways: [
      'Extracts clean accessibility tree nodes instead of raw HTML for lower token consumption.',
      'Struggles with dynamic Shadow DOM and anti-bot Turnstile checkpoints.',
      'Viable for clean internal admin automation; unreliable for unconstrained web scraping.'
    ],
    artifacts: [
      { label: 'GitHub Repository', type: 'repo', url: 'https://github.com/browser-use/browser-use' }
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'r/LocalLLaMA Community Audit',
      url: 'https://reddit.com/r/LocalLLaMA',
      credit_prefix: 'Fact-checked by All AI via'
    },
    article_url: 'https://allai.news/news/reddit-hype-browser-use-web-automation'
  },
  {
    id: 'whisper-cpp-streaming-vad-latency',
    slug: 'whisper-cpp-streaming-vad-latency',
    title: 'Quiet Release: whisper.cpp Adds Sub-200ms Streaming Voice Activity Detection',
    published_at: '2026-11-22T09:00:00Z',
    category: 'quiet-releases',
    author_slug: 'editorial-team',
    what_actually_changed: 'Georgi Gerganov updated whisper.cpp with zero-copy ring buffering and real-time Silero VAD gating, cutting CPU transcription latency from 1.2s to under 180ms.',
    key_takeaways: [
      'Processes streaming microphone input on edge hardware without cloud latency.',
      'Zero external runtime dependencies; pure C/C++ compilation on Metal and CUDA.',
      'Enables fluid, conversational local voice interfaces on consumer laptops.'
    ],
    artifacts: [
      { label: 'whisper.cpp Repo', type: 'repo', url: 'https://github.com/ggerganov/whisper.cpp' }
    ],
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80',
    original_reporting: {
      outlet_name: 'GitHub Releases / ggerganov',
      url: 'https://github.com/ggerganov/whisper.cpp/releases',
      credit_prefix: 'Uncovered by'
    },
    article_url: 'https://allai.news/news/whisper-cpp-streaming-vad-latency'
  }
];
