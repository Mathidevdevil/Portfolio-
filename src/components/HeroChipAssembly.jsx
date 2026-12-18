import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const IC_LAYERS = [
  {
    id: 'substrate',
    size: 260,
    radius: 18,
    expandedZ: 0,
    compressedZ: 0,
    label: 'Package Substrate / PCB Base',
  },
  {
    id: 'interposer',
    size: 210,
    radius: 14,
    expandedZ: 46,
    compressedZ: 14,
    label: 'Silicon Interposer / Die Matrix',
  },
  {
    id: 'routing',
    size: 190,
    radius: 12,
    expandedZ: 88,
    compressedZ: 26,
    label: 'Metal Routing / Redistributed Die',
  },
  {
    id: 'ihs-lid',
    size: 170,
    radius: 14,
    expandedZ: 132,
    compressedZ: 38,
    label: 'Brushed Metal IHS Lid — AI + VLSI',
  },
];

const OUTER_BALLS = Array.from({ length: 13 }, (_, i) => 22 + i * 18);

function SubstrateArtwork({ isHovered }) {
  const traceOpacity = isHovered ? 0.92 : 0.65;

  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="pcb-solder-ball" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
      </defs>

      {/* Perimeter PCB trace bus routing inward toward central cavity */}
      <g
        stroke="#F59E0B"
        strokeOpacity={traceOpacity}
        strokeWidth="1.05"
        fill="none"
        className="transition-opacity duration-300"
      >
        {OUTER_BALLS.map((pos, idx) => (
          <React.Fragment key={pos}>
            {/* Top -> inward */}
            <path d={`M ${pos} 18 V 44 L ${pos + (idx < 6 ? 8 : -8)} 56 V 76`} />
            {/* Bottom -> inward */}
            <path d={`M ${pos} 242 V 216 L ${pos + (idx < 6 ? 8 : -8)} 204 V 184`} />
            {/* Left -> inward */}
            <path d={`M 18 ${pos} H 44 L 56 ${pos + (idx < 6 ? 8 : -8)} H 76`} />
            {/* Right -> inward */}
            <path d={`M 242 ${pos} H 216 L 204 ${pos + (idx < 6 ? 8 : -8)} H 184`} />
          </React.Fragment>
        ))}
      </g>

      {/* Golden-amber bond pads & solder ball array lining all 4 outer edges */}
      {OUTER_BALLS.map((pos) => (
        <React.Fragment key={pos}>
          <rect x={pos - 3.5} y="6" width="7" height="5" rx="1" fill="#D97706" fillOpacity="0.85" />
          <circle cx={pos} cy="16" r="3.4" fill="url(#pcb-solder-ball)" />

          <rect x={pos - 3.5} y="249" width="7" height="5" rx="1" fill="#D97706" fillOpacity="0.85" />
          <circle cx={pos} cy="244" r="3.4" fill="url(#pcb-solder-ball)" />

          <rect x="6" y={pos - 3.5} width="5" height="7" rx="1" fill="#D97706" fillOpacity="0.85" />
          <circle cx="16" cy={pos} r="3.4" fill="url(#pcb-solder-ball)" />

          <rect x="249" y={pos - 3.5} width="5" height="7" rx="1" fill="#D97706" fillOpacity="0.85" />
          <circle cx="244" cy={pos} r="3.4" fill="url(#pcb-solder-ball)" />
        </React.Fragment>
      ))}

      {/* Central die-mount cavity ring */}
      <rect
        x="72"
        y="72"
        width="116"
        height="116"
        rx="8"
        fill="#0B0B0E"
        stroke="#F59E0B"
        strokeOpacity={isHovered ? 0.78 : 0.42}
        strokeWidth="1.2"
      />
      <rect
        x="82"
        y="82"
        width="96"
        height="96"
        rx="4"
        fill="none"
        stroke="rgba(245, 158, 11, 0.2)"
        strokeDasharray="4 3"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function InterposerArtwork({ isHovered }) {
  const glow = isHovered ? 0.95 : 0.72;

  return (
    <svg viewBox="0 0 210 210" className="h-full w-full" aria-hidden="true">
      {/* Dense SRAM quadrant arrays in warm amber & teal-gold circuit lines */}
      {[
        [16, 16],
        [120, 16],
        [16, 120],
        [120, 120],
      ].map(([bx, by], qIdx) => (
        <g key={qIdx}>
          <rect
            x={bx}
            y={by}
            width="74"
            height="74"
            rx="4"
            fill="rgba(245, 158, 11, 0.08)"
            stroke={qIdx % 2 === 0 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(45, 212, 191, 0.48)'}
            strokeOpacity={glow}
            strokeWidth="1"
          />
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 6 }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={bx + 6 + c * 10.6}
                y={by + 6 + r * 10.6}
                width="7.8"
                height="7.8"
                rx="1"
                fill={
                  (r + c) % 3 === 0
                    ? 'rgba(251, 191, 36, 0.48)'
                    : (r + c) % 2 === 0
                      ? 'rgba(45, 212, 191, 0.34)'
                      : 'rgba(245, 158, 11, 0.2)'
                }
              />
            ))
          )}
        </g>
      ))}

      {/* Central cross micro-cell interconnect channels */}
      <g strokeWidth="1" fill="none" strokeOpacity={glow}>
        <path d="M 96 14 V 196 M 105 14 V 196 M 114 14 V 196" stroke="#F59E0B" />
        <path d="M 14 96 H 196 M 14 105 H 196 M 14 114 H 196" stroke="#2DD4BF" />
      </g>
      <circle cx="105" cy="105" r="7" fill="#0E0E12" stroke="#FBBF24" strokeWidth="1.3" />
      <circle cx="105" cy="105" r="2.8" fill="#5EEAD4" />
    </svg>
  );
}

