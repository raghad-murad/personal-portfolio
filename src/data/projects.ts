import type { Collection, Project, SmallProject } from '../types';
import dermoraShot from '../assets/projects/dermora-results.webp';

// The first project is shown large. To add a screenshot to any project:
//   import shot from '../assets/projects/<name>.webp'  →  cover: { image: shot, imageAlt: '...' }
export const projects: Project[] = [
  {
    id: 'dermora-ai',
    title: 'DermOra AI',
    tagline: 'AI-powered skin lesion classification for clinics',
    context: 'Graduation project',
    period: '2025 – 2026',
    team: 'Team of 3',
    role: 'Built the whole web app (backend, frontend, Firebase, deployment), built the datasets, and trained the clinical model end to end.',
    description:
      'A full-stack web app that supports clinical decisions. A doctor uploads a skin image and gets a predicted diagnosis with confidence scores.',
    highlights: [
      'Collected, cleaned and split the images into separate clinical and dermoscopic datasets.',
      'Trained the clinical ResNet-101 (25 classes) to a macro F1 of 0.618, using median-frequency balancing and focal loss for imbalanced data. The dermoscopic pipeline (8 classes, ISIC 2019) reaches 0.662.',
      'FastAPI in Docker on Hugging Face Spaces, React + TypeScript on Netlify, Firebase Auth and patient history.',
    ],
    tech: ['PyTorch', 'FastAPI', 'Docker', 'React', 'TypeScript', 'Firebase'],
    github: 'https://github.com/raghad-murad/DermOra-AI',
    demo: 'https://dermora-ai.netlify.app/',
    cover: { image: dermoraShot, imageAlt: 'DermOra AI result screen: a dermoscopic image with its top three predicted diagnoses and confidence scores' },
  },
  {
    id: 'log-service',
    title: 'Log Ingestion & Query Service',
    tagline: 'A simplified Datadog / Loki',
    context: 'Foothill Technology Solutions internship',
    period: '2026',
    description: 'Ingests logs in bulk, makes them queryable and aggregatable, and enforces retention, with PostgreSQL as the single source of truth.',
    summary: 'Ingests logs in bulk and makes them queryable, with PostgreSQL as the single source of truth.',
    highlights: [
      '19,000–25,000 logs/sec sustained with 0 errors (target 15,000), on a 0.5 CPU / 256 MB container.',
      'Aggregation p95 under 800 ms over 1M+ rows while ingesting.',
      'Daily partitions: retention drops whole partitions and queries skip the rest (verified with EXPLAIN ANALYZE).',
    ],
    tech: ['TypeScript', 'PostgreSQL', 'Docker', 'Vitest'],
    github: 'https://github.com/raghad-murad/Log-Ingestion-and-Query-Service',
    cover: {
      lines: [
        '$ npx tsx scripts/loadgen/run.ts ingest',
        'workers  batch   logs/s    p95',
        '  8      1000    19,178    610 ms',
        ' 16      2000    21,220    1,977 ms',
        '✓ target 15,000 logs/s · 0 errors',
      ],
    },
  },
  {
    id: 'webchat',
    title: 'WebChat',
    tagline: 'Real-time 1:1 messaging with 150+ automated tests',
    context: 'Quizplus internship',
    period: '2025',
    description: 'A chat app built for reliability and secure data access.',
    highlights: [
      'Read receipts, presence, typing indicators, file attachments and email verification.',
      'Firestore Security Rules covered by their own test suite, plus unit and end-to-end tests.',
    ],
    tech: ['React', 'Firebase', 'Vitest', 'Playwright'],
    github: 'https://github.com/raghad-murad/React-Firebase-Chat',
    cover: {
      lines: [
        '$ npm test',
        '✓ unit tests',
        '✓ Firestore security-rules tests',
        '✓ end-to-end tests (Playwright)',
        '150+ tests passing',
      ],
    },
  },
  {
    id: 'ai-agent',
    title: 'AI Coding Agent',
    tagline: 'An LLM that explores, edits and runs code by itself',
    context: 'Personal project',
    period: '2026',
    description: 'Give it a coding task in plain English: it reads the code, makes changes and runs them to check its own work.',
    summary: 'Give it a coding task in plain English and it reads, edits and runs the code to check its own work.',
    highlights: [
      'LLM + tools + feedback loop with four tools: list files, read, write, run Python (30 s timeout, at most 20 steps).',
      'Sandboxed by design: the working directory is injected by the agent code, so the model cannot escape it with ../ paths.',
    ],
    tech: ['Python', 'Gemini API'],
    github: 'https://github.com/raghad-murad/ai-agent-python',
    cover: {
      lines: [
        '$ uv run main.py "Fix the bug: 3 + 7 * 2 shouldn\'t be 20"',
        ' - Calling function: get_file_content',
        ' - Calling function: write_file',
        ' - Calling function: run_python_file',
        '✓ "3 + 7 * 2" now evaluates to 17',
      ],
    },
  },
  {
    id: 'bird',
    title: 'BIRD Verification',
    tagline: 'A UVM environment that found 3 real design bugs',
    context: 'Chip Design Verification course',
    period: '2026',
    team: 'Team of 4',
    role: 'Wrote the test plan, set up the repo and environment structure, and wrote most of the verification code.',
    description: 'A complete verification environment for BIRD, a packet router that forwards local packets and reassembles remote fragments with a new CRC16.',
    summary: 'A complete UVM environment for BIRD, a packet router that reassembles fragmented packets.',
    highlights: [
      '49-test regression: 100% functional coverage, 87.32% code coverage (100% FSM).',
      'All 17 failing tests traced to 3 design bugs: a field swap in reassembly, a blocking/non-blocking mix and a non-synchronous counter reset.',
    ],
    tech: ['SystemVerilog', 'UVM'],
    github: 'https://github.com/raghad-murad/BIRD-Verification',
    cover: {
      lines: [
        'functional coverage   100%  (7/7 covergroups)',
        'code coverage         87.32%   FSM 100%',
        'BUG-01  SEQ_NUM / FRAG_NUM swapped',
        'BUG-02  blocking / non-blocking mix',
        'BUG-03  async reset of drop_cnt',
      ],
    },
  },
];

