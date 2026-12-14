import type { TimelineEntry } from '../types';
import { education } from './education';

// Newest first. Each entry may link to a certificate: put the Google Drive link in `url`
// (an empty url hides that link).
export const timeline: TimelineEntry[] = [
  {
    kind: 'work',
    title: 'Software Engineering Intern',
    organization: 'Foothill Technology Solutions',
    dates: 'Jun – Aug 2026',
    description: 'Backend engineering internship: TypeScript, Python, SQL, Docker and CI/CD.',
    points: [
      'Built a log ingestion service sustaining 19,000+ logs/sec (see Projects).',
      'Built an AI coding agent on the Gemini API, an RSS aggregator CLI and a Pokédex CLI.',
    ],
  },
  {
    kind: 'education',
    title: education.degree,
    organization: education.university,
    location: education.location,
    dates: education.graduated,
    description: `Graduation project: ${education.graduationProject}.`,
    points: [],
    certificates: [{ label: 'Degree certificate', url: education.certificateUrl }],
  },
  {
    kind: 'work',
    title: 'Frontend Development Intern',
    organization: 'Quizplus',
    dates: 'Jul – Sep 2025',
    description: 'Three frontend projects in three months.',
    points: [
      'Built WebChat, a real-time chat app with 150+ automated tests.',
      'Built a Vanilla JS single-page app and turned a Figma design into a responsive page.',
    ],
  },
  {
    kind: 'course',
    title: 'Palestine Launchpad with Google',
    organization: 'Udacity & SPARK',
    dates: '2024 – 2026',
    description: 'Four tracks, each with hands-on projects reviewed by Udacity.',
    points: [],
    certificates: [
      { label: 'AI Programming with Python & TensorFlow', note: '2024 – 2025', url: '' },
      { label: 'Data Analysis', note: 'Feb – Jul 2025', url: '' },
      { label: 'Full-Stack Development', note: '2026', url: '' },
      { label: 'Intro to Machine Learning with TensorFlow (Nanodegree)', note: '2026', url: '' },
    ],
  },
];
