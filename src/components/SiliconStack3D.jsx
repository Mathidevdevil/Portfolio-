import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STACK_LAYERS = [
  {
    id: 'substrate',
    label: 'P-SUB',
    fullLabel: 'P-Silicon Substrate',
    color: '#94A3B8',
    border: 'rgba(148, 163, 184, 0.5)',
    bg: 'linear-gradient(135deg, #1E242E 0%, #101318 100%)',
    restZ: 0,
    hoverZ: 0,
    size: 210,
  },
  {
    id: 'nwell',
    label: 'N-WELL',
    fullLabel: 'N-Well / Diffusion',
    color: '#10B981',
    border: 'rgba(16, 185, 129, 0.58)',
    bg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.22) 0%, rgba(16, 185, 129, 0.06) 100%)',
    restZ: 18,
    hoverZ: 44,
    size: 192,
  },
  {
    id: 'poly',
    label: 'POLY',
    fullLabel: 'Poly Gate + SiO₂',
    color: '#F59E0B',
    border: 'rgba(245, 158, 11, 0.65)',
    bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(180, 83, 9, 0.08) 100%)',
    restZ: 36,
    hoverZ: 88,
    size: 176,
  },
  {
    id: 'metal1',
    label: 'M1',
    fullLabel: 'Metal 1 Routing',
    color: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.72)',
    bg: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22) 0%, rgba(14, 165, 233, 0.06) 100%)',
    restZ: 54,
    hoverZ: 132,
    size: 168,
  },
  {
    id: 'metal2',
    label: 'M2',
    fullLabel: 'Metal 2 / Passivation',
    color: '#F3C46C',
    border: 'rgba(243, 196, 108, 0.85)',
    bg: 'linear-gradient(135deg, rgba(243, 196, 108, 0.2) 0%, rgba(217, 155, 56, 0.06) 100%)',
    restZ: 72,
    hoverZ: 176,
    size: 158,
  },
];

