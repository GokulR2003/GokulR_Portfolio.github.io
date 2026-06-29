'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';

const links = [
    { label: 'Email', value: 'gokulr200305@gmail.com', href: 'mailto:gokulr200305@gmail.com', primary: true },
    { label: 'LinkedIn', value: 'linkedin.com/in/gokul-2005r', href: 'https://www.linkedin.com/in/gokul-2005r/' },
    { label: 'GitHub', value: 'github.com/GokulR2003', href: 'https://github.com/GokulR2003' },
    {
        label: 'DOI · Sci. Reports 2026',
        value: '10.1038/s41598-026-55382-3',
        href: 'https://doi.org/10.1038/s41598-026-55382-3',
    },
];

export default function Contact() {
    return (
        <section id="contact" className="section" style={{ paddingBottom: 60 }}>
            <div className="container">
                <TitleBlock number="08" title="Contact" sheet="08 / 08" />

                <motion.h2
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
                        lineHeight: 1.05,
                        letterSpacing: '-0.035em',
                        marginBottom: 24,
                        color: 'var(--ink)',
                    }}
                >
                    Let&apos;s talk about <span style={{ color: 'var(--rust)' }}>reliable hardware.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        maxWidth: 640,
                        color: 'var(--ink-soft)',
                        lineHeight: 1.7,
                        fontSize: '1.05rem',
                        marginBottom: 56,
                    }}
                >
                    Whether it&apos;s fault-tolerant arithmetic, power electronics, or embedded AI
                    deployment — I&apos;m always glad to discuss the work.
                </motion.p>

                {/* Links grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        border: '1.5px solid var(--ink)',
                        background: 'var(--paper)',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        marginBottom: 48,
                    }}
                    className="contact-grid"
                >
                    {links.map((l, i) => (
                        <a
                            key={l.label}
                            href={l.href}
                            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                            rel={l.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            style={{
                                padding: '24px 22px',
                                borderRight: i < links.length - 1 ? '1.5px solid var(--ink)' : 'none',
                                textDecoration: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 8,
                                transition: 'background 0.2s ease',
                                position: 'relative',
                            }}
                            className="contact-link"
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'var(--paper-warm)';
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'transparent';
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.6rem',
                                    letterSpacing: '0.18em',
                                    color: 'var(--ink-muted)',
                                    textTransform: 'uppercase',
                                }}
                            >
                                ▸ {l.label}
                            </span>
                            <span
                                style={{
                                    fontFamily: 'Space Grotesk, sans-serif',
                                    fontSize: l.primary ? '1.1rem' : '0.95rem',
                                    fontWeight: l.primary ? 700 : 500,
                                    color: l.primary ? 'var(--rust)' : 'var(--ink)',
                                    wordBreak: 'break-all',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {l.value}
                            </span>
                            <span
                                style={{
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.7rem',
                                    color: 'var(--ink-muted)',
                                    marginTop: 'auto',
                                }}
                            >
                                ↗ open
                            </span>
                        </a>
                    ))}
                </motion.div>

                {/* Location row */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        flexWrap: 'wrap',
                        marginBottom: 48,
                    }}
                >
                    <span
                        style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '0.7rem',
                            color: 'var(--ink-muted)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                        }}
                    >
                        Location
                    </span>
                    <span style={{ width: 28, height: 1, background: 'var(--paper-line-strong)' }} />
                    <span
                        style={{
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontWeight: 600,
                            color: 'var(--ink)',
                            fontSize: '0.95rem',
                        }}
                    >
                        Coimbatore, Tamil Nadu · India
                    </span>
                </div>

                {/* Footer / title block */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                    style={{
                        marginTop: 40,
                        borderTop: '1.5px solid var(--ink)',
                        paddingTop: 24,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 24,
                        flexWrap: 'wrap',
                    }}
                >
                    <div>
                        <div
                            style={{
                                fontFamily: 'Space Grotesk, sans-serif',
                                fontSize: '1.05rem',
                                fontWeight: 700,
                                color: 'var(--ink)',
                                marginBottom: 4,
                            }}
                        >
                            Gokul R.
                        </div>
                        <div
                            style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.62rem',
                                color: 'var(--ink-muted)',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                        >
                            Hardware Reliability & Embedded Systems Engineer
                        </div>
                    </div>

                    <div
                        style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '0.6rem',
                            color: 'var(--ink-muted)',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            textAlign: 'right',
                        }}
                    >
                        <div>Drawing No. 01 · Rev.01 · 2026</div>
                        <div style={{ marginTop: 4 }}>Sheet 08 / 08 · End of document</div>
                    </div>
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 760px) {
          .contact-grid > a { border-right: none !important; border-bottom: 1.5px solid var(--ink); }
          .contact-grid > a:last-child { border-bottom: none; }
        }
      `}</style>
        </section>
    );
}
