import React from 'react';
import PerspectiveGlassDeck from './PerspectiveGlassDeck';

const CERTIFICATION_CARDS = [
  {
    id: 'besant-cert',
    windowHeader: 'besant-tech · cert-verified',
    pill: 'FULL-STACK',
    eyebrow: 'CREDENTIAL · BESANT TECHNOLOGIES',
    headline: 'Full Stack Software Development',
    description:
      'Completed full-stack software training covering Java, MySQL, REST APIs, and Agile sprints in Bengaluru.',
    tags: ['Java', 'MySQL', 'REST API', 'Agile'],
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
    eyebrow: 'CREDENTIAL · TVS TRAINING',
    headline: 'Machine Learning & Predictive Modeling',
    description:
      'Applied supervised regression and classification workflows at TVS Training and Services Ltd., Chennai.',
    tags: ['Python', 'NumPy', 'Pandas', 'scikit-learn'],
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
    eyebrow: 'SELF LEARNING · VLSI / EDA',
    headline: 'Digital VLSI Design, Verilog & UVM',
    description:
      'Hands-on focus across RTL synthesis, static timing analysis, UVM verification, and OpenLane flows.',
    tags: ['Verilog', 'SystemVerilog', 'UVM', 'Yosys'],
    title: 'VLSI ',
    bottomTitle: 'Digital Electroincs & VLSI Core logics',
    subtitle: 'Digital Design & Open-Source EDA',
    status: 'Self Learning',
    isEmeraldStatus: false,
  },
  {
    id: 'systems-cpp-cert',
    windowHeader: 'systems-cpp · core-eng',
    pill: 'SYSTEMS',
    eyebrow: 'SELF LEARNING · CORE SYSTEMS',
    headline: 'Modern C++ Graphs & Linux Systems',
    description:
      'Built directed-graph STA engines, event-driven netlist parsers, and shell automation tooling in C++17.',
    tags: ['C++17', 'STL', 'Linux', 'Bash'],
    title: 'C++ & Linux Systems',
    bottomTitle: 'C++ & Linux Systems',
    subtitle: 'Core Software & EDA Tooling',
    status: 'Self Learning',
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
      variant="bezel"
      eyebrow="CERTIFICATIONS"
      heading="Verified Credentials & Training."
      cards={CERTIFICATION_CARDS}
      withTopDivider={withTopDivider}
      cardSizeClass="min-[900px]:w-[330px] xl:w-[385px]"
      overlapClass="min-[900px]:-ml-[150px] xl:-ml-[130px]"
      cardHeightClass="min-[900px]:h-[280px] xl:h-[290px]"
    />
  );
}
