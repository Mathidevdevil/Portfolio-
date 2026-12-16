import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  GitBranch,
  Layers,
  Terminal,
  X,
} from 'lucide-react';

// Ordered 1-to-1 from top layer to bottom layer in the 3D isometric stack
const STACK_PROJECTS = [
  {
    id: 'vlsi-studio',
    layerNumber: '01',
    slot: 'top-left',
    tileLabel: 'VLSI STUDIO',
    categoryTag: 'EDA PLATFORM',
    title: 'VLSI Studio',
    description:
      'Browser-based RTL-to-GDSII platform with Yosys synthesis, P&R, DRC, and 3D silicon viewer.',
    statusPill: 'LIVE',
    isLive: true,
    icon: Layers,
    liveUrl: 'https://vlsi-studio-openlane-service.vercel.app',
    githubUrl: 'https://github.com/Mathidevdevil',
    architecture: [
      'Browser-compiled Yosys logic synthesis mapping Verilog RTL into 180nm CMOS standard cells (INV, NAND2, NOR2, DFF).',
      'Floorplanning, placement and routing with Half-Perimeter Wirelength (HPWL) tracking and automated Design Rule Checking (DRC).',
      'Synchronized transistor schematic capture, ERC/LVS checks, SPICE transient simulation, and interactive 3D silicon layer viewer in Node.js/Express + React.',
    ],
    techStack: ['Verilog HDL', 'OpenLane', 'Yosys', '180nm CMOS', 'SPICE', 'GDSII', 'Node.js / Express', 'React'],
  },
  {
    id: 'cpp-sta',
    layerNumber: '02',
    slot: 'top-right',
    tileLabel: 'STA ENGINE',
    categoryTag: 'STATIC TIMING',
    title: 'C++ STA Engine',
    description:
      'Directed-graph timing analyzer computing arrival times, slack, and critical paths.',
    statusPill: 'C++17 / STL',
    isLive: false,
    icon: Activity,
    githubUrl: 'https://github.com/Mathidevdevil',
    architecture: [
      'Represents combinational logic networks as Directed Acyclic Graphs (DAGs) using C++17 STL adjacency containers.',
      'Executes forward topological traversal for arrival times and backward pass for required times and setup/hold timing slack.',
      'Extracts and reports critical paths (e.g. FF1/Q -> NAND2_1 -> XOR2_3 -> FF2/D) and flags negative slack violations.',
    ],
    techStack: ['C++17', 'STL', 'Directed Acyclic Graphs', 'Topological Sort', 'Static Timing Analysis'],
  },
  {
    id: 'logic-sim',
    layerNumber: '03',
    slot: 'bottom-right',
    tileLabel: 'LOGIC SIM',
    categoryTag: 'NETLIST SIM',
    title: 'Logic Netlist Sim',
    description:
      'Event-driven gate-level simulator with propagation delays and netlist parser.',
    statusPill: 'C++17 / EDA',
    isLive: false,
    icon: Cpu,
    githubUrl: 'https://github.com/Mathidevdevil',
    architecture: [
      'Topological netlist connectivity extractor parsing structural gate-level descriptions into net-driven fanout structures.',
      'Event-driven simulation queue scheduling transitions across AND, OR, NOT, XOR, NAND, and NOR gate primitives.',
      'Models configurable gate propagation delays and outputs timestamped logic waveforms.',
    ],
    techStack: ['C++17', 'STL', 'Netlist Parsing', 'Event-Driven Simulation', 'Gate Delay Modeling'],
  },
  {
    id: 'uart-uvm',
    layerNumber: '04',
    slot: 'bottom-left',
    tileLabel: 'UART UVM',
    categoryTag: 'VERIFICATION',
    title: 'UART UVM Bench',
    description:
      'Modular SystemVerilog & UVM testbench with self-checking scoreboards and monitors.',
    statusPill: 'SYSTEMVERILOG / UVM',
    isLive: false,
    icon: Terminal,
    githubUrl: 'https://github.com/Mathidevdevil',
    architecture: [
      'Reusable UVM testbench architecture separating sequence items, sequencers, drivers, passive monitors, and agents.',
      'Self-checking scoreboard verifying TX/RX byte integrity, baud-rate framing, and parity bit correctness.',
      'Validated across Verilator, Icarus Verilog, and EDA Playground with constrained-random stimulus.',
    ],
    techStack: ['SystemVerilog', 'UVM', 'Verilator', 'Icarus Verilog', 'GTKWave', 'EDA Playground'],
  },
  {
    id: 'mimo-dl',
    layerNumber: '05',
    slot: 'bottom-center',
    tileLabel: 'MIMO DL',
    categoryTag: 'DEEP LEARNING',
    title: '1-Bit MIMO DL',
    description:
      'PyTorch neural precoding with ResNet blocks and lightweight attention for MIMO.',
    statusPill: 'PYTHON / PYTORCH',
    isLive: false,
    icon: GitBranch,
    githubUrl: 'https://github.com/Mathidevdevil/1-Bit-MIMO-Precoding-in-DACs-using-Deep-Learning',
    architecture: [
      'PyTorch deep neural precoding framework mitigating 1-bit DAC quantization distortion in massive MIMO downlinks.',
      'Combines ResNet residual blocks, depthwise convolutions, and lightweight attention mechanisms.',
      'Evaluated across 0–20 dB SNR sweeps using MSE, BER, and cosine similarity metrics.',
    ],
    techStack: ['Python', 'PyTorch', 'ResNet', 'Depthwise Conv', 'Attention', 'Massive MIMO', 'NumPy'],
  },
];