function LayerSvg({ id, color, animate }) {
  switch (id) {
    case 'substrate':
      return (
        <svg viewBox="0 0 210 210" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <pattern id="sil-sub-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M18 0H0V18" stroke={color} strokeOpacity="0.14" strokeWidth="0.7" />
            </pattern>
            <linearGradient id="sil-scan-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D99B38" stopOpacity="0" />
              <stop offset="50%" stopColor="#F3C46C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D99B38" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="210" height="210" rx="14" fill="url(#sil-sub-grid)" />
          <rect x="16" y="16" width="178" height="178" rx="8" stroke={color} strokeOpacity="0.28" strokeDasharray="4 4" />
          {/* Gentle lithography scan beam */}
          {animate && (
            <motion.rect
              x="16"
              width="178"
              height="26"
              rx="4"
              fill="url(#sil-scan-grad)"
              initial={{ y: 16, opacity: 0.2 }}
              animate={{ y: [16, 168, 16], opacity: [0.15, 0.55, 0.15] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          {/* Pulsing alignment corner marks */}
          {[
            'M28 42V28H42',
            'M182 42V28H168',
            'M28 168V182H42',
            'M182 168V182H168',
          ].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke="#D99B38"
              strokeWidth="1.6"
              animate={animate ? { strokeOpacity: [0.4, 1, 0.4] } : { strokeOpacity: 0.7 }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      );
    case 'nwell':
      return (
        <svg viewBox="0 0 192 192" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="20" y="24" width="152" height="58" rx="6" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
          <rect x="20" y="108" width="152" height="58" rx="6" fill="#6366F1" fillOpacity="0.18" stroke="#818CF8" strokeWidth="1.2" />
          <motion.rect
            x="38"
            y="38"
            width="116"
            height="28"
            rx="3"
            fill={color}
            animate={animate ? { fillOpacity: [0.2, 0.45, 0.2] } : { fillOpacity: 0.32 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="38"
            y="122"
            width="116"
            height="28"
            rx="3"
            fill="#818CF8"
            animate={animate ? { fillOpacity: [0.2, 0.45, 0.2] } : { fillOpacity: 0.32 }}
            transition={{ duration: 2.8, repeat: Infinity, delay: 0.9, ease: 'easeInOut' }}
          />
        </svg>
      );
    case 'poly':
      return (
        <svg viewBox="0 0 176 176" className="h-full w-full" fill="none" aria-hidden="true">
          {[36, 68, 100, 132].map((x, idx) => (
            <g key={x}>
              <motion.rect
                x={x}
                y="20"
                width="10"
                height="136"
                rx="2"
                fill={color}
                stroke="#FDE68A"
                strokeOpacity="0.7"
                strokeWidth="0.9"
                animate={animate ? { fillOpacity: [0.42, 0.85, 0.42] } : { fillOpacity: 0.58 }}
                transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.22, ease: 'easeInOut' }}
              />
              <motion.circle
                cx={x + 5}
                cy="28"
                r="2.4"
                fill="#FEF3C7"
                animate={animate ? { r: [1.8, 3.0, 1.8], opacity: [0.6, 1, 0.6] } : undefined}
                transition={{ duration: 2.0, repeat: Infinity, delay: idx * 0.2 }}
              />
              <motion.circle
                cx={x + 5}
                cy="148"
                r="2.4"
                fill="#FEF3C7"
                animate={animate ? { r: [1.8, 3.0, 1.8], opacity: [0.6, 1, 0.6] } : undefined}
                transition={{ duration: 2.0, repeat: Infinity, delay: idx * 0.2 + 0.5 }}
              />
            </g>
          ))}
          <motion.path
            d="M22 88H154"
            stroke="#FDE68A"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            animate={animate ? { strokeDashoffset: [0, -16] } : undefined}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );
    case 'metal1':
      return (
        <svg viewBox="0 0 168 168" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="18" y="24" width="132" height="10" rx="2" fill={color} fillOpacity="0.55" />
          <rect x="18" y="134" width="132" height="10" rx="2" fill={color} fillOpacity="0.55" />
          <path d="M36 34V74H84V134" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" />
          <path d="M132 34V96H104V134" stroke="#7DD3FC" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.65" />
          <path d="M62 56H118" stroke={color} strokeWidth="4" strokeLinecap="round" strokeOpacity="0.6" />
          {/* Animated traveling signal pulses */}
          {animate && (
            <>
              <motion.path
                d="M36 34V74H84V134"
                stroke="#E0F2FE"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="18 140"
                initial={{ strokeDashoffset: 158 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M132 34V96H104V134"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="14 130"
                initial={{ strokeDashoffset: 144 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2.6, repeat: Infinity, delay: 0.6, ease: 'linear' }}
              />
            </>
          )}
          {[
            [36, 29], [132, 29], [84, 139], [104, 139], [62, 56], [118, 56],
          ].map(([cx, cy], idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.2"
              fill="#F8FAFC"
              animate={animate ? { opacity: [0.55, 1, 0.55] } : undefined}
              transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.18 }}
            />
          ))}
        </svg>
      );
    case 'metal2':
    default:
      return (
        <svg viewBox="0 0 158 158" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="14" y="14" width="130" height="130" rx="8" stroke={color} strokeWidth="1.6" strokeOpacity="0.82" />
          <path d="M32 32H126M32 54H98M32 104H126M60 126H126" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeOpacity="0.55" />
          {animate && (
            <motion.path
              d="M32 32H126"
              stroke="#FEF3C7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="18 90"
              initial={{ strokeDashoffset: 108 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            />
          )}
          {animate && (
            <motion.path
              d="M126 126H60"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="14 70"
              initial={{ strokeDashoffset: 84 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 2.1, repeat: Infinity, delay: 0.7, ease: 'linear' }}
            />
          )}
          <motion.rect
            x="46"
            y="64"
            width="66"
            height="30"
            rx="5"
            fill="#0B0E14"
            fillOpacity="0.9"
            stroke={color}
            strokeWidth="1.3"
            animate={animate ? { strokeOpacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text
            x="79"
            y="83"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            180nm
          </text>
        </svg>
      );
  }
}

export default function SiliconStack3D() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [activeLayerId, setActiveLayerId] = useState(null);

  const isExpanded = hovered || activeLayerId !== null;
  const activeLayer = STACK_LAYERS.find((l) => l.id === activeLayerId);

  return (
    <div
      className="relative flex h-[290px] w-full select-none flex-col items-center justify-center sm:h-[320px] lg:h-[340px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveLayerId(null);
      }}
      aria-label="Interactive 3D 180nm CMOS silicon layer stack"
    >
      {/* Subtle breathing ambient glow behind the stack */}
      <motion.div
        className="pointer-events-none absolute h-52 w-52 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217,155,56,0.32) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)',
        }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.7 }
            : {
                opacity: isExpanded ? [0.85, 1, 0.85] : [0.5, 0.75, 0.5],
                scale: isExpanded ? [1.05, 1.15, 1.05] : [0.95, 1.03, 0.95],
              }
        }
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 3D Isometric Stack Stage with gentle idle levitation */}
      <motion.div
        className="relative flex h-[230px] w-[230px] items-center justify-center"
        style={{ perspective: '950px' }}
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="relative flex h-[210px] w-[210px] items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            rotateX: isExpanded ? 52 : 58,
            rotateZ: isExpanded ? -28 : -38,
            y: isExpanded ? 18 : 8,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 140, damping: 20 }
          }
        >
          {STACK_LAYERS.map((layer) => {
            const targetZ = isExpanded ? layer.hoverZ : layer.restZ;
            const offset = (210 - layer.size) / 2;
            const isHighlighted = activeLayerId === null || activeLayerId === layer.id;

            return (
              <motion.div
                key={layer.id}
                className="absolute rounded-[14px] backdrop-blur-[2px]"
                style={{
                  width: layer.size,
                  height: layer.size,
                  left: offset,
                  top: offset,
                  background: layer.bg,
                  border: `1.5px solid ${layer.border}`,
                  boxShadow:
                    activeLayerId === layer.id
                      ? `0 22px 40px rgba(0,0,0,0.55), 0 0 26px ${layer.border}`
                      : isExpanded
                        ? `0 18px 34px rgba(0,0,0,0.48), 0 0 18px ${layer.border}`
                        : '0 10px 22px rgba(0,0,0,0.45)',
                }}
                animate={{
                  translateZ: targetZ,
                  opacity: isHighlighted ? 1 : 0.25,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 150, damping: 22 }
                }
              >
                <LayerSvg id={layer.id} color={layer.color} animate={!prefersReducedMotion} />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Interactive Layer Chips — hover or click to isolate any silicon layer */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] tracking-[0.06em]">
        {STACK_LAYERS.map((layer) => {
          const selected = activeLayerId === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onMouseEnter={() => setActiveLayerId(layer.id)}
              onMouseLeave={() => setActiveLayerId(null)}
              onClick={() => setActiveLayerId((cur) => (cur === layer.id ? null : layer.id))}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 transition-all duration-200 ${
                selected
                  ? 'scale-105 bg-[#1C212B] text-white'
                  : 'border-[#27272A] bg-[#111318]/90 text-[#CBD5E1] hover:border-[#3F3F46]'
              }`}
              style={selected ? { borderColor: layer.color, boxShadow: `0 0 12px ${layer.border}` } : undefined}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: layer.color }} />
              {layer.label}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
        {activeLayer
          ? activeLayer.fullLabel
          : isExpanded
            ? 'Exploded 5-Layer CMOS Stack'
            : 'Hover stack or layer chips'}
      </p>
    </div>
  );
}
