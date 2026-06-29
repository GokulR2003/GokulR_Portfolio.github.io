'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';

type Entry = {
    date: string;
    org: string;
    role: string;
    summary: string;
    location?: string;
    status?: { label: string; color: string };
    bullets?: string[];
};

const entries: Entry[] = [
    {
        date: 'Jun 2025 — Oct 2025',
        org: 'IIT Information Technology (IIIT), Tiruchirappalli',
        role: 'Research Intern — Digital Hardware Systems',
        location: 'Tiruchirappalli, TN',
        summary:
            "Conducted the edge-AI / quantized-inference research that produced the Scientific Reports paper, within India's MeitY Chips-to-Startup (C2S) national semiconductor-skilling initiative. Translated optimised models into RTL designs; performed functional verification and timing analysis using ModelSim and Quartus Prime.",
        status: { label: 'MeitY C2S', color: 'var(--blueprint)' },
    },
    {
        date: 'Aug 2024 — Dec 2024',
        org: 'Ministry of Heavy Industries × SASTRA University',
        role: 'Electronics Manufacturing Programme — PCB & Power Circuits',
        location: 'Thanjavur, TN',
        summary:
            'Designed and fabricated multilayer PCBs for AC-DC supplies and digital control circuits. Applied DFM rules, component tolerance analysis, and IPC-A-610 inspection throughout build and test. Built component-selection judgment from datasheets: capacitor ESR/voltage derating, inductor saturation current, MOSFET Rds(on) and thermal trade-offs, gate-drive requirements.',
    },
    {
        date: 'Aug 2023 — May 2027',
        org: 'SASTRA Deemed University',
        role: 'B.Tech, Electrical & Electronics Engineering (SG & EV)',
        location: 'Thanjavur, TN',
        summary:
            'Coursework: Digital System Design, VLSI Design, Microprocessors & Microcontrollers, Power Electronics, Control Systems, Embedded Systems. CGPA 7.6 / 10.0.',
        bullets: [
            'Winner — RTL Hackathon, ChipIn @ SASTRA (60+ participants)',
            'Conducted a KiCad PCB Design workshop for 120+ students at SASTRA',
            'Smart India Hackathon (SIH) 2024 — National Nominee, internal-round winner',
        ],
    },
    {
        date: 'Jan 2023 — May 2027',
        org: 'Indian Institute of Technology (IIT) Madras',
        role: 'B.S. Data Science & Applications · Online Degree',
        location: 'In progress',
        summary:
            'Concurrent online B.S. complementing the EEE degree with rigour in statistics, programming, and ML — the foundation that made the published edge-AI work possible.',
    },
];

export default function Experience() {
    return (
        <section id="experience" className="section" style={{ background: 'rgba(236, 227, 208, 0.35)' }}>
            <div className="container">
                <TitleBlock number="05" title="Experience" sheet="05 / 08" />

                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    style={{
                        fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                        lineHeight: 1.2,
                        letterSpacing: '-0.025em',
                        maxWidth: 720,
                        marginBottom: 56,
                    }}
                >
                    Two government research programmes, two universities, one consistent direction.
                </motion.h2>

                {/* Timeline */}
                <div style={{ position: 'relative', paddingLeft: 28 }}>
                    {/* Spine */}
                    <div
                        style={{
                            position: 'absolute',
                            left: 7,
                            top: 8,
                            bottom: 8,
                            width: 1.5,
                            background:
                                'repeating-linear-gradient(to bottom, var(--ink) 0 6px, transparent 6px 12px)',
                        }}
                    />

                    {entries.map((e, i) => (
                        <motion.div
                            key={e.org + i}
                            initial={{ opacity: 0, x: 12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            style={{ position: 'relative', marginBottom: 40 }}
                        >
                            {/* Node */}
                            <div
                                style={{
                                    position: 'absolute',
                                    left: -28,
                                    top: 6,
                                    width: 16,
                                    height: 16,
                                    border: '1.5px solid var(--ink)',
                                    background: 'var(--paper)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <div
                                    style={{
                                        width: 6,
                                        height: 6,
                                        background: e.status ? 'var(--rust)' : 'var(--ink)',
                                    }}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'baseline', marginBottom: 8 }}>
                                <div
                                    style={{
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.7rem',
                                        color: 'var(--ink-muted)',
                                        letterSpacing: '0.08em',
                                        minWidth: 160,
                                    }}
                                >
                                    {e.date}
                                </div>
                                <div style={{ flex: 1, minWidth: 280 }}>
                                    <div
                                        style={{
                                            fontFamily: 'Space Grotesk, sans-serif',
                                            fontSize: '1.1rem',
                                            fontWeight: 700,
                                            color: 'var(--ink)',
                                            lineHeight: 1.3,
                                            marginBottom: 4,
                                        }}
                                    >
                                        {e.role}
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 12,
                                            flexWrap: 'wrap',
                                            marginBottom: 10,
                                        }}
                                    >
                                        <span style={{ fontWeight: 600, color: 'var(--rust)', fontSize: '0.9rem' }}>
                                            {e.org}
                                        </span>
                                        {e.location && (
                                            <span
                                                style={{
                                                    fontFamily: 'JetBrains Mono, monospace',
                                                    fontSize: '0.7rem',
                                                    color: 'var(--ink-muted)',
                                                }}
                                            >
                                                · {e.location}
                                            </span>
                                        )}
                                        {e.status && (
                                            <span
                                                className="rev-stamp"
                                                style={{
                                                    borderColor: e.status.color,
                                                    color: e.status.color,
                                                    fontSize: '0.55rem',
                                                }}
                                            >
                                                {e.status.label}
                                            </span>
                                        )}
                                    </div>
                                    <p
                                        style={{
                                            color: 'var(--ink-soft)',
                                            lineHeight: 1.65,
                                            fontSize: '0.92rem',
                                        }}
                                    >
                                        {e.summary}
                                    </p>

                                    {e.bullets && (
                                        <ul style={{ listStyle: 'none', marginTop: 12, padding: 0 }}>
                                            {e.bullets.map((b) => (
                                                <li
                                                    key={b}
                                                    style={{
                                                        display: 'flex',
                                                        gap: 10,
                                                        alignItems: 'flex-start',
                                                        color: 'var(--ink-soft)',
                                                        fontSize: '0.88rem',
                                                        lineHeight: 1.6,
                                                        marginTop: 6,
                                                    }}
                                                >
                                                    <span style={{ color: 'var(--rust)', fontFamily: 'JetBrains Mono, monospace', flexShrink: 0 }}>
                                                        ▸
                                                    </span>
                                                    <span>{b}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
