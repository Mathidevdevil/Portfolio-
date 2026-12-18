import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioContent } from '../data/portfolio.js';
import useDarkMode from '../hooks/useDarkMode.js';
import portrait from '../assets/mathiyarasu-portrait.webp';
import kaveryCampus from '../assets/the-kavery-polytechnic-college-salem.webp';
import governmentCollege from '../assets/government-college-of-engineering-erode.jpg';
import governmentHighSchool from '../assets/government-high-school-karattupudur.jpg';

const EDUCATION_IMAGES = [governmentCollege, kaveryCampus, governmentHighSchool];

function useIsCompactViewport(breakpoint = 900) {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isCompact;
}

function MagneticPortraitCard({ isCompact, prefersReducedMotion, isDark }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 35 });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 20 });

  const enableMouseTilt = !isCompact && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!enableMouseTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((nx - 0.5) * 24);
    rawRotateX.set((0.5 - ny) * 24);
    setSheenPos({ x: Math.round(nx * 100), y: Math.round(ny * 100) });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    setSheenPos({ x: 50, y: 35 });
  };

  const restingShadow = isDark
    ? '0 24px 48px -16px rgba(0, 0, 0, 0.78)'
    : '0 20px 44px -16px rgba(17, 17, 17, 0.14), 0 2px 6px rgba(17, 17, 17, 0.04)';
  const hoverShadow = isDark
    ? '0 24px 56px -12px rgba(245, 158, 11, 0.24), 0 0 0 1px rgba(245, 158, 11, 0.45)'
    : '0 24px 52px -12px rgba(217, 119, 6, 0.22), 0 0 0 1px rgba(245, 158, 11, 0.55)';

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => isCompact && setIsHovered((prev) => !prev)}
      style={{ perspective: '1000px' }}
      className="relative mx-auto w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[320px]"
    >
      <motion.div
        style={{
          rotateX: enableMouseTilt ? rotateX : 0,
          rotateY: enableMouseTilt ? rotateY : 0,
          transformStyle: 'preserve-3d',
          boxShadow: isHovered ? hoverShadow : restingShadow,
        }}
        className="relative rounded-2xl border border-[#E5E5E7] bg-white p-3 transition-[box-shadow,background-color,border-color] duration-300 dark:border-[#27272A] dark:bg-[#131316]"
      >
        {/* Glowing amber corner bracket accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 z-20 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-[#D97706] shadow-[0_0_12px_rgba(245,158,11,0.4)] dark:border-[#F59E0B] dark:shadow-[0_0_12px_rgba(245,158,11,0.55)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 z-20 h-4 w-4 rounded-tr-lg border-r-2 border-t-2 border-[#D97706] shadow-[0_0_12px_rgba(245,158,11,0.4)] dark:border-[#F59E0B] dark:shadow-[0_0_12px_rgba(245,158,11,0.55)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-[#D97706] shadow-[0_0_12px_rgba(245,158,11,0.4)] dark:border-[#F59E0B] dark:shadow-[0_0_12px_rgba(245,158,11,0.55)]"
        />

        {/* Portrait viewport with dynamic cursor specular sheen */}
        <div className="relative overflow-hidden rounded-xl border border-[#E5E5E7] bg-[#F4F3EE] dark:border-[#222226] dark:bg-[#0B0B0D]">
          <img
            src={portrait}
            alt="Portrait of Mathiyarasu Arumugam"
            loading="lazy"
            decoding="async"
            className="block aspect-[4/5] w-full object-cover object-top"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent dark:from-[#0B0B0D]/80"
          />

          {/* Cursor-following specular light sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0.35,
              background: `radial-gradient(280px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255, 255, 255, 0.2), rgba(245, 158, 11, 0.1) 42%, transparent 72%)`,
            }}
          />
        </div>

        {/* Floating 3D monospace badge at bottom-left (translateZ 28px) */}
        <div
          style={{
            transform: prefersReducedMotion ? 'none' : 'translateZ(28px)',
          }}
          className="pointer-events-none relative z-30 -mt-5 ml-2 inline-flex items-center gap-2 rounded-lg border border-[#D97706]/45 bg-white/95 px-2.5 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.07em] text-[#111111] shadow-[0_10px_24px_rgba(17,17,17,0.16)] dark:border-[#F59E0B]/45 dark:bg-[#0B0B0D]/95 dark:text-[#FAFAFA] dark:shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:px-3 sm:text-[10.5px] sm:tracking-[0.08em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]" aria-hidden="true" />
          <span>ECE GRAD · SALEM / BENGALURU</span>
        </div>
      </motion.div>
    </div>
  );
}

