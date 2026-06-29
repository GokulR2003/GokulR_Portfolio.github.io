'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';

const publications = [
    {
        n: '01',
        status: 'Published',
        statusColor: 'var(--rust)',
        title:
            'Hybrid and Advanced Convolution Techniques for Highly Accurate, Reliable and Automated ECG Classification',
        venue: 'Scientific Reports',
        venueDetail: 'Nature Portfolio · Q1',
        date: 'June 2026',
        doi: '10.1038/s41598-026-55382-3',
        doiUrl: 'https://doi.org/10.1038/s41598-026-55382-3',
        summary:
            'A deep-learning framework combining dynamic kernel switching with a self-attention mechanism for ECG arrhythmia classification, evaluated on the MIT–BIH Arrhythmia database. Designed from the start for real hardware deployment — built around INT8 quantization and an FPGA-targeted inference path, not just trained for benchmark accuracy.',
        context:
            "Developed during a 5-month research internship at IIIT Tiruchirappalli under India's MeitY Chips-to-Startup (C2S) programme.",
        tags: ['Deep Learning', 'CNN', 'Self-Attention', 'INT8 Quantization', 'FPGA Inference', 'Biomedical Signal Processing'],
    },
    {
        n: '02',
        status: 'Under Review',
        statusColor: 'var(--blueprint)',
        title:
            'FPGA-Based Fault-Tolerant FIR/MAC Architecture with Zero-DSP Concurrent Error Detection',
        venue: 'Elsevier journal',
        venueDetail: 'Q2 · under review',
        date: '2026',
        doi: null as string | null,
        doiUrl: null as string | null,
        summary:
            "A fault-tolerant FIR/MAC datapath that detects 100% of single-bit pipeline-register upsets using only adder-tree logic and cascaded comparators — deliberately avoiding DSP blocks to minimize area overhead. The coverage claim isn't just simulated optimism: it's backed by a formal argument and confirmed through a structured fault-injection campaign under stuck-at and bit-flip fault models.",
        context:
            'Diagnostic coverage aligns with IEC 61508 SIL-2 and ISO 26262 ASIL-B thresholds — the same standards that govern safety-critical automotive and industrial electronics.',
        tags: ['FPGA', 'RTL Design', 'Concurrent Error Detection', 'Fault Injection', 'IEC 61508', 'ISO 26262', 'Digital Design'],
    },
];

export default function Research() {
    return (
        <section id="research" className="section" style={{ background: 'rgba(236, 227, 208, 0.35)' }}>
            <div className="container">
                <TitleBlock number="03" title="Research & Publications" sheet="03 / 08" />

                {/* Section intro */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    style={{ maxWidth: 720, marginBottom: 64 }}
                >
                    <h2
                        style={{
                            fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                            lineHeight: 1.18,
                            letterSpacing: '-0.025em',
                            marginBottom: 18,
                        }}
                    >
                        Peer-reviewed work in deployable hardware reliability.
                    </h2>
                    <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, fontSize: '1rem' }}>
                        Two papers covering the two halves of hardware-aware ML and fault-tolerant
                        digital design. Both built from the start for the constraints of real
                        silicon, not for benchmark optimism.
                    </p>
                </motion.div>

                {/* Publications */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
                    {publications.map((p, i) => (
                        <motion.article
                            key={p.n}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            style={{
                                position: 'relative',
                                display: 'grid',
                                gridTemplateColumns: '140px 1fr',
                                gap: 32,
                                padding: '36px 36px 32px',
                                background: 'var(--paper)',
                                border: '1px solid var(--paper-line-strong)',
                            }}
                            className="pub-card"
                        >
                            <CornerSet />

                            {/* Left index column */}
                            <div style={{ borderRight: '1px solid var(--paper-line-strong)', paddingRight: 24 }}>
                                <div
                                    style={{
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.58rem',
                                        letterSpacing: '0.18em',
                                        color: 'var(--ink-muted)',
                                        textTransform: 'uppercase',
                                        marginBottom: 6,
                                    }}
                                >
                                    Paper No.
                                </div>
                                <div
                                    style={{
                                        fontFamily: 'Space Grotesk, sans-serif',
                                        fontWeight: 800,
                                        fontSize: '2.4rem',
                                        color: 'var(--rust)',
                                        lineHeight: 1,
                                        marginBottom: 16,
                                    }}
                                >
                                    {p.n}
                                </div>
                                <span
                                    className="rev-stamp"
                                    style={{
                                        borderColor: p.statusColor,
                                        color: p.statusColor,
                                        fontSize: '0.58rem',
                                    }}
                                >
                                    {p.status}
                                </span>
                                <div
                                    style={{
                                        marginTop: 24,
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.62rem',
                                        color: 'var(--ink-muted)',
                                        letterSpacing: '0.04em',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    <div style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.7rem' }}>
                                        {p.venue}
                                    </div>
                                    <div>{p.venueDetail}</div>
                                    <div style={{ marginTop: 4 }}>{p.date}</div>
                                </div>
                            </div>

                            {/* Right content column */}
                            <div>
                                <h3
                                    style={{
                                        fontSize: 'clamp(1.05rem, 1.6vw, 1.3rem)',
                                        lineHeight: 1.35,
                                        marginBottom: 16,
                                        letterSpacing: '-0.015em',
                                    }}
                                >
                                    {p.title}
                                </h3>

                                <p
                                    style={{
                                        color: 'var(--ink-soft)',
                                        lineHeight: 1.7,
                                        marginBottom: 16,
                                        fontSize: '0.95rem',
                                    }}
                                >
                                    {p.summary}
                                </p>

                                <p
                                    style={{
                                        color: 'var(--ink-muted)',
                                        lineHeight: 1.65,
                                        marginBottom: 20,
                                        fontSize: '0.88rem',
                                        fontStyle: 'italic',
                                    }}
                                >
                                    {p.context}
                                </p>

                                {p.doi && (
                                    <a
                                        href={p.doiUrl!}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 8,
                                            fontFamily: 'JetBrains Mono, monospace',
                                            fontSize: '0.72rem',
                                            color: 'var(--rust)',
                                            borderBottom: '1px solid var(--rust)',
                                            paddingBottom: 2,
                                            textDecoration: 'none',
                                            marginBottom: 20,
                                            letterSpacing: '0.03em',
                                        }}
                                    >
                                        <span style={{ color: 'var(--ink-muted)' }}>DOI:</span> {p.doi} ↗
                                    </a>
                                )}

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                    {p.tags.map((t) => (
                                        <span key={t} className="tag">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 760px) {
          .pub-card { grid-template-columns: 1fr !important; gap: 24px !important; padding: 28px 24px !important; }
          .pub-card > div:first-of-type { border-right: none !important; padding-right: 0 !important; border-bottom: 1px solid var(--paper-line-strong); padding-bottom: 16px !important; }
        }
      `}</style>
        </section>
    );
}

function CornerSet() {
    return (
        <>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 14, height: 14, borderTop: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 14, height: 14, borderTop: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 14, height: 14, borderBottom: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 14, height: 14, borderBottom: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
        </>
    );
}
