'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { asset } from '@/lib/asset';

const navLinks = [
    { label: 'Research', href: '#research', n: '03' },
    { label: 'Projects', href: '#projects', n: '04' },
    { label: 'Experience', href: '#experience', n: '05' },
    { label: 'Skills', href: '#skills', n: '06' },
    { label: 'Contact', href: '#contact', n: '08' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    padding: '0 28px',
                    transition: 'all 0.3s ease',
                    background: scrolled ? 'rgba(242,235,220,0.92)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(14px) saturate(180%)' : 'none',
                    borderBottom: scrolled ? '1px solid var(--paper-line-strong)' : 'none',
                }}
            >
                <div
                    style={{
                        maxWidth: 1280,
                        margin: '0 auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        height: 72,
                    }}
                >
                    {/* Logo / title block */}
                    <a
                        href="#hero"
                        onClick={(e) => handleNavClick(e, '#hero')}
                        style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}
                    >
                        <div
                            style={{
                                width: 28,
                                height: 28,
                                border: '1.5px solid var(--ink)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: 'Space Grotesk, sans-serif',
                                    fontWeight: 800,
                                    fontSize: '0.85rem',
                                    color: 'var(--ink)',
                                    lineHeight: 1,
                                }}
                            >
                                G
                            </span>
                            <span
                                style={{
                                    position: 'absolute',
                                    bottom: -4,
                                    right: -4,
                                    width: 6,
                                    height: 6,
                                    background: 'var(--rust)',
                                }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                            <span
                                style={{
                                    fontFamily: 'Space Grotesk, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '0.92rem',
                                    color: 'var(--ink)',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                Gokul R.
                            </span>
                            <span
                                style={{
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.58rem',
                                    color: 'var(--ink-muted)',
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    marginTop: 2,
                                }}
                            >
                                HW Reliability · EEE
                            </span>
                        </div>
                    </a>

                    {/* Desktop links */}
                    <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                style={{
                                    padding: '8px 12px',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.72rem',
                                    fontWeight: 500,
                                    color: 'var(--ink-soft)',
                                    textDecoration: 'none',
                                    transition: 'color 0.2s ease',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    display: 'flex',
                                    alignItems: 'baseline',
                                    gap: 5,
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = 'var(--rust)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = 'var(--ink-soft)';
                                }}
                            >
                                <span style={{ color: 'var(--ink-muted)', fontSize: '0.6rem' }}>{link.n}</span>
                                <span>{link.label}</span>
                            </a>
                        ))}
                        <a
                            href={asset('/Gokul_R_Europass_CV_with_photo.pdf')}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                marginLeft: 8,
                                padding: '10px 18px',
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.72rem',
                                fontWeight: 600,
                                color: 'var(--paper)',
                                background: 'var(--ink)',
                                border: '1.5px solid var(--ink)',
                                textDecoration: 'none',
                                transition: 'all 0.25s ease',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'var(--rust)';
                                (e.currentTarget as HTMLElement).style.borderColor = 'var(--rust)';
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'var(--ink)';
                                (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)';
                            }}
                        >
                            CV ↓
                        </a>
                    </div>

                    {/* Hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="show-mobile"
                        aria-label="Open menu"
                        style={{
                            background: 'none',
                            border: '1.5px solid var(--ink)',
                            cursor: 'pointer',
                            width: 36,
                            height: 36,
                            display: 'none',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            gap: 4,
                        }}
                    >
                        <div
                            style={{
                                width: 16,
                                height: 1.5,
                                background: 'var(--ink)',
                                transition: 'all 0.2s',
                                transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none',
                            }}
                        />
                        <div
                            style={{
                                width: 16,
                                height: 1.5,
                                background: 'var(--ink)',
                                transition: 'all 0.2s',
                                opacity: mobileOpen ? 0 : 1,
                            }}
                        />
                        <div
                            style={{
                                width: 16,
                                height: 1.5,
                                background: 'var(--ink)',
                                transition: 'all 0.2s',
                                transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
                            }}
                        />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            top: 72,
                            left: 0,
                            right: 0,
                            background: 'var(--paper)',
                            borderBottom: '1.5px solid var(--ink)',
                            zIndex: 999,
                            padding: '20px 28px',
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'baseline',
                                    gap: 12,
                                    padding: '14px 0',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    color: 'var(--ink)',
                                    textDecoration: 'none',
                                    borderBottom: '1px solid var(--paper-line-strong)',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                <span style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>{link.n}</span>
                                <span>{link.label}</span>
                            </a>
                        ))}
                        <a
                            href={asset('/Gokul_R_Europass_CV_with_photo.pdf')}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'block',
                                marginTop: 16,
                                padding: '14px 18px',
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                color: 'var(--paper)',
                                background: 'var(--ink)',
                                textDecoration: 'none',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                textAlign: 'center',
                            }}
                        >
                            Download CV
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
