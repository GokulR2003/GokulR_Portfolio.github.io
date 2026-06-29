'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Animated FIR/MAC datapath with concurrent error detection.
 *
 * Cycle:
 *   1. Lines draw themselves (0-1.6s)
 *   2. Normal operation: bits flow left-to-right, output matches (1.6-3.6s)
 *   3. Fault injected: one register flips, comparator triggers, ERROR LED blinks (3.6-5.6s)
 *   4. Reset (5.6-6.6s), loop.
 */
export default function DatapathHero() {
    const [phase, setPhase] = useState<'draw' | 'normal' | 'fault' | 'reset'>('draw');

    useEffect(() => {
        const seq = [
            { ms: 1700, next: 'normal' as const },
            { ms: 2000, next: 'fault' as const },
            { ms: 2200, next: 'reset' as const },
            { ms: 800, next: 'draw' as const },
        ];
        let i = 0;
        let timer: NodeJS.Timeout;
        const tick = () => {
            timer = setTimeout(() => {
                setPhase(seq[i].next);
                i = (i + 1) % seq.length;
                tick();
            }, seq[i].ms);
        };
        tick();
        return () => clearTimeout(timer);
    }, []);

    const stroke = 'var(--ink)';
    const strokeSoft = 'var(--ink-soft)';
    const accent = 'var(--blueprint)';
    const rust = 'var(--rust)';

    return (
        <div style={{ position: 'relative', width: '100%' }}>
            <svg
                viewBox="0 0 460 320"
                width="100%"
                height="auto"
                style={{ display: 'block' }}
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Background sheet ticks */}
                <g opacity="0.18">
                    {[40, 100, 160, 220, 280, 340, 400].map((x) => (
                        <line key={`tx-${x}`} x1={x} y1="296" x2={x} y2="302" stroke={stroke} strokeWidth="0.6" />
                    ))}
                    {[40, 100, 160, 220, 280].map((y) => (
                        <line key={`ty-${y}`} x1="6" y1={y} x2="12" y2={y} stroke={stroke} strokeWidth="0.6" />
                    ))}
                </g>

                {/* Title block (top-left mini) */}
                <g>
                    <rect x="14" y="14" width="174" height="34" fill="none" stroke={stroke} strokeWidth="1" />
                    <line x1="14" y1="28" x2="188" y2="28" stroke={stroke} strokeWidth="1" />
                    <line x1="68" y1="14" x2="68" y2="48" stroke={stroke} strokeWidth="1" />
                    <text x="20" y="24" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="var(--ink-muted)">FIG.1</text>
                    <text x="72" y="24" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="var(--ink-muted)">FIR / MAC · CED</text>
                    <text x="20" y="42" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={rust} fontWeight="700">REV.01</text>
                    <text x="72" y="42" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={stroke} fontWeight="600">ZERO-DSP CED</text>
                </g>

                {/* Dimension callout — overall span */}
                <g opacity="0.7">
                    <line x1="46" y1="74" x2="414" y2="74" stroke={accent} strokeWidth="0.8" />
                    <line x1="46" y1="70" x2="46" y2="78" stroke={accent} strokeWidth="0.8" />
                    <line x1="414" y1="70" x2="414" y2="78" stroke={accent} strokeWidth="0.8" />
                    <text x="230" y="68" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill={accent}>368 mm · primary datapath</text>
                </g>

                {/* INPUT REG */}
                <DrawBlock x={32} y={104} w={62} h={44} label="REG[k]" sub="x_in" delay={0} />

                {/* MULT */}
                <DrawBlock x={120} y={104} w={56} h={44} label="×" sub="coef" delay={0.18} />

                {/* ADDER */}
                <DrawBlock x={200} y={104} w={56} h={44} label="+" sub="acc" delay={0.36} />

                {/* OUTPUT REG */}
                <DrawBlock x={280} y={104} w={62} h={44} label="REG[k+1]" sub="y_out" delay={0.54} />

                {/* COMPARATOR */}
                <DrawBlock x={368} y={104} w={62} h={44} label="≠ ?" sub="CED" delay={0.72} isCheck />

                {/* Shadow datapath (mirror) */}
                <DrawBlock x={120} y={216} w={56} h={44} label="×̃" sub="coef" delay={0.27} dim />
                <DrawBlock x={200} y={216} w={56} h={44} label="+̃" sub="acc" delay={0.45} dim />
                <DrawBlock x={280} y={216} w={62} h={44} label="REG̃" sub="y_check" delay={0.63} dim />

                {/* Connections */}
                <ConnLine d="M 94 126 L 120 126" delay={0.2} />
                <ConnLine d="M 176 126 L 200 126" delay={0.38} />
                <ConnLine d="M 256 126 L 280 126" delay={0.56} />
                <ConnLine d="M 342 126 L 368 126" delay={0.74} />

                {/* Mirror branch + connections */}
                <ConnLine d="M 63 148 L 63 238 L 120 238" delay={0.28} dim />
                <ConnLine d="M 176 238 L 200 238" delay={0.46} dim />
                <ConnLine d="M 256 238 L 280 238" delay={0.64} dim />
                <ConnLine d="M 342 238 L 386 238 L 386 148" delay={0.78} dim />

                {/* Bit dot — flows down primary path */}
                {(phase === 'normal' || phase === 'fault') && (
                    <motion.circle
                        cx={94}
                        cy={126}
                        r={4}
                        fill={rust}
                        initial={{ cx: 94, opacity: 0.95 }}
                        animate={{ cx: 342, opacity: [0.95, 1, 0.95] }}
                        transition={{ duration: 1.6, ease: 'easeInOut', repeat: phase === 'normal' ? Infinity : 0 }}
                    />
                )}

                {/* ERROR FLAG LED + label */}
                <g transform="translate(388,200)">
                    <circle
                        cx={20}
                        cy={20}
                        r={9}
                        fill={phase === 'fault' ? rust : 'transparent'}
                        stroke={phase === 'fault' ? rust : strokeSoft}
                        strokeWidth="1.4"
                        className={phase === 'fault' ? 'error-blink' : ''}
                    />
                    {/* Crosshair tick over LED */}
                    <line x1="20" y1="5" x2="20" y2="35" stroke={strokeSoft} strokeWidth="0.4" opacity="0.5" />
                    <line x1="5" y1="20" x2="35" y2="20" stroke={strokeSoft} strokeWidth="0.4" opacity="0.5" />
                    <text x={44} y={18} fontFamily="JetBrains Mono, monospace" fontSize="8" fill={stroke} fontWeight="600">ERROR_FLAG</text>
                    <text x={44} y={30} fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill={phase === 'fault' ? rust : 'var(--ink-muted)'}>
                        {phase === 'fault' ? '◆ ASSERTED' : '○ inactive'}
                    </text>
                </g>

                {/* Bottom legend / caption */}
                <g>
                    <line x1="14" y1="296" x2="446" y2="296" stroke={stroke} strokeWidth="0.6" opacity="0.5" />
                    <text x="14" y="310" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="var(--ink-muted)">
                        // single-bit upset coverage: 100% · DSP blocks used: 0
                    </text>
                </g>
            </svg>
        </div>
    );
}

