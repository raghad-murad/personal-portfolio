import { BookOpen, Clapperboard, Languages, Palette, type LucideIcon } from 'lucide-react';

/** My story, in my own words. One string per paragraph. */
export const aboutStory: string[] = [
    "My interest in AI didn't start with passion. At university, I struggled to connect the theory with its practical applications. It was through additional courses and my graduation project, DermOra AI, that I began to see its possibilities. Today, it's one of the fields I'm most excited to explore.",
    'Software engineering taught me to think and analyze like an engineer. Projects, hackathons, and courses taught me what goes beyond code: how to share responsibilities, exchange ideas, disagree constructively, and solve problems together. Along the way, I also made new friends.',
    "I see my education as a foundation rather than a finish line. I'm continuing to build on what I've learned, gain new experiences, and explore opportunities that challenge me to grow.",
];

export interface Labeled {
    icon: LucideIcon;
    label: string;
}

export const interests: Labeled[] = [
    { icon: BookOpen, label: 'Books & Fiction' },
    { icon: Clapperboard, label: 'Movies & Series' },
    { icon: Palette, label: 'Design & Creativity' },
    { icon: Languages, label: 'Languages & Cultures' },
];
