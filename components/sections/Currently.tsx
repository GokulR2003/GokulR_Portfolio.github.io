'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';

export default function Currently() {
    return (
        <section id="currently" className="section" style={{ background: 'rgba(236, 227, 208, 0.35)' }}>
            <div className="container-narrow">
                <TitleBlock number="07" title="Currently" sheet="07 / 08" />

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{
                        position: 'relative',
                        padding: '48px 44px',
                        background: 'var(--paper)',
                        border: '1.5px solid var(--ink)',
                    }}
                >
                    <Corners />

                    {/* Marginalia */}
                    <div
                        style={{
                            position: 'absolute',
                            left: -1,
                            top: 32,
                            bottom: 32,
                            width: 4,
                            background: 'var(--rust)',
                        }}
                    />

                    <div
                        style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '0.62rem',
                            letterSpacing: '0.18em',
                            color: 'var(--rust)',
                            textTransform: 'uppercase',
                            marginBottom: 18,
                            fontWeight: 600,
                        }}
                    >
                        ▸ Open to collaboration · Germany · 2027 intake
                    </div>

                    <h2
                        style={{
                            fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)',
                            lineHeight: 1.3,
                            letterSpacing: '-0.02em',
                            marginBottom: 24,
                            color: 'var(--ink)',
                        }}
                    >
                        I&apos;m currently applying for Master&apos;s programs in Germany focused on
                        hardware reliability, integrated circuit design, embedded systems, and FPGA/RTL
                        architecture — aiming to deepen exactly the work shown here, in an ecosystem
                        where fault-tolerant hardware design is an industrial discipline.
                    </h2>

                    <p
                        style={{
                            color: 'var(--ink-soft)',
                            lineHeight: 1.7,
                            fontSize: '1rem',
                            marginBottom: 28,
                        }}
                    >
                        If you&apos;re working on reliable digital systems, IC test/design, or embedded
                        AI hardware and want to talk — reach out.
                    </p>

                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="btn"
                        style={{ display: 'inline-flex' }}
                    >
                        Get in touch →
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

function Corners() {
    return (
        <>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 16, height: 16, borderTop: '2.5px solid var(--ink)', borderLeft: '2.5px solid var(--ink)' }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 16, height: 16, borderTop: '2.5px solid var(--ink)', borderRight: '2.5px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 16, height: 16, borderBottom: '2.5px solid var(--ink)', borderLeft: '2.5px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 16, height: 16, borderBottom: '2.5px solid var(--ink)', borderRight: '2.5px solid var(--ink)' }} />
        </>
    );
}
