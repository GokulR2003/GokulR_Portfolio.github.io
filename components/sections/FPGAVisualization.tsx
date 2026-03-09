'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function FPGAVisualization() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const W = canvas.width = canvas.offsetWidth;
        const H = canvas.height = canvas.offsetHeight;

        const COLS = 14;
        const ROWS = 6;
        const CELL_W = W / COLS;
        const CELL_H = H / ROWS;
        const PAD = 6;

        // Logic block state
        const blocks: { active: boolean; intensity: number; pulse: number }[][] = Array.from({ length: ROWS }, () =>
            Array.from({ length: COLS }, () => ({ active: false, intensity: 0, pulse: 0 }))
        );

        // Activate signal propagation
        let tick = 0;
        const activeSet = new Set<string>();
        const seed = () => {
            const r = Math.floor(Math.random() * ROWS);
            const c = Math.floor(Math.random() * COLS);
            activeSet.add(`${r},${c}`);
        };
        for (let i = 0; i < 3; i++) seed();

        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            tick++;

            // Update active blocks
            if (tick % 8 === 0) {
                const next = new Set<string>();
                activeSet.forEach(key => {
                    const [r, c] = key.split(',').map(Number);
                    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dr, dc]) => {
                        const nr = r + dr;
                        const nc = c + dc;
                        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && Math.random() > 0.35) {
                            next.add(`${nr},${nc}`);
                        }
                    });
                });
                if (Math.random() > 0.7) seed();
                if (activeSet.size > ROWS * COLS * 0.6) activeSet.clear();
                next.forEach(k => activeSet.add(k));
            }

            // Draw blocks
            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    const isActive = activeSet.has(`${r},${c}`);
                    blocks[r][c].intensity = isActive
                        ? Math.min(1, blocks[r][c].intensity + 0.08)
                        : Math.max(0, blocks[r][c].intensity - 0.03);

                    const alpha = blocks[r][c].intensity;
                    const x = c * CELL_W + PAD;
                    const y = r * CELL_H + PAD;
                    const bw = CELL_W - PAD * 2;
                    const bh = CELL_H - PAD * 2;

                    // Block background
                    ctx.fillStyle = `rgba(0, 240, 255, ${alpha * 0.12})`;
                    ctx.strokeStyle = alpha > 0.1
                        ? `rgba(0, 240, 255, ${alpha * 0.6})`
                        : `rgba(45, 156, 219, 0.1)`;
                    ctx.lineWidth = 1;

                    ctx.beginPath();
                    ctx.roundRect(x, y, bw, bh, 4);
                    ctx.fill();
                    ctx.stroke();

                    // Inner LUT lines
                    if (alpha > 0.3) {
                        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.3})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(x + 5, y + bh / 2);
                        ctx.lineTo(x + bw - 5, y + bh / 2);
                        ctx.moveTo(x + bw / 2, y + 5);
                        ctx.lineTo(x + bw / 2, y + bh - 5);
                        ctx.stroke();
                    }

                    // Glow
                    if (alpha > 0.5) {
                        ctx.shadowColor = '#00F0FF';
                        ctx.shadowBlur = 8 * alpha;
                        ctx.beginPath();
                        ctx.roundRect(x, y, bw, bh, 4);
                        ctx.stroke();
                        ctx.shadowBlur = 0;
                    }
                }
            }

            // Draw connections between active neighbours
            activeSet.forEach(key => {
                const [r, c] = key.split(',').map(Number);
                const alpha = blocks[r][c].intensity;
                [[0, 1], [1, 0]].forEach(([dr, dc]) => {
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr < ROWS && nc < COLS && activeSet.has(`${nr},${nc}`)) {
                        const x1 = c * CELL_W + CELL_W / 2;
                        const y1 = r * CELL_H + CELL_H / 2;
                        const x2 = nc * CELL_W + CELL_W / 2;
                        const y2 = nr * CELL_H + CELL_H / 2;
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.4})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                });
            });

            animRef.current = requestAnimationFrame(draw);
        };

        draw();
        return () => cancelAnimationFrame(animRef.current);
    }, []);

    return (
        <section style={{ padding: '80px 24px', position: 'relative', background: 'rgba(11,15,25,0.5)' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="section-label">Interactive Visualization</div>
                        <div className="section-divider" />
                        <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', marginBottom: 16, lineHeight: 1.2 }}>
                            FPGA <span className="gradient-text">Logic Fabric</span>
                        </h2>
                        <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 24 }}>
                            Real-time visualization of FPGA logic blocks propagating signals across the LUT fabric &mdash;
                            inspired by the Quartus routing and placement stage of FPGA synthesis.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {['LUT Logic', 'Signal Routing', 'CLB Fabric', 'Quartus', 'Verilog'].map(tag => (
                                <span key={tag} className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>{tag}</span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div style={{
                            border: '1px solid rgba(0,240,255,0.15)',
                            borderRadius: 16,
                            overflow: 'hidden',
                            background: 'rgba(11,15,25,0.8)',
                        }}>
                            {/* Title bar */}
                            <div style={{
                                padding: '10px 16px',
                                borderBottom: '1px solid rgba(0,240,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                background: 'rgba(19,28,46,0.8)',
                            }}>
                                <div style={{ display: 'flex', gap: 6 }}>
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FBBF24' }} />
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
                                </div>
                                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: '#94A3B8' }}>
                                    fpga_logic_fabric.v — Quartus Simulation
                                </span>
                            </div>
                            <canvas
                                ref={canvasRef}
                                style={{ width: '100%', height: 240, display: 'block' }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
