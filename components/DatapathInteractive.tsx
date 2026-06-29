'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type BlockId = 'reg_in' | 'mult' | 'adder' | 'reg_out' | 'comp' | 'mirror_mult' | 'mirror_adder' | 'mirror_reg';

const blocks: Record<BlockId, { x: number; y: number; w: number; h: number; label: string; desc: string; isMirror?: boolean; isComp?: boolean }> = {
    reg_in: { x: 40, y: 130, w: 70, h: 50, label: 'REG[k]', desc: 'Pipeline input register · 16-bit signed sample x[n]' },
    mult: { x: 140, y: 130, w: 64, h: 50, label: '×', desc: 'Multiplier · sample × coefficient h[k] · INT8×INT8 → INT16' },
    adder: { x: 234, y: 130, w: 64, h: 50, label: '+', desc: 'Adder tree node · accumulator branch of FIR sum-of-products' },
    reg_out: { x: 328, y: 130, w: 70, h: 50, label: 'REG[k+1]', desc: 'Pipeline output register · partial accumulator y[k+1]' },
    comp: { x: 428, y: 130, w: 70, h: 50, label: '≠ ?', desc: 'Cascaded comparator · compares primary path against shadow result · asserts ERROR_FLAG on mismatch', isComp: true },
    mirror_mult: { x: 140, y: 244, w: 64, h: 50, label: '×̃', desc: 'Shadow multiplier · computed in parallel from same input · enables 100% single-bit upset coverage', isMirror: true },
    mirror_adder: { x: 234, y: 244, w: 64, h: 50, label: '+̃', desc: 'Shadow adder · symmetric arithmetic path · no DSP block used', isMirror: true },
    mirror_reg: { x: 328, y: 244, w: 70, h: 50, label: 'REG̃', desc: 'Shadow output register · feeds comparator for cross-check', isMirror: true },
};

const connections: { from: BlockId | 'input'; to: BlockId; primary?: boolean }[] = [
    { from: 'input', to: 'reg_in', primary: true },
    { from: 'reg_in', to: 'mult', primary: true },
    { from: 'mult', to: 'adder', primary: true },
    { from: 'adder', to: 'reg_out', primary: true },
    { from: 'reg_out', to: 'comp', primary: true },
    { from: 'reg_in', to: 'mirror_mult' },
    { from: 'mirror_mult', to: 'mirror_adder' },
    { from: 'mirror_adder', to: 'mirror_reg' },
    { from: 'mirror_reg', to: 'comp' },
];

