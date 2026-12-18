import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import useDarkMode from '../hooks/useDarkMode.js';

const CHIP_LAYERS = [
  { id: 'substrate', index: 0, label: 'Silicon Substrate' },
  { id: 'feol', index: 1, label: 'Transistor Matrix / FEOL' },
  { id: 'm1-m3', index: 2, label: 'Metal Interconnects M1–M3' },
  { id: 'm4-m5', index: 3, label: 'Global Routing M4–M5' },
  { id: 'passivation', index: 4, label: 'Passivation & Bumping (AI CHIP)' },
];

const CORNER_VIAS = [
  { id: 'tl', left: 14, top: 14, delay: 0 },
  { id: 'tr', left: 276, top: 14, delay: 0.7 },
  { id: 'bl', left: 14, top: 276, delay: 1.4 },
  { id: 'br', left: 276, top: 276, delay: 2.1 },
];

// 32 dense micro bond-pads per edge on Layer 1
const SUBSTRATE_PADS = Array.from({ length: 32 }, (_, i) => 22 + i * 7.9);

// 14 metallic 3D solder micro-bump spheres per edge on Layer 5
const TOP_BUMPS = Array.from({ length: 14 }, (_, i) => 28 + i * 18);

// Ambient rising sparks behind the chip stack
const BACKGROUND_SPARKS = [
  { left: '16%', top: '76%', size: 2.5, delay: 0, duration: 4.8 },
  { left: '28%', top: '82%', size: 2, delay: 1.1, duration: 5.4 },
  { left: '42%', top: '74%', size: 3, delay: 2.3, duration: 4.4 },
  { left: '58%', top: '85%', size: 2, delay: 0.6, duration: 5.8 },
  { left: '72%', top: '78%', size: 2.5, delay: 1.8, duration: 4.9 },
  { left: '84%', top: '70%', size: 2, delay: 2.9, duration: 5.2 },
  { left: '34%', top: '60%', size: 2, delay: 1.5, duration: 4.6 },
  { left: '66%', top: '62%', size: 2.5, delay: 0.4, duration: 5.1 },
];

