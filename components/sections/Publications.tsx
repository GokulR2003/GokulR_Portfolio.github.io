'use client';

import { motion } from 'framer-motion';

export default function Publications() {
    return (
        <section
            id="publications"
            style={{ padding: '100px 24px', position: 'relative', background: 'rgba(15,22,35,0.4)' }}
        >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.2), transparent)' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label">Publications</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        Research <span className="gradient-text">Papers</span>
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="card"
                    style={{ padding: '40px', position: 'relative', overflow: 'hidden', maxWidth: 820 }}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #A78BFA, #7C3AED, #2D9CDB)' }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
                        <span className="badge badge-purple">Under Review</span>
                        <span className="badge badge-blue">First Author</span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, lineHeight: 1.5, marginBottom: 16, color: '#EAEAEA' }}>
                        &quot;Hybrid and Advanced Convolution Techniques for Highly Accurate and Reliable ECG Classification&quot;
                    </h3>

                    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Journal:</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#A78BFA', fontFamily: 'Space Grotesk, sans-serif' }}>
                                Circuits, Systems and Signal Processing
                            </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Publisher:</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#EAEAEA', fontFamily: 'Space Grotesk, sans-serif' }}>Springer</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                        {['ECG Classification', 'CNN', 'Hybrid Convolution', 'FPGA', 'Edge-AI', 'MIT-BIH Database'].map(tag => (
                            <span key={tag} style={{
                                padding: '3px 10px',
                                borderRadius: 6,
                                background: 'rgba(167,139,250,0.06)',
                                border: '1px solid rgba(167,139,250,0.2)',
                                fontSize: '0.72rem',
                                color: '#A78BFA',
                                fontFamily: 'JetBrains Mono, monospace',
                            }}>{tag}</span>
                        ))}
                    </div>

                    {/* Progress bar */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em' }}>SUBMISSION PROGRESS</span>
                            <span style={{ fontSize: '0.72rem', color: '#A78BFA', fontFamily: 'JetBrains Mono, monospace' }}>Under Review</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                            {['Draft', 'Submit', 'Review', 'Revise', 'Accept'].map((step, i) => (
                                <div key={step} style={{ flex: 1, textAlign: 'center' }}>
                                    <div style={{
                                        height: 6,
                                        borderRadius: 3,
                                        background: i <= 2 ? '#A78BFA' : 'rgba(255,255,255,0.06)',
                                        marginBottom: 6,
                                    }} />
                                    <div style={{ fontSize: '0.65rem', color: i <= 2 ? '#A78BFA' : '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{step}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
