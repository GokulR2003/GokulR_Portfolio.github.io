'use client';

import { motion } from 'framer-motion';

const steps = [
    { icon: '📐', label: 'Schematic Design', sub: 'KiCad schematic capture', color: '#00F0FF' },
    { icon: '🔀', label: 'PCB Routing', sub: 'DRC-verified layout', color: '#2D9CDB' },
    { icon: '🏭', label: 'Fabrication', sub: 'PCB manufacturing', color: '#A78BFA' },
    { icon: '🔧', label: 'Assembly', sub: 'SMD & THT soldering', color: '#FBBF24' },
    { icon: '🔬', label: 'Testing', sub: 'Oscilloscope validation', color: '#10B981' },
];

export default function PCBDesign() {
    return (
        <section
            id="pcb"
            style={{ padding: '100px 24px', position: 'relative', background: 'rgba(15,22,35,0.3)' }}
        >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(45,156,219,0.15), transparent)' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label">PCB Design</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 16, lineHeight: 1.2 }}>
                        From Schematic to <span className="gradient-text">Silicon</span>
                    </h2>
                    <p style={{ color: '#94A3B8', fontSize: '0.95rem', maxWidth: 600, marginBottom: 56, lineHeight: 1.7 }}>
                        Complete hardware development workflow using KiCad for schematic design and PCB routing,
                        followed by professional fabrication, hands-on assembly, and rigorous oscilloscope validation.
                    </p>
                </motion.div>

                {/* Workflow steps */}
                <div style={{ position: 'relative', marginBottom: 64 }}>
                    {/* Connector line */}
                    <div style={{
                        position: 'absolute',
                        top: 36,
                        left: '10%',
                        right: '10%',
                        height: 2,
                        background: 'linear-gradient(90deg, #00F0FF, #2D9CDB, #A78BFA, #FBBF24, #10B981)',
                        opacity: 0.3,
                        borderRadius: 2,
                    }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                style={{ flex: '1 1 140px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}
                            >
                                <div style={{
                                    width: 72,
                                    height: 72,
                                    borderRadius: '50%',
                                    background: `rgba(${step.color === '#00F0FF' ? '0,240,255' : step.color === '#2D9CDB' ? '45,156,219' : step.color === '#A78BFA' ? '167,139,250' : step.color === '#FBBF24' ? '251,191,36' : '16,185,129'}, 0.1)`,
                                    border: `2px solid ${step.color}33`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.8rem',
                                    position: 'relative',
                                    zIndex: 1,
                                }}>
                                    {step.icon}
                                    <div style={{
                                        position: 'absolute',
                                        top: -4, right: -4,
                                        width: 20, height: 20,
                                        borderRadius: '50%',
                                        background: step.color,
                                        color: '#0B0F19',
                                        fontSize: '0.65rem',
                                        fontWeight: 700,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'Space Grotesk, sans-serif',
                                    }}>
                                        {i + 1}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', fontFamily: 'Space Grotesk, sans-serif', color: '#EAEAEA' }}>{step.label}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: 4 }}>{step.sub}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Tool cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
                    {[
                        { icon: '⚡', title: 'KiCad EDA', desc: 'Schematic capture, PCB layout, and DRC verification', color: '#00F0FF' },
                        { icon: '📡', title: 'Multi-layer PCB', desc: 'Two and four-layer boards for power and signal integrity', color: '#2D9CDB' },
                        { icon: '🔭', title: 'Oscilloscope', desc: 'Tektronix validation of switching waveforms and ripple', color: '#A78BFA' },
                        { icon: '🛠️', title: 'Hand Soldering', desc: 'SMD 0402 components and fine-pitch QFN packages', color: '#FBBF24' },
                    ].map(card => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="card"
                            style={{ padding: '24px' }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: 12 }}>{card.icon}</div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 8, color: card.color }}>{card.title}</div>
                            <div style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6 }}>{card.desc}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