function LayerArtwork({ id, isExploded, isSelected, prefersReducedMotion }) {
  const pulseActive = !prefersReducedMotion;
  const glowIntensity = isExploded || isSelected ? 1 : 0.72;

  if (id === 'substrate') {
    return (
      <svg viewBox="0 0 290 290" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="sub-scribe-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(245, 158, 11, 0.065)"
              strokeWidth="0.6"
            />
            <path
              d="M 0 0 L 24 24"
              fill="none"
              stroke="rgba(245, 158, 11, 0.045)"
              strokeWidth="0.5"
              strokeDasharray="2 3"
            />
          </pattern>
        </defs>
        <rect width="290" height="290" fill="url(#sub-scribe-grid)" />
        {/* Faint diagonal die-scribing wafer cross lines */}
        <line x1="20" y1="20" x2="270" y2="270" stroke="rgba(245, 158, 11, 0.09)" strokeWidth="0.7" />
        <line x1="270" y1="20" x2="20" y2="270" stroke="rgba(245, 158, 11, 0.09)" strokeWidth="0.7" />
        <rect
          x="22"
          y="22"
          width="246"
          height="246"
          rx="6"
          fill="none"
          stroke="#D99B38"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        {/* 32+ dense gold micro bond-pads per perimeter edge */}
        {SUBSTRATE_PADS.map((pos) => (
          <React.Fragment key={pos}>
            <rect x={pos - 2} y="7" width="4" height="8" rx="0.8" fill="#F59E0B" fillOpacity="0.82" />
            <rect x={pos - 2} y="275" width="4" height="8" rx="0.8" fill="#F59E0B" fillOpacity="0.82" />
            <rect x="7" y={pos - 2} width="8" height="4" rx="0.8" fill="#F59E0B" fillOpacity="0.82" />
            <rect x="275" y={pos - 2} width="8" height="4" rx="0.8" fill="#F59E0B" fillOpacity="0.82" />
          </React.Fragment>
        ))}
        {/* Corner alignment fiducials */}
        {CORNER_VIAS.map((v) => (
          <g key={v.id}>
            <circle cx={v.left} cy={v.top} r="4.5" fill="none" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="0.9" />
            <circle cx={v.left} cy={v.top} r="2.2" fill="#FBBF24" />
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'feol') {
    const hotspots = [
      [62, 66, 0],
      [212, 66, 0.7],
      [145, 145, 1.4],
      [74, 214, 0.9],
      [218, 214, 1.9],
    ];

    return (
      <svg viewBox="0 0 290 290" className="h-full w-full" aria-hidden="true">
        {/* Corner SRAM macro bank blocks */}
        {[
          [28, 28],
          [194, 28],
          [28, 194],
          [194, 194],
        ].map(([bx, by], bankIdx) => (
          <g key={bankIdx}>
            <rect
              x={bx}
              y={by}
              width="68"
              height="68"
              rx="3"
              fill="rgba(245, 158, 11, 0.14)"
              stroke="rgba(251, 191, 36, 0.48)"
              strokeWidth="0.9"
            />
            {Array.from({ length: 5 }, (_, r) =>
              Array.from({ length: 5 }, (_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={bx + 6 + c * 11.5}
                  y={by + 6 + r * 11.5}
                  width="8"
                  height="8"
                  rx="1"
                  fill={(r + c + bankIdx) % 2 === 0 ? 'rgba(251, 191, 36, 0.38)' : 'rgba(245, 158, 11, 0.18)'}
                />
              ))
            )}
          </g>
        ))}

        {/* Central high-density standard-cell transistor matrix */}
        <rect
          x="104"
          y="34"
          width="82"
          height="222"
          rx="3"
          fill="rgba(245, 158, 11, 0.08)"
          stroke="rgba(245, 158, 11, 0.28)"
          strokeWidth="0.8"
        />
        {Array.from({ length: 12 }, (_, rowIdx) => (
          <g key={rowIdx}>
            <line
              x1="108"
              y1={46 + rowIdx * 17}
              x2="182"
              y2={46 + rowIdx * 17}
              stroke="rgba(251, 191, 36, 0.3)"
              strokeWidth="0.7"
            />
            {Array.from({ length: 7 }, (_, colIdx) => (
              <rect
                key={colIdx}
                x={110 + colIdx * 10.5}
                y={40 + rowIdx * 17}
                width="7.5"
                height="11"
                rx="1"
                fill={(rowIdx * 3 + colIdx) % 4 === 0 ? 'rgba(253, 230, 138, 0.45)' : 'rgba(245, 158, 11, 0.2)'}
              />
            ))}
          </g>
        ))}

        {/* Side logic strip arrays */}
        {[106, 126, 146, 166].map((y, idx) => (
          <g key={y}>
            <rect x="28" y={y} width="66" height="12" rx="1.5" fill="rgba(245, 158, 11, 0.16)" stroke="rgba(245, 158, 11, 0.32)" strokeWidth="0.6" />
            <rect x="196" y={y} width="66" height="12" rx="1.5" fill="rgba(245, 158, 11, 0.16)" stroke="rgba(245, 158, 11, 0.32)" strokeWidth="0.6" />
            <rect x={34 + idx * 10} y={y + 3} width="26" height="6" rx="1" fill="rgba(251, 191, 36, 0.36)" />
            <rect x={202 + idx * 8} y={y + 3} width="26" height="6" rx="1" fill="rgba(251, 191, 36, 0.36)" />
          </g>
        ))}

        {/* Pulsing logic-gate hotspots */}
        {hotspots.map(([cx, cy, delay], idx) => (
          <motion.circle
            key={idx}
            cx={cx}
            cy={cy}
            r="5"
            fill="#FBBF24"
            animate={
              pulseActive
                ? { opacity: [0.22, 0.88, 0.22] }
                : { opacity: 0.65 }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay }}
          />
        ))}
      </svg>
    );
  }

  if (id === 'm1-m3') {
    const manhattanTraces = [
      'M 24 44 H 96 V 86 H 176 V 44 H 266',
      'M 24 52 H 88 V 94 H 184 V 52 H 266',
      'M 24 88 H 64 V 142 H 136 V 104 H 224 V 156 H 266',
      'M 24 134 H 52 V 196 H 118 V 162 H 206 V 214 H 266',
      'M 24 142 H 44 V 204 H 126 V 170 H 198 V 222 H 266',
      'M 24 186 H 82 V 248 H 194 V 198 H 266',
      'M 72 24 V 74 H 144 V 24',
      'M 154 24 V 126 H 244 V 266',
      'M 102 266 V 222 H 170 V 266',
    ];

    return (
      <svg viewBox="0 0 290 290" className="h-full w-full" aria-hidden="true">
        {/* Static muted gold Manhattan traces */}
        <g stroke="#B45309" strokeOpacity="0.65" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {manhattanTraces.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* Bright active overlay traces + traveling data sparks */}
        <g
          stroke="#F59E0B"
          strokeOpacity={glowIntensity}
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {manhattanTraces.slice(0, 6).map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#FDE68A"
              strokeWidth="1.8"
              strokeDasharray="24 160"
              style={
                pulseActive
                  ? {
                      animation: `chipTracePulse ${2.8 + (i % 3) * 0.6}s linear infinite`,
                      animationDelay: `${i * -0.45}s`,
                      filter: 'drop-shadow(0 0 4px #F59E0B)',
                    }
                  : undefined
              }
            />
          ))}
        </g>
        {/* Fine via dots */}
        {[
          [96, 44],
          [96, 86],
          [176, 86],
          [64, 142],
          [136, 142],
          [224, 104],
          [118, 196],
          [206, 162],
          [144, 74],
          [244, 126],
          [194, 248],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#FDE68A" stroke="#F59E0B" strokeWidth="0.9" />
        ))}
      </svg>
    );
  }

  if (id === 'm4-m5') {
    const globalPaths = [
      'M 145 24 V 266',
      'M 24 145 H 266',
      'M 68 68 H 222 V 222 H 68 Z',
      'M 68 106 H 222',
      'M 68 184 H 222',
      'M 106 68 V 222',
      'M 184 68 V 222',
    ];

    return (
      <svg viewBox="0 0 290 290" className="h-full w-full" aria-hidden="true">
        {/* Cross-hatch VDD / VSS global power rails */}
        {[34, 106, 184, 256].map((pos) => (
          <React.Fragment key={pos}>
            <line x1="18" y1={pos} x2="272" y2={pos} stroke="rgba(245, 158, 11, 0.42)" strokeWidth="2.6" />
            <line x1={pos} y1="18" x2={pos} y2="272" stroke="rgba(245, 158, 11, 0.36)" strokeWidth="2.2" />
          </React.Fragment>
        ))}

        {/* H-Tree clock distribution network */}
        <path
          d="M 145 34 V 256 M 72 106 H 218 M 72 68 V 144 M 218 68 V 144 M 72 184 H 218 M 72 156 V 222 M 218 156 V 222"
          fill="none"
          stroke="rgba(253, 230, 138, 0.6)"
          strokeWidth="1.7"
        />

        {/* Animated light pulses converging into center AI CHIP core */}
        {globalPaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="2.1"
            strokeDasharray="18 130"
            style={
              pulseActive
                ? {
                    animation: `chipTracePulse ${2.4 + (i % 2) * 0.55}s linear infinite`,
                    animationDelay: `${i * -0.4}s`,
                    filter: 'drop-shadow(0 0 5px #FBBF24)',
                  }
                : undefined
            }
          />
        ))}

        {/* Glowing node intersections */}
        {[34, 106, 184, 256].map((x) =>
          [34, 106, 184, 256].map((y) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="4.8" fill="rgba(245, 158, 11, 0.25)" />
              <circle cx={x} cy={y} r="2.6" fill="#FDE68A" />
            </g>
          ))
        )}
      </svg>
    );
  }

  // Layer 5: Top Passivation & Bumping ("AI CHIP")
  const radialFans = [
    'M 46 22 L 88 94',
    'M 96 22 L 116 94',
    'M 145 22 L 145 94',
    'M 194 22 L 174 94',
    'M 244 22 L 202 94',
    'M 46 268 L 88 196',
    'M 96 268 L 116 196',
    'M 145 268 L 145 196',
    'M 194 268 L 174 196',
    'M 244 268 L 202 196',
    'M 22 46 L 82 106',
    'M 22 96 L 82 126',
    'M 22 145 L 82 145',
    'M 22 194 L 82 164',
    'M 22 244 L 82 184',
    'M 268 46 L 208 106',
    'M 268 96 L 208 126',
    'M 268 145 L 208 145',
    'M 268 194 L 208 164',
    'M 268 244 L 208 184',
  ];

  return (
    <svg viewBox="0 0 290 290" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="top-bump-sphere" cx="32%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="45%" stopColor="#F5C26B" />
          <stop offset="85%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#451A03" />
        </radialGradient>
        <filter id="ai-vlsi-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#F59E0B" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* Beveled outer gold seal ring */}
      <rect
        x="26"
        y="26"
        width="238"
        height="238"
        rx="10"
        fill="none"
        stroke="rgba(245, 194, 107, 0.52)"
        strokeWidth="1.2"
      />

      {/* Fine radial copper/gold redistribution traces fanning inward toward AI CHIP core */}
      <g stroke="rgba(245, 158, 11, 0.34)" strokeWidth="0.95" fill="none">
        {radialFans.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {radialFans
        .filter((_, idx) => idx % 2 === 0)
        .map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.35"
            strokeDasharray="12 96"
            style={
              pulseActive
                ? {
                    animation: `chipTracePulse ${2.5 + (i % 3) * 0.4}s linear infinite`,
                    animationDelay: `${i * -0.35}s`,
                    filter: 'drop-shadow(0 0 3px #F59E0B)',
                  }
                : undefined
            }
          />
        ))}

      {/* Inner frosted core bezel frame */}
      <rect
        x="72"
        y="94"
        width="146"
        height="102"
        rx="8"
        fill="rgba(11, 11, 13, 0.56)"
        stroke={isExploded || isSelected ? '#F5C26B' : 'rgba(245, 194, 107, 0.58)'}
        strokeWidth="1.3"
      />
      <rect
        x="77"
        y="99"
        width="136"
        height="92"
        rx="5"
        fill="none"
        stroke="rgba(245, 158, 11, 0.22)"
        strokeWidth="0.7"
      />

      {/* 3D metallic gold solder micro-bump ball grid array on all 4 edges */}
      {TOP_BUMPS.map((pos) => (
        <React.Fragment key={pos}>
          <circle cx={pos} cy="14" r="4" fill="url(#top-bump-sphere)" />
          <circle cx={pos} cy="276" r="4" fill="url(#top-bump-sphere)" />
          <circle cx="14" cy={pos} r="4" fill="url(#top-bump-sphere)" />
          <circle cx="276" cy={pos} r="4" fill="url(#top-bump-sphere)" />
        </React.Fragment>
      ))}

      {/* Crisp centered gold laser-etched "AI CHIP" typography */}
      <text
        x="145"
        y="152"
        textAnchor="middle"
        fill="#F5C26B"
        fontSize="21"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="4"
        style={{ textShadow: '0 0 10px rgba(245, 158, 11, 0.65)' }}
      >
        AI CHIP
      </text>
    </svg>
  );
}