function RoutingArtwork({ isHovered }) {
  const activeAlpha = isHovered ? 1 : 0.72;
  const traces = [
    'M 16 32 H 68 V 68 H 126 V 32 H 174',
    'M 16 40 H 60 V 76 H 134 V 40 H 174',
    'M 16 74 H 44 V 118 H 95 V 86 H 150 V 132 H 174',
    'M 16 112 H 36 V 156 H 88 V 126 H 142 V 162 H 174',
    'M 16 148 H 58 V 176 H 132 V 148 H 174',
    'M 48 16 V 54 H 95 V 16',
    'M 110 16 V 95 H 160 V 174',
    'M 72 174 V 138 H 118 V 174',
  ];

  const nodes = [
    [68, 32],
    [68, 68],
    [126, 68],
    [44, 118],
    [95, 118],
    [150, 86],
    [88, 156],
    [142, 126],
    [95, 54],
    [110, 95],
    [160, 132],
    [118, 138],
  ];

  return (
    <svg viewBox="0 0 190 190" className="h-full w-full" aria-hidden="true">
      <g
        stroke="#F59E0B"
        strokeOpacity={activeAlpha}
        strokeWidth={isHovered ? '1.65' : '1.35'}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      >
        {traces.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Secondary fine copper bus lines */}
      <g stroke="#FDE68A" strokeOpacity={isHovered ? 0.65 : 0.3} strokeWidth="0.8" fill="none">
        <path d="M 24 95 H 166 M 95 24 V 166" strokeDasharray="3 3" />
        <rect x="28" y="28" width="134" height="134" rx="6" />
      </g>

      {/* Fine circular vias & glowing node intersections */}
      {nodes.map(([cx, cy], idx) => (
        <g key={idx}>
          <circle
            cx={cx}
            cy={cy}
            r={isHovered ? '4.8' : '3.8'}
            fill="rgba(245, 158, 11, 0.28)"
          />
          <circle
            cx={cx}
            cy={cy}
            r="2.2"
            fill={isHovered ? '#FFFBEB' : '#FBBF24'}
            stroke="#F59E0B"
            strokeWidth="0.8"
          />
        </g>
      ))}
    </svg>
  );
}

