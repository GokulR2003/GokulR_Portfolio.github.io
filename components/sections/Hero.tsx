'use client';

import { motion } from 'framer-motion';
import DatapathHero from '@/components/DatapathHero';
import { asset } from '@/lib/asset';

const stats = [
    { v: '1', label: 'Q1 publication', sub: 'Scientific Reports · Nature Portfolio' },
    { v: '1', label: 'Paper under review', sub: 'Elsevier journal · Q2' },
    { v: '5 mo', label: 'Government research internship', sub: 'MeitY C2S · IIIT Tiruchirappalli' },
    { v: '1st', label: 'Place · RTL Hackathon', sub: 'ChipIn @ SASTRA · 60+ participants', accent: true },
];

export default function Hero() {
    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                padding: '140px 24px 80px',
                overflow: 'hidden',
            }}
        >
            <div
                style={{
                    maxWidth: 1280,
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
                    gap: 64,
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 2,
                }}
                className="hero-grid"
            >
                {/* LEFT — copy column */}
                <div>
                    {/* Status row */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32, flexWrap: 'wrap' }}
                    >
                        <span
                            style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.65rem',
                                letterSpacing: '0.18em',
                                color: 'var(--rust)',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                            }}
                        >
                            ▸ Drawing No. 01 / Hero
                        </span>
                        <span style={{ width: 24, height: 1, background: 'var(--paper-line-strong)' }} />
                        <span className="rev-stamp" style={{ fontSize: '0.6rem' }}>
                            REV.01 · 2026
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.7 }}
                        style={{
                            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                            fontWeight: 800,
                            lineHeight: 1.08,
                            marginBottom: 28,
                            letterSpacing: '-0.035em',
                            color: 'var(--ink)',
                        }}
                    >
                        Building hardware whose{' '}
                        <span
                            style={{
                                position: 'relative',
                                display: 'inline-block',
                                color: 'var(--rust)',
                            }}
                        >
                            arithmetic
                            <svg
                                viewBox="0 0 200 12"
                                preserveAspectRatio="none"
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    right: 0,
                                    bottom: -6,
                                    width: '100%',
                                    height: 10,
                                }}
                            >
                                <motion.path
                                    d="M 2 6 Q 50 0, 100 6 T 198 6"
                                    fill="none"
                                    stroke="var(--rust)"
                                    strokeWidth="1.6"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 1, duration: 0.7 }}
                                />
                            </svg>
                        </span>{' '}
                        is as trustworthy as the silicon it switches.
                    </motion.h1>

                    {/* Subhead */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45, duration: 0.6 }}
                        style={{
                            fontSize: 'clamp(0.98rem, 1.4vw, 1.1rem)',
                            color: 'var(--ink-soft)',
                            maxWidth: 540,
                            lineHeight: 1.65,
                            marginBottom: 40,
                        }}
                    >
                        I design and verify fault-tolerant digital systems — from FPGA-based
                        error-detecting datapaths to power converters that survive 220V mains.
                        Final-year EEE student, published researcher, and aspiring Master&apos;s
                        candidate in IC design and embedded reliability.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 56 }}
                    >
                        <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn">
                            View Projects →
                        </a>
                        <a href="#research" onClick={(e) => { e.preventDefault(); document.querySelector('#research')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-outline">
                            Read Research
                        </a>
                        <a href={asset('/Gokul_R_Europass_CV_with_photo.pdf')} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                            Download CV ↓
                        </a>
                    </motion.div>

                    {/* Stats — title-block style */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85, duration: 0.6 }}
                        style={{
                            border: '1.5px solid var(--ink)',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            background: 'var(--paper)',
                            maxWidth: 640,
                        }}
                        className="hero-stats"
                    >
                        {stats.map((s, i) => (
                            <div
                                key={i}
                                style={{
                                    padding: '14px 12px',
                                    borderRight: i < stats.length - 1 ? '1.5px solid var(--ink)' : 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 4,
                                    minWidth: 0,
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.55rem',
                                        letterSpacing: '0.12em',
                                        color: 'var(--ink-muted)',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    No. 0{i + 1}
                                </span>
                                <span
                                    style={{
                                        fontFamily: 'Space Grotesk, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '1.5rem',
                                        color: s.accent ? 'var(--rust)' : 'var(--ink)',
                                        lineHeight: 1,
                                    }}
                                >
                                    {s.v}
                                </span>
                                <span
                                    style={{
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.62rem',
                                        color: 'var(--ink-soft)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em',
                                        marginTop: 2,
                                    }}
                                >
                                    {s.label}
                                </span>
                                <span
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontSize: '0.7rem',
                                        color: 'var(--ink-muted)',
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {s.sub}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* RIGHT — schematic */}
                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                    style={{
                        position: 'relative',
                        padding: '24px 28px',
                        background: 'rgba(242, 235, 220, 0.5)',
                        border: '1px solid var(--paper-line-strong)',
                    }}
                    className="hero-schematic"
                >
                    {/* Corners */}
                    <div style={{ position: 'absolute', top: -1, left: -1, width: 16, height: 16, borderTop: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
                    <div style={{ position: 'absolute', top: -1, right: -1, width: 16, height: 16, borderTop: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
                    <div style={{ position: 'absolute', bottom: -1, left: -1, width: 16, height: 16, borderBottom: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
                    <div style={{ position: 'absolute', bottom: -1, right: -1, width: 16, height: 16, borderBottom: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />

                    <DatapathHero />
                </motion.div>
            </div>

            {/* Scroll cue */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                style={{
                    position: 'absolute',
                    bottom: 32,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    zIndex: 2,
                }}
            >
                <span
                    style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.6rem',
                        letterSpacing: '0.25em',
                        color: 'var(--ink-muted)',
                        textTransform: 'uppercase',
                    }}
                >
                    Scroll · Sheet 02
                </span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                    style={{ width: 1, height: 28, background: 'linear-gradient(180deg, var(--ink), transparent)' }}
                />
            </motion.div>

            <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-schematic { order: -1; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-stats > div:nth-child(2) { border-right: none !important; }
          .hero-stats > div:nth-child(1), .hero-stats > div:nth-child(2) { border-bottom: 1.5px solid var(--ink); }
        }
      `}</style>
        </section>
    );
}
