'use client';

import { motion, type Variants } from 'framer-motion';
import Image from 'next/image';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.6 },
    }),
};

export default function About() {
    return (
        <section
            id="about"
            className="section"
            style={{ padding: '100px 24px', position: 'relative' }}
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 64,
                    alignItems: 'center',
                }}>
                    {/* Photo column */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        style={{ display: 'flex', justifyContent: 'center' }}
                    >
                        <div style={{ position: 'relative', width: 260 }}>
                            {/* Outer glow border */}
                            <div style={{
                                position: 'absolute',
                                inset: -2,
                                borderRadius: 24,
                                background: 'linear-gradient(135deg, #00F0FF55, #2D9CDB55, #7C3AED55)',
                                zIndex: 0,
                            }} />

                            {/* Card wrapper */}
                            <div style={{
                                position: 'relative',
                                zIndex: 1,
                                width: 260,
                                borderRadius: 22,
                                overflow: 'hidden',
                                background: '#131C2E',
                                boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                                border: '1px solid rgba(0,240,255,0.12)',
                            }}>
                                {/* White photo area — matches photo's white background */}
                                <div style={{
                                    position: 'relative',
                                    width: '100%',
                                    height: 300,
                                    background: '#f5f5f5',
                                }}>
                                    <Image
                                        src="/gokul_new_profile.jpg"
                                        alt="Gokul R"
                                        fill
                                        style={{
                                            objectFit: 'cover',
                                            objectPosition: 'center top',
                                        }}
                                        priority
                                    />
                                    {/* Fade bottom of photo into dark card */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: '45%',
                                        background: 'linear-gradient(to top, #131C2E 0%, rgba(19,28,46,0.85) 40%, transparent 100%)',
                                        zIndex: 2,
                                    }} />
                                </div>

                                {/* Info strip */}
                                <div style={{
                                    padding: '2px 20px 20px',
                                    textAlign: 'center',
                                    background: '#131C2E',
                                }}>
                                    <div style={{
                                        fontFamily: 'Space Grotesk, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        color: '#EAEAEA',
                                        letterSpacing: '-0.01em',
                                    }}>
                                        Gokul R
                                    </div>
                                    <div style={{
                                        fontFamily: 'JetBrains Mono, monospace',
                                        fontSize: '0.65rem',
                                        color: '#00F0FF',
                                        marginTop: 5,
                                        opacity: 0.8,
                                    }}>
                                        SASTRA University
                                    </div>
                                </div>
                            </div>

                            {/* Corner accent dots */}
                            <div style={{ position: 'absolute', top: -8, right: -8, width: 14, height: 14, borderRadius: '50%', background: '#00F0FF', opacity: 0.7, zIndex: 5 }} />
                            <div style={{ position: 'absolute', bottom: -6, left: -6, width: 10, height: 10, borderRadius: '50%', background: '#2D9CDB', opacity: 0.5, zIndex: 5 }} />
                        </div>
                    </motion.div>


                    {/* Text column */}
                    <div>
                        <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <div className="section-label">About Me</div>
                            <div className="section-divider" />
                        </motion.div>

                        <motion.h2
                            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 20, lineHeight: 1.2 }}
                        >
                            EEE Researcher &<br />
                            <span className="gradient-text">Hardware Engineer</span>
                        </motion.h2>

                        <motion.p
                            custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                            style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: 24, fontSize: '0.95rem' }}
                        >
                            Electrical and Electronics Engineering undergraduate at{' '}
                            <strong style={{ color: '#EAEAEA' }}>SASTRA University</strong>, passionate about
                            the full hardware development cycle — from RTL architecture through PCB fabrication
                            to experimental validation.
                        </motion.p>

                        <motion.p
                            custom={3} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                            style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: 32, fontSize: '0.95rem' }}
                        >
                            My work sits at the intersection of power electronics, digital logic design, and
                            embedded systems — building hardware that bridges silicon and real-world applications.
                        </motion.p>

                        {/* Specializations */}
                        <motion.div
                            custom={4} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        >
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
                                {[
                                    'Power Electronics Hardware',
                                    'FPGA & RTL Design',
                                    'Embedded Firmware',
                                    'PCB Design & Fabrication',
                                    'Edge-AI Hardware',
                                    'Experimental Validation',
                                ].map(tag => (
                                    <span key={tag} className="badge badge-blue" style={{ fontSize: '0.78rem' }}>{tag}</span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Affiliation cards */}
                        <motion.div
                            custom={5} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                        >
                            <div className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{
                                    width: 40, height: 40, borderRadius: 10,
                                    background: 'rgba(0,240,255,0.1)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.2rem', flexShrink: 0,
                                }}>🏛️</div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', fontFamily: 'Space Grotesk, sans-serif' }}>IIIT Tiruchirappalli</div>
                                    <div style={{ fontSize: '0.75rem', color: '#4A5568', marginTop: 2 }}>Research Intern · Chips to Startup (C2S) — MeitY</div>
                                </div>
                            </div>
                            <div className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{
                                    width: 40, height: 40, borderRadius: 10,
                                    background: 'rgba(45,156,219,0.1)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.2rem', flexShrink: 0,
                                }}>🎓</div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', fontFamily: 'Space Grotesk, sans-serif' }}>SASTRA Deemed University</div>
                                    <div style={{ fontSize: '0.75rem', color: '#4A5568', marginTop: 2 }}>B.Tech EEE · Thanjavur, India</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
