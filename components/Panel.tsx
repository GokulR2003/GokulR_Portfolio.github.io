'use client';

import { motion, type Variants } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

interface PanelProps {
    children: ReactNode;
    corners?: boolean;
    rev?: string;
    sheet?: string;
    style?: CSSProperties;
    className?: string;
}

const cornerVariant: Variants = {
    hidden: { opacity: 0, scale: 0.4 },
    visible: (i: number) => ({
        opacity: 1,
        scale: 1,
        transition: { delay: 0.05 + i * 0.1, duration: 0.3, ease: 'easeOut' },
    }),
};

export default function Panel({
    children,
    corners = true,
    rev,
    sheet,
    style,
    className,
}: PanelProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            style={{ position: 'relative', ...style }}
            className={className}
        >
            {corners && (
                <>
                    {[
                        { pos: { top: -1, left: -1 }, borders: { borderTop: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }, i: 0 },
                        { pos: { top: -1, right: -1 }, borders: { borderTop: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }, i: 1 },
                        { pos: { bottom: -1, right: -1 }, borders: { borderBottom: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }, i: 2 },
                        { pos: { bottom: -1, left: -1 }, borders: { borderBottom: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }, i: 3 },
                    ].map((c) => (
                        <motion.div
                            key={c.i}
                            custom={c.i}
                            variants={cornerVariant}
                            style={{
                                position: 'absolute',
                                width: 20,
                                height: 20,
                                pointerEvents: 'none',
                                zIndex: 2,
                                ...c.pos,
                                ...c.borders,
                            }}
                        />
                    ))}
                </>
            )}

            {rev && (
                <div
                    style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.6rem',
                        letterSpacing: '0.15em',
                        color: 'var(--rust)',
                        border: '1px solid var(--rust)',
                        padding: '2px 8px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        zIndex: 2,
                    }}
                >
                    {rev}
                </div>
            )}

            {sheet && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 12,
                        right: 12,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.6rem',
                        letterSpacing: '0.1em',
                        color: 'var(--ink-muted)',
                        zIndex: 2,
                    }}
                >
                    {sheet}
                </div>
            )}

            {children}
        </motion.div>
    );
}
