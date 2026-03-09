'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const words = ['Hardware Systems Engineer', 'Power Electronics', 'FPGA Designer', 'Edge-AI Researcher'];

export default function Hero() {
    const [wordIdx, setWordIdx] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const current = words[wordIdx];
        if (!deleting && displayed.length < current.length) {
            timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        } else if (!deleting && displayed.length === current.length) {
            timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
        } else if (deleting && displayed.length > 0) {
            timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        } else if (deleting && displayed.length === 0) {
            setDeleting(false);
            setWordIdx(i => (i + 1) % words.length);
        }
        return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
    }, [displayed, deleting, wordIdx]);

    return (
        <section
            id="hero"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                padding: '0 24px',
                overflow: 'hidden',
            }}
            className="hero-gradient"
        >
            {/* Grid overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
          linear-gradient(rgba(45,156,219,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(45,156,219,0.04) 1px, transparent 1px)`,
                backgroundSize: '60px 60px',
                pointerEvents: 'none',
            }} />

            {/* Radial glow */}
            <div style={{
                position: 'absolute',
                top: '30%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: '60vw',
                height: '60vw',
                background: 'radial-gradient(circle, rgba(0,240,255,0.04) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 900, width: '100%', position: 'relative', zIndex: 2 }}>
                {/* Status badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    style={{ marginBottom: 24 }}
                >
                    <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00F0FF', display: 'inline-block', animation: 'glowPulse 2s infinite' }} />
                        Available for Research Collaborations
                    </span>
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    style={{
                        fontSize: 'clamp(2.8rem, 7vw, 5rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginBottom: 16,
                        letterSpacing: '-0.03em',
                    }}
                >
                    Gokul{' '}
                    <span className="gradient-text">R</span>
                </motion.h1>

                {/* Typewriter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                        color: '#2D9CDB',
                        marginBottom: 24,
                        height: '2em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                    }}
                >
                    <span style={{ color: '#4A5568' }}>{'> '}</span>
                    <span>{displayed}</span>
                    <span className="cursor-blink" style={{ color: '#00F0FF', fontWeight: 300 }}>|</span>
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                        color: '#94A3B8',
                        maxWidth: 560,
                        lineHeight: 1.7,
                        marginBottom: 40,
                    }}
                >
                    Designing hardware systems from{' '}
                    <span style={{ color: '#EAEAEA', fontWeight: 500 }}>RTL architecture</span> to{' '}
                    <span style={{ color: '#EAEAEA', fontWeight: 500 }}>PCB implementation</span>.
                    Bridging the gap between silicon and systems.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75, duration: 0.6 }}
                    style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
                >
                    <a
                        href="#research"
                        onClick={e => { e.preventDefault(); document.querySelector('#research')?.scrollIntoView({ behavior: 'smooth' }); }}
                        style={{
                            padding: '14px 28px',
                            borderRadius: 12,
                            background: 'linear-gradient(135deg, #00F0FF, #2D9CDB)',
                            color: '#0B0F19',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                            fontFamily: 'Space Grotesk, sans-serif',
                            transition: 'all 0.3s',
                            boxShadow: '0 4px 20px rgba(0,240,255,0.25)',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 6px 30px rgba(0,240,255,0.4)')}
                        onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,240,255,0.25)')}
                    >
                        View Research ↓
                    </a>

                    <a
                        href="https://github.com/GokulR2003"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            padding: '14px 28px',
                            borderRadius: 12,
                            border: '1px solid rgba(45,156,219,0.3)',
                            background: 'rgba(45,156,219,0.06)',
                            color: '#2D9CDB',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                            fontFamily: 'Space Grotesk, sans-serif',
                            transition: 'all 0.3s',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(45,156,219,0.12)';
                            e.currentTarget.style.borderColor = 'rgba(45,156,219,0.6)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(45,156,219,0.06)';
                            e.currentTarget.style.borderColor = 'rgba(45,156,219,0.3)';
                        }}
                    >
                        GitHub↗
                    </a>

                    <a
                        href="https://www.linkedin.com/in/gokul-2005r/"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            padding: '14px 28px',
                            borderRadius: 12,
                            border: '1px solid rgba(0,240,255,0.2)',
                            background: 'rgba(0,240,255,0.04)',
                            color: '#94A3B8',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                            fontFamily: 'Space Grotesk, sans-serif',
                            transition: 'all 0.3s',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.color = '#00F0FF';
                            e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.color = '#94A3B8';
                            e.currentTarget.style.borderColor = 'rgba(0,240,255,0.2)';
                        }}
                    >
                        LinkedIn↗
                    </a>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    style={{ display: 'flex', gap: 40, marginTop: 64, flexWrap: 'wrap' }}
                >
                    {[
                        { value: '96.54%', label: 'ECG Classification Accuracy' },
                        { value: '900W', label: 'PFC Converter Power' },
                        { value: '120+', label: 'Students Taught' },
                        { value: '1st', label: 'RTL Hackathon Place' },
                    ].map(stat => (
                        <div key={stat.label}>
                            <div style={{
                                fontFamily: 'Space Grotesk, sans-serif',
                                fontSize: '1.6rem',
                                fontWeight: 700,
                                color: '#00F0FF',
                                lineHeight: 1.2,
                            }}>
                                {stat.value}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#4A5568', marginTop: 4, fontFamily: 'Inter, sans-serif' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                style={{
                    position: 'absolute',
                    bottom: 32,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    zIndex: 2,
                }}
            >
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#4A5568', letterSpacing: '0.15em' }}>SCROLL</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    style={{ width: 1.5, height: 30, background: 'linear-gradient(180deg, #00F0FF, transparent)' }}
                />
            </motion.div>
        </section>
    );
}
