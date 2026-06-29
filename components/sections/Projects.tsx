'use client';

import { motion } from 'framer-motion';
import TitleBlock from '@/components/TitleBlock';
import DatapathInteractive from '@/components/DatapathInteractive';

type Project = {
    n: string;
    domain: string;
    title: string;
    problem: string;
    built: string;
    result?: string;
    tech: string[];
    status?: { label: string; color: string };
};

const projects: Project[] = [
    {
        n: '01',
        domain: 'FPGA · RTL · Fault Tolerance',
        title: 'Fault-Tolerant FIR/MAC Datapath',
        problem:
            'Single-bit upsets in digital arithmetic units can silently corrupt results in safety-critical systems, and conventional error-checking burns scarce DSP resources.',
        built:
            'An RTL-level FIR/MAC datapath with concurrent error detection built entirely from adder trees and cascaded comparators — no DSP blocks consumed. Proved 100% single-bit-upset coverage formally, then validated it through a structured fault-injection campaign.',
        result:
            'Diagnostic coverage meeting IEC 61508 SIL-2 / ISO 26262 ASIL-B thresholds, at minimal area overhead.',
        tech: ['Verilog', 'VHDL', 'Xilinx Vivado', 'Intel Quartus', 'ModelSim', 'Fault Injection'],
        status: { label: 'Manuscript Under Review', color: 'var(--blueprint)' },
    },
    {
        n: '02',
        domain: 'Edge AI · Hardware-Aware ML',
        title: 'Edge-Deployable CNN for ECG Classification',
        problem:
            "Most ECG classification models are built for accuracy on a benchmark, not for running on the resource-constrained hardware they'd actually need to live on in the field.",
        built:
            'A CNN architecture using dynamic kernel switching and a self-attention mechanism, designed from the outset for hardware deployment — built around INT8 quantization and an FPGA-oriented inference path rather than bolted on afterward.',
        result: 'Published in Scientific Reports (Nature Portfolio, Q1). Evaluated on the MIT–BIH Arrhythmia database.',
        tech: ['CNNs', 'Self-Attention', 'INT8 Quantization', 'FPGA Inference', 'Python', 'MATLAB'],
        status: { label: 'Published 2026', color: 'var(--rust)' },
    },
    {
        n: '03',
        domain: 'Tooling · Compiler · HDL',
        title: 'Automated HDL Generation Framework',
        problem:
            'Writing and verifying Verilog/VHDL for legacy IC behavior by hand is slow and error-prone — especially for students learning digital design.',
        built:
            'A metadata-driven framework that converts JSON-based IC descriptions into synthesizable Verilog and VHDL automatically, complete with self-checking testbenches. Implemented my own Boolean-expression parser and a Quine–McCluskey logic minimizer, with Jinja2 templating handling the code generation.',
        result:
            'Validated in a 45-student classroom study — 94.5% reduction in development time, zero syntax errors, 100% functional correctness in all generated HDL.',
        tech: ['Python', 'Jinja2', 'Verilog', 'VHDL', 'Quine–McCluskey'],
    },
    {
        n: '04',
        domain: 'Power Electronics · AC-DC',
        title: 'Active Power Factor Correction (CCM Boost PFC) Converter',
        problem:
            'Build a real, IEC 61000-3-2-aligned AC-DC front end — not a simulation — that holds power factor above 0.95 across a 100–300W load range.',
        built:
            'A CCM boost PFC converter taking 220V AC mains to a regulated 400V DC rail, using a TI UCC28180 controller with C2000 DSP integration, a SiC Schottky diode, custom boost inductor, and full current/voltage sensing. Designed the high-voltage PCB layout in KiCad myself, accounting for EMI and thermal management, then built and bench-validated the hardware.',
        result: 'Functional hardware achieving power factor > 0.95, fully characterized with waveform analysis.',
        tech: ['KiCad', 'TI UCC28180', 'TI C2000 DSP', 'SiC Schottky', 'MATLAB/Simulink', 'Embedded C'],
    },
    {
        n: '05',
        domain: 'Power Electronics · DC-DC',
        title: 'Synchronous Buck Converter with Protection Logic',
        problem:
            'Translate a 9V input down to a clean 2V rail with real over-voltage/under-voltage protection — and learn, the hard way, where hardware faults end and firmware faults begin.',
        built:
            "A fully functional synchronous buck converter on TI's C2000 F28004x microcontroller, with embedded protection circuits, custom PCB design and assembly, and firmware-level fault handling. This is the project where I first chased a 'hardware fault' that turned out to be a software timing bug — the experience that shaped my entire research direction since.",
        tech: ['TI C2000 F28004x', 'KiCad', 'Embedded C', 'OVP/UVP Protection', 'Code Composer Studio'],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="section">
            <div className="container">
                <TitleBlock number="04" title="Featured Projects" sheet="04 / 08" />

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    style={{ maxWidth: 720, marginBottom: 64 }}
                >
                    <h2
                        style={{
                            fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                            lineHeight: 1.18,
                            letterSpacing: '-0.025em',
                            marginBottom: 18,
                        }}
                    >
                        Five projects, three layers of the same question.
                    </h2>
                    <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, fontSize: '1rem' }}>
                        Ordered by how directly each one answers <em>can I trust this hardware?</em> — from
                        the RTL where the question gets formalized, to the boards where it gets tested.
                    </p>
                </motion.div>

                {/* Project 1 — signature, gets the interactive diagram */}
                <ProjectCard project={projects[0]} signature />

                {/* Remaining projects */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                        gap: 28,
                        marginTop: 40,
                    }}
                >
                    {projects.slice(1).map((p) => (
                        <ProjectCard key={p.n} project={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project: p, signature }: { project: Project; signature?: boolean }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            style={{
                position: 'relative',
                padding: signature ? '40px 36px 36px' : '32px 28px',
                background: signature ? 'var(--paper)' : 'var(--paper-warm)',
                border: signature ? '1.5px solid var(--ink)' : '1px solid var(--paper-line-strong)',
                display: 'flex',
                flexDirection: 'column',
                gap: signature ? 32 : 18,
            }}
        >
            <Corners />

            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                    <span
                        style={{
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontWeight: 800,
                            fontSize: signature ? '2.2rem' : '1.6rem',
                            color: 'var(--rust)',
                            lineHeight: 1,
                        }}
                    >
                        {p.n}
                    </span>
                    <div>
                        <div
                            style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.6rem',
                                letterSpacing: '0.15em',
                                color: 'var(--ink-muted)',
                                textTransform: 'uppercase',
                                marginBottom: 6,
                            }}
                        >
                            {p.domain}
                        </div>
                        <h3
                            style={{
                                fontSize: signature ? 'clamp(1.3rem, 2vw, 1.6rem)' : 'clamp(1.05rem, 1.4vw, 1.2rem)',
                                lineHeight: 1.3,
                                letterSpacing: '-0.02em',
                                color: 'var(--ink)',
                            }}
                        >
                            {p.title}
                        </h3>
                    </div>
                </div>
                {p.status && (
                    <span className="rev-stamp" style={{ borderColor: p.status.color, color: p.status.color, flexShrink: 0 }}>
                        {p.status.label}
                    </span>
                )}
            </div>

            {/* Interactive datapath for signature */}
            {signature && (
                <div style={{ margin: '4px 0' }}>
                    <DatapathInteractive />
                </div>
            )}

            {/* Body */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: signature ? 'repeat(auto-fit, minmax(260px, 1fr))' : '1fr',
                    gap: signature ? 28 : 14,
                }}
            >
                <ProblemBuiltResult label="Problem" text={p.problem} />
                <ProblemBuiltResult label="What I built" text={p.built} />
                {p.result && <ProblemBuiltResult label="Result" text={p.result} accent />}
            </div>

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: signature ? 0 : 4 }}>
                {p.tech.map((t) => (
                    <span key={t} className="tag">
                        {t}
                    </span>
                ))}
            </div>
        </motion.article>
    );
}

function ProblemBuiltResult({ label, text, accent }: { label: string; text: string; accent?: boolean }) {
    return (
        <div>
            <div
                style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.6rem',
                    letterSpacing: '0.18em',
                    color: accent ? 'var(--rust)' : 'var(--ink-muted)',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    fontWeight: 600,
                }}
            >
                ▸ {label}
            </div>
            <p style={{ color: 'var(--ink-soft)', lineHeight: 1.65, fontSize: '0.92rem' }}>{text}</p>
        </div>
    );
}

function Corners() {
    return (
        <>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 12, height: 12, borderTop: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 12, height: 12, borderTop: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 12, height: 12, borderBottom: '2px solid var(--ink)', borderLeft: '2px solid var(--ink)' }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderBottom: '2px solid var(--ink)', borderRight: '2px solid var(--ink)' }} />
        </>
    );
}
