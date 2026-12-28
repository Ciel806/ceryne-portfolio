import { motion } from 'framer-motion';
import { ProjectItem } from '../data/portfolio';

interface ProjectWireframePreviewProps {
  type: ProjectItem['previewType'];
  active: boolean;
}

/**
 * Minimalist monochrome architectural wireframe previews tailored for each project.
 * Keeps the plain white aesthetic consistent while animating subtly on active cards.
 */
export function ProjectWireframePreview({ type, active }: ProjectWireframePreviewProps) {
  const pulse = active
    ? { scale: [1, 1.03, 1], opacity: [0.85, 1, 0.85] }
    : { scale: 1, opacity: 0.7 };

  switch (type) {
    case 'radioactive':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          <line x1="16" y1="22" x2="264" y2="22" stroke="#E4E4E7" strokeWidth="1" />
          <circle cx="24" cy="14" r="3" fill="#0A0A0A" />
          <rect x="34" y="12" width="44" height="4" rx="2" fill="#A1A1AA" />
          <rect x="218" y="10" width="42" height="8" rx="4" fill="#0A0A0A" />
          {/* Broadcast concentric rings */}
          <motion.circle
            cx="140"
            cy="68"
            r="34"
            fill="none"
            stroke="#D4D4D8"
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={active ? { rotate: 360 } : { rotate: 0 }}
            transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
            style={{ originX: '140px', originY: '68px' }}
          />
          <motion.circle
            cx="140"
            cy="68"
            r="22"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="1.2"
            animate={pulse}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          />
          <circle cx="140" cy="68" r="6" fill="#0A0A0A" />
          {/* Side waveform bars */}
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 14 + (i % 3) * 10;
            return (
              <motion.rect
                key={`l-${i}`}
                x={26 + i * 10}
                y={68 - h / 2}
                width="4"
                height={h}
                rx="2"
                fill="#0A0A0A"
                fillOpacity={0.25 + i * 0.12}
                animate={
                  active
                    ? { scaleY: [0.6, 1.2, 0.7] }
                    : { scaleY: 1 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.4,
                  delay: i * 0.12,
                  ease: 'easeInOut',
                }}
                style={{ originY: '68px' }}
              />
            );
          })}
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 14 + ((4 - i) % 3) * 10;
            return (
              <motion.rect
                key={`r-${i}`}
                x={208 + i * 10}
                y={68 - h / 2}
                width="4"
                height={h}
                rx="2"
                fill="#0A0A0A"
                fillOpacity={0.75 - i * 0.12}
                animate={
                  active
                    ? { scaleY: [1.1, 0.65, 1.15] }
                    : { scaleY: 1 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: i * 0.1,
                  ease: 'easeInOut',
                }}
                style={{ originY: '68px' }}
              />
            );
          })}
        </svg>
      );

    case 'portfolio':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          {/* Subtle dot grid pattern */}
          {Array.from({ length: 11 }).map((_, c) =>
            Array.from({ length: 5 }).map((__, r) => {
              const cx = 20 + c * 24;
              const cy = 16 + r * 22;
              const dist = Math.hypot(cx - 140, cy - 60);
              const rad = dist < 50 ? 2.6 : 1.1;
              return (
                <circle
                  key={`${c}-${r}`}
                  cx={cx}
                  cy={cy}
                  r={rad}
                  fill="#0A0A0A"
                  fillOpacity={dist < 50 ? 0.5 : 0.14}
                />
              );
            })
          )}
          <rect
            x="78"
            y="34"
            width="124"
            height="52"
            rx="10"
            fill="#FFFFFF"
            stroke="#0A0A0A"
            strokeWidth="1.2"
          />
          <rect x="96" y="48" width="60" height="8" rx="2" fill="#0A0A0A" />
          <rect x="96" y="62" width="88" height="4" rx="2" fill="#D4D4D8" />
          <motion.circle
            cx="182"
            cy="52"
            r="6"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="1.2"
            animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            style={{ originX: '182px', originY: '52px' }}
          />
          <text
            x="96"
            y="77"
            fill="#52525B"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
          >
            LIGHTHOUSE 100
          </text>
        </svg>
      );

    case 'nyx':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          {/* Filter bar */}
          <rect x="20" y="16" width="240" height="18" rx="9" fill="#FFFFFF" stroke="#E4E4E7" />
          <rect x="28" y="22" width="38" height="6" rx="3" fill="#0A0A0A" />
          <rect x="74" y="22" width="32" height="6" rx="3" fill="#E4E4E7" />
          <rect x="114" y="22" width="32" height="6" rx="3" fill="#E4E4E7" />
          <rect x="220" y="20" width="34" height="10" rx="5" fill="#0A0A0A" />
          {/* Room cards grid */}
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              animate={active ? { y: [0, i === 1 ? -4 : -1.5, 0] } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 2.6, delay: i * 0.2 }}
            >
              <rect
                x={20 + i * 82}
                y="46"
                width="74"
                height="58"
                rx="8"
                fill="#FFFFFF"
                stroke={i === 1 ? '#0A0A0A' : '#E4E4E7'}
                strokeWidth={i === 1 ? '1.3' : '1'}
              />
              <rect
                x={26 + i * 82}
                y="52"
                width="62"
                height="28"
                rx="4"
                fill={i === 1 ? '#0A0A0A' : '#F4F4F5'}
                fillOpacity={i === 1 ? 0.08 : 1}
              />
              <rect x={26 + i * 82} y="86" width="40" height="5" rx="2" fill="#0A0A0A" />
              <rect x={26 + i * 82} y="94" width="26" height="4" rx="2" fill="#A1A1AA" />
            </motion.g>
          ))}
        </svg>
      );

    case 'gamesvault':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          <g>
            <rect x="22" y="18" width="108" height="84" rx="10" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
            <rect x="30" y="26" width="92" height="42" rx="6" fill="#0A0A0A" fillOpacity="0.06" />
            <polygon points="76,36 86,47 76,58 66,47" fill="none" stroke="#0A0A0A" strokeWidth="1.2" />
            <rect x="30" y="76" width="54" height="6" rx="2" fill="#0A0A0A" />
            <circle cx="114" cy="79" r="3" fill="#0A0A0A" />
            <rect x="30" y="88" width="40" height="6" rx="3" fill="#E4E4E7" />
            <rect x="76" y="88" width="44" height="6" rx="3" fill="#0A0A0A" />
          </g>
          <g>
            <rect x="142" y="18" width="116" height="38" rx="8" fill="#FFFFFF" stroke="#E4E4E7" />
            <circle cx="158" cy="37" r="8" fill="#F4F4F5" stroke="#0A0A0A" strokeWidth="1" />
            <rect x="174" y="30" width="60" height="5" rx="2" fill="#0A0A0A" />
            <rect x="174" y="40" width="38" height="4" rx="2" fill="#A1A1AA" />
            <motion.rect
              x="142"
              y="64"
              width="116"
              height="38"
              rx="8"
              fill="#FFFFFF"
              stroke="#E4E4E7"
              animate={active ? { x: [0, 3, 0] } : { x: 0 }}
              transition={{ repeat: Infinity, duration: 2.8 }}
            />
            <circle cx="158" cy="83" r="8" fill="#0A0A0A" />
            <rect x="174" y="76" width="52" height="5" rx="2" fill="#0A0A0A" />
            <rect x="174" y="86" width="44" height="4" rx="2" fill="#A1A1AA" />
          </g>
        </svg>
      );

    case 'kostelle':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          {/* Two phone outlines */}
          <rect x="76" y="14" width="56" height="96" rx="10" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1" />
          <rect x="84" y="24" width="40" height="18" rx="4" fill="#F4F4F5" />
          <rect x="84" y="48" width="40" height="6" rx="2" fill="#D4D4D8" />
          <rect x="84" y="58" width="28" height="5" rx="2" fill="#E4E4E7" />
          <motion.g
            animate={active ? { y: [0, -4, 0] } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          >
            <rect x="142" y="10" width="60" height="100" rx="12" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.4" />
            <rect x="163" y="15" width="18" height="3" rx="1.5" fill="#0A0A0A" />
            <rect x="150" y="26" width="44" height="28" rx="6" fill="#0A0A0A" fillOpacity="0.07" />
            <rect x="150" y="62" width="44" height="6" rx="2" fill="#0A0A0A" />
            <rect x="150" y="72" width="32" height="5" rx="2" fill="#A1A1AA" />
            <rect x="150" y="88" width="44" height="12" rx="6" fill="#0A0A0A" />
          </motion.g>
        </svg>
      );

    case 'debtstranding':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="120" fill="#FAFAFA" />
          {/* 3D wireframe terrain horizon */}
          <line x1="0" y1="68" x2="280" y2="68" stroke="#D4D4D8" strokeWidth="1" />
          {[-120, -70, -30, 0, 30, 70, 120].map((off) => (
            <line
              key={off}
              x1={140 + off * 0.2}
              y1="68"
              x2={140 + off * 1.4}
              y2="120"
              stroke="#E4E4E7"
              strokeWidth="1"
            />
          ))}
          {[76, 86, 98, 112].map((y) => (
            <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#E4E4E7" strokeWidth="1" />
          ))}
          {/* Isometric rotating wireframe cube */}
          <motion.g
            animate={active ? { rotate: [0, 8, -8, 0] } : { rotate: 0 }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            style={{ originX: '140px', originY: '48px' }}
          >
            <polygon points="140,22 166,36 140,50 114,36" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.3" />
            <polygon points="114,36 140,50 140,74 114,60" fill="#F4F4F5" stroke="#0A0A0A" strokeWidth="1.3" />
            <polygon points="166,36 140,50 140,74 166,60" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.3" />
          </motion.g>
        </svg>
      );
  }
}