export const moreProjects: SmallProject[] = [
  { title: 'gator', text: 'RSS feed aggregator CLI', tech: 'TypeScript · PostgreSQL · Drizzle', github: 'https://github.com/raghad-murad/gator' },
  { title: 'Image Processing API', text: 'Resizes images with caching and unit tests', tech: 'TypeScript · Sharp', github: 'https://github.com/raghad-murad/image-processing-api' },
  { title: 'Pokédex CLI', text: 'REPL with an in-memory caching layer', tech: 'TypeScript · Node.js', github: 'https://github.com/raghad-murad/pokedex-cli' },
  { title: 'Vanilla JS SPA', text: 'Client-side routing and form validation', tech: 'JavaScript', github: 'https://github.com/raghad-murad/Vanilla-JS-Task-Application-Form-Enhancements' },
];

export const collections: Collection[] = [
  { title: 'Computer Vision', text: 'Noise filters, Arabic handwriting with CNNs', github: 'https://github.com/stars/raghad-murad/lists/computer-vision' },
  { title: 'Machine Learning', text: 'Regression and classification on real datasets', github: 'https://github.com/stars/raghad-murad/lists/machine-learning' },
  { title: 'Data Analysis', text: 'Cleaning, wrangling and exploring data', github: 'https://github.com/stars/raghad-murad/lists/udacity-projects' },
  { title: 'Data Structures', text: 'Graphs, trees and stacks in C', github: 'https://github.com/stars/raghad-murad/lists/data-structurs' },
];
