import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioContent } from '../data/portfolio.js';
import useDarkMode from '../hooks/useDarkMode.js';
import portrait from '../assets/mathiyarasu-portrait.png';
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
      className="relative mx-auto w-full max-w-[320px]"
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
          className="pointer-events-none relative z-30 -mt-5 ml-2 inline-flex items-center gap-2 rounded-lg border border-[#D97706]/45 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#111111] shadow-[0_10px_24px_rgba(17,17,17,0.16)] dark:border-[#F59E0B]/45 dark:bg-[#0B0B0D]/95 dark:text-[#FAFAFA] dark:shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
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

  const borderColor = isActive ? '#F59E0B' : isDark ? '#27272A' : '#E5E5E7';
  const boxShadow = isActive
    ? isDark
      ? '0 10px 28px -8px rgba(245, 158, 11, 0.24)'
      : '0 10px 28px -8px rgba(217, 119, 6, 0.22)'
    : isDark
      ? '0 4px 16px rgba(0, 0, 0, 0.35)'
      : '0 2px 10px rgba(17, 17, 17, 0.04)';

  return (
    <div style={{ perspective: '900px' }}>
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
                ? { z: 16, scale: 1.015 }
                : { rotateX: 4, rotateY: -4, z: 16 }
              : { rotateX: 0, rotateY: 0, z: 0, scale: 1 }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{
          transformStyle: 'preserve-3d',
          borderColor,
          boxShadow,
        }}
        className="relative rounded-xl border border-l-[3px] border-l-[#D97706] bg-white px-4 py-3.5 text-[14px] leading-[1.6] text-[#52525B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-l-[#F59E0B] dark:bg-[#131316] dark:text-[#D4D4D8]"
      >
        {/* Cursor-following warm radial glow (clipped cleanly in an inner layer so outer preserve-3d stays intact) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[11px] transition-opacity duration-200"
          style={{
            opacity: isActive ? 1 : 0,
            background: `radial-gradient(240px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(245, 158, 11, ${isDark ? 0.14 : 0.12}), transparent 70%)`,
          }}
        />
        <p className="relative z-10 m-0" style={{ transform: prefersReducedMotion ? 'none' : 'translateZ(10px)' }}>
          <strong className="font-semibold text-[#111111] dark:text-[#FAFAFA]">{label}:</strong> {details}
        </p>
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
  onDeactivate,
}) {
  const restingRotateY = isCompact ? -5 : -14;
  const restingRotateX = isCompact ? 2 : 4;

  const animateState = prefersReducedMotion
    ? {}
    : isActive
      ? isCompact
        ? { rotateY: -2, rotateX: 1, z: 24, scale: 1.02 }
        : { rotateY: -3, rotateX: 1, z: 36, scale: 1.03 }
      : { rotateY: restingRotateY, rotateX: restingRotateX, z: 0, scale: 1 };

  const border = isActive
    ? '1.5px solid #F59E0B'
    : isDark
      ? '1px solid #27272A'
      : '1px solid #E5E5E7';
  const boxShadow = isActive
    ? isDark
      ? '0 12px 32px rgba(245, 158, 11, 0.22), 0 18px 36px -10px rgba(0, 0, 0, 0.8)'
      : '0 12px 32px rgba(217, 119, 6, 0.22), 0 16px 32px -12px rgba(17, 17, 17, 0.14)'
    : isDark
      ? '0 14px 28px -12px rgba(0, 0, 0, 0.72)'
      : '0 10px 24px -12px rgba(17, 17, 17, 0.12)';

  return (
    <motion.article
      onMouseEnter={!isCompact ? onActivate : undefined}
      onMouseLeave={!isCompact ? onDeactivate : undefined}
      onClick={() => (isCompact ? (isActive ? onDeactivate() : onActivate()) : onActivate())}
      onFocus={onActivate}
      onBlur={onDeactivate}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      aria-label={`${education.title} — ${education.institution}`}
      animate={animateState}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      style={{
        transformStyle: 'preserve-3d',
        zIndex: isActive ? 30 : 10 + index,
        border,
        boxShadow,
      }}
      className={`relative cursor-pointer rounded-2xl bg-white p-4 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#131316] ${
        index > 0 ? 'mt-3 md:mt-0 min-[960px]:-mt-4' : ''
      }`}
    >
      {/* Campus background photo with theme-adaptive frosted gradient overlay (clipped in inner layer to preserve 3D) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[15px]">
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-300 ${
            isActive
              ? 'scale-105 opacity-35 dark:opacity-50 dark:brightness-110'
              : 'opacity-15 dark:opacity-25 dark:brightness-75'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${
            isActive
              ? 'bg-gradient-to-br from-white/85 via-white/90 to-[#FAF9F6]/92 dark:from-[#0B0B0D]/80 dark:via-[#131316]/85 dark:to-[#0B0B0D]/90'
              : 'bg-gradient-to-br from-white/92 via-white/94 to-[#FAF9F6]/96 dark:from-[#0B0B0D]/90 dark:via-[#131316]/92 dark:to-[#0B0B0D]/95'
          }`}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-300 ${
              isActive
                ? 'border-[#F59E0B]/60 bg-[#FEF3C7] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]'
                : 'border-[#E5E5E7] bg-[#FAF9F6] text-[#B45309] dark:border-[#27272A] dark:bg-[#18181B]/90 dark:text-[#F59E0B]'
            }`}
            aria-hidden="true"
          >
            <GraduationCap size={16} />
          </div>

          {education.period && (
            <span className="rounded-full border border-[#E5E5E7] bg-[#FAF9F6]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#52525B] dark:border-[#27272A] dark:bg-[#0B0B0D]/80 dark:text-[#D4D4D8]">
              {education.period}
            </span>
          )}
          {education.result && (
            <span className="rounded-full border border-[#F59E0B]/40 bg-[#FEF3C7]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
              {education.result}
            </span>
          )}
        </div>

        <h3
          className={`mt-3 font-sans text-[16px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
            isActive
              ? 'text-[#B45309] dark:text-[#F59E0B]'
              : 'text-[#111111] dark:text-[#FAFAFA]'
          }`}
        >
          {education.title}
        </h3>
        <p className="mt-1 text-[13px] leading-[1.45] text-[#3F3F46] dark:text-[#D4D4D8]">
          {education.institution}
        </p>
        {education.university && (
          <p className="mt-1 font-mono text-[10.5px] tracking-[0.03em] text-[#666666] dark:text-[#8E8E93]">
            {education.university}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function About() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isCompact = useIsCompactViewport(900);
  const isDark = useDarkMode();
  const [activeEduIndex, setActiveEduIndex] = useState(null);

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
      className="relative w-full overflow-hidden border-y border-[#E5E5E7] bg-[#FAF9F6] px-5 py-16 text-[#111111] transition-colors duration-200 dark:border-[#1E1E22] dark:bg-[#0B0B0D] dark:text-[#FAFAFA] sm:px-6 md:py-20 lg:py-24"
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
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 min-[960px]:grid-cols-[290px_minmax(0,1fr)_310px] xl:grid-cols-[310px_minmax(0,1fr)_330px] xl:gap-10">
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
                onDeactivate={() =>
                  setActiveEduIndex((prev) => (prev === index ? null : prev))
                }
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
