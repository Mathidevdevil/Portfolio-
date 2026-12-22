import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const EDUCATION_CARDS = [
  {
    id: 'gce-erode',
    windowHeader: 'gce-erode · anna-university',
    pill: 'B.E. DEGREE',
    eyebrow: 'DEGREE · ANNA UNIVERSITY',
    headline: 'B.E. Electronics & Communication Engineering',
    description:
      'Government College of Engineering, Erode. Strong grounding in digital electronics, VLSI concepts, and C++/Python.',
    tags: ['CGPA: 7.56', 'May 2025', 'ECE'],
    title: 'B.E. Electronics & Comm.',
    bottomTitle: 'B.E. Electronics & Comm.',
    subtitle: 'GCE Erode · Anna University',
    status: 'MAY 2025 · CGPA 7.56',
    isEmeraldStatus: true,
  },
  {
    id: 'kavery-poly',
    windowHeader: 'kavery-poly · ece-diploma',
    pill: 'DIPLOMA',
    eyebrow: 'PROGRAM · 3-YEAR DIPLOMA',
    headline: 'Diploma in Electronics & Comm.',
    description:
      'The Kavery Polytechnic College, Salem. Graduated with Distinction building core analog and digital hardware foundations.',
    tags: ['Score: 87%', 'Distinction', 'Salem'],
    title: 'Diploma in ECE',
    bottomTitle: 'Diploma in ECE',
    subtitle: 'The Kavery Polytechnic, Salem',
    status: 'JUN 2018 – MAY 2021 · 87%',
    isEmeraldStatus: false,
  },
];

export default function EducationDeckSection({ id = 'education', withTopDivider = true }) {
  return (
    <PerspectiveGlassDeck
      id={id}
      variant="bezel"
      eyebrow="EDUCATION"
      heading="Academic Background."
      cards={EDUCATION_CARDS}
      withTopDivider={withTopDivider}
    />
  );
}