function IhsLidArtwork({ isHovered }) {
  return (
    <svg viewBox="0 0 170 170" className="h-full w-full" aria-hidden="true">
      {/* Subtle brushed titanium horizontal grain */}
      <defs>
        <pattern id="brushed-titanium" width="170" height="4" patternUnits="userSpaceOnUse">
          <line x1="0" y1="1" x2="170" y2="1" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
          <line x1="0" y1="3" x2="170" y2="3" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="170" height="170" fill="url(#brushed-titanium)" />

      {/* Inner beveled gold chamfer frame */}
      <rect
        x="10"
        y="10"
        width="150"
        height="150"
        rx="10"
        fill="none"
        stroke="#F5C26B"
        strokeOpacity={isHovered ? 0.65 : 0.34}
        strokeWidth="1"
        className="transition-opacity duration-300"
      />
      {/* Corner alignment pin notches */}
      {[
        [18, 18],
        [152, 18],
        [18, 152],
        [152, 152],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="2.2"
          fill="#F5C26B"
          fillOpacity={isHovered ? 0.85 : 0.45}
        />
      ))}

      {/* Centered glowing amber-gold laser-etched "AI + VLSI" */}
      <text
        x="85"
        y="91"
        textAnchor="middle"
        fill="#F5C26B"
        fontSize="17"
        fontWeight="700"
        fontFamily="Inter, JetBrains Mono, sans-serif"
        letterSpacing="2.7"
        style={{
          textShadow: isHovered
            ? '0 0 14px rgba(245, 194, 107, 0.72), 0 1px 2px rgba(0,0,0,0.9)'
            : '0 0 8px rgba(245, 194, 107, 0.42), 0 1px 2px rgba(0,0,0,0.85)',
        }}
      >
        AI + VLSI
      </text>
    </svg>
  );
}

/**
 * 4-layer 3D isometric exploded IC microchip package (Substrate -> Interposer -> Routing -> Brushed Metal IHS Lid).
 */