function PillarCard3D({ label, details, isCompact, prefersReducedMotion, isDark }) {
  const [isActive, setIsActive] = useState(false);
  const [cursorGlow, setCursorGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (isCompact) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorGlow({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const bezelBackground = isActive
    ? 'linear-gradient(145deg, #F3C46C 0%, #D99B38 45%, #8F611B 100%)'
    : isDark
      ? 'linear-gradient(145deg, #323236 0%, #222226 55%, #161619 100%)'
      : 'linear-gradient(145deg, #52525B 0%, #3F3F46 55%, #27272A 100%)';

  const boxShadow = isActive
    ? isDark
      ? '-1px 1px 0 #B67D24, -2px 2px 0 #A26D1C, -3px 3px 0 #8E5D15, -4px 4px 0 #7A4E0F, 0 18px 34px rgba(0, 0, 0, 0.8), 0 0 28px rgba(217, 155, 56, 0.24)'
      : '-1px 1px 0 #B67D24, -2px 2px 0 #A26D1C, -3px 3px 0 #8E5D15, -4px 4px 0 #7A4E0F, 0 16px 30px rgba(17, 17, 17, 0.25), 0 0 22px rgba(217, 155, 56, 0.22)'
    : isDark
      ? '-1px 1px 0 #1E1E21, -2px 2px 0 #19191C, -3px 3px 0 #141417, 0 12px 24px rgba(0, 0, 0, 0.65)'
      : '-1px 1px 0 #2E2E32, -2px 2px 0 #252529, -3px 3px 0 #1D1D20, 0 10px 22px rgba(17, 17, 17, 0.16)';

  return (
    <div style={{ perspective: '1100px' }}>
      <motion.div
        onMouseEnter={() => !isCompact && setIsActive(true)}
        onMouseLeave={() => !isCompact && setIsActive(false)}
        onMouseMove={handleMouseMove}
        onClick={() => isCompact && setIsActive((prev) => !prev)}
        role={isCompact ? 'button' : undefined}
        tabIndex={0}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        animate={
          prefersReducedMotion
            ? {}
            : isActive
              ? isCompact
                ? { rotateX: 0, rotateY: 0, z: 14, scale: 1.01, y: -2 }
                : { rotateX: 3, rotateY: 8, z: 24, y: -3 }
              : isCompact
                ? { rotateX: 0, rotateY: 0, z: 0, scale: 1, y: 0 }
                : { rotateX: 1, rotateY: 5, z: 0, scale: 1, y: 0 }
        }
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        style={{
          padding: isCompact ? '4px' : '5px',
          borderRadius: '14px',
          background: bezelBackground,
          boxShadow,
          transformOrigin: isCompact ? 'center center' : 'left center',
          transformStyle: 'preserve-3d',
        }}
        className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B38]"
      >
        {/* Inner Recessed Dark Hardware Screen */}
        <div
          className="relative overflow-hidden px-3.5 py-3 text-[13.5px] leading-[1.58] sm:px-4 sm:py-3.5 sm:text-[14px] sm:leading-[1.6]"
          style={{
            borderRadius: '9px',
            background: isActive ? '#0F0F12' : '#111114',
            border: '1px solid #1A1A1E',
            borderLeft: isActive ? '3px solid #D99B38' : '3px solid #3A3A3E',
            color: isActive ? '#E4E4E7' : '#A1A1AA',
          }}
        >
          {/* Cursor-following warm radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: isActive ? 1 : 0,
              background: `radial-gradient(240px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(217, 155, 56, 0.16), transparent 70%)`,
            }}
          />
          <p className="relative z-10 m-0" style={{ transform: prefersReducedMotion ? 'none' : 'translateZ(10px)' }}>
            <strong
              className="font-semibold"
              style={{ color: isActive ? '#F3C46C' : '#FAFAFA' }}
            >
              {label}:
            </strong>{' '}
            {details}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function EducationStackCard3D({
  education,
  imageSrc,
  index,
  isActive,
  isCompact,
  prefersReducedMotion,
  isDark,
  onActivate,
}) {
  const restingRotateY = isCompact ? -4 : -16;
  const restingRotateX = isCompact ? 1.5 : 3;

  const animateState = prefersReducedMotion
    ? {}
    : isActive
      ? isCompact
        ? { rotateY: -3, rotateX: 1, z: 20, y: -3 }
        : { rotateY: -16, rotateX: 3, z: 38, y: -6 }
      : { rotateY: restingRotateY, rotateX: restingRotateX, z: 0, y: 0 };

  const bezelBackground = isActive
    ? 'linear-gradient(145deg, #F3C46C 0%, #D99B38 45%, #8F611B 100%)'
    : isDark
      ? 'linear-gradient(145deg, #323236 0%, #222226 55%, #161619 100%)'
      : 'linear-gradient(145deg, #52525B 0%, #3F3F46 55%, #27272A 100%)';

  const boxShadow = isActive
    ? isDark
      ? '1px 1px 0 #B67D24, 2px 2px 0 #A26D1C, 3px 3px 0 #8E5D15, 4px 4px 0 #7A4E0F, 5px 5px 0 #66400A, 0 22px 44px rgba(0, 0, 0, 0.85), 0 0 32px rgba(217, 155, 56, 0.28)'
      : '1px 1px 0 #B67D24, 2px 2px 0 #A26D1C, 3px 3px 0 #8E5D15, 4px 4px 0 #7A4E0F, 5px 5px 0 #66400A, 0 20px 36px rgba(17, 17, 17, 0.30), 0 0 24px rgba(217, 155, 56, 0.24)'
    : isDark
      ? '1px 1px 0 #1E1E21, 2px 2px 0 #19191C, 3px 3px 0 #141417, 4px 4px 0 #0F0F12, 0 16px 32px rgba(0, 0, 0, 0.72)'
      : '1px 1px 0 #2E2E32, 2px 2px 0 #252529, 3px 3px 0 #1D1D20, 4px 4px 0 #141417, 0 14px 26px rgba(17, 17, 17, 0.22)';

  return (
    <motion.article
      onMouseEnter={!isCompact ? onActivate : undefined}
      onClick={onActivate}
      onFocus={onActivate}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      aria-label={`${education.title} — ${education.institution}`}
      animate={animateState}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      style={{
        padding: isCompact ? '5px' : '6px',
        borderRadius: '15px',
        background: bezelBackground,
        boxShadow,
        transformOrigin: isCompact ? 'center center' : 'right center',
        transformStyle: 'preserve-3d',
        zIndex: isActive ? 35 : 10 + index,
      }}
      className={`relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B38] ${
        index > 0 ? 'mt-3.5 md:mt-0 min-[960px]:-mt-3' : ''
      }`}
    >
      {/* Inner Recessed Dark Hardware Screen */}
      <div
        className="relative overflow-hidden p-3.5 sm:p-4"
        style={{
          borderRadius: '9px',
          background: isActive ? '#0F0F12' : '#111114',
          border: '1px solid #1A1A1E',
          opacity: isActive ? 1 : 0.78,
        }}
      >
        {/* Campus background photo with obsidian gradient overlay */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-all duration-300 ${
              isActive ? 'scale-105 opacity-45 brightness-110' : 'opacity-20 brightness-75'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: isActive
                ? 'linear-gradient(135deg, rgba(11,11,13,0.82) 0%, rgba(17,17,20,0.86) 55%, rgba(11,11,13,0.92) 100%)'
                : 'linear-gradient(135deg, rgba(11,11,13,0.90) 0%, rgba(17,17,20,0.94) 100%)',
            }}
          />
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-300"
              style={{
                borderColor: isActive ? 'rgba(217, 155, 56, 0.55)' : '#27272A',
                background: isActive ? 'rgba(217, 155, 56, 0.14)' : 'rgba(24, 24, 27, 0.9)',
                color: isActive ? '#F3C46C' : '#A1A1AA',
              }}
              aria-hidden="true"
            >
              <GraduationCap size={16} />
            </div>

            {education.period && (
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]"
                style={{
                  borderColor: isActive ? 'rgba(217, 155, 56, 0.35)' : '#27272A',
                  background: 'rgba(11, 11, 13, 0.85)',
                  color: isActive ? '#E4E4E7' : '#A1A1AA',
                }}
              >
                {education.period}
              </span>
            )}
            {education.result && (
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]"
                style={{
                  borderColor: 'rgba(217, 155, 56, 0.45)',
                  background: 'rgba(217, 155, 56, 0.14)',
                  color: '#F3C46C',
                }}
              >
                {education.result}
              </span>
            )}
          </div>

          <h3
            className="mt-3 font-sans text-[16px] font-semibold tracking-[-0.02em] transition-colors duration-300"
            style={{ color: isActive ? '#F3C46C' : '#FAFAFA' }}
          >
            {education.title}
          </h3>
          <p className="mt-1 text-[13px] leading-[1.45] text-[#D4D4D8]">
            {education.institution}
          </p>
          {education.university && (
            <p className="mt-1 font-mono text-[10.5px] tracking-[0.03em] text-[#8E8E93]">
              {education.university}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function About() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isCompact = useIsCompactViewport(900);
  const isDark = useDarkMode();
  const [activeEduIndex, setActiveEduIndex] = useState(0);

  const springReveal = (delay = 0) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { type: 'spring', stiffness: 120, damping: 20, delay },
  });

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative w-full overflow-hidden border-y border-[#E5E5E7] bg-[#FAF9F6] px-4 py-12 text-[#111111] transition-colors duration-200 dark:border-[#1E1E22] dark:bg-[#0B0B0D] dark:text-[#FAFAFA] sm:px-6 sm:py-16 md:py-20 lg:py-24"
    >
      {/* Subtle architectural dot matrix behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)'
            : 'radial-gradient(rgba(17, 17, 17, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient warm-amber radial light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-12 h-[380px] w-[380px] rounded-full blur-3xl"
        style={{ background: isDark ? 'rgba(245, 158, 11, 0.08)' : 'rgba(245, 158, 11, 0.09)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: isDark ? 'rgba(245, 158, 11, 0.08)' : 'rgba(245, 158, 11, 0.07)' }}
      />

      {/* 3-Column 3D Spatial Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-6 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 min-[960px]:grid-cols-[290px_minmax(0,1fr)_310px] xl:grid-cols-[310px_minmax(0,1fr)_330px] xl:gap-10">
        {/* Left Column: 3D Interactive Magnetic Portrait Frame */}
        <motion.div {...springReveal(0)}>
          <MagneticPortraitCard
            isCompact={isCompact}
            prefersReducedMotion={prefersReducedMotion}
            isDark={isDark}
          />
        </motion.div>

        {/* Center Column: Editorial Bio + 3 Interactive 3D Pillar Cards */}
        <motion.div {...springReveal(0.1)} className="min-w-0">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#B45309] dark:text-[#F59E0B]">
            ABOUT
          </p>
          <h2
            id="about-title"
            className="mt-2 font-sans text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111] dark:text-[#FAFAFA] sm:text-[36px] lg:text-[38px]"
          >
            {portfolioContent.sectionTitles.about}
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.72] text-[#52525B] dark:text-[#A1A1AA] sm:mt-5 sm:text-[15px] sm:leading-[1.75]">
            {portfolioContent.about.description}
          </p>

          <ul className="mt-6 space-y-3" aria-label="Core highlights">
            {portfolioContent.about.highlights.map(({ label, details }) => (
              <li key={label}>
                <PillarCard3D
                  label={label}
                  details={details}
                  isCompact={isCompact}
                  prefersReducedMotion={prefersReducedMotion}
                  isDark={isDark}
                />
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: 3D Fanned / Layered Education Card Stack */}
        <motion.div
          {...springReveal(0.2)}
          aria-label="Education"
          className="relative py-2 md:col-span-2 min-[960px]:col-span-1"
        >
          <div
            className="flex flex-col md:grid md:grid-cols-3 md:gap-4 min-[960px]:flex min-[960px]:flex-col min-[960px]:gap-0"
            style={{ perspective: '1200px' }}
          >
            {portfolioContent.about.education.map((education, index) => (
              <EducationStackCard3D
                key={education.title}
                education={education}
                imageSrc={EDUCATION_IMAGES[index] || governmentCollege}
                index={index}
                isActive={activeEduIndex === index}
                isCompact={isCompact}
                prefersReducedMotion={prefersReducedMotion}
                isDark={isDark}
                onActivate={() => setActiveEduIndex(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
