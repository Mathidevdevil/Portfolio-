import React, { useEffect, useRef } from 'react';

/**
 * Generates deterministic right-angle PCB traces and light-pulse runners
 * sized to the current hero viewport.
 */
function buildCircuitGraph(width, height) {
  const cell = width < 768 ? 44 : 56;
  const cols = Math.max(6, Math.ceil(width / cell));
  const rows = Math.max(5, Math.ceil(height / cell));
  const traceCount = width < 768 ? 16 : 26;
  const traces = [];

  // Deterministic pseudo-random generator so resize redraws stay cohesive
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < traceCount; i += 1) {
    const startCol = Math.floor(nextRand() * cols);
    const startRow = Math.floor(nextRand() * rows);
    const segments = 2 + Math.floor(nextRand() * 3);
    const points = [{ x: startCol * cell, y: startRow * cell }];

    let curCol = startCol;
    let curRow = startRow;
    let horizontal = i % 2 === 0;

    for (let s = 0; s < segments; s += 1) {
      const span = 1 + Math.floor(nextRand() * 4);
      const dir = nextRand() > 0.45 ? 1 : -1;
      if (horizontal) {
        curCol = Math.max(0, Math.min(cols, curCol + dir * span));
      } else {
        curRow = Math.max(0, Math.min(rows, curRow + dir * span));
      }
      const nextPt = { x: curCol * cell, y: curRow * cell };
      const prevPt = points[points.length - 1];
      if (nextPt.x !== prevPt.x || nextPt.y !== prevPt.y) {
        points.push(nextPt);
      }
      horizontal = !horizontal;
    }

    if (points.length < 2) continue;

    // Precompute total trace length and cumulative segment offsets for pulse interpolation
    let totalLength = 0;
    const lengths = [];
    for (let p = 1; p < points.length; p += 1) {
      const dx = points[p].x - points[p - 1].x;
      const dy = points[p].y - points[p - 1].y;
      const len = Math.hypot(dx, dy);
      totalLength += len;
      lengths.push(len);
    }

    if (totalLength > 0) {
      traces.push({
        points,
        lengths,
        totalLength,
        phase: nextRand(),
        speed: 48 + nextRand() * 58,
      });
    }
  }

  return traces;
}

function getPointOnTrace(trace, distance) {
  let remaining = distance;
  for (let i = 0; i < trace.lengths.length; i += 1) {
    const segLen = trace.lengths[i];
    if (remaining <= segLen || i === trace.lengths.length - 1) {
      const t = segLen > 0 ? remaining / segLen : 0;
      const a = trace.points[i];
      const b = trace.points[i + 1];
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
      };
    }
    remaining -= segLen;
  }
  return trace.points[0];
}

export default function HeroCircuitCanvas({ reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let traces = [];
    let rafId = 0;
    let lastFrameTime = 0;
    let elapsed = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let isDark = document.documentElement.dataset.theme === 'dark';

    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');

    const glowSprite = document.createElement('canvas');
    glowSprite.width = 24;
    glowSprite.height = 24;
    const glowCtx = glowSprite.getContext('2d');

    const buildGlowSprite = () => {
      if (!glowCtx) return;
      glowCtx.clearRect(0, 0, 24, 24);
      const glow = glowCtx.createRadialGradient(12, 12, 0, 12, 12, 10);
      glow.addColorStop(0, isDark ? 'rgba(254, 243, 199, 0.95)' : 'rgba(180, 83, 9, 0.88)');
      glow.addColorStop(0.28, isDark ? 'rgba(251, 191, 36, 0.72)' : 'rgba(217, 119, 6, 0.45)');
      glow.addColorStop(1, isDark ? 'rgba(245, 158, 11, 0)' : 'rgba(217, 119, 6, 0)');
      glowCtx.fillStyle = glow;
      glowCtx.fillRect(0, 0, 24, 24);
    };

    const drawStaticTraces = () => {
      if (!staticCtx) return;
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      staticCtx.clearRect(0, 0, width, height);
      staticCtx.lineWidth = 1;
      staticCtx.strokeStyle = isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(180, 83, 9, 0.14)';

      for (const trace of traces) {
        staticCtx.beginPath();
        trace.points.forEach((pt, idx) => {
          if (idx === 0) staticCtx.moveTo(pt.x, pt.y);
          else staticCtx.lineTo(pt.x, pt.y);
        });
        staticCtx.stroke();

        staticCtx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.30)' : 'rgba(180, 83, 9, 0.24)';
        const start = trace.points[0];
        const end = trace.points[trace.points.length - 1];
        for (const node of [start, end]) {
          staticCtx.beginPath();
          staticCtx.arc(node.x, node.y, 2, 0, Math.PI * 2);
          staticCtx.fill();
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(staticCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timestamp) => {
      if (!isVisible || !isTabActive || reducedMotion) {
        rafId = 0;
        return;
      }

      const frameInterval = width < 768 ? 1000 / 30 : 1000 / 45;
      if (lastFrameTime && timestamp - lastFrameTime < frameInterval) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }

      const delta = lastFrameTime ? Math.min(0.05, (timestamp - lastFrameTime) / 1000) : 0.016;
      lastFrameTime = timestamp;
      elapsed += delta;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(staticCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Travelling light pulses along traces using cached radial sprite
      for (const trace of traces) {
        const dist = ((elapsed * trace.speed) + trace.phase * trace.totalLength) % trace.totalLength;
        const head = getPointOnTrace(trace, dist);
        ctx.drawImage(glowSprite, head.x - 12, head.y - 12);
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible || !isTabActive || rafId) return;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      staticCanvas.width = canvas.width;
      staticCanvas.height = canvas.height;
      traces = buildCircuitGraph(width, height);
      buildGlowSprite();
      drawStaticTraces();
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme === 'dark';
      buildGlowSprite();
      drawStaticTraces();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    resizeCanvas();
    if (!reducedMotion) {
      startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(canvas);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-circuit-canvas"
      aria-hidden="true"
    />
  );
}
