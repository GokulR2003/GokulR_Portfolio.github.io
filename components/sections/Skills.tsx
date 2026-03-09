'use client';

import { motion } from 'framer-motion';

const skillGroups = [
    {
        category: 'Power Electronics',
        icon: '⚡',
        color: '#FBBF24',
        colorBg: 'rgba(251,191,36,0.08)',
        skills: [
            { name: 'AC-DC Converters', level: 92 },
            { name: 'DC-DC Converters', level: 90 },
            { name: 'PFC Systems', level: 88 },
            { name: 'Gate Driver Design', level: 80 },
        ],
    },
    {
        category: 'Digital Hardware',
        icon: '🔲',
        color: '#00F0FF',
        colorBg: 'rgba(0,240,255,0.08)',
        skills: [
            { name: 'Verilog HDL', level: 90 },
            { name: 'RTL Design', level: 88 },
            { name: 'FPGA Simulation', level: 85 },
            { name: 'ModelSim', level: 82 },
        ],
    },
    {
        category: 'Embedded Systems',
        icon: '🖥️',
        color: '#2D9CDB',
        colorBg: 'rgba(45,156,219,0.08)',
        skills: [
            { name: 'TI C2000 MCU', level: 88 },
            { name: 'PWM Control', level: 90 },
            { name: 'ADC Feedback', level: 87 },
            { name: 'Embedded C', level: 84 },
        ],
    },
    {
        category: 'Hardware Dev',
        icon: '🛠️',
        color: '#A78BFA',
        colorBg: 'rgba(167,139,250,0.08)',
        skills: [
            { name: 'KiCad PCB Design', level: 92 },
            { name: 'SMD Soldering', level: 88 },
            { name: 'Oscilloscope Validation', level: 90 },
            { name: 'TensorFlow / ML', level: 78 },
        ],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            style={{ padding: '100px 24px', position: 'relative' }}
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label">Technical Skills</div>
                    <div className="section-divider" />
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 48, lineHeight: 1.2 }}>
                        Hardware <span className="gradient-text">Expertise</span>
                    </h2>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
                    {skillGroups.map((group, gi) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: gi * 0.1, duration: 0.6 }}
                            className="card"
                            style={{ padding: '28px' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                                <div style={{
                                    width: 44, height: 44,
                                    borderRadius: 12,
                                    background: group.colorBg,
                                    border: `1px solid ${group.color}30`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.4rem',
                                }}>
                                    {group.icon}
                                </div>
                                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: group.color }}>
                                    {group.category}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {group.skills.map((skill, si) => (
                                    <div key={skill.name}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                            <span style={{ fontSize: '0.82rem', color: '#EAEAEA', fontWeight: 500 }}>{skill.name}</span>
                                            <span style={{ fontSize: '0.72rem', color: '#4A5568', fontFamily: 'JetBrains Mono, monospace' }}>{skill.level}%</span>
                                        </div>
                                        <div className="skill-bar">
                                            <motion.div
                                                className="skill-fill"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ delay: gi * 0.1 + si * 0.08, duration: 1, ease: 'easeOut' }}
                                                style={{
                                                    background: `linear-gradient(90deg, ${group.color}, ${group.color}99)`,
                                                    boxShadow: `0 0 8px ${group.color}40`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