export default function DatapathInteractive() {
    const [hovered, setHovered] = useState<BlockId | null>(null);

    const activeDesc = hovered ? blocks[hovered].desc : 'Hover any block to inspect its role in the fault-tolerant datapath.';

    return (
        <div style={{ position: 'relative' }}>
            {/* Diagram */}
            <div
                style={{
                    background: 'var(--paper)',
                    border: '1px solid var(--paper-line-strong)',
                    padding: '24px 20px 12px',
                    position: 'relative',
                }}
            >
                <Corners />
                <svg viewBox="0 0 540 340" width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                    {/* Header strip */}
                    <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--ink-muted)" letterSpacing="2">
                        FIG.04 · ZERO-DSP FAULT-TOLERANT FIR/MAC DATAPATH
                    </text>
                    <line x1="14" y1="32" x2="526" y2="32" stroke="var(--ink)" strokeWidth="0.7" opacity="0.4" />

                    {/* Dimension callout */}
                    <g opacity="0.7">
                        <line x1="40" y1="80" x2="498" y2="80" stroke="var(--blueprint)" strokeWidth="0.7" />
                        <line x1="40" y1="76" x2="40" y2="84" stroke="var(--blueprint)" strokeWidth="0.7" />
                        <line x1="498" y1="76" x2="498" y2="84" stroke="var(--blueprint)" strokeWidth="0.7" />
                        <text x="269" y="74" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="var(--blueprint)">
                            primary datapath · 458 mm
                        </text>
                    </g>

                    {/* Input arrow */}
                    <g>
                        <text x="14" y="160" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--ink-muted)">x[n]</text>
                        <line x1="14" y1="155" x2="40" y2="155" stroke="var(--ink)" strokeWidth="1.4" />
                        <polygon points="38,151 38,159 42,155" fill="var(--ink)" />
                    </g>

                    {/* Connections */}
                    {connections.map((c, i) => {
                        if (c.from === 'input') return null;
                        const from = blocks[c.from];
                        const to = blocks[c.to];
                        const isActive = hovered === c.from || hovered === c.to;
                        const stroke = c.primary ? 'var(--ink)' : 'var(--ink-soft)';

                        let d = '';
                        if (c.from === 'reg_in' && c.to === 'mirror_mult') {
                            d = `M ${from.x + from.w / 2} ${from.y + from.h} L ${from.x + from.w / 2} ${to.y + to.h / 2} L ${to.x} ${to.y + to.h / 2}`;
                        } else if (c.from === 'mirror_reg' && c.to === 'comp') {
                            d = `M ${from.x + from.w} ${from.y + from.h / 2} L ${to.x + to.w / 2 - 8} ${from.y + from.h / 2} L ${to.x + to.w / 2 - 8} ${to.y + to.h}`;
                        } else {
                            d = `M ${from.x + from.w} ${from.y + from.h / 2} L ${to.x} ${to.y + to.h / 2}`;
                        }

                        return (
                            <motion.path
                                key={i}
                                d={d}
                                fill="none"
                                stroke={stroke}
                                strokeWidth={isActive ? 1.8 : 1.2}
                                strokeDasharray={c.primary ? undefined : '3 3'}
                                opacity={c.primary ? 1 : 0.7}
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 + i * 0.07 }}
                            />
                        );
                    })}

                    {/* Blocks */}
                    {(Object.entries(blocks) as [BlockId, typeof blocks.reg_in][]).map(([id, b], i) => {
                        const isHovered = hovered === id;
                        return (
                            <g
                                key={id}
                                style={{ cursor: 'pointer' }}
                                onMouseEnter={() => setHovered(id)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                <motion.rect
                                    x={b.x}
                                    y={b.y}
                                    width={b.w}
                                    height={b.h}
                                    fill={isHovered ? 'var(--paper-warm)' : 'var(--paper)'}
                                    stroke={b.isComp ? 'var(--rust)' : isHovered ? 'var(--rust)' : 'var(--ink)'}
                                    strokeWidth={isHovered ? 2 : b.isMirror ? 1 : 1.4}
                                    strokeDasharray={b.isMirror ? '3 3' : undefined}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: b.isMirror ? 0.7 : 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                                />
                                <text
                                    x={b.x + b.w / 2}
                                    y={b.y + b.h / 2 + 2}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fontFamily="Space Grotesk, sans-serif"
                                    fontSize="14"
                                    fontWeight="700"
                                    fill={b.isComp ? 'var(--rust)' : 'var(--ink)'}
                                    opacity={b.isMirror ? 0.6 : 1}
                                    style={{ pointerEvents: 'none' }}
                                >
                                    {b.label}
                                </text>
                            </g>
                        );
                    })}

                    {/* ERROR_FLAG output */}
                    <g>
                        <line x1="498" y1="155" x2="520" y2="155" stroke="var(--ink)" strokeWidth="1.4" />
                        <polygon points="518,151 518,159 522,155" fill="var(--ink)" />
                        <text x="498" y="142" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="var(--rust)" fontWeight="600">
                            ERROR_FLAG
                        </text>
                    </g>

                    {/* Footer */}
                    <line x1="14" y1="318" x2="526" y2="318" stroke="var(--ink)" strokeWidth="0.4" opacity="0.4" />
                    <text x="14" y="332" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="var(--ink-muted)">
                        // coverage: 100% single-bit upsets · DSP blocks: 0 · IEC 61508 SIL-2 · ISO 26262 ASIL-B
                    </text>
                </svg>
            </div>

            {/* Description strip */}
            <motion.div
                key={hovered ?? 'idle'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                    marginTop: 14,
                    padding: '14px 18px',
                    background: 'var(--paper-warm)',
                    border: '1px solid var(--paper-line-strong)',
                    borderLeft: hovered ? '3px solid var(--rust)' : '3px solid var(--ink)',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    color: 'var(--ink-soft)',
                    lineHeight: 1.55,
                    minHeight: 44,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                }}
            >
                <span style={{ color: 'var(--ink-muted)', fontSize: '0.62rem', letterSpacing: '0.1em', flexShrink: 0 }}>
                    {hovered ? `▸ ${blocks[hovered].label.toUpperCase()}` : '// HOVER'}
                </span>
                <span>{activeDesc}</span>
            </motion.div>
        </div>
    );
}

function Corners() {
    return (
        <>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 14, height: 14, borderTop: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 14, height: 14, borderTop: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 14, height: 14, borderBottom: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 14, height: 14, borderBottom: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
        </>
    );
}