/* ---------- Helper components ---------- */

function DrawBlock({
    x,
    y,
    w,
    h,
    label,
    sub,
    delay,
    dim,
    isCheck,
}: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    sub: string;
    delay: number;
    dim?: boolean;
    isCheck?: boolean;
}) {
    const stroke = isCheck ? 'var(--rust)' : 'var(--ink)';
    return (
        <g>
            <motion.rect
                x={x}
                y={y}
                width={w}
                height={h}
                fill="var(--paper)"
                stroke={stroke}
                strokeWidth={dim ? 1 : 1.4}
                strokeDasharray={dim ? '3 3' : undefined}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: dim ? 0.6 : 1 }}
                transition={{ delay, duration: 0.55, ease: 'easeOut' }}
            />
            <motion.text
                x={x + w / 2}
                y={y + h / 2 + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="13"
                fontWeight="700"
                fill={isCheck ? 'var(--rust)' : 'var(--ink)'}
                opacity={dim ? 0.5 : 1}
                initial={{ opacity: 0 }}
                animate={{ opacity: dim ? 0.5 : 1 }}
                transition={{ delay: delay + 0.35, duration: 0.3 }}
            >
                {label}
            </motion.text>
            <motion.text
                x={x + w / 2}
                y={y + h + 11}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="6"
                fill="var(--ink-muted)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.45, duration: 0.25 }}
            >
                {sub}
            </motion.text>
        </g>
    );
}

function ConnLine({ d, delay, dim }: { d: string; delay: number; dim?: boolean }) {
    return (
        <motion.path
            d={d}
            stroke={dim ? 'var(--ink-soft)' : 'var(--ink)'}
            strokeWidth={dim ? 1 : 1.4}
            strokeDasharray={dim ? '3 3' : undefined}
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: dim ? 0.55 : 1 }}
            transition={{ delay, duration: 0.5, ease: 'easeOut' }}
        />
    );
}
