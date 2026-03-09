'use client';

import { motion, type Variants } from 'framer-motion';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.12, duration: 0.6 },
    }),
};

export default function Research() {
    return (
        <section
            id="research"
            style={{ padding: '100px 24px', position: 'relative', background: 'rgba(15,22,35,0.5)' }}
        >
            {/* Background line */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <div className="section-label">Research Experience</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        <span className="gradient-text">Edge-AI</span> Hardware Research
                    </h2>
                </motion.div>

                {/* Main research card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="card border-pulse"
                    style={{ padding: '40px', marginBottom: 32, position: 'relative', overflow: 'hidden' }}
                >
                    {/* Top stripe */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #00F0FF, #2D9CDB, #7C3AED)' }} />

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
                        <span className="badge badge-cyan">IIIT Tiruchirappalli</span>
                        <span className="badge badge-purple">C2S Programme · MeitY</span>
                        <span className="badge badge-blue">Edge-AI</span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 12, lineHeight: 1.3 }}>
                        Edge-AI ECG Classification Hardware Accelerator
                    </h3>
                    <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 32, maxWidth: 720 }}>
                        Designed and implemented a CNN-based ECG classification system targeting FPGA deployment
                        through the entire pipeline: from model training through hardware-aware optimization
                        to RTL implementation and FPGA synthesis.
                    </p>

                    {/* Metrics grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20, marginBottom: 32 }}>
                        {[
                            { value: '96.54%', label: 'Classification Accuracy', sub: 'MIT-BIH Arrhythmia Database', color: '#00F0FF' },
                            { value: '0.32 MB', label: 'Compressed Model Size', sub: 'down from 1.27 MB (78% reduction)', color: '#2D9CDB' },
                            { value: 'INT8', label: 'Quantization', sub: 'with pruning & compression', color: '#A78BFA' },
                            { value: 'FPGA', label: 'Target Platform', sub: 'Verilog RTL implementation', color: '#FBBF24' },
                        ].map(m => (
                            <div key={m.label} style={{
                                padding: '20px',
                                background: 'rgba(11,15,25,0.6)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                borderRadius: 12,
                            }}>
                                <div className="metric-value" style={{ color: m.color, fontSize: '1.6rem' }}>{m.value}</div>
                                <div style={{ fontWeight: 600, fontSize: '0.8rem', color: '#EAEAEA', marginTop: 6, fontFamily: 'Space Grotesk, sans-serif' }}>{m.label}</div>
                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: 4 }}>{m.sub}</div>
                            </div>
                        ))}
                    </div>

                    {/* Pipeline */}
                    <div style={{ marginBottom: 28 }}>
                        <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', marginBottom: 14, letterSpacing: '0.1em' }}>DEVELOPMENT PIPELINE</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                            {['CNN Model', 'INT8 Quantize', 'Prune & Compress', 'RTL Architecture', 'FPGA Synthesis', 'ModelSim Verify'].map((step, i, arr) => (
                                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{
                                        padding: '6px 14px',
                                        borderRadius: 8,
                                        background: 'rgba(0,240,255,0.06)',
                                        border: '1px solid rgba(0,240,255,0.15)',
                                        fontSize: '0.78rem',
                                        fontFamily: 'JetBrains Mono, monospace',
                                        color: '#00F0FF',
                                        whiteSpace: 'nowrap',
                                    }}>
                                        {step}
                                    </div>
                                    {i < arr.length - 1 && <span style={{ color: '#2D4A6B', fontSize: '1rem' }}>→</span>}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tools */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', marginRight: 4 }}>Tools:</span>
                        {['Python', 'TensorFlow', 'Verilog', 'ModelSim', 'Quartus'].map(tool => (
                            <span key={tool} style={{
                                padding: '2px 10px',
                                borderRadius: 6,
                                background: 'rgba(45,156,219,0.08)',
                                border: '1px solid rgba(45,156,219,0.2)',
                                fontSize: '0.75rem',
                                fontFamily: 'JetBrains Mono, monospace',
                                color: '#2D9CDB',
                            }}>{tool}</span>
                        ))}
                    </div>
                </motion.div>

                {/* Paper strip */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{
                        padding: '20px 24px',
                        background: 'rgba(124,58,237,0.06)',
                        border: '1px solid rgba(124,58,237,0.2)',
                        borderRadius: 12,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 16,
                    }}
                >
                    <div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#A78BFA', marginBottom: 6, letterSpacing: '0.1em' }}>📄 RESEARCH OUTPUT</div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', fontFamily: 'Space Grotesk, sans-serif' }}>
                            &quot;Hybrid and Advanced Convolution Techniques for Highly Accurate ECG Classification&quot;
                        </div>
                        <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: 6 }}>
                            First Author · Circuits, Systems and Signal Processing (Springer) · Under Review
                        </div>
                    </div>
                    <span className="badge badge-purple">Under Review</span>
                </motion.div>
            </div>
        </section>
    );
}
