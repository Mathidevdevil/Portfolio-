import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Cpu,
  FileCode2,
  GitBranch,
  Github,
  Layers,
} from 'lucide-react';
import SiliconStack3D from './SiliconStack3D.jsx';

const MODULE_ICONS = {
  'rtl-gds-module': Cpu,
  'layout-module': Layers,
  'schematic-module': GitBranch,
  'spice-3d-module': Activity,
};

function StageGraphic({ stageId }) {
  switch (stageId) {
    case 'rtl-to-gds':
      return (
        <svg className="vlsi-stage-svg" viewBox="0 0 640 270" fill="none" aria-hidden="true">
          <defs>
            <pattern id="eda-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="640" height="270" rx="12" fill="url(#eda-grid)" />
          {/* Die Boundary */}
          <rect x="34" y="24" width="572" height="222" rx="10" stroke="#2997FF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Standard Cell Rows */}
          {[
            { x: 64, y: 52, w: 94, h: 48, label: 'INV_X1', color: '#2997FF' },
            { x: 186, y: 52, w: 122, h: 48, label: 'NAND2_X2', color: '#38BDF8' },
            { x: 336, y: 52, w: 112, h: 48, label: 'NOR2_X1', color: '#818CF8' },
            { x: 476, y: 52, w: 98, h: 48, label: 'DFF_X1', color: '#10B981' },
            { x: 64, y: 158, w: 132, h: 52, label: 'ALU_SUM[1:0]', color: '#38BDF8' },
            { x: 230, y: 158, w: 114, h: 52, label: 'MUX2_X1', color: '#2997FF' },
            { x: 376, y: 158, w: 198, h: 52, label: 'STD_CELL_ROW_02', color: '#818CF8' },
          ].map((cell) => (
            <g key={cell.label}>
              <rect
                x={cell.x}
                y={cell.y}
                width={cell.w}
                height={cell.h}
                rx="6"
                fill={cell.color}
                fillOpacity="0.14"
                stroke={cell.color}
                strokeWidth="1.5"
              />
              <text
                x={cell.x + cell.w / 2}
                y={cell.y + cell.h / 2 + 4}
                textAnchor="middle"
                fill="currentColor"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="600"
              >
                {cell.label}
              </text>
            </g>
          ))}
          {/* Metal 1 & Metal 2 Routing Channels */}
          <path d="M158 76H186M308 76H336M448 76H476" stroke="#F59E0B" strokeWidth="2" />
          <path d="M111 100V130H286V158" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M248 100V118H470V158" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
          <path d="M392 100V140H130V158" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
          {/* Routing Vias */}
          {[
            [111, 130], [286, 130], [248, 118], [470, 118], [392, 140], [130, 140],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#F59E0B" />
          ))}
        </svg>
      );

    case 'custom-layout':
      return (
        <svg className="vlsi-stage-svg" viewBox="0 0 640 270" fill="none" aria-hidden="true">
          <defs>
            <pattern id="layout-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="640" height="270" rx="12" fill="url(#layout-grid)" />
          {/* N-Well region */}
          <rect x="70" y="34" width="500" height="88" rx="6" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeDasharray="5 3" strokeWidth="1.5" />
          <text x="84" y="54" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="600">N-WELL (180nm)</text>
          {/* P+ Diffusion */}
          <rect x="130" y="64" width="380" height="38" rx="4" fill="#F59E0B" fillOpacity="0.22" stroke="#F59E0B" strokeWidth="1.5" />
          {/* N+ Diffusion in P-Well */}
          <rect x="70" y="148" width="500" height="88" rx="6" fill="#6366F1" fillOpacity="0.08" stroke="#6366F1" strokeDasharray="5 3" strokeWidth="1.5" />
          <text x="84" y="224" fill="#818CF8" fontSize="10" fontFamily="monospace" fontWeight="600">P-SUB / N+ DIFFUSION</text>
          <rect x="130" y="162" width="380" height="38" rx="4" fill="#22C55E" fillOpacity="0.20" stroke="#22C55E" strokeWidth="1.5" />
          {/* Polysilicon Gates */}
          <rect x="235" y="46" width="24" height="172" rx="3" fill="#EF4444" fillOpacity="0.32" stroke="#EF4444" strokeWidth="1.5" />
          <rect x="375" y="46" width="24" height="172" rx="3" fill="#EF4444" fillOpacity="0.32" stroke="#EF4444" strokeWidth="1.5" />
          <text x="247" y="39" textAnchor="middle" fill="#F87171" fontSize="10" fontFamily="monospace">POLY</text>
          {/* Metal 1 & Metal 2 Interconnects */}
          <rect x="96" y="75" width="448" height="16" rx="2" fill="#2997FF" fillOpacity="0.35" stroke="#2997FF" strokeWidth="1.2" />
          <rect x="304" y="75" width="22" height="114" rx="2" fill="#38BDF8" fillOpacity="0.4" stroke="#38BDF8" strokeWidth="1.5" />
          {/* Contacts / Vias */}
          {[168, 315, 464].map((x) => (
            <g key={x}>
              <rect x={x - 5} y="78" width="10" height="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.2" />
              <rect x={x - 5} y="176" width="10" height="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.2" />
            </g>
          ))}
          <text x="488" y="87" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="600">M1</text>
          <text x="332" y="138" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="600">M2 VIA</text>
        </svg>
      );

    case 'schematic':
      return (
        <svg className="vlsi-stage-svg" viewBox="0 0 640 270" fill="none" aria-hidden="true">
          {/* Power Rails */}
          <line x1="120" y1="36" x2="520" y2="36" stroke="#EF4444" strokeWidth="2.5" />
          <text x="92" y="40" fill="#EF4444" fontSize="11" fontFamily="monospace" fontWeight="600">VDD</text>
          <line x1="120" y1="234" x2="520" y2="234" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="92" y="238" fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="600">VSS</text>
          {/* PMOS Symbol */}
          <path d="M320 36V66H286V110H320V135" stroke="currentColor" strokeWidth="2" />
          <line x1="274" y1="70" x2="274" y2="106" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="266" cy="88" r="5" stroke="#F59E0B" strokeWidth="2" fill="none" />
          <text x="342" y="92" fill="#F59E0B" fontSize="11" fontFamily="monospace">PMOS W/L=2.4µ/0.18µ</text>
          {/* NMOS Symbol */}
          <path d="M320 135V160H286V204H320V234" stroke="currentColor" strokeWidth="2" />
          <line x1="274" y1="164" x2="274" y2="200" stroke="#2997FF" strokeWidth="2.5" />
          <text x="342" y="186" fill="#2997FF" fontSize="11" fontFamily="monospace">NMOS W/L=1.2µ/0.18µ</text>
          {/* Input Bus */}
          <path d="M160 135H228V88H261M228 135V182H274" stroke="#818CF8" strokeWidth="2" />
          <circle cx="152" cy="135" r="5" fill="#818CF8" />
          <text x="114" y="139" fill="#818CF8" fontSize="11" fontFamily="monospace" fontWeight="600">VIN</text>
          {/* Output Bus */}
          <line x1="320" y1="135" x2="500" y2="135" stroke="#10B981" strokeWidth="2.2" />
          <circle cx="320" cy="135" r="4.5" fill="#10B981" />
          <circle cx="504" cy="135" r="5" fill="#10B981" />
          <text x="518" y="139" fill="#10B981" fontSize="11" fontFamily="monospace" fontWeight="600">VOUT</text>
          {/* LVS/ERC Check Badges */}
          <rect x="442" y="54" width="134" height="24" rx="6" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1" />
          <text x="509" y="70" textAnchor="middle" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="600">LVS: NETLIST MATCH</text>
        </svg>
      );

    case 'spice':
      return (
        <svg className="vlsi-stage-svg" viewBox="0 0 640 270" fill="none" aria-hidden="true">
          {/* Scope Grid */}
          {[50, 95, 140, 185, 225].map((y) => (
            <line key={y} x1="48" y1={y} x2="596" y2={y} stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 4" />
          ))}
          {[140, 250, 360, 470, 580].map((x) => (
            <line key={x} x1={x} y1="36" x2={x} y2="234" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 4" />
          ))}
          {/* Vin Square-ish Transient */}
          <path d="M56 210 H165 L182 62 H370 L388 210 H584" stroke="#2997FF" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Vout Inverted Transient with RC Delay */}
          <path d="M56 62 H174 C194 62 198 210 228 210 H380 C402 210 406 62 436 62 H584" stroke="#10B981" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Measurement Cursors (Delta-x, Delta-y) */}
          <line x1="174" y1="34" x2="174" y2="236" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="5 3" />
          <line x1="204" y1="34" x2="204" y2="236" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="5 3" />
          <rect x="218" y="34" width="154" height="36" rx="6" fill="#0F172A" fillOpacity="0.78" stroke="#F59E0B" strokeWidth="1" />
          <text x="230" y="49" fill="#FBBF24" fontSize="10" fontFamily="monospace" fontWeight="600">Δx = 18.4 ps (tpd)</text>
          <text x="230" y="63" fill="#34D399" fontSize="10" fontFamily="monospace" fontWeight="600">Δy = 1.80 V (VDD)</text>
          <text x="64" y="48" fill="#2997FF" fontSize="10" fontFamily="monospace" fontWeight="600">V(in)</text>
          <text x="108" y="48" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="600">V(out)</text>
        </svg>
      );

    case '3d-stack':
    default:
      return (
        <svg className="vlsi-stage-svg" viewBox="0 0 640 270" fill="none" aria-hidden="true">
          {/* Isometric Silicon Stack Layers bottom-to-top */}
          {/* P-Substrate */}
          <polygon points="320,248 530,196 320,144 110,196" fill="#475569" fillOpacity="0.38" stroke="#94A3B8" strokeWidth="1.4" />
          {/* N-Well */}
          <polygon points="320,218 510,170 320,122 130,170" fill="#10B981" fillOpacity="0.28" stroke="#10B981" strokeWidth="1.4" />
          {/* Poly / Oxide */}
          <polygon points="320,184 480,144 320,104 160,144" fill="#EF4444" fillOpacity="0.32" stroke="#F87171" strokeWidth="1.4" />
          {/* Metal 1 */}
          <polygon points="320,146 470,108 320,70 170,108" fill="#2997FF" fillOpacity="0.36" stroke="#38BDF8" strokeWidth="1.5" />
          {/* Metal 2 / Passivation */}
          <polygon points="320,104 450,72 320,40 190,72" fill="#818CF8" fillOpacity="0.35" stroke="#A5B4FC" strokeWidth="1.5" />
          {/* Vertical Via Pillars */}
          <line x1="255" y1="88" x2="255" y2="152" stroke="#F59E0B" strokeWidth="3" />
          <line x1="385" y1="88" x2="385" y2="152" stroke="#F59E0B" strokeWidth="3" />
          {/* Layer Callouts */}
          {[
            { y: 66, label: 'METAL 2 / PASSIVATION', color: '#A5B4FC' },
            { y: 104, label: 'METAL 1 ROUTING', color: '#38BDF8' },
            { y: 142, label: 'POLY GATE + SiO2', color: '#F87171' },
            { y: 180, label: 'N-WELL / DIFFUSION', color: '#34D399' },
            { y: 218, label: 'P-SILICON SUBSTRATE', color: '#94A3B8' },
          ].map((layer) => (
            <g key={layer.label}>
              <line x1="485" y1={layer.y} x2="518" y2={layer.y} stroke={layer.color} strokeWidth="1.2" />
              <text x="524" y={layer.y + 3} fill={layer.color} fontSize="9.5" fontFamily="monospace" fontWeight="600">
                {layer.label}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}

export default function VlsiStudioShowcase({ project, onOpenDetails, prefersReducedMotion }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = project.flowStages[activeStageIndex];

  return (
    <motion.article
      className="vlsi-flagship-card"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`Flagship project: ${project.title}`}
    >
      {/* Top Status & Metadata Bar */}
      <div className="vlsi-flagship-topline">
        <div className="vlsi-badge-group">
          <span className="product-status-pill status-live">
            <span className="product-status-dot dot-live" aria-hidden="true" />
            {project.badge}
          </span>
          <span className="vlsi-role-pill">{project.role}</span>
        </div>

        {project.githubLink && (
          <a
            className="project-icon-link"
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub profile for ${project.shortTitle}`}
            title="View GitHub"
          >
            <Github size={17} aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Split Hero Header + Interactive 3D Chip Assembly */}
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.28fr)_minmax(280px,0.72fr)] lg:gap-8">
        <div className="min-w-0">
          <div className="vlsi-flagship-header">
            <h3 className="vlsi-flagship-title">{project.title}</h3>
            <p className="vlsi-flagship-tagline">{project.tagline}</p>

            <div className="vlsi-flagship-actions">
              <a
                className="hero-button hero-button-primary"
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Launch Live Studio
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button
                className="hero-button hero-button-secondary"
                type="button"
                onClick={() => onOpenDetails(project)}
              >
                <FileCode2 size={16} aria-hidden="true" />
                View Architecture Case Study
              </button>
            </div>
          </div>

          <p className="vlsi-flagship-overview">{project.description}</p>

          {/* Tech Stack Tags */}
          <div className="project-tags vlsi-flagship-tags" aria-label="Technologies used in VLSI Studio">
            {project.tech.map((item) => (
              <span className="project-tag" key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* Right Side: Custom Interactive 3D 180nm CMOS Silicon Stack */}
        <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center overflow-visible lg:max-w-none">
          <SiliconStack3D />
        </div>
      </div>

      {/* Interactive 5-Stage EDA Flow Gallery / Tab Switcher */}
      <div className="vlsi-flow-gallery">
        <div className="vlsi-flow-tabs" role="tablist" aria-label="VLSI Studio 5-stage EDA design flow">
          {project.flowStages.map((stage, index) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={index === activeStageIndex}
              className={`vlsi-flow-tab${index === activeStageIndex ? ' is-active' : ''}`}
              onClick={() => setActiveStageIndex(index)}
            >
              <span className="vlsi-flow-step">{stage.step}</span>
              <span>{stage.label}</span>
            </button>
          ))}
        </div>

        <div className="vlsi-viewport" role="tabpanel" aria-label={activeStage.heading}>
          <div className="vlsi-viewport-topbar">
            <div className="vlsi-viewport-meta">
              <Box size={14} aria-hidden="true" />
              <span>{activeStage.heading}</span>
            </div>
            <span className="vlsi-viewport-metric">{activeStage.metric}</span>
          </div>

          <div className="vlsi-viewport-canvas">
            <StageGraphic stageId={activeStage.id} />
          </div>

          <p className="vlsi-viewport-summary">{activeStage.summary}</p>
        </div>
      </div>

      {/* Core Engineering Modules Breakdown */}
      <div className="vlsi-modules-section">
        <h4 className="vlsi-modules-heading">Core Engineering Modules</h4>
        <div className="vlsi-modules-grid">
          {project.modules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] || Cpu;
            return (
              <div className="vlsi-module-card" key={mod.id}>
                <div className="vlsi-module-head">
                  <span className="vlsi-module-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h5>{mod.title}</h5>
                </div>
                <ul className="vlsi-module-points">
                  {mod.points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={14} className="vlsi-point-icon" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}
