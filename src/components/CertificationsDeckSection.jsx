import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const CERTIFICATION_CARDS = [
  {
    id: 'besant-cert',
    windowHeader: 'besant-tech · cert-verified',
    pill: 'FULL-STACK',
    rows: [
      {
        label: 'CREDENTIAL',
        value: 'Full Stack Software Development Certification',
        tone: 'amber',
      },
      {
        label: 'ISSUER',
        value: 'Besant Technologies · Bengaluru, India',
        tone: 'emerald',
      },
    ],
    techStack: ['Java', 'MySQL', 'REST API', 'Agile'],
    title: 'Full Stack Development',
    bottomTitle: 'Full Stack Development',
    subtitle: 'Besant Technologies, Bengaluru',
    status: 'VERIFIED · 2025',
    isEmeraldStatus: true,
  },
  {
    id: 'tvs-ml-cert',
    windowHeader: 'tvs-training · ml-cert',
    pill: 'AI / ML',
    rows: [
      {
        label: 'CREDENTIAL',
        value: 'Machine Learning & Predictive Modeling Certification',
        tone: 'amber',
      },
      {
        label: 'ISSUER',
        value: 'TVS Training and Services Ltd. · Chennai, India',
      },
    ],
    techStack: ['Python', 'NumPy', 'Pandas', 'scikit-learn'],
    title: 'Machine Learning & Python',
    bottomTitle: 'Machine Learning & Python',
    subtitle: 'TVS Training & Services, Chennai',
    status: 'VERIFIED · 2024',
    isEmeraldStatus: false,
  },
  {
    id: 'vlsi-eda-cert',
    windowHeader: 'vlsi-eda · rtl-to-gdsii',
    pill: 'VLSI / RTL',
    rows: [
      {
        label: 'CREDENTIAL',
        value: 'Digital VLSI Design, Verilog HDL & UVM Verification',
        tone: 'amber',
      },
      {
        label: 'FOCUS',
        value: 'RTL Synthesis, Static Timing Analysis & OpenLane Flows',
      },
    ],
    techStack: ['Verilog', 'SystemVerilog', 'UVM', 'Yosys'],
    title: 'VLSI & RTL Verification',
    bottomTitle: 'VLSI & RTL Verification',
    subtitle: 'Digital Design & Open-Source EDA',
    status: 'VERIFIED CREDENTIAL',
    isEmeraldStatus: false,
  },
  {
    id: 'systems-cpp-cert',
    windowHeader: 'systems-cpp · core-eng',
    pill: 'SYSTEMS',
    rows: [
      {
        label: 'CREDENTIAL',
        value: 'Modern C++ Data Structures, Graph Algorithms & Linux',
        tone: 'amber',
      },
      {
        label: 'FOCUS',
        value: 'Directed Graph STA Engines, Netlist Parsers & Shell Automation',
      },
    ],
    techStack: ['C++17', 'STL', 'Linux', 'Bash'],
    title: 'C++ & Linux Systems',
    bottomTitle: 'C++ & Linux Systems',
    subtitle: 'Core Software & EDA Tooling',
    status: 'VERIFIED CREDENTIAL',
    isEmeraldStatus: false,
  },
];

export default function CertificationsDeckSection({
  id = 'certifications-deck',
  withTopDivider = true,
}) {
  return (
    <PerspectiveGlassDeck
      id={id}
      eyebrow="CERTIFICATIONS"
      heading="Verified Credentials & Training."
      cards={CERTIFICATION_CARDS}
      withTopDivider={withTopDivider}
      cardSizeClass="min-[900px]:w-[330px] xl:w-[390px]"
      overlapClass="min-[900px]:-ml-[155px] xl:-ml-[135px]"
      cardHeightClass="min-h-[270px] xl:h-[270px]"
      boxedSpecs
    />
  );
}
