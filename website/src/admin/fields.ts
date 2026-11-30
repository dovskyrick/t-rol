export type Field = {
  key: string;
  label: string;
  kind: 'text' | 'textarea' | 'lines' | 'check' | 'select' | 'image';
  options?: string[];
  hint?: string;
};

export const FIELDS = {
  home: [
    { key: 'headline', label: 'Headline', kind: 'text' },
    { key: 'intro', label: 'Intro', kind: 'textarea' },
    { key: 'capabilities', label: 'Capabilities strip', kind: 'lines', hint: 'One per line.' },
    { key: 'approach', label: 'How we work', kind: 'lines', hint: 'One step per line: Title | text' },
  ],
  about: [
    { key: 'body', label: 'About text', kind: 'textarea', hint: 'Blank line = new paragraph.' },
    { key: 'founderName', label: 'Founder name', kind: 'text', hint: 'Also named as the operator in the privacy notice.' },
    { key: 'founderRole', label: 'Founder role', kind: 'text' },
    { key: 'location', label: 'Location', kind: 'text' },
    { key: 'email', label: 'Contact email', kind: 'text', hint: 'Shown as copyable text on Contact and Privacy.' },
    { key: 'linkedin', label: 'LinkedIn URL', kind: 'text' },
    { key: 'legalNote', label: 'Status note', kind: 'textarea', hint: 'Shown in the footer and on About.' },
  ],
  solutions: [
    { key: 'title', label: 'Title', kind: 'text' },
    { key: 'summary', label: 'Summary', kind: 'textarea' },
    { key: 'points', label: 'Points', kind: 'lines', hint: 'One per line.' },
  ],
  projects: [
    { key: 'name', label: 'Name', kind: 'text' },
    { key: 'tagline', label: 'Tagline', kind: 'text' },
    { key: 'status', label: 'Status label', kind: 'text' },
    { key: 'body', label: 'Description', kind: 'textarea', hint: 'Blank line = new paragraph.' },
    { key: 'imageUrl', label: 'Image', kind: 'image' },
    { key: 'published', label: 'Published', kind: 'check' },
  ],
  roadmap: [
    { key: 'heading', label: 'Heading', kind: 'text' },
    { key: 'status', label: 'Status', kind: 'select', options: ['', 'done', 'in progress', 'planned', 'long term'] },
    { key: 'text', label: 'Text', kind: 'textarea' },
  ],
} satisfies Record<string, Field[]>;