export default function HeroChipAssembly() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex w-full items-center justify-center overflow-visible py-2 select-none">
      {/* Diagonal specular sweep keyframe */}
      <style>{`
        @keyframes ihsSpecularSweep {
          0%, 55% { transform: translateX(-160%) rotate(28deg); opacity: 0; }
          72% { opacity: 0.7; }
          100% { transform: translateX(230%) rotate(28deg); opacity: 0; }
        }
      `}</style>

      {/* Ambient Warm Amber Glow behind IC package */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-300 md:h-[320px] md:w-[320px]"
        style={{
          background: isHovered
            ? 'radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(245, 158, 11, 0.06) 58%, transparent 76%)'
            : 'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(245, 158, 11, 0.03) 58%, transparent 76%)',
        }}
      />

      {/* Responsive Centered IC Stage (no clipping on mobile/desktop) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsHovered((prev) => !prev)}
        role="img"
        aria-label="Interactive 4-layer 3D isometric exploded IC microchip package engraved AI + VLSI"
        className="relative mx-auto flex h-[280px] w-full max-w-[360px] cursor-pointer touch-pan-y items-center justify-center overflow-visible sm:h-[320px] md:h-[380px]"
        style={{ perspective: '1400px' }}
      >
        {/* Plain responsive scale wrapper so Framer Motion transforms never override Tailwind scale */}
        <div
          className="flex origin-center scale-[0.65] items-center justify-center sm:scale-[0.82] md:scale-100"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Isometric 260x260 Footprint Plane */}
          <div
            className="relative h-[260px] w-[260px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: 'rotateX(58deg) rotateZ(-45deg) translateZ(-26px)',
            }}
          >
            {IC_LAYERS.map((layer) => {
              const offset = (260 - layer.size) / 2;

              let layerBg;
              let layerBorder;
              let layerShadow;

              if (layer.id === 'substrate') {
                layerBg = '#141418';
                layerBorder = isHovered ? '1.5px solid #F59E0B' : '1.5px solid #2A2A32';
                layerShadow =
                  '-1px 1px 0 #26262C, -2px 2px 0 #202026, -3px 3px 0 #1B1B20, -4px 4px 0 #16161B, -5px 5px 0 #121216, -6px 6px 0 #0E0E12, -7px 7px 0 #0A0A0D, -8px 8px 0 #070709, -14px 22px 42px rgba(0, 0, 0, 0.88)';
              } else if (layer.id === 'interposer') {
                layerBg = 'linear-gradient(135deg, rgba(22, 24, 29, 0.94) 0%, rgba(12, 13, 17, 0.92) 100%)';
                layerBorder = isHovered ? '1.5px solid #F59E0B' : '1.5px solid rgba(245, 158, 11, 0.44)';
                layerShadow =
                  '-1px 1px 0 #22252C, -2px 2px 0 #1A1C22, -3px 3px 0 #121418, -4px 4px 0 #0B0C0F, 0 14px 28px rgba(0, 0, 0, 0.65)';
              } else if (layer.id === 'routing') {
                layerBg = 'linear-gradient(135deg, rgba(28, 25, 20, 0.80) 0%, rgba(13, 14, 18, 0.76) 100%)';
                layerBorder = isHovered ? '1.5px solid #FBBF24' : '1.5px solid rgba(245, 158, 11, 0.52)';
                layerShadow = isHovered
                  ? '-1px 1px 0 #2C251A, -2px 2px 0 #1E1912, -3px 3px 0 #120F0B, 0 0 26px rgba(245, 158, 11, 0.34)'
                  : '-1px 1px 0 #26221B, -2px 2px 0 #1B1813, -3px 3px 0 #11100D, 0 12px 24px rgba(0, 0, 0, 0.55)';
              } else {
                // Top Brushed Metal Heat Spreader / IHS Lid
                layerBg = 'linear-gradient(145deg, #2C2C30 0%, #18181B 48%, #3A3A40 100%)';
                layerBorder = isHovered ? '1.5px solid #F5C26B' : '1.5px solid #3F3F46';
                layerShadow = isHovered
                  ? '-1px 1px 0 #44444A, -2px 2px 0 #343439, -3px 3px 0 #26262B, -4px 4px 0 #1C1C20, -5px 5px 0 #131316, -6px 6px 0 #0B0B0D, 0 20px 38px rgba(0, 0, 0, 0.85), 0 0 28px rgba(245, 158, 11, 0.28)'
                  : '-1px 1px 0 #44444A, -2px 2px 0 #343439, -3px 3px 0 #26262B, -4px 4px 0 #1C1C20, -5px 5px 0 #131316, -6px 6px 0 #0B0B0D, 0 18px 34px rgba(0, 0, 0, 0.78)';
              }

              return (
                <motion.div
                  key={layer.id}
                  animate={
                    prefersReducedMotion
                      ? { z: layer.expandedZ }
                      : isHovered
                        ? { z: layer.expandedZ }
                        : { z: [layer.expandedZ, layer.compressedZ, layer.expandedZ] }
                  }
                  transition={
                    isHovered || prefersReducedMotion
                      ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                      : {
                          duration: 5,
                          ease: 'easeInOut',
                          repeat: Infinity,
                          times: [0, 0.5, 1],
                        }
                  }
                  style={{
                    position: 'absolute',
                    left: `${offset}px`,
                    top: `${offset}px`,
                    width: `${layer.size}px`,
                    height: `${layer.size}px`,
                    borderRadius: `${layer.radius}px`,
                    background: layerBg,
                    border: layerBorder,
                    boxShadow: layerShadow,
                    transformStyle: 'preserve-3d',
                  }}
                  className="overflow-hidden transition-[border-color,box-shadow] duration-300"
                >
                  {layer.id === 'substrate' && <SubstrateArtwork isHovered={isHovered} />}
                  {layer.id === 'interposer' && <InterposerArtwork isHovered={isHovered} />}
                  {layer.id === 'routing' && <RoutingArtwork isHovered={isHovered} />}
                  {layer.id === 'ihs-lid' && (
                    <>
                      <IhsLidArtwork isHovered={isHovered} />
                      {!prefersReducedMotion && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-y-10 left-0 w-1/2"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.18) 50%, transparent 100%)',
                            animation: 'ihsSpecularSweep 4s ease-in-out infinite',
                          }}
                        />
                      )}
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