function buildRoundedOrthogonalPath(x1, y1, x2, y2, slot) {
  const r = 8;

  if (slot === 'bottom-center') {
    const midY = y1 - Math.max(22, (y1 - y2) * 0.5);
    const dx = x2 - x1;
    if (Math.abs(dx) < 4) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const sx = dx > 0 ? 1 : -1;
    const rr = Math.min(r, Math.abs(dx) / 2, Math.abs(y1 - midY), Math.abs(midY - y2));
    return [
      `M ${x1} ${y1}`,
      `L ${x1} ${midY + rr}`,
      `Q ${x1} ${midY} ${x1 + sx * rr} ${midY}`,
      `L ${x2 - sx * rr} ${midY}`,
      `Q ${x2} ${midY} ${x2} ${midY - rr}`,
      `L ${x2} ${y2}`,
    ].join(' ');
  }

  const midX = x1 + (x2 - x1) * 0.52;
  const dy = y2 - y1;
  if (Math.abs(dy) < 4) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  const sx = x2 > x1 ? 1 : -1;
  const sy = dy > 0 ? 1 : -1;
  const rr = Math.min(r, Math.abs(midX - x1), Math.abs(x2 - midX), Math.abs(dy) / 2);

  return [
    `M ${x1} ${y1}`,
    `L ${midX - sx * rr} ${y1}`,
    `Q ${midX} ${y1} ${midX} ${y1 + sy * rr}`,
    `L ${midX} ${y2 - sy * rr}`,
    `Q ${midX} ${y2} ${midX + sx * rr} ${y2}`,
    `L ${x2} ${y2}`,
  ].join(' ');
}

