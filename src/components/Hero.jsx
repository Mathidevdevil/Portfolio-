import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileText, Mail } from 'lucide-react';
import { portfolioContent, portfolioData } from '../data/portfolio.js';
import HeroCircuitCanvas from './HeroCircuitCanvas.jsx';
import HeroChipAssembly from './HeroChipAssembly.jsx';

const heroActionIcons = {
  projects: ArrowDownRight,
  resume: FileText,
  contact: Mail,
};

export default function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isSmallScreen, setIsSmallScreen] = useState(
    () => (typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false),
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const updateScreen = (event) => setIsSmallScreen(event.matches);
    setIsSmallScreen(mq.matches);
    mq.addEventListener('change', updateScreen);
    return () => mq.removeEventListener('change', updateScreen);
  }, []);

  const canRenderVideo = !prefersReducedMotion && !isSmallScreen && !videoFailed;
  const showFallbackCanvas = !prefersReducedMotion && (isSmallScreen || videoFailed || !videoReady);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.11,
        delayChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.65,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <>
      <section
        id="home"
        className="portfolio-hero overflow-x-hidden"
        aria-labelledby="hero-title"
      >
        {/* Background Layer (z-index: 0): Poster + Video or PCB Circuit Fallback */}
        <div className="hero-media-layer" aria-hidden="true">
          <img
            className="hero-poster-bg"
            src="/videos/hero-poster.jpg"
            alt=""
            decoding="async"
            fetchpriority="high"
          />

          {showFallbackCanvas && (
            <HeroCircuitCanvas reducedMotion={prefersReducedMotion} />
          )}

          {canRenderVideo && (
            <video
              className={`hero-video-bg${videoReady ? ' is-ready' : ''}`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/videos/hero-poster.jpg"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
            >
              <source
                src="/videos/hero-bg.webm"
                type="video/webm"
              />
              <source
                src="/videos/hero-bg.mp4"
                type="video/mp4"
                onError={() => setVideoFailed(true)}
              />
            </video>
          )}
        </div>

        {/* Dark Gradient + Subtle Blue Radial Glow Overlay (z-index: 1) */}
        <div className="hero-video-overlay" aria-hidden="true" />

        {/* Foreground Content (z-index: 2) */}
        <div className="hero-layout grid grid-cols-1 items-center gap-4 sm:gap-8 lg:grid-cols-[minmax(0,50%)_minmax(0,50%)] lg:gap-6">
          <motion.div
            className="hero-content mx-auto pt-24 text-center sm:pt-28 md:pt-0 lg:mx-0 lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-badge-row flex justify-center lg:justify-start" variants={itemVariants}>
              <span className="hero-status-pill">
                <span className="hero-status-dot" aria-hidden="true" />
                {portfolioContent.heroBadge}
              </span>
            </motion.div>

            <motion.h1 id="hero-title" className="hero-title mx-auto lg:mx-0" variants={itemVariants}>
              {portfolioData.name}
              <span className="hero-title-role hero-gradient-text">{portfolioContent.heroLabel}</span>
            </motion.h1>

            <motion.p className="hero-tagline mx-auto lg:mx-0" variants={itemVariants}>
              {portfolioContent.heroTagline}
            </motion.p>

            <motion.div className="hero-actions justify-center lg:justify-start" variants={itemVariants}>
              {portfolioContent.heroActions.map(({ label, href, icon }, index) => {
                const Icon = heroActionIcons[icon] || ArrowDownRight;
                const isExternal = href.startsWith('https://');
                const variantClass = index === 0 ? 'hero-button-primary' : 'hero-button-ghost';

                return (
                  <a
                    key={label}
                    className={`hero-button ${variantClass}`}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {label}
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full"
          >
            <HeroChipAssembly />
          </motion.div>
        </div>
      </section>

      {/* Scrolling Technical Keyword Strip directly below Hero */}
      <div className="hero-marquee-strip" aria-label="Technical skills">
        <div className="hero-marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="hero-marquee-group"
              aria-hidden={dupIndex === 1}
            >
              {portfolioContent.heroMarqueeSkills.map((skill) => (
                <React.Fragment key={`${dupIndex}-${skill}`}>
                  <span className="hero-marquee-item">{skill}</span>
                  <span className="hero-marquee-dot" aria-hidden="true">·</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