export default function HeroChipAssembly() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDark = useDarkMode();
  const [isAssemblyHovered, setIsAssemblyHovered] = useState(false);
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = (event) => setIsMobileViewport(event.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxRotateX = useSpring(rawParallaxX, { stiffness: 120, damping: 18 });
  const parallaxRotateY = useSpring(rawParallaxY, { stiffness: 120, damping: 18 });

  // Magnetic Hero mouse parallax (±6deg across the full Hero section)
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const heroSection = document.getElementById('home');
    if (!heroSection) return undefined;

    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawParallaxY.set(nx * 12); // ±6deg
      rawParallaxX.set(-ny * 12); // ±6deg
    };

    const handleMouseLeave = () => {
      rawParallaxX.set(0);
      rawParallaxY.set(0);
    };

    heroSection.addEventListener('mousemove', handleMouseMove, { passive: true });
    heroSection.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      heroSection.removeEventListener('mousemove', handleMouseMove);
      heroSection.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, rawParallaxX, rawParallaxY]);

  const isExploded = isAssemblyHovered || hoveredLayer !== null;
  const minGap = isMobileViewport ? 14 : 18;
  const maxGap = isMobileViewport ? 24 : 34;
  const explodedGap = isMobileViewport ? 34 : 48;
  const reducedGap = isMobileViewport ? 16 : 22;
  const spanCount = CHIP_LAYERS.length - 1;

  return (
    <div className="relative flex w-full items-center justify-center overflow-visible py-1 sm:py-3 md:py-4 select-none">
      {/* Inline SVG / Specular Keyframes */}
      <style>{`
        @keyframes chipTracePulse {
          0% { stroke-dashoffset: 320; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes chipSpecularSweep {
          0%, 58% { transform: translateX(-160%) rotate(28deg); opacity: 0; }
          72% { opacity: 0.75; }
          100% { transform: translateX(220%) rotate(28deg); opacity: 0; }
        }
      `}</style>

      {/* Ambient Obsidian & Warm Amber Glow Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500 md:h-[340px] md:w-[340px]"
        style={{
          background: isExploded
            ? 'radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(245, 158, 11, 0.06) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(245, 158, 11, 0.03) 55%, transparent 75%)',
        }}
      />

      {/* Rising Background Obsidian Dust / Grid Sparks */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {BACKGROUND_SPARKS.map((spark, idx) => (
            <motion.span
              key={idx}
              className="absolute rounded-full bg-[#F5C26B]"
              style={{
                left: spark.left,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                boxShadow: '0 0 8px #F59E0B',
              }}
              animate={{
                y: [0, -75],
                opacity: [0, 0.75, 0],
                scale: [0.8, 1.1, 0.6],
              }}
              transition={{
                duration: spark.duration,
                repeat: Infinity,
                ease: 'easeOut',
                delay: spark.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Clean Full-Width Centerpiece 3D Chip Stage */}
      <div
        onMouseEnter={() => setIsAssemblyHovered(true)}
        onMouseLeave={() => {
          setIsAssemblyHovered(false);
          setHoveredLayer(null);
        }}
        onClick={() => setIsAssemblyHovered((prev) => !prev)}
        role="img"
        aria-label="Interactive 5-layer 3D exploding silicon chip assembly etched AI CHIP"
        className="relative mx-auto flex h-[240px] w-full max-w-[320px] cursor-pointer touch-pan-y items-center justify-center overflow-visible md:h-[420px] md:max-w-[440px]"
        style={{ perspective: '1400px' }}
      >
        {/* Plain responsive scale wrapper so Framer Motion inline transforms never override mobile scale */}
        <div
          className="flex origin-center scale-[0.54] items-center justify-center sm:scale-[0.68] md:scale-100"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Hero Mouse Magnetic Parallax Wrapper (±6deg) */}
          <motion.div
            style={{
              rotateX: prefersReducedMotion ? 0 : parallaxRotateX,
              rotateY: prefersReducedMotion ? 0 : parallaxRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="flex items-center justify-center"
          >
            {/* Ambient Gentle Floating Breathing Wrapper */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
              className="flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
            {/* Isometric Plane (290x290 at rotateX(56deg) rotateZ(-45deg)) */}
            <div
              className="relative h-[290px] w-[290px]"
              style={{
                transformStyle: 'preserve-3d',
                transform: isMobileViewport
                  ? 'rotateX(56deg) rotateZ(-45deg) translateZ(-28px)'
                  : 'rotateX(56deg) rotateZ(-45deg) translateZ(-48px)',
              }}
            >
              {/* 4 Vertical Corner Gold Laser Via Beams + Upward White-Gold Pulses */}
              {CORNER_VIAS.map((via) => (
                <motion.div
                  key={via.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute overflow-hidden"
                  animate={
                    prefersReducedMotion
                      ? { height: reducedGap * spanCount }
                      : isExploded
                        ? { height: explodedGap * spanCount }
                        : { height: [minGap * spanCount, maxGap * spanCount, minGap * spanCount] }
                  }
                  transition={
                    isExploded
                      ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                      : { duration: 6, ease: 'easeInOut', repeat: Infinity }
                  }
                  style={{
                    left: `${via.left}px`,
                    top: `${via.top}px`,
                    width: '1.5px',
                    transformOrigin: 'top center',
                    transform: 'rotateX(90deg)',
                    background:
                      'linear-gradient(180deg, rgba(245, 158, 11, 0.25) 0%, rgba(245, 194, 107, 0.9) 55%, rgba(245, 158, 11, 0.25) 100%)',
                    boxShadow: isExploded
                      ? '0 0 12px rgba(245, 158, 11, 0.85)'
                      : '0 0 8px rgba(245, 158, 11, 0.5)',
                  }}
                >
                  {!prefersReducedMotion && (
                    <motion.span
                      className="block w-full rounded-full"
                      style={{
                        height: '22px',
                        background:
                          'linear-gradient(180deg, transparent 0%, #FFFBEB 45%, #F59E0B 80%, transparent 100%)',
                        boxShadow: '0 0 12px #FFFBEB',
                      }}
                      animate={{ y: [-24, explodedGap * spanCount + 4] }}
                      transition={{
                        duration: 2.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: via.delay,
                      }}
                    />
                  )}
                </motion.div>
              ))}

              {/* 5 Exploding Silicon Layers (Bottom 01 -> Top 05) */}
              {CHIP_LAYERS.map((layer, idx) => {
                const isSelected = hoveredLayer === idx;
                const isDimmed = hoveredLayer !== null && !isSelected;

                const plateBg =
                  layer.id === 'substrate'
                    ? '#0E0E11'
                    : layer.id === 'feol'
                      ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.16) 0%, rgba(18, 16, 12, 0.72) 100%)'
                      : layer.id === 'm1-m3'
                        ? 'linear-gradient(135deg, rgba(22, 23, 28, 0.88) 0%, rgba(12, 13, 17, 0.82) 100%)'
                        : layer.id === 'm4-m5'
                          ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.18) 0%, rgba(20, 17, 12, 0.68) 100%)'
                          : 'linear-gradient(135deg, rgba(32, 33, 40, 0.78) 0%, rgba(15, 16, 20, 0.74) 100%)';

                const borderColor = isSelected
                  ? '#F5C26B'
                  : isExploded
                    ? 'rgba(245, 158, 11, 0.72)'
                    : isDark
                      ? 'rgba(245, 158, 11, 0.42)'
                      : 'rgba(180, 83, 9, 0.48)';

                const substrateEdgeShadow =
                  '-1px 1px 0 #3D2E14, -2px 2px 0 #2E220E, -3px 3px 0 #1E170A, -4px 4px 0 #111114';

                const boxShadow = isSelected
                  ? `${idx === 0 ? `${substrateEdgeShadow}, ` : ''}0 0 36px rgba(245, 158, 11, 0.55), inset 0 0 24px rgba(245, 158, 11, 0.22)`
                  : isExploded
                    ? `${idx === 0 ? `${substrateEdgeShadow}, ` : ''}0 0 24px rgba(245, 158, 11, 0.26), inset 0 0 14px rgba(245, 158, 11, 0.12)`
                    : idx === 0
                      ? `${substrateEdgeShadow}, 0 22px 46px rgba(0, 0, 0, 0.78)`
                      : '0 10px 24px rgba(0, 0, 0, 0.48), inset 0 0 10px rgba(245, 158, 11, 0.08)';

                return (
                  <motion.div
                    key={layer.id}
                    onMouseEnter={() => setHoveredLayer(idx)}
                    onMouseLeave={() => setHoveredLayer(null)}
                    animate={
                      prefersReducedMotion
                        ? { z: idx * reducedGap, opacity: 1 }
                        : isExploded
                          ? {
                              z: idx * explodedGap,
                              scale: isSelected ? 1.03 : 1,
                              opacity: isDimmed ? 0.46 : 1,
                            }
                          : {
                              z: [idx * minGap, idx * maxGap, idx * minGap],
                              scale: 1,
                              opacity: 1,
                            }
                    }
                    transition={
                      isExploded
                        ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 6, ease: 'easeInOut', repeat: Infinity }
                    }
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '290px',
                      height: '290px',
                      borderRadius: '16px',
                      background: plateBg,
                      border: `1.5px solid ${borderColor}`,
                      boxShadow,
                      transformStyle: 'preserve-3d',
                    }}
                    className="overflow-hidden transition-colors duration-300"
                  >
                    <LayerArtwork
                      id={layer.id}
                      isExploded={isExploded}
                      isSelected={isSelected}
                      prefersReducedMotion={prefersReducedMotion}
                    />

                    {/* Ambient Specular Light Sweep on Top Passivation Layer (4.5s) */}
                    {idx === 4 && !prefersReducedMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-y-12 left-0 w-1/2"
                        style={{
                          background:
                            'linear-gradient(90deg, transparent 0%, rgba(255, 251, 235, 0.22) 50%, transparent 100%)',
                          animation: 'chipSpecularSweep 4.5s ease-in-out infinite',
                        }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>
    </div>
  );
}
