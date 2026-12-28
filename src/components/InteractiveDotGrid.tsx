import { useEffect, useRef } from 'react';
import { DotGridConfig } from '../data/portfolio';

interface InteractiveDotGridProps {
  config: DotGridConfig;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Full-viewport magnifying dot-matrix canvas over a plain white background.
 * Around the cursor, both the dots and the gaps between them smoothly expand
 * using a radial lens displacement curve. Includes subtle click ripple waves.
 */
export function InteractiveDotGrid({ config }: InteractiveDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const configRef = useRef<DotGridConfig>(config);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Precomputed base dot coordinates packed into flat Float32Array (x, y) to avoid allocations in RAF
    let dotCoords = new Float32Array(0);
    let dotCount = 0;
    let lastGap = -1;

    const rebuildGrid = () => {
      const gap = Math.max(16, configRef.current.gap);
      lastGap = gap;
      const pad = gap * 2;
      const cols = Math.ceil((width + pad * 2) / gap) + 1;
      const rows = Math.ceil((height + pad * 2) / gap) + 1;
      const offsetX = ((width - (cols - 1) * gap) / 2);
      const offsetY = ((height - (rows - 1) * gap) / 2);

      const total = cols * rows;
      dotCoords = new Float32Array(total * 2);
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * gap;
        for (let c = 0; c < cols; c++) {
          dotCoords[idx++] = offsetX + c * gap;
          dotCoords[idx++] = y;
        }
      }
      dotCount = total;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGrid();
    };

    // Smoothed pointer state
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: width / 2,
      y: height / 2,
      active: false,
      strength: 0,
    };

    const ripples: Ripple[] = [];

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!configRef.current.ripplesEnabled || prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.75,
      });
      if (ripples.length > 5) {
        ripples.shift();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;

    const renderStatic = () => {
      const cfg = configRef.current;
      if (Math.abs(cfg.gap - lastGap) > 0.1) {
        rebuildGrid();
      }
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(10, 10, 10, 0.16)';
      ctx.beginPath();
      const baseR = cfg.baseRadius;
      for (let i = 0; i < dotCount; i++) {
        const bx = dotCoords[i * 2];
        const by = dotCoords[i * 2 + 1];
        if (bx < -10 || bx > width + 10 || by < -10 || by > height + 10) continue;
        ctx.moveTo(bx + baseR, by);
        ctx.arc(bx, by, baseR, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    if (prefersReducedMotion) {
      renderStatic();
    }

    const animate = () => {
      const cfg = configRef.current;
      if (Math.abs(cfg.gap - lastGap) > 0.1) {
        rebuildGrid();
      }

      if (prefersReducedMotion) {
        renderStatic();
        rafId = window.requestAnimationFrame(animate);
        return;
      }

      // Smooth lerp for cursor coordinates and hover strength
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.1;
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.16;
        pointer.y += (pointer.targetY - pointer.y) * 0.16;
      }

      // Update active ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        ripples[r].radius += 6.5;
        ripples[r].alpha *= 0.945;
        if (ripples[r].alpha < 0.02 || ripples[r].radius > Math.max(width, height) * 0.9) {
          ripples.splice(r, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      const lensR = cfg.lensRadius;
      const lensRSq = lensR * lensR;
      const baseR = cfg.baseRadius;
      const extraR = Math.max(0, cfg.maxRadius - baseR);
      const pushStrength = cfg.pushStrength;
      const pStrength = pointer.strength;
      const px = pointer.x;
      const py = pointer.y;
      const hasRipples = ripples.length > 0;

      // Batch unaffected background dots into one path for blazing 60fps performance
      ctx.fillStyle = 'rgba(10, 10, 10, 0.17)';
      ctx.beginPath();

      // Store affected dots in flat reusable checks without object allocations
      for (let i = 0; i < dotCount; i++) {
        const bx = dotCoords[i * 2];
        const by = dotCoords[i * 2 + 1];

        const dx = bx - px;
        const dy = by - py;
        const distSq = dx * dx + dy * dy;

        const inLens = pStrength > 0.01 && distSq < lensRSq;
        let nearRipple = false;
        if (hasRipples) {
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const rx = bx - rp.x;
            const ry = by - rp.y;
            const rDist = Math.sqrt(rx * rx + ry * ry);
            if (Math.abs(rDist - rp.radius) < 52) {
              nearRipple = true;
              break;
            }
          }
        }

        if (!inLens && !nearRipple) {
          if (bx < -10 || bx > width + 10 || by < -10 || by > height + 10) continue;
          ctx.moveTo(bx + baseR, by);
          ctx.arc(bx, by, baseR, 0, Math.PI * 2);
          continue;
        }
      }
      ctx.fill();

      // Second pass: render only magnified/rippled dots individually for crisp alpha & size control
      for (let i = 0; i < dotCount; i++) {
        const bx = dotCoords[i * 2];
        const by = dotCoords[i * 2 + 1];

        const dx = bx - px;
        const dy = by - py;
        const distSq = dx * dx + dy * dy;

        let drawX = bx;
        let drawY = by;
        let radius = baseR;
        let alpha = 0.17;
        let affected = false;

        if (pStrength > 0.01 && distSq < lensRSq) {
          affected = true;
          const d = Math.sqrt(distSq);
          const norm = d / lensR; // 0 at cursor, 1 at edge of lens

          // Cosine bell makes dot radius smoothly largest right under cursor
          const lensFactor = Math.cos(norm * Math.PI * 0.5);
          const smoothScale = lensFactor * lensFactor * pStrength;

          // Sine dome pushes surrounding dots outward smoothly so gaps visibly widen around cursor
          // while dot right at cursor (d === 0) stays anchored cleanly
          if (d > 0.001) {
            const pushAmount = Math.sin(norm * Math.PI) * pushStrength * pStrength;
            drawX += (dx / d) * pushAmount;
            drawY += (dy / d) * pushAmount;
          }

          radius = baseR + extraR * smoothScale;
          alpha = 0.17 + 0.68 * smoothScale;
        }

        if (hasRipples) {
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const rx = bx - rp.x;
            const ry = by - rp.y;
            const rDist = Math.sqrt(rx * rx + ry * ry);
            const band = Math.abs(rDist - rp.radius);
            if (band < 52) {
              affected = true;
              const wave = Math.cos((band / 52) * Math.PI * 0.5);
              const power = wave * rp.alpha;
              if (rDist > 0.001) {
                drawX += (rx / rDist) * power * 7;
                drawY += (ry / rDist) * power * 7;
              }
              radius += power * 2.1;
              alpha = Math.min(0.92, alpha + power * 0.45);
            }
          }
        }

        if (!affected) continue;
        if (drawX < -20 || drawX > width + 20 || drawY < -20 || drawY > height + 20) continue;

        ctx.fillStyle = `rgba(10, 10, 10, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Faint hairline ring around lens edge when active for optical magnifying clarity
      if (pStrength > 0.04) {
        ctx.strokeStyle = `rgba(10, 10, 10, ${(0.045 * pStrength).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, lensR * 0.92, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none bg-white"
    />
  );
}
