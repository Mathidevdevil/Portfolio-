import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import useDarkMode from '../hooks/useDarkMode.js';

function GlassWindowCard({
  card,
  index,
  isActive,
  isMobile,
  isDark,
  prefersReducedMotion,
  onActivate,
  cardSizeClass = 'w-[440px]',
  overlapClass = '-ml-[110px]',
  cardHeightClass = 'min-h-[280px] min-[900px]:h-[280px]',
  boxedSpecs = false,
}) {
  const transitionTiming = prefersReducedMotion
    ? 'none'
    : 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms cubic-bezier(0.22, 1, 0.36, 1), border-color 350ms cubic-bezier(0.22, 1, 0.36, 1), background-color 350ms cubic-bezier(0.22, 1, 0.36, 1), filter 350ms cubic-bezier(0.22, 1, 0.36, 1)';

  const transformValue = isMobile
    ? isActive
      ? 'rotateY(14deg) translateZ(24px) translateY(-4px)'
      : 'rotateY(14deg) translateZ(0px) translateY(0px)'
    : isActive
      ? 'rotateY(26deg) rotateX(2deg) translateZ(55px) translateY(-10px)'
      : 'rotateY(26deg) rotateX(2deg) translateZ(0px) translateY(0px)';

  const bgColor = isDark
    ? isActive
      ? '#121215'
      : '#141417'
    : isActive
      ? '#FFFFFF'
      : '#F5F4EF';

  const borderStyle = isActive
    ? isDark
      ? '2px solid #E5A93C'
      : '2px solid #D97706'
    : isDark
      ? '2px solid #26262A'
      : '2px solid #E5E5E7';

  const boxShadowStyle = isActive
    ? isDark
      ? '0 0 28px rgba(229, 169, 60, 0.35), 0 0 60px rgba(229, 169, 60, 0.14), inset 0 0 18px rgba(229, 169, 60, 0.08)'
      : '0 16px 36px -8px rgba(217, 119, 6, 0.25), 0 0 24px rgba(245, 158, 11, 0.16), 0 4px 12px rgba(17, 17, 17, 0.08)'
    : isDark
      ? '0 20px 40px -16px rgba(0, 0, 0, 0.78)'
      : '0 12px 28px -12px rgba(17, 17, 17, 0.12)';

  return (
    <div
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate();
        }
      }}
      aria-pressed={isActive}
      aria-label={`${card.title} — ${card.subtitle}`}
      style={{
        transformOrigin: isMobile ? 'center center' : 'left center',
        transform: prefersReducedMotion ? 'none' : transformValue,
        willChange: 'transform, box-shadow',
        zIndex: isActive ? 50 : 10 + index,
        backgroundColor: bgColor,
        filter: isActive ? 'brightness(1)' : isDark ? 'brightness(0.6)' : 'brightness(0.95)',
        border: borderStyle,
        boxShadow: boxShadowStyle,
        transition: transitionTiming,
      }}
      className={`relative flex shrink-0 cursor-pointer flex-col rounded-[12px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${cardHeightClass} ${
        isMobile
          ? 'w-[82vw] max-w-[340px] snap-center'
          : `${cardSizeClass} ${index > 0 ? overlapClass : ''}`
      }`}
    >
      {/* Inner wrapper keeps border-radius clipping & dims inactive cards without layout shift */}
      <div
        className="flex h-full flex-col overflow-hidden rounded-[10px] transition-opacity duration-[350ms]"
        style={{
          opacity: isActive ? 1 : isDark ? 0.38 : 0.62,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Window Chrome (36px height) */}
        <div className="grid h-[36px] shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-[#E5E5E7] bg-[#FAF9F6] px-3.5 dark:border-[#222226] dark:bg-transparent">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8] dark:bg-[#3A3A3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8] dark:bg-[#3A3A3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8] dark:bg-[#3A3A3E]" />
          </div>

          <span className="truncate text-center font-mono text-[11px] tracking-[0.02em] text-[#52525B] dark:text-[#A1A1AA]">
            {card.windowHeader}
          </span>

          <span className="rounded-full border border-[#E5E5E7] bg-white px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#52525B] dark:border-[#2E2E32] dark:bg-transparent dark:text-[#A1A1AA]">
            {card.pill}
          </span>
        </div>

        {/* Card Interior UI */}
        <div className={`flex flex-1 flex-col justify-between ${boxedSpecs ? 'gap-2 p-3.5' : 'gap-3 p-5'}`}>
          <div className={boxedSpecs ? 'space-y-2' : 'space-y-2.5'}>
            {card.rows.map((row) =>
              boxedSpecs ? (
                <div
                  key={row.label}
                  className="rounded-lg border border-[#E5E5E7] bg-[#FAF9F6] px-3 py-2 dark:border-[#27272A] dark:bg-[#18181C]"
                >
                  <div className="font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#71717A]">
                    {row.label}
                  </div>
                  <p
                    className={`mt-0.5 text-[12px] leading-[1.35] ${
                      row.tone === 'amber'
                        ? 'font-medium text-[#B45309] dark:text-[#E5A93C]'
                        : row.tone === 'emerald'
                          ? 'text-[#059669] dark:text-[#10B981]'
                          : 'text-[#111111] dark:text-[#FAFAFA]'
                    }`}
                  >
                    {row.value}
                  </p>
                </div>
              ) : (
                <div key={row.label} className="space-y-0.5">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#71717A]">
                    {row.label}
                  </div>
                  <p className="text-[13px] leading-[1.45] text-[#111111] dark:text-[#FAFAFA]">
                    {row.value}
                  </p>
                </div>
              )
            )}
          </div>

          {card.techStack && (
            <div
              className={
                boxedSpecs
                  ? 'rounded-lg border border-[#E5E5E7] bg-[#FAF9F6] px-3 py-2 dark:border-[#27272A] dark:bg-[#18181C]'
                  : 'space-y-1.5 border-t border-[#E5E5E7] pt-2.5 dark:border-[#222226]'
              }
            >
              <div
                className={`font-mono font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#71717A] ${
                  boxedSpecs ? 'mb-1 text-[9px]' : 'text-[10px]'
                }`}
              >
                TECH STACK
              </div>
              <div className="flex flex-wrap gap-1.5">
                {card.techStack.map((item) => (
                  <span
                    key={item}
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] tracking-[0.02em] transition-colors duration-300 ${
                      isActive
                        ? 'border-[#D97706]/40 bg-[#FEF3C7]/70 text-[#111111] dark:border-[#E5A93C]/40 dark:bg-[#E5A93C]/10 dark:text-[#FAFAFA]'
                        : 'border-[#E5E5E7] bg-white text-[#52525B] dark:border-[#26262A] dark:bg-[#141417] dark:text-[#A1A1AA]'
                    }`}
                  >
                    [ {item} ]
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Shared 3D perspective overlapping glass-window deck section engine (Light + Dark mode).
 */
export default function PerspectiveGlassDeck({
  id,
  eyebrow,
  heading,
  cards,
  withTopDivider = false,
  cardSizeClass = 'w-[440px]',
  overlapClass = '-ml-[110px]',
  cardHeightClass = 'min-h-[280px] min-[900px]:h-[280px]',
  boxedSpecs = false,
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDark = useDarkMode();
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileCarouselRef = useRef(null);
  const mobileItemRefs = useRef([]);

  const selectCard = useCallback(
    (idx, scrollOnMobile = true) => {
      setActiveIndex(idx);
      if (scrollOnMobile && mobileItemRefs.current[idx]) {
        mobileItemRefs.current[idx].scrollIntoView({
          behavior: prefersReducedMotion ? 'instant' : 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const container = mobileCarouselRef.current;
    if (!container) return undefined;

    let rafId = null;
    const handleScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const containerCenter = container.scrollLeft + container.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        mobileItemRefs.current.forEach((el, idx) => {
          if (!el) return;
          const elCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(elCenter - containerCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-deck-heading`}
      className={`w-full overflow-hidden bg-[#FAF9F6] px-5 py-16 text-[#111111] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#FAFAFA] sm:px-8 min-[900px]:py-24 ${
        withTopDivider ? 'border-t border-[#E5E5E7] dark:border-[#1E1E22]' : ''
      }`}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <header className="mb-8 min-[900px]:mb-12">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#8E8E93]">
            {eyebrow}
          </p>
          <h2
            id={`${id}-deck-heading`}
            className="mt-2 font-sans text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#111111] dark:text-[#FAFAFA] sm:text-[32px]"
          >
            {heading}
          </h2>
        </header>

        {/* Desktop (>=900px): 3D Perspective Overlapping Glass Deck */}
        <div className="hidden min-[900px]:block">
          <div className="mx-auto w-fit">
            <div
              className="flex items-center py-8"
              style={{
                perspective: '1400px',
              }}
            >
              {cards.map((card, idx) => (
                <GlassWindowCard
                  key={card.id}
                  card={card}
                  index={idx}
                  isActive={activeIndex === idx}
                  isMobile={false}
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  onActivate={() => setActiveIndex(idx)}
                  cardSizeClass={cardSizeClass}
                  overlapClass={overlapClass}
                  cardHeightClass={cardHeightClass}
                  boxedSpecs={boxedSpecs}
                />
              ))}
            </div>

            {/* Flat 2D Bottom Index Grid aligned directly beneath the 3D deck */}
            <div
              className={`mt-6 grid ${
                cards.length >= 4 ? 'grid-cols-4 gap-5' : 'grid-cols-2 gap-8'
              }`}
            >
              {cards.map((card, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="flex cursor-pointer flex-col items-start rounded-lg px-1 py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                  >
                    <span
                      className={`font-sans text-[16px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                        isActive
                          ? 'text-[#B45309] dark:text-[#E5A93C]'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {card.bottomTitle}
                    </span>
                    <span
                      className={`mt-1 text-[13px] transition-colors duration-300 ${
                        isActive
                          ? 'text-[#111111] dark:text-[#D4D4D8]'
                          : 'text-[#8E8E93] dark:text-[#52525B]'
                      }`}
                    >
                      {card.subtitle}
                    </span>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                        isActive
                          ? 'text-[#52525B] dark:text-[#A1A1AA]'
                          : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={
                          card.isEmeraldStatus
                            ? 'text-[#10B981]'
                            : isActive
                              ? 'text-[#B45309] dark:text-[#A1A1AA]'
                              : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                        }
                      >
                        {card.isEmeraldStatus ? '●' : '◆'}
                      </span>
                      <span>{card.status}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Fallback (<900px) */}
        <div className="min-[900px]:hidden">
          <div
            ref={mobileCarouselRef}
            className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-7 py-6 sm:-mx-8 sm:px-10"
            style={{
              perspective: '1200px',
              scrollbarWidth: 'none',
            }}
          >
            {cards.map((card, idx) => (
              <div
                key={card.id}
                ref={(el) => {
                  mobileItemRefs.current[idx] = el;
                }}
                className="shrink-0 snap-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <GlassWindowCard
                  card={card}
                  index={idx}
                  isActive={activeIndex === idx}
                  isMobile
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  onActivate={() => selectCard(idx, true)}
                  cardHeightClass={cardHeightClass}
                  boxedSpecs={boxedSpecs}
                />
              </div>
            ))}
          </div>

          {/* Mobile Carousel Pill Indicator */}
          <div className="mb-4 flex items-center justify-center gap-2" aria-label="Slide controls">
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => selectCard(idx, true)}
                aria-label={`View ${card.bottomTitle}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-6 bg-[#D97706] dark:bg-[#E5A93C]'
                    : 'w-2 bg-[#D4D4D8] dark:bg-[#2E2E32]'
                }`}
              />
            ))}
          </div>

          {/* Flat 2D Bottom Index Columns for Mobile */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {cards.map((card, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => selectCard(idx, true)}
                  aria-pressed={isActive}
                  className="flex cursor-pointer flex-col items-start rounded-lg border border-[#E5E5E7] bg-white p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] dark:border-[#1E1E22] dark:bg-[#121215]/60"
                >
                  <span
                    className={`font-sans text-[14.5px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                      isActive ? 'text-[#B45309] dark:text-[#E5A93C]' : 'text-[#71717A]'
                    }`}
                  >
                    {card.bottomTitle}
                  </span>
                  <span
                    className={`mt-0.5 text-[12.5px] transition-colors duration-300 ${
                      isActive
                        ? 'text-[#111111] dark:text-[#D4D4D8]'
                        : 'text-[#8E8E93] dark:text-[#52525B]'
                    }`}
                  >
                    {card.subtitle}
                  </span>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                      isActive
                        ? 'text-[#52525B] dark:text-[#A1A1AA]'
                        : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={
                        card.isEmeraldStatus
                          ? 'text-[#10B981]'
                          : isActive
                            ? 'text-[#B45309] dark:text-[#E5A93C]'
                            : 'text-[#A1A1AA] dark:text-[#52525B]'
                      }
                    >
                      {card.isEmeraldStatus ? '●' : '◆'}
                    </span>
                    <span>{card.status}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
