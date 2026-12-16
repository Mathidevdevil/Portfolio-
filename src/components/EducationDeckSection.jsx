import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const EDUCATION_CARDS = [
  {
    id: 'gce-erode',
    windowHeader: 'gce-erode · anna-university',
    pill: 'B.E. DEGREE',
    rows: [
      { label: 'DEGREE', value: 'B.E. Electronics & Communication Engineering' },
      { label: 'INSTITUTION', value: 'Government College of Engineering, Erode (Anna University)' },
      { label: 'PERFORMANCE', value: 'CGPA: 7.56 · Graduated May 2025' },
    ],
    techStack: null,
    title: 'B.E. Electronics & Communication',
    bottomTitle: 'B.E. Electronics & Communication',
    subtitle: 'GCE Erode · Anna University',
    status: 'MAY 2025 · CGPA 7.56',
    isEmeraldStatus: false,
  },
  {
    id: 'kavery-poly',
    windowHeader: 'kavery-poly · ece-diploma',
    pill: 'DIPLOMA',
    rows: [
      { label: 'PROGRAM', value: '3-Year Diploma in Electronics & Communication Engineering' },
      { label: 'INSTITUTION', value: 'The Kavery Polytechnic College, Salem, India' },
      { label: 'PERFORMANCE', value: 'Aggregate Score: 87% · Digital & Analog Electronics' },
    ],
    techStack: null,
    title: 'Diploma in ECE (87%)',
    bottomTitle: 'Diploma in ECE (87%)',
    subtitle: 'The Kavery Polytechnic, Salem',
    status: 'JUN 2018 – MAY 2021',
    isEmeraldStatus: false,
  },
];

export default function EducationDeckSection({ id = 'education', withTopDivider = true }) {
  return (
    <PerspectiveGlassDeck
      id={id}
      eyebrow="05 · EDUCATION"
      heading="Academic qualifications."
      cards={EDUCATION_CARDS}
      withTopDivider={withTopDivider}
    />
  );
}
