'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';

type SkillGroup = {
    code: string;
    title: string;
    items: string[];
};

const groups: SkillGroup[] = [
    {
        code: 'A',
        title: 'HDL & RTL',
        items: ['Verilog', 'VHDL', 'RTL design', 'Logic minimization (Quine–McCluskey)', 'Testbench design & verification', 'Fault-injection methodology'],
    },
    {
        code: 'B',
        title: 'EDA & FPGA Tools',
        items: ['Xilinx Vivado', 'Intel Quartus Prime', 'ModelSim', 'KiCad (schematic + PCB)', 'Altium Designer (schematic)', 'LTspice'],
    },
    {
        code: 'C',
        title: 'Embedded & Power Electronics',
        items: ['TI C2000 F28004x', 'STM32 / STM32CubeIDE', 'Embedded C / firmware', 'PWM control', 'Average-current-mode control', 'Protection circuits', 'PCB bring-up & characterization'],
    },
    {
        code: 'D',
        title: 'AI / Hardware-Aware ML',
        items: ['CNNs', 'Self-attention mechanisms', 'INT8 quantization', 'FPGA-targeted inference', 'Model → RTL conversion'],
    },
    {
        code: 'E',
        title: 'Programming & Tooling',
        items: ['C', 'C++', 'Python', 'MATLAB / Simulink', 'Jinja2 templating', 'JSON-driven tooling'],
    },
    {
        code: 'F',
        title: 'Standards Exposure',
        items: ['IEC 61508 (SIL)', 'ISO 26262 (ASIL)', 'IEC 61000-3-2 (harmonics)', 'IEC 60950 (creepage/clearance)', 'IPC-A-610'],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className="container">
                <TitleBlock number="06" title="Skills" sheet="06 / 08" />

                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    style={{
                        fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                        lineHeight: 1.18,
                        letterSpacing: '-0.025em',
                        maxWidth: 720,
                        marginBottom: 48,
                    }}
                >
                    Tools and methods, ordered by how often they end up in actual hardware.
                </motion.h2>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 0,
                        border: '1.5px solid var(--ink)',
                        background: 'var(--paper)',
                    }}
                    className="skills-grid"
                >
                    {groups.map((g, i) => (
                        <motion.div
                            key={g.code}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.45, delay: i * 0.06 }}
                            style={{
                                padding: '28px 24px',
                                borderRight: '1.5px solid var(--ink)',
                                borderBottom: '1.5px solid var(--ink)',
                                position: 'relative',
                            }}
                            className="skill-cell"
                        >
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 18 }}>
                                <span
                                    style={{
                                        fontFamily: 'Space Grotesk, sans-serif',
                                        fontWeight: 800,
                                        fontSize: '1.6rem',
                                        color: 'var(--rust)',
                                        lineHeight: 1,
                                    }}
                                >
                                    {g.code}
                                </span>
                                <div>
                                    <div
                                        style={{
                                            fontFamily: 'JetBrains Mono, monospace',
                                            fontSize: '0.6rem',
                                            letterSpacing: '0.15em',
                                            color: 'var(--ink-muted)',
                                            textTransform: 'uppercase',
                                            marginBottom: 2,
                                        }}
                                    >
                                        Group {g.code}
                                    </div>
                                    <h3
                                        style={{
                                            fontSize: '1rem',
                                            color: 'var(--ink)',
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {g.title}
                                    </h3>
                                </div>
                            </div>

                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {g.items.map((item) => (
                                    <li
                                        key={item}
                                        style={{
                                            display: 'flex',
                                            gap: 10,
                                            alignItems: 'center',
                                            fontFamily: 'Inter, sans-serif',
                                            fontSize: '0.88rem',
                                            color: 'var(--ink-soft)',
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: 6,
                                                height: 6,
                                                background: 'var(--ink)',
                                                opacity: 0.5,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .skills-grid > .skill-cell:nth-child(3n) { border-right: none; }
        @media (max-width: 900px) {
          .skills-grid > .skill-cell { border-right: 1.5px solid var(--ink) !important; }
          .skills-grid > .skill-cell:nth-child(2n) { border-right: none !important; }
        }
        @media (max-width: 560px) {
          .skills-grid > .skill-cell { border-right: none !important; }
        }
      `}</style>
        </section>
    );
}
