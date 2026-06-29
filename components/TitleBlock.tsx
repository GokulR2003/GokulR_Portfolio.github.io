'use client';

import { motion } from 'framer-motion';

interface TitleBlockProps {
    number: string;       // "01"
    title: string;        // "RESEARCH & PUBLICATIONS"
    scale?: string;       // "1:1"
    sheet?: string;       // "03 / 08"
}

export default function TitleBlock({ number, title, scale = '1:1', sheet = '—' }: TitleBlockProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            style={{
                display: 'inline-flex',
                border: '1.5px solid var(--ink)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 32,
                background: 'var(--paper)',
            }}
        >
            <div style={{
                padding: '10px 18px',
                borderRight: '1.5px solid var(--ink)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>No.</span>
                <span style={{ color: 'var(--rust)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em' }}>{number}</span>
            </div>
            <div style={{
                padding: '10px 24px',
                borderRight: '1.5px solid var(--ink)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>Section</span>
                <span style={{ color: 'var(--ink)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.12em' }}>{title}</span>
            </div>
            <div style={{
                padding: '10px 16px',
                borderRight: '1.5px solid var(--ink)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>Scale</span>
                <span style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.7rem' }}>{scale}</span>
            </div>
            <div style={{
                padding: '10px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>Sheet</span>
                <span style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.7rem' }}>{sheet}</span>
            </div>
        </motion.div>
    );
}