function ProjectCard({ project, isActive, onActivate, onOpenModal, cardRef, portRef }) {
  const Icon = project.icon;
  const isLeft = project.slot === 'top-left' || project.slot === 'bottom-left';
  const isRight = project.slot === 'top-right' || project.slot === 'bottom-right';
  const isBottom = project.slot === 'bottom-center';

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => onActivate(project.id)}
      onFocus={() => onActivate(project.id)}
      onClick={() => {
        onActivate(project.id);
        onOpenModal(project);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate(project.id);
          onOpenModal(project);
        }
      }}
      aria-label={`Inspect ${project.title} architecture`}
      className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-300 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#121216] ${
        isActive
          ? '-translate-y-1 border-[#F59E0B] shadow-[0_14px_34px_-10px_rgba(245,158,11,0.28),0_2px_8px_rgba(17,17,17,0.06)] dark:border-[#F59E0B] dark:shadow-[0_14px_36px_-10px_rgba(245,158,11,0.28),0_4px_18px_rgba(0,0,0,0.5)]'
          : 'border-[#E5E5E7] shadow-[0_1px_2px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:border-[#F59E0B]/70 dark:border-[#27272A] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35)] dark:hover:border-[#F59E0B]/75'
      }`}
    >
      {/* Terminal anchor port dot for desktop SVG PCB routing */}
      <span
        ref={portRef}
        aria-hidden="true"
        className={`pointer-events-none absolute hidden h-2.5 w-2.5 rounded-full border transition-colors duration-300 md:block ${
          isLeft ? '-right-[5px] top-1/2 -translate-y-1/2' : ''
        } ${isRight ? '-left-[5px] top-1/2 -translate-y-1/2' : ''} ${
          isBottom ? '-top-[5px] left-1/2 -translate-x-1/2' : ''
        } ${
          isActive
            ? 'border-[#F59E0B] bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.8)]'
            : 'border-[#D4D4D8] bg-[#FAF9F6] dark:border-[#3F3F46] dark:bg-[#0A0A0C]'
        }`}
      />

      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-300 ${
              isActive
                ? 'border-[#F59E0B]/50 bg-[#FEF3C7]/60 text-[#B45309] dark:border-[#F59E0B]/60 dark:bg-[#F59E0B]/15 dark:text-[#FBBF24]'
                : 'border-[#E5E5E7] bg-[#FAF9F6] text-[#111111] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>

          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#8E8E93]">
            {project.layerNumber}
          </span>
        </div>

        <div className="mt-4">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#8E8E93]">
            {project.categoryTag}
          </p>
          <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FAFAFA]">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[#666666] dark:text-[#8E8E93]">
            {project.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5E5E7] pt-3 dark:border-[#27272A]">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${
            project.isLive
              ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#059669] dark:border-[#10B981]/35 dark:bg-[#10B981]/15 dark:text-[#34D399]'
              : 'border-[#E5E5E7] bg-[#FAF9F6] text-[#666666] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]'
          }`}
        >
          {project.isLive && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
          )}
          {project.statusPill}
        </span>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#111111] transition-colors hover:text-[#B45309] dark:text-[#FAFAFA] dark:hover:text-[#FBBF24]"
          >
            <span>Open</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#666666] group-hover:text-[#111111] dark:text-[#8E8E93] dark:group-hover:text-[#FAFAFA]">
            Inspect ↗
          </span>
        )}
      </div>
    </article>
  );
}

