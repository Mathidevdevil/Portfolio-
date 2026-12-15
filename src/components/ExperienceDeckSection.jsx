import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const EXPERIENCE_CARDS = [
  {
    id: 'besant-intern',
    windowHeader: 'besant-tech · agile-sprints',
    pill: 'INTERNSHIP',
    rows: [
      { label: 'ROLE', value: 'Full Stack Developer Intern · Bengaluru, India' },
      {
        label: 'DELIVERABLES',
        value:
          'Developed & debugged CRUD REST APIs with Java and MySQL; shipped 3 web applications in Agile sprint cycles.',
      },
    ],
    techStack: ['Java', 'MySQL', 'REST API', 'Agile'],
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
    rows: [
      { label: 'ROLE', value: 'Machine Learning Trainee · Chennai, India' },
      {
        label: 'WORKFLOW',
        value:
          'Applied supervised regression and classification algorithms on structured engineering datasets.',
      },
    ],
    techStack: ['Python', 'NumPy', 'Pandas', 'scikit-learn'],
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
      eyebrow="04 · EXPERIENCE"
      heading="Industry & engineering roles."
      cards={EXPERIENCE_CARDS}
      withTopDivider={withTopDivider}
    />
  );
}
