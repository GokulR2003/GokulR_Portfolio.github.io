'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function AnimatedWaveform({ type }: { type: 'ac' | 'dc' }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef(0);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const W = canvas.width = canvas.offsetWidth;
        const H = canvas.height = canvas.offsetHeight;

        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            frameRef.current += 0.04;
            const t = frameRef.current;

            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let x = 0; x < W; x++) {
                const progress = x / W;
                let y: number;

                if (type === 'ac') {
                    y = H / 2 - Math.sin(progress * Math.PI * 4 - t * 2) * (H / 2 - 8);
                } else {
                    // AC → rectified → smooth DC
                    const raw = Math.sin(progress * Math.PI * 4 - t * 2);
                    const rectified = Math.abs(raw);
                    const smoothed = 0.7 + 0.05 * Math.sin(progress * Math.PI * 8 - t * 4);
                    y = H / 2 - (progress < 0.5 ? rectified : smoothed) * (H / 2 - 8);
                }

                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            const grad = ctx.createLinearGradient(0, 0, W, 0);
            if (type === 'ac') {
                grad.addColorStop(0, '#00F0FF');
                grad.addColorStop(1, '#2D9CDB');
            } else {
                grad.addColorStop(0, '#2D9CDB');
                grad.addColorStop(0.5, '#FBBF24');
                grad.addColorStop(1, '#00F0FF');
            }
            ctx.strokeStyle = grad;
            ctx.stroke();

            // Glow
            ctx.shadowColor = type === 'ac' ? '#00F0FF' : '#2D9CDB';
            ctx.shadowBlur = 8;
            ctx.stroke();
            ctx.shadowBlur = 0;

            animRef.current = requestAnimationFrame(draw);
        };

        draw();
        return () => cancelAnimationFrame(animRef.current);
    }, [type]);

    return <canvas ref={canvasRef} style={{ width: '100%', height: 80, borderRadius: 8, background: 'rgba(11,15,25,0.8)' }} />;
}

export default function PowerElectronics() {
    return (
        <section
            id="projects"
            style={{ padding: '100px 24px', position: 'relative' }}
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Power Electronics Projects</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        High-Performance <span className="gradient-text">Converter Designs</span>
                    </h2>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: 28 }}>
                    {/* PFC Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="card"
                        style={{ padding: '36px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #00F0FF, #2D9CDB)' }} />

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                            <div>
                                <span className="badge badge-cyan" style={{ marginBottom: 12, display: 'inline-block' }}>Active PFC</span>
                                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, lineHeight: 1.3 }}>
                                    Active Power Factor<br />Correction Converter
                                </h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#00F0FF' }}>900W</div>
                                <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Rated Power</div>
                            </div>
                        </div>

                        {/* Waveform */}
                        <div style={{ marginBottom: 24 }}>
                            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', marginBottom: 8, letterSpacing: '0.1em' }}>LIVE WAVEFORM SIMULATION</div>
                            <AnimatedWaveform type="ac" />
                        </div>

                        {/* Specs table */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
                            {[
                                ['Input', '195–270 VAC'],
                                ['Topology', 'CCM Boost PFC'],
                                ['Controller', 'UCC28180'],
                                ['Efficiency', '>97% @ 50–100%'],
                                ['Boost follower', '~98%'],
                                ['Energy savings', '5.2W @ 230V FL'],
                            ].map(([k, v]) => (
                                <div key={k} style={{ padding: '10px 14px', background: 'rgba(11,15,25,0.8)' }}>
                                    <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{k}</div>
                                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#EAEAEA', marginTop: 2 }}>{v}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {['IEC-61000-3-2', 'Class A & D', 'Surge Protection', 'Conducted EMI', 'EFT Compliance'].map(t => (
                                <span key={t} style={{
                                    padding: '3px 10px',
                                    borderRadius: 6,
                                    background: 'rgba(0,240,255,0.06)',
                                    border: '1px solid rgba(0,240,255,0.15)',
                                    fontSize: '0.7rem',
                                    color: '#00F0FF',
                                    fontFamily: 'JetBrains Mono, monospace',
                                }}>{t}</span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Buck Converter Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="card"
                        style={{ padding: '36px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #FBBF24, #F59E0B)' }} />

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                            <div>
                                <span className="badge badge-gold" style={{ marginBottom: 12, display: 'inline-block' }}>Synchronous Buck</span>
                                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, lineHeight: 1.3 }}>
                                    Synchronous Buck Converter<br />with Protection
                                </h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: '#FBBF24' }}>9V → 2V</div>
                                <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Conversion</div>
                            </div>
                        </div>

                        {/* Waveform */}
                        <div style={{ marginBottom: 24 }}>
                            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', marginBottom: 8, letterSpacing: '0.1em' }}>BUCK CONVERSION WAVEFORM</div>
                            <AnimatedWaveform type="dc" />
                        </div>

                        {/* Specs table */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
                            {[
                                ['MCU', 'TI C2000 F280049C'],
                                ['Fsw', '200 kHz'],
                                ['Duty Cycle', '50.01% (actual)'],
                                ['Dead Time', '80 ns'],
                                ['Load Range', '0.5A – 1.5A'],
                                ['Output Ripple', '~5.23 mV'],
                            ].map(([k, v]) => (
                                <div key={k} style={{ padding: '10px 14px', background: 'rgba(11,15,25,0.8)' }}>
                                    <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{k}</div>
                                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#EAEAEA', marginTop: 2 }}>{v}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.6 }}>
                            Control architecture includes{' '}
                            <span style={{ color: '#FBBF24' }}>EPWM configuration</span>,{' '}
                            <span style={{ color: '#FBBF24' }}>ADC feedback sensing</span>, and
                            protection logic for over-voltage and under-voltage conditions.
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
