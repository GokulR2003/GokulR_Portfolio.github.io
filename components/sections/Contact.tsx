'use client';

import { motion } from 'framer-motion';

export default function Contact() {
    const links = [
        {
            icon: '📧',
            label: 'Email',
            value: 'gokulr200305@gmail.com',
            href: 'mailto:gokulr200305@gmail.com',
            color: '#00F0FF',
            bg: 'rgba(0,240,255,0.06)',
            border: 'rgba(0,240,255,0.2)',
        },
        {
            icon: '📞',
            label: 'Phone',
            value: '+91 9092943337',
            href: 'tel:+919092943337',
            color: '#10B981',
            bg: 'rgba(16,185,129,0.06)',
            border: 'rgba(16,185,129,0.2)',
        },
        {
            icon: '🐙',
            label: 'GitHub',
            value: 'github.com/GokulR2003',
            href: 'https://github.com/GokulR2003',
            color: '#EAEAEA',
            bg: 'rgba(255,255,255,0.04)',
            border: 'rgba(255,255,255,0.1)',
        },
        {
            icon: '💼',
            label: 'LinkedIn',
            value: 'linkedin.com/in/gokul-2005r/',
            href: 'https://www.linkedin.com/in/gokul-2005r/',
            color: '#2D9CDB',
            bg: 'rgba(45,156,219,0.06)',
            border: 'rgba(45,156,219,0.2)',
        },
        {
            icon: '📋',
            label: 'Resume',
            value: 'Download Resume',
            href: '/Gokul_R_Resume.pdf',
            color: '#FBBF24',
            bg: 'rgba(251,191,36,0.06)',
            border: 'rgba(251,191,36,0.2)',
        },
        {
            icon: '📄',
            label: 'CV',
            value: 'Download CV',
            href: '/GokulR_CV.pdf',
            color: '#A78BFA',
            bg: 'rgba(167,139,250,0.06)',
            border: 'rgba(167,139,250,0.2)',
        },
    ];

    return (
        <section
            id="contact"
            style={{ padding: '120px 24px', position: 'relative', background: 'rgba(11,15,25,0.6)' }}
        >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.2), transparent)' }} />

            {/* Glow effect */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: '40vw',
                height: '40vw',
                background: 'radial-gradient(circle, rgba(0,240,255,0.03) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>Contact</div>
                    <div className="section-divider" style={{ margin: '0 auto 24px' }} />
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 16, lineHeight: 1.2 }}>
                        Let&apos;s <span className="gradient-text">Collaborate</span>
                    </h2>
                    <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.7, marginBottom: 56, maxWidth: 540, margin: '0 auto 56px' }}>
                        Open to research collaborations, industry positions, and discussions about
                        hardware systems, power electronics, and FPGA design.
                    </p>
                </motion.div>

                {/* Contact cards */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16, marginBottom: 56 }}
                >
                    {links.map(link => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith('http') || link.href.endsWith('.pdf') ? '_blank' : undefined}
                            rel={(link.href.startsWith('http') || link.href.endsWith('.pdf')) ? 'noopener noreferrer' : undefined}
                            style={{
                                padding: '24px 20px',
                                borderRadius: 14,
                                background: link.bg,
                                border: `1px solid ${link.border}`,
                                textDecoration: 'none',
                                transition: 'all 0.3s',
                                display: 'block',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = `0 12px 30px ${link.border}40`;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: 12 }}>{link.icon}</div>
                            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: link.color, marginBottom: 6 }}>
                                {link.label}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', wordBreak: 'break-all' }}>
                                {link.value}
                            </div>
                        </a>
                    ))}
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 32 }}
                >
                    <p style={{ fontSize: '0.8rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
                        Built with Next.js + Framer Motion · Gokul R © 2025
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 12 }}>
                        {['Power Electronics', 'FPGA Design', 'PCB Fabrication', 'Edge-AI'].map(tag => (
                            <span key={tag} style={{ fontSize: '0.65rem', color: '#2D4A6B', fontFamily: 'JetBrains Mono, monospace' }}>{tag}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
