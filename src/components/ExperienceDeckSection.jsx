import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const EXPERIENCE_CARDS = [
  {
    id: 'besant-intern',
    windowHeader: 'besant-tech · agile-sprints',
    pill: 'INTERNSHIP',
    eyebrow: 'ROLE · BENGALURU, INDIA',
    headline: 'Full Stack Developer Intern',
    description:
      'Developed and debugged CRUD REST APIs with Java and MySQL; delivered three web applications in Agile sprint cycles.',
    tags: ['Java', 'MySQL', 'REST APIs', 'Agile'],
    title: 'Full Stack Developer Intern',
    bottomTitle: 'Full Stack Developer Intern',
    subtitle: 'Besant Technologies, Bengaluru',
    status: 'FEB 2025 – JUL 2025',
    isEmeraldStatus: true,
  },
  {
    id: 'tvs-trainee',
    windowHeader: 'tvs-training · ml-pipelines',
    pill: 'TRAINEE',
    eyebrow: 'ROLE · CHENNAI, INDIA',
    headline: 'Machine Learning Trainee',
    description:
      'Applied supervised regression and classification algorithms using Python, NumPy, Pandas, and scikit-learn.',
    tags: ['Python', 'NumPy', 'Pandas', 'scikit-learn'],
    title: 'Machine Learning Trainee',
    bottomTitle: 'Machine Learning Trainee',
    subtitle: 'TVS Training & Services, Chennai',
    status: 'JUN 2024 – JUL 2024',
    isEmeraldStatus: false,
  },
];

export default function ExperienceDeckSection({ id = 'experience', withTopDivider = false }) {
  return (
    <PerspectiveGlassDeck
      id={id}
      variant="bezel"
      eyebrow="EXPERIENCE"
      heading="Engineering Roles & Internships."
      cards={EXPERIENCE_CARDS}
      withTopDivider={withTopDivider}
    />
  );
}
