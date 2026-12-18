import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import useDarkMode from '../hooks/useDarkMode.js';

function BezelTabletCard({
  card,
  index,
  isActive,
  isMobile,
  isDark,
  prefersReducedMotion,
  onActivate,
  cardSizeClass = 'min-[900px]:w-[460px]',
  overlapClass = 'min-[900px]:-ml-[120px]',
  cardHeightClass = 'min-[900px]:h-[290px]',
}) {
  const transitionTiming = prefersReducedMotion
    ? 'none'
    : 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, opacity 300ms ease';

  const transformValue = isMobile
    ? isActive
      ? 'rotateY(12deg) translateZ(26px) translateY(-4px)'
      : 'rotateY(12deg) translateZ(0px) translateY(0px)'
    : isActive
      ? 'rotateY(22deg) rotateX(2deg) translateZ(48px) translateY(-6px)'
      : 'rotateY(22deg) rotateX(2deg) translateZ(0px) translateY(0px)';

  const bezelBackground = isActive
    ? 'linear-gradient(145deg, #F3C46C 0%, #D99B38 45%, #8F611B 100%)'
    : isDark
      ? 'linear-gradient(145deg, #323236 0%, #222226 55%, #161619 100%)'
      : 'linear-gradient(145deg, #52525B 0%, #3F3F46 55%, #27272A 100%)';

  const bezelBoxShadow = isActive
    ? isDark
      ? '-1px 1px 0 #B67D24, -2px 2px 0 #A26D1C, -3px 3px 0 #8E5D15, -4px 4px 0 #7A4E0F, -5px 5px 0 #66400A, 0 24px 50px rgba(0,0,0,0.85), 0 0 38px rgba(217,155,56,0.28)'
      : '-1px 1px 0 #B67D24, -2px 2px 0 #A26D1C, -3px 3px 0 #8E5D15, -4px 4px 0 #7A4E0F, -5px 5px 0 #66400A, 0 22px 42px rgba(17,17,17,0.34), 0 0 28px rgba(217,155,56,0.28)'
    : isDark
      ? '-1px 1px 0 #1E1E21, -2px 2px 0 #19191C, -3px 3px 0 #141417, -4px 4px 0 #0F0F12, 0 18px 40px rgba(0,0,0,0.75)'
      : '-1px 1px 0 #2E2E32, -2px 2px 0 #252529, -3px 3px 0 #1D1D20, -4px 4px 0 #141417, 0 16px 30px rgba(17,17,17,0.24)';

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
        padding: '8px',
        borderRadius: '16px',
        background: bezelBackground,
        boxShadow: bezelBoxShadow,
        transformOrigin: isMobile ? 'center center' : 'left center',
        transform: prefersReducedMotion ? 'none' : transformValue,
        willChange: 'transform, box-shadow',
        zIndex: isActive ? 50 : 10 + index,
        transition: transitionTiming,
      }}
      className={`relative flex shrink-0 cursor-pointer flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B38] ${
        isMobile
          ? 'min-h-[246px] sm:min-h-[268px] w-[82vw] max-w-[335px] snap-center'
          : `${cardHeightClass} ${cardSizeClass} ${index > 0 ? overlapClass : ''}`
      }`}
    >
      {/* Inner Recessed Dark Screen */}
      <div
        className="flex h-full w-full flex-col overflow-hidden"
        style={{
          background: isActive ? '#0F0F12' : '#111114',
          borderRadius: '9px',
          border: '1px solid #1A1A1E',
          opacity: isActive ? 1 : 0.72,
          transition: prefersReducedMotion ? 'none' : 'opacity 300ms ease',
        }}
      >
        {/* Top Browser/Window Chrome */}
        <div
          className="grid shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2 px-3 sm:px-3.5"
          style={{
            height: '36px',
            background: '#18181B',
            borderBottom: '1px solid #242429',
          }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3A3A3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3A3A3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3A3A3E]" />
          </div>

          <span
            className="truncate text-center font-mono text-[10px] sm:text-[11px] tracking-[0.02em]"
            style={{ color: isActive ? '#E4E4E7' : '#A1A1AA' }}
          >
            {card.windowHeader}
          </span>

          <span
            className="rounded-full font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.06em]"
            style={{
              border: '1px solid #3F3F46',
              padding: '2px 7px',
              color: '#A1A1AA',
            }}
          >
            {card.pill}
          </span>
        </div>

        {/* Inner Screen Content */}
        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <p
              className="font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.12em]"
              style={{ color: isActive ? '#D99B38' : '#71717A' }}
            >
              {card.eyebrow}
            </p>
            <h3 className="mt-1.5 font-sans text-[15.5px] sm:text-[17px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#FAFAFA] xl:text-[18.5px]">
              {card.headline}
            </h3>
            <p className="mt-2 text-[12px] sm:text-[12.5px] leading-[1.5] text-[#A1A1AA] xl:text-[13px]">
              {card.description}
            </p>
          </div>

          {card.tags && (
            <div className="flex flex-wrap gap-1.5 pt-3">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded font-mono text-[10.5px] tracking-[0.02em]"
                  style={{
                    border: isActive
                      ? '1px solid rgba(217, 155, 56, 0.38)'
                      : '1px solid #27272A',
                    background: isActive ? 'rgba(217, 155, 56, 0.08)' : '#16161A',
                    color: isActive ? '#F3C46C' : '#A1A1AA',
                    padding: '3px 8px',
                  }}
                >
                  [ {tag} ]
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
 * Shared 3D perspective overlapping deck engine supporting both glass-window and thick-bezel tablet variants (Light + Dark mode).
 */
export default function PerspectiveGlassDeck({
  id,
  eyebrow,
  heading,
  cards,
  withTopDivider = false,
  variant = 'glass',
  cardSizeClass,
  overlapClass,
  cardHeightClass,
  boxedSpecs = false,
}) {
  const isBezel = variant === 'bezel';
  const resolvedCardSizeClass =
    cardSizeClass ?? (isBezel ? 'min-[900px]:w-[460px]' : 'w-[440px]');
  const resolvedOverlapClass =
    overlapClass ?? (isBezel ? 'min-[900px]:-ml-[120px]' : '-ml-[110px]');
  const resolvedCardHeightClass =
    cardHeightClass ?? (isBezel ? 'min-[900px]:h-[290px]' : 'min-h-[280px] min-[900px]:h-[280px]');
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

  const CardComponent = isBezel ? BezelTabletCard : GlassWindowCard;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-deck-heading`}
      className={`w-full overflow-hidden bg-[#FAF9F6] px-4 py-12 text-[#111111] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#FAFAFA] sm:px-8 sm:py-16 min-[900px]:py-24 ${
        withTopDivider
          ? isBezel
            ? 'border-t border-[#E5E5E7] dark:border-[#1C1C1F]'
            : 'border-t border-[#E5E5E7] dark:border-[#1E1E22]'
          : ''
      }`}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <header className="mb-8 min-[900px]:mb-12">
          <p
            className={
              isBezel
                ? 'font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#B45309] dark:text-[#D99B38]'
                : 'font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#666666] dark:text-[#8E8E93]'
            }
          >
            {eyebrow}
          </p>
          <h2
            id={`${id}-deck-heading`}
            className={`mt-2 font-sans font-bold leading-[1.15] tracking-[-0.03em] text-[#111111] dark:text-[#FAFAFA] ${
              isBezel ? 'text-[28px] sm:text-[34px]' : 'text-[28px] sm:text-[32px]'
            }`}
          >
            {heading}
          </h2>
        </header>

        {/* Desktop (>=900px): 3D Perspective Overlapping Deck */}
        <div className="hidden min-[900px]:block">
          <div className="mx-auto w-fit">
            <div
              className="flex items-center py-8"
              style={{
                perspective: '1400px',
                transformStyle: 'preserve-3d',
              }}
            >
              {cards.map((card, idx) => (
                <CardComponent
                  key={card.id}
                  card={card}
                  index={idx}
                  isActive={activeIndex === idx}
                  isMobile={false}
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  onActivate={() => setActiveIndex(idx)}
                  cardSizeClass={resolvedCardSizeClass}
                  overlapClass={resolvedOverlapClass}
                  cardHeightClass={resolvedCardHeightClass}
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
                    className="flex cursor-pointer flex-col items-start rounded-lg px-1 py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B38]"
                  >
                    <span
                      className={`font-sans font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                        isBezel ? 'text-[18px]' : 'text-[16px]'
                      } ${
                        isBezel
                          ? isActive
                            ? 'text-[#111111] dark:text-[#FFFFFF]'
                            : 'text-[#71717A] dark:text-[#A1A1AA]'
                          : isActive
                            ? 'text-[#B45309] dark:text-[#E5A93C]'
                            : 'text-[#71717A]'
                      }`}
                    >
                      {card.bottomTitle}
                    </span>
                    <span
                      className={`mt-1 transition-colors duration-300 ${
                        isBezel ? 'text-[14px]' : 'text-[13px]'
                      } ${
                        isBezel
                          ? isActive
                            ? 'text-[#52525B] dark:text-[#A1A1AA]'
                            : 'text-[#8E8E93] dark:text-[#71717A]'
                          : isActive
                            ? 'text-[#111111] dark:text-[#D4D4D8]'
                            : 'text-[#8E8E93] dark:text-[#52525B]'
                      }`}
                    >
                      {card.subtitle}
                    </span>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                        isBezel
                          ? card.isEmeraldStatus
                            ? 'text-[#111111] dark:text-[#E4E4E7]'
                            : 'text-[#71717A]'
                          : isActive
                            ? 'text-[#52525B] dark:text-[#A1A1AA]'
                            : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={
                          card.isEmeraldStatus
                            ? { filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.65))' }
                            : undefined
                        }
                        className={
                          card.isEmeraldStatus
                            ? 'text-[#10B981]'
                            : isBezel
                              ? 'text-[#71717A]'
                              : isActive
                                ? 'text-[#B45309] dark:text-[#A1A1AA]'
                                : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                        }
                      >
                        {isBezel ? (card.isEmeraldStatus ? '●' : '○') : card.isEmeraldStatus ? '●' : '◆'}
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
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-5 sm:-mx-8 sm:gap-5 sm:px-10 sm:py-6"
            style={{
              perspective: '1200px',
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
                <CardComponent
                  card={card}
                  index={idx}
                  isActive={activeIndex === idx}
                  isMobile
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  onActivate={() => selectCard(idx, true)}
                  cardHeightClass={resolvedCardHeightClass}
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
                    ? 'w-6 bg-[#D99B38]'
                    : 'w-2 bg-[#D4D4D8] dark:bg-[#2E2E32]'
                }`}
              />
            ))}
          </div>

          {/* Flat 2D Bottom Index Columns for Mobile */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {cards.map((card, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => selectCard(idx, true)}
                  aria-pressed={isActive}
                  className="flex cursor-pointer flex-col items-start rounded-lg border border-[#E5E5E7] bg-white p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B38] dark:border-[#1E1E22] dark:bg-[#121215]/60"
                >
                  <span
                    className={`font-sans text-[15px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                      isBezel
                        ? isActive
                          ? 'text-[#111111] dark:text-[#FFFFFF]'
                          : 'text-[#71717A] dark:text-[#A1A1AA]'
                        : isActive
                          ? 'text-[#B45309] dark:text-[#E5A93C]'
                          : 'text-[#71717A]'
                    }`}
                  >
                    {card.bottomTitle}
                  </span>
                  <span
                    className={`mt-0.5 text-[13px] transition-colors duration-300 ${
                      isBezel
                        ? isActive
                          ? 'text-[#52525B] dark:text-[#A1A1AA]'
                          : 'text-[#8E8E93] dark:text-[#71717A]'
                        : isActive
                          ? 'text-[#111111] dark:text-[#D4D4D8]'
                          : 'text-[#8E8E93] dark:text-[#52525B]'
                    }`}
                  >
                    {card.subtitle}
                  </span>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                      isBezel
                        ? card.isEmeraldStatus
                          ? 'text-[#111111] dark:text-[#E4E4E7]'
                          : 'text-[#71717A]'
                        : isActive
                          ? 'text-[#52525B] dark:text-[#A1A1AA]'
                          : 'text-[#A1A1AA] dark:text-[#3F3F46]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={
                        card.isEmeraldStatus
                          ? { filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.65))' }
                          : undefined
                      }
                      className={
                        card.isEmeraldStatus
                          ? 'text-[#10B981]'
                          : isBezel
                            ? 'text-[#71717A]'
                            : isActive
                              ? 'text-[#B45309] dark:text-[#E5A93C]'
                              : 'text-[#A1A1AA] dark:text-[#52525B]'
                      }
                    >
                      {isBezel ? (card.isEmeraldStatus ? '●' : '○') : card.isEmeraldStatus ? '●' : '◆'}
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
