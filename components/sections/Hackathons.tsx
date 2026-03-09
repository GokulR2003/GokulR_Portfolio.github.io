'use client';

import { motion } from 'framer-motion';

const hackathons = [
    {
        rank: '1st',
        rankColor: '#FBBF24',
        rankBg: 'rgba(251,191,36,0.1)',
        event: 'RTL Hackathon',
        desc: 'Designed a complete RISC-V microcontroller architecture under a one-day challenge, winning first place.',
        tags: ['RTL Design', 'RISC-V', 'Verilog'],
        icon: '🏆',
    },
    {
        rank: 'Finalist',
        rankColor: '#2D9CDB',
        rankBg: 'rgba(45,156,219,0.1)',
        event: 'Smart India Hackathon',
        desc: 'Led a 6-member team developing assistive writing technology for students with learning disorders.',
        tags: ['Team Lead', 'Assistive Tech', '6-member team'],
        icon: '🎯',
    },
    {
        rank: '2nd Runner-up',
        rankColor: '#A78BFA',
        rankBg: 'rgba(167,139,250,0.1)',
        event: 'National Design Competition',
        desc: 'Achieved 2nd Runner-up in a national graphic design competition hosted by NIT Durgapur.',
        tags: ['Design', 'NIT Durgapur', 'National'],
        icon: '🎨',
    },
];

export default function Hackathons() {
    return (
        <section
            id="hackathons"
            style={{ padding: '100px 24px', position: 'relative', background: 'rgba(15,22,35,0.3)' }}
        >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label">Hackathons & Competitions</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        Competitive <span className="gradient-text">Achievements</span>
                    </h2>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    {hackathons.map((h, i) => (
                        <motion.div
                            key={h.event}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="card"
                            style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Rank badge */}
                            <div style={{
                                position: 'absolute',
                                top: 20, right: 20,
                                padding: '6px 14px',
                                borderRadius: 100,
                                background: h.rankBg,
                                border: `1px solid ${h.rankColor}44`,
                                fontFamily: 'Space Grotesk, sans-serif',
                                fontWeight: 700,
                                fontSize: '0.8rem',
                                color: h.rankColor,
                            }}>
                                {h.rank}
                            </div>

                            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{h.icon}</div>
                            <h3 style={{ fontSize: '1.1rem', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 12, paddingRight: 80, color: '#EAEAEA' }}>
                                {h.event}
                            </h3>
                            <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: 20 }}>
                                {h.desc}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {h.tags.map(tag => (
                                    <span key={tag} style={{
                                        padding: '3px 10px',
                                        borderRadius: 6,
                                        background: 'rgba(255,255,255,0.04)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        fontSize: '0.72rem',
                                        color: '#94A3B8',
                                        fontFamily: 'JetBrains Mono, monospace',
                                    }}>{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