export default function ProjectsEngineeringStack() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState('vlsi-studio');
  const [isUserHovering, setIsUserHovering] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const [traces, setTraces] = useState([]);

  const containerRef = useRef(null);
  const portRefs = useRef({});
  const tileAnchorRefs = useRef({});

  const activeIdx = Math.max(
    0,
    STACK_PROJECTS.findIndex((p) => p.id === activeId)
  );

  // Subtle idle cycling across the 5 layers until user hovers/interacts or opens modal
  useEffect(() => {
    if (prefersReducedMotion || isUserHovering || modalProject) return undefined;

    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = STACK_PROJECTS.findIndex((p) => p.id === prev);
        return STACK_PROJECTS[(idx + 1) % STACK_PROJECTS.length].id;
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isUserHovering, modalProject]);

  // Escape-key & body scroll lock for dark inspection modal
  useEffect(() => {
    if (!modalProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProject]);

  // Measure real card ports & 3D stack tile anchors to draw crisp orthogonal PCB traces
  const computeTraces = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    if (cRect.width < 768) {
      setTraces([]);
      return;
    }

    const nextTraces = [];
    for (const proj of STACK_PROJECTS) {
      const portEl = portRefs.current[proj.id];
      const tileEl = tileAnchorRefs.current[proj.id];
      if (!portEl || !tileEl) continue;

      const pRect = portEl.getBoundingClientRect();
      const tRect = tileEl.getBoundingClientRect();

      const x1 = pRect.left + pRect.width / 2 - cRect.left;
      const y1 = pRect.top + pRect.height / 2 - cRect.top;
      const x2 = tRect.left + tRect.width / 2 - cRect.left;
      const y2 = tRect.top + tRect.height / 2 - cRect.top;

      nextTraces.push({
        id: proj.id,
        x1,
        y1,
        x2,
        y2,
        d: buildRoundedOrthogonalPath(x1, y1, x2, y2, proj.slot),
      });
    }
    setTraces(nextTraces);
  }, []);

  useLayoutEffect(() => {
    computeTraces();
    const rafId = window.requestAnimationFrame(computeTraces);
    const settleTimer = window.setTimeout(computeTraces, 350);

    const observer = new ResizeObserver(computeTraces);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', computeTraces);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      observer.disconnect();
      window.removeEventListener('resize', computeTraces);
    };
  }, [activeId, computeTraces]);

  const byId = Object.fromEntries(STACK_PROJECTS.map((p) => [p.id, p]));

  return (
    <div
      className="my-12 rounded-[24px] border border-[#E5E5E7] bg-[#FAF9F6] p-5 text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.04),0_16px_40px_-16px_rgba(17,17,17,0.08)] transition-colors duration-300 dark:border-[#27272A] dark:bg-[#0A0A0C] dark:text-[#FAFAFA] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] sm:p-8 lg:p-10"
      onMouseLeave={() => setIsUserHovering(false)}
      aria-label="Projects and Engineering Stack 3D Silicon Hub"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E5E7] pb-5 dark:border-[#1E1E22]">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#666666] dark:text-[#8E8E93]">
            Interactive Silicon Architecture
          </p>
          <h3 className="mt-1.5 text-[22px] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#FAFAFA] sm:text-[26px]">
            Projects &amp; Engineering Stack
          </h3>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666666] dark:text-[#8E8E93]">
          Hover or click a card or die layer to inspect
        </span>
      </div>

      {/* Hub-and-Spoke Spatial Container */}
      <div ref={containerRef} className="relative">
        {/* Desktop Orthogonal PCB SVG Connector Layer */}
        {traces.length > 0 && (
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible md:block"
            aria-hidden="true"
          >
            <defs>
              <filter id="pcb-amber-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {traces.map((trace) => {
              const isTraceActive = trace.id === activeId;
              return (
                <g key={trace.id}>
                  {/* Base dashed PCB trace */}
                  <path
                    d={trace.d}
                    fill="none"
                    className="stroke-[#D4D4D8] transition-colors duration-300 dark:stroke-[#27272A]"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />

                  {/* Active glowing amber trace + pulse */}
                  {isTraceActive && (
                    <>
                      <path
                        d={trace.d}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                        strokeLinecap="round"
                        filter="url(#pcb-amber-glow)"
                      />
                      {!prefersReducedMotion && (
                        <circle r="3.5" fill="#F59E0B" filter="url(#pcb-amber-glow)">
                          <animateMotion dur="1.45s" repeatCount="indefinite" path={trace.d} />
                        </circle>
                      )}
                    </>
                  )}

                  {/* Terminal anchor dots */}
                  <circle
                    cx={trace.x2}
                    cy={trace.y2}
                    r={isTraceActive ? 3.5 : 2.5}
                    className={
                      isTraceActive
                        ? 'fill-[#F59E0B]'
                        : 'fill-[#D4D4D8] transition-colors duration-300 dark:fill-[#475569]'
                    }
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Responsive 3-Column Spatial Grid (Mobile: Hub at top, 5 cards below; Desktop: 3 cols + bottom center) */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          {/* Center Hub: Mobile first (order-1), Desktop center column (md:order-2 md:col-span-4) */}
          <div className="order-1 flex flex-col items-center justify-center py-4 md:order-2 md:col-span-4 md:py-0">
            <div className="text-center">
              <div className="text-[15px] font-bold tracking-[-0.02em] text-[#111111] dark:text-[#FAFAFA]">
                MATHI
              </div>
              <div className="mt-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#666666] dark:text-[#8E8E93]">
                5 PROJECTS
              </div>
            </div>

            {/* 3D Isometric Stacked-Chip Assembly */}
            <div
              className="relative mt-6 flex h-[280px] w-full max-w-[260px] items-center justify-center"
              style={{ perspective: '1200px' }}
              role="group"
              aria-label="3D Isometric Silicon Stack"
            >
              <div
                className="relative h-[138px] w-[138px]"
                style={{
                  transform: 'rotateX(55deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {STACK_PROJECTS.map((proj, idx) => {
                  const Icon = proj.icon;
                  const isTileActive = idx === activeIdx;
                  const isAboveActive = idx < activeIdx;

                  // Base Z spacing from bottom (idx=4 -> 0px) to top (idx=0 -> 88px)
                  const baseZ = (STACK_PROJECTS.length - 1 - idx) * 22;
                  const zOffset = isTileActive
                    ? baseZ + 20
                    : isAboveActive
                      ? baseZ + 44
                      : baseZ;
                  // (-36, +36) in rotated plane slides the active layer straight toward the viewer
                  const xShift = isTileActive ? -36 : 0;
                  const yShift = isTileActive ? 36 : 0;

                  const anchorSideClass =
                    proj.slot === 'top-left' || proj.slot === 'bottom-left'
                      ? 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2'
                      : proj.slot === 'top-right' || proj.slot === 'bottom-right'
                        ? 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2'
                        : 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2';

                  return (
                    <motion.button
                      key={proj.id}
                      type="button"
                      onMouseEnter={() => {
                        setIsUserHovering(true);
                        setActiveId(proj.id);
                      }}
                      onFocus={() => {
                        setIsUserHovering(true);
                        setActiveId(proj.id);
                      }}
                      onClick={() => {
                        setIsUserHovering(true);
                        setActiveId(proj.id);
                        setModalProject(proj);
                      }}
                      onAnimationComplete={computeTraces}
                      aria-label={`Select layer ${proj.layerNumber}: ${proj.title}`}
                      animate={{
                        x: xShift,
                        y: yShift,
                        z: zOffset,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 24,
                        duration: prefersReducedMotion ? 0 : undefined,
                      }}
                      style={{
                        transformStyle: 'preserve-3d',
                        zIndex: isTileActive ? 30 : 20 - idx,
                      }}
                      className={`absolute inset-0 flex cursor-pointer flex-col items-center justify-center rounded-xl border bg-[#141416] p-3 text-white focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#121216] ${
                        isTileActive
                          ? 'border-[#F59E0B] shadow-[0_0_26px_rgba(245,158,11,0.45),0_20px_32px_rgba(0,0,0,0.45)] dark:shadow-[0_0_32px_rgba(245,158,11,0.5),0_20px_36px_rgba(0,0,0,0.78)]'
                          : 'border-[#27272A] shadow-[0_10px_20px_rgba(0,0,0,0.28)] hover:border-[#F59E0B]/60 dark:border-[#27272A] dark:shadow-[0_10px_24px_rgba(0,0,0,0.65)] dark:hover:border-[#F59E0B]/70'
                      }`}
                    >
                      {/* Hidden/measured anchor point on the tile perimeter for PCB traces */}
                      <span
                        ref={(el) => {
                          tileAnchorRefs.current[proj.id] = el;
                        }}
                        aria-hidden="true"
                        className={`pointer-events-none absolute h-1 w-1 opacity-0 ${anchorSideClass}`}
                      />

                      {/* Inner silicon die border */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-1.5 rounded-lg border ${
                          isTileActive ? 'border-[#F59E0B]/30' : 'border-white/[0.06]'
                        }`}
                      />

                      <div
                        className={`flex flex-col items-center justify-center gap-1.5 transition-opacity duration-200 ${
                          isTileActive ? 'opacity-100' : 'opacity-45'
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 ${isTileActive ? 'text-[#F59E0B]' : 'text-white'}`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white">
                          {proj.tileLabel}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Left Column (2 stacked cards): Top-Left VLSI Studio, Bottom-Left UART UVM Bench */}
          <div className="order-2 flex flex-col gap-5 md:order-1 md:col-span-4">
            {[byId['vlsi-studio'], byId['uart-uvm']].map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                isActive={activeId === proj.id}
                onActivate={(id) => {
                  setIsUserHovering(true);
                  setActiveId(id);
                }}
                onOpenModal={setModalProject}
                portRef={(el) => {
                  portRefs.current[proj.id] = el;
                }}
              />
            ))}
          </div>

          {/* Right Column (2 stacked cards): Top-Right C++ STA Engine, Bottom-Right Logic Netlist Sim */}
          <div className="order-3 flex flex-col gap-5 md:order-3 md:col-span-4">
            {[byId['cpp-sta'], byId['logic-sim']].map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                isActive={activeId === proj.id}
                onActivate={(id) => {
                  setIsUserHovering(true);
                  setActiveId(id);
                }}
                onOpenModal={setModalProject}
                portRef={(el) => {
                  portRefs.current[proj.id] = el;
                }}
              />
            ))}
          </div>

          {/* Bottom Center Card: 1-Bit MIMO DL */}
          <div className="order-4 md:col-span-4 md:col-start-5 md:mt-2">
            <ProjectCard
              project={byId['mimo-dl']}
              isActive={activeId === 'mimo-dl'}
              onActivate={(id) => {
                setIsUserHovering(true);
                setActiveId(id);
              }}
              onOpenModal={setModalProject}
              portRef={(el) => {
                portRefs.current['mimo-dl'] = el;
              }}
            />
          </div>
        </div>
      </div>

      {/* Sleek Dark Inspection Modal (#0D0D0F) rendered via Portal so section containment never clips it */}
      {modalProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stack-modal-title"
            onClick={() => setModalProject(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1E1E22] bg-[#0D0D0F] p-6 text-[#F4F4F5] shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1E1E22] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F59E0B]">
                      LAYER {modalProject.layerNumber} · {modalProject.categoryTag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                        modalProject.isLive
                          ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                          : 'border-[#27272A] bg-[#141416] text-[#A1A1AA]'
                      }`}
                    >
                      {modalProject.isLive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                      )}
                      {modalProject.statusPill}
                    </span>
                  </div>
                  <h4
                    id="stack-modal-title"
                    className="mt-2 text-[24px] font-bold tracking-[-0.03em] text-white sm:text-[28px]"
                  >
                    {modalProject.title}
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#A1A1AA]">
                    {modalProject.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close inspection modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#141416] text-[#A1A1AA] transition-colors hover:border-[#F59E0B] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h5 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                    Architecture &amp; Implementation
                  </h5>
                  <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#D4D4D8]">
                    {modalProject.architecture.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                    Toolchain &amp; Stack
                  </h5>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {modalProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#1E1E22] bg-[#141416] px-2.5 py-1 font-mono text-[11px] text-[#E4E4E7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#1E1E22] pt-5">
                  {modalProject.liveUrl && (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-[13px] font-semibold text-[#111111] transition-colors hover:bg-[#FBBF24]"
                    >
                      <span>Launch Live Platform</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {modalProject.githubUrl && (
                    <a
                      href={modalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#141416] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:border-[#F59E0B]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
