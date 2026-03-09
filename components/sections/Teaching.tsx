'use client';

import { motion } from 'framer-motion';

export default function Teaching() {
    return (
        <section
            id="teaching"
            style={{ padding: '100px 24px', position: 'relative' }}
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label">Teaching & Workshops</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        Sharing <span className="gradient-text">Hardware Knowledge</span>
                    </h2>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 28 }}>
                    {/* Workshop card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="card"
                        style={{ padding: '36px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #10B981, #00F0FF)' }} />

                        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 24 }}>
                            <div style={{
                                width: 60, height: 60,
                                borderRadius: 16,
                                background: 'rgba(16,185,129,0.1)',
                                border: '1px solid rgba(16,185,129,0.25)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '2rem', flexShrink: 0,
                            }}>
                                🏫
                            </div>
                            <div>
                                <span className="badge" style={{ background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.3)', color: '#10B981', marginBottom: 10, display: 'inline-block', padding: '4px 12px', borderRadius: 100, fontSize: '0.72rem', border: '1px solid', fontFamily: 'JetBrains Mono, monospace' }}>
                                    INSTRUCTOR
                                </span>
                                <h3 style={{ fontSize: '1.15rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>
                                    DAKSH &apos;24 — PCB Design Workshop
                                </h3>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
                            <div style={{ padding: '16px 20px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: 12, textAlign: 'center', flex: 1 }}>
                                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#10B981' }}>120+</div>
                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: 4 }}>Engineering Students</div>
                            </div>
                            <div style={{ padding: '16px 20px', background: 'rgba(0,240,255,0.06)', border: '1px solid rgba(0,240,255,0.15)', borderRadius: 12, textAlign: 'center', flex: 1 }}>
                                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#00F0FF' }}>KiCad</div>
                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: 4 }}>Tool Taught</div>
                            </div>
                        </div>

                        <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.7 }}>
                            Conducted a hands-on PCB design workshop where{' '}
                            <strong style={{ color: '#EAEAEA' }}>120+ engineering students</strong> designed and
                            simulated an <strong style={{ color: '#10B981' }}>astable multivibrator circuit</strong> using
                            KiCad EDA — covering schematic capture, component placement, and PCB routing fundamentals.
                        </p>
                    </motion.div>

                    {/* Skills timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                    >
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: '#94A3B8', marginBottom: 16, letterSpacing: '0.1em' }}>TOPICS COVERED</div>
                            {[
                                { num: '01', label: 'KiCad schematic capture fundamentals', icon: '📐' },
                                { num: '02', label: 'Component symbol and footprint libraries', icon: '📚' },
                                { num: '03', label: 'Astable multivibrator circuit design', icon: '⚡' },
                                { num: '04', label: 'PCB layout and trace routing', icon: '🔀' },
                                { num: '05', label: 'Design Rule Check (DRC) verification', icon: '✅' },
                                { num: '06', label: 'Gerber file generation for fabrication', icon: '📄' },
                            ].map(item => (
                                <div key={item.num} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#00F0FF', width: 20, flexShrink: 0 }}>{item.num}</span>
                                    <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>{item.icon} {item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
