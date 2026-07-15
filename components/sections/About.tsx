'use client';

import { motion, type Variants } from 'framer-motion';
import Image from 'next/image';
import TitleBlock from '@/components/TitleBlock';
import { asset } from '@/lib/asset';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.55, ease: 'easeOut' },
    }),
};

const specializations = [
    'FPGA / RTL Design',
    'Fault-Tolerant Architectures',
    'Power Electronics',
    'PCB Design & Fab',
    'Embedded Firmware',
    'Hardware-Aware ML',
];

export default function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <TitleBlock number="02" title="About" sheet="02 / 08" />

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)',
                        gap: 64,
                        alignItems: 'start',
                    }}
                    className="about-grid"
                >
                    {/* Photo + biographical block */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7 }}
                    >
                        <div style={{ position: 'relative' }}>
                            {/* Photo frame */}
                            <div
                                style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '4 / 5',
                                    border: '1.5px solid var(--ink)',
                                    background: 'var(--paper-warm)',
                                    overflow: 'hidden',
                                }}
                            >
                                <Image
                                    src={asset('/Gokul_Profilepic.jpg')}
                                    alt="Gokul R"
                                    fill
                                    style={{
                                        objectFit: 'cover',
                                        objectPosition: 'center top',
                                        filter: 'sepia(0.08) contrast(1.02)',
                                    }}
                                    priority
                                />
                                {/* Crosshair overlay */}
                                <svg
                                    style={{ position: 'absolute', top: 12, right: 12, opacity: 0.55 }}
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                >
                                    <circle cx="7" cy="7" r="5" fill="none" stroke="var(--paper)" strokeWidth="0.8" />
                                    <line x1="7" y1="0" x2="7" y2="14" stroke="var(--paper)" strokeWidth="0.8" />
                                    <line x1="0" y1="7" x2="14" y2="7" stroke="var(--paper)" strokeWidth="0.8" />
                                </svg>
                            </div>

                            {/* Caption block */}
                            <div
                                style={{
                                    border: '1.5px solid var(--ink)',
                                    borderTop: 'none',
                                    padding: '12px 14px',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.7rem',
                                    color: 'var(--ink)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 4,
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>SUBJECT</span>
                                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.58rem' }}>FIG.02</span>
                                </div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>Gokul R.</div>
                                <div style={{ fontSize: '0.62rem', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
                                    B.Tech EEE, SASTRA · B.S. Data Science, IIT Madras
                                </div>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        marginTop: 6,
                                        fontSize: '0.6rem',
                                        color: 'var(--rust)',
                                        fontWeight: 600,
                                        letterSpacing: '0.08em',
                                    }}
                                >
                                    <span style={{ width: 6, height: 6, background: 'var(--rust)' }} />
                                    COIMBATORE, TN · IN
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Bio text */}
                    <div>
                        <motion.h2
                            custom={0}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{
                                fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)',
                                marginBottom: 24,
                                lineHeight: 1.2,
                                color: 'var(--ink)',
                                letterSpacing: '-0.02em',
                            }}
                        >
                            I build hardware that doesn&apos;t lie about its own failures.
                        </motion.h2>

                        <motion.p
                            custom={1}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{
                                color: 'var(--ink-soft)',
                                lineHeight: 1.75,
                                marginBottom: 20,
                                fontSize: '0.98rem',
                            }}
                        >
                            It started with a power converter that wouldn&apos;t stop tripping its own
                            over-voltage protection — except nothing was actually wrong. The fault was a
                            timing error buried in the control firmware, not the silicon. At 220V mains,
                            a software bug and a blown component looked identical at the terminals. That
                            distinction stuck with me, and it&apos;s shaped almost everything I&apos;ve
                            worked on since:{' '}
                            <strong style={{ color: 'var(--ink)' }}>
                                if the arithmetic driving hardware can&apos;t be trusted, neither can the
                                hardware.
                            </strong>
                        </motion.p>

                        <motion.p
                            custom={2}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{
                                color: 'var(--ink-soft)',
                                lineHeight: 1.75,
                                marginBottom: 20,
                                fontSize: '0.98rem',
                            }}
                        >
                            That question has taken me through three layers of the same problem. At the
                            board level, I designed and bench-tested power converters — a CCM boost PFC
                            stage pushing 220V AC to a regulated 400V DC rail, and a synchronous buck
                            converter with embedded protection logic. At the register-transfer level, I
                            built an FPGA datapath with concurrent error detection that catches single-bit
                            upsets using ordinary logic instead of scarce DSP blocks — work now under
                            review at an Elsevier journal. And at the inference level, I designed a
                            quantized CNN for ECG classification, published in{' '}
                            <em>Scientific Reports</em> (Nature Portfolio), built from the ground up for
                            FPGA deployment.
                        </motion.p>

                        <motion.p
                            custom={3}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{
                                color: 'var(--ink-soft)',
                                lineHeight: 1.75,
                                marginBottom: 20,
                                fontSize: '0.98rem',
                            }}
                        >
                            I also built a tool that isn&apos;t research but that I&apos;m quietly proud
                            of: a framework that auto-generates synthesizable Verilog and VHDL from JSON
                            IC descriptions, cutting digital-design coursework time by{' '}
                            <strong style={{ color: 'var(--rust)' }}>94.5%</strong> in a 45-student
                            classroom trial.
                        </motion.p>

                        <motion.p
                            custom={4}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{
                                color: 'var(--ink-soft)',
                                lineHeight: 1.75,
                                marginBottom: 32,
                                fontSize: '0.98rem',
                            }}
                        >
                            I&apos;m a final-year B.Tech student at SASTRA Deemed University, currently
                            preparing for a Master&apos;s in Germany focused on hardware reliability, IC
                            design, and embedded systems.
                        </motion.p>

                        {/* Specializations */}
                        <motion.div
                            custom={5}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
                        >
                            {specializations.map((tag) => (
                                <span key={tag} className="tag tag-ink">
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 800px) {
          .about-grid { grid-template-columns: 1fr !important; max-width: 460px; }
        }
      `}</style>
        </section>
    );
}
