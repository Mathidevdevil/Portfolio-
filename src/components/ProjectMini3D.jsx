import React from 'react';
import { motion } from 'framer-motion';

function getVariant(title = '') {
  const low = title.toLowerCase();
  if (low.includes('student management')) return 'db-records';
  if (low.includes('shopping')) return 'commerce';
  if (low.includes('performance') || low.includes('prediction')) return 'ml-bars';
  if (low.includes('mimo')) return 'mimo-array';
  if (low.includes('smart lock') || low.includes('lock')) return 'iot-lock';
  return 'default-chip';
}

function MiniScene({ variant, animate }) {
  switch (variant) {
    case 'db-records':
      // 3-layer isometric student database / record card stack
      return (
        <motion.div
          className="relative h-16 w-16"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg) rotateZ(-36deg)' }}
          animate={animate ? { y: [0, -4, 0] } : undefined}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {[
            { z: 0, bg: 'rgba(30, 58, 138, 0.45)', border: 'rgba(59, 130, 246, 0.65)' },
            { z: 14, bg: 'rgba(14, 116, 144, 0.35)', border: 'rgba(56, 189, 248, 0.72)' },
            { z: 28, bg: 'rgba(217, 155, 56, 0.25)', border: 'rgba(243, 196, 108, 0.9)' },
          ].map((layer, idx) => (
            <motion.div
              key={idx}
              className="absolute inset-0 rounded-[10px] border backdrop-blur-[1px]"
              style={{
                background: layer.bg,
                borderColor: layer.border,
                transform: `translateZ(${layer.z}px)`,
                boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
              }}
              animate={animate ? { opacity: [0.75, 1, 0.75] } : undefined}
              transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.35 }}
            >
              {idx === 2 && (
                <div className="flex h-full flex-col justify-center gap-1.5 px-2.5">
                  <div className="h-1.5 w-6 rounded-full bg-[#FDE68A]/85" />
                  <div className="h-1 w-9 rounded-full bg-white/50" />
                  <div className="h-1 w-7 rounded-full bg-[#38BDF8]/70" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      );

    case 'commerce':
      // Isometric floating order box + glowing checkout badge
      return (
        <motion.div
          className="relative h-16 w-16"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(56deg) rotateZ(-42deg)' }}
          animate={animate ? { y: [0, -5, 0], rotateZ: [-42, -34, -42] } : undefined}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="absolute inset-0 rounded-[10px] border border-[#10B981]/60 bg-[#10B981]/18"
            style={{ transform: 'translateZ(0px)', boxShadow: '0 8px 18px rgba(16,185,129,0.22)' }}
          />
          <div
            className="absolute inset-1.5 rounded-[8px] border border-[#F3C46C]/80 bg-[#18181C]/85"
            style={{ transform: 'translateZ(18px)' }}
          >
            <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" aria-hidden="true">
              <path d="M12 16H36L33 32H15L12 16Z" stroke="#F3C46C" strokeWidth="2" strokeLinejoin="round" />
              <path d="M18 16V12C18 9.8 20.7 8 24 8C27.3 8 30 9.8 30 12V16" stroke="#10B981" strokeWidth="2" />
              <circle cx="19" cy="37" r="2" fill="#FDE68A" />
              <circle cx="29" cy="37" r="2" fill="#FDE68A" />
            </svg>
          </div>
          <motion.span
            className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#10B981]"
            style={{ transform: 'translateZ(30px)' }}
            animate={animate ? { scale: [0.9, 1.35, 0.9], opacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 1.9, repeat: Infinity }}
          />
        </motion.div>
      );

    case 'ml-bars':
      // Tilted 3D regression / prediction bar matrix
      return (
        <motion.div
          className="relative flex h-16 w-16 items-end justify-center gap-1.5 rounded-[10px] border border-[#38BDF8]/45 bg-[#0F172A]/80 p-2"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(22deg) rotateY(-24deg)' }}
          animate={animate ? { y: [0, -4, 0] } : undefined}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {[
            { h: '36%', color: '#38BDF8', delay: 0 },
            { h: '58%', color: '#10B981', delay: 0.25 },
            { h: '76%', color: '#F59E0B', delay: 0.5 },
            { h: '92%', color: '#F3C46C', delay: 0.75 },
          ].map((bar, idx) => (
            <motion.div
              key={idx}
              className="w-2.5 rounded-t-[3px]"
              style={{
                background: `linear-gradient(180deg, ${bar.color} 0%, ${bar.color}44 100%)`,
                boxShadow: `0 0 10px ${bar.color}66`,
              }}
              initial={{ height: bar.h }}
              animate={animate ? { height: ['28%', bar.h, '46%', bar.h] } : { height: bar.h }}
              transition={{ duration: 3.4, repeat: Infinity, delay: bar.delay, ease: 'easeInOut' }}
            />
          ))}
        </motion.div>
      );

    case 'mimo-array':
      // 3D antenna array + neural wavefront planes
      return (
        <motion.div
          className="relative h-16 w-16"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(56deg) rotateZ(-36deg)' }}
          animate={animate ? { y: [0, -4, 0] } : undefined}
          transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1.5 rounded-[10px] border border-[#818CF8]/60 bg-[#1E1B4B]/70 p-2"
            style={{ transform: 'translateZ(0px)' }}
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                className="rounded-full bg-[#38BDF8]"
                animate={animate ? { opacity: [0.35, 1, 0.35], scale: [0.8, 1.15, 0.8] } : undefined}
                transition={{ duration: 2.0, repeat: Infinity, delay: (i % 3) * 0.2 + Math.floor(i / 3) * 0.15 }}
              />
            ))}
          </div>
          <motion.div
            className="absolute inset-1 rounded-[10px] border border-[#F3C46C]/70"
            style={{ background: 'linear-gradient(135deg, rgba(129,140,248,0.22), rgba(56,189,248,0.06))' }}
            animate={animate ? { translateZ: [14, 28, 14], opacity: [0.45, 0.9, 0.45] } : { translateZ: 18 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      );

    case 'iot-lock':
      // Isometric IoT smart lock keypad slab + pulsing RF rings
      return (
        <motion.div
          className="relative flex h-16 w-16 items-center justify-center"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(22deg) rotateY(22deg)' }}
          animate={animate ? { y: [0, -4, 0] } : undefined}
          transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          {animate && (
            <motion.span
              className="absolute inset-0 rounded-full border border-[#10B981]/50"
              animate={{ scale: [0.75, 1.25], opacity: [0.7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <div
            className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#10B981]/75 bg-[#0B1614]/90"
            style={{ boxShadow: '0 0 18px rgba(16,185,129,0.28)' }}
          >
            <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
              <rect x="7" y="14" width="18" height="13" rx="3" stroke="#10B981" strokeWidth="2" />
              <path d="M11 14V10C11 7.2 13.2 5 16 5C18.8 5 21 7.2 21 10V14" stroke="#F3C46C" strokeWidth="2" />
              <motion.circle
                cx="16"
                cy="20.5"
                r="2"
                fill="#10B981"
                animate={animate ? { opacity: [0.45, 1, 0.45] } : undefined}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </svg>
          </div>
        </motion.div>
      );

    default:
      return (
        <motion.div
          className="h-14 w-14 rounded-[12px] border border-[#D99B38]/65 bg-[#18181C]/90"
          style={{ transform: 'rotateX(52deg) rotateZ(-36deg)' }}
          animate={animate ? { y: [0, -4, 0] } : undefined}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      );
  }
}

export default function ProjectMini3D({ title, prefersReducedMotion }) {
  const variant = getVariant(title);

  return (
    <div
      className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-xl border border-[#26262A] bg-[#0B0E14]/75 transition-transform duration-300 group-hover:scale-105"
      style={{ perspective: '420px' }}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-2 rounded-full blur-xl opacity-55"
        style={{
          background:
            variant === 'iot-lock' || variant === 'commerce'
              ? 'radial-gradient(circle, rgba(16,185,129,0.35), transparent 70%)'
              : variant === 'mimo-array'
                ? 'radial-gradient(circle, rgba(129,140,248,0.38), transparent 70%)'
                : 'radial-gradient(circle, rgba(217,155,56,0.32), transparent 70%)',
        }}
      />
      <MiniScene variant={variant} animate={!prefersReducedMotion} />
    </div>
  );
}
