'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Research', href: '#research' },
    { label: 'Projects', href: '#projects' },
    { label: 'PCB', href: '#pcb' },
    { label: 'Teaching', href: '#teaching' },
    { label: 'Publications', href: '#publications' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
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
                    padding: '0 24px',
                    transition: 'all 0.3s ease',
                    background: scrolled
                        ? 'rgba(11, 15, 25, 0.92)'
                        : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(0,240,255,0.1)' : 'none',
                    boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
                }}
            >
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
                    {/* Logo */}
                    <a
                        href="#hero"
                        onClick={e => handleNavClick(e, '#hero')}
                        style={{ textDecoration: 'none' }}
                    >
                        <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#EAEAEA' }}>
                            <span style={{ color: '#00F0FF' }}>G</span>okul
                            <span style={{ color: '#2D9CDB' }}>R</span>
                        </span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'rgba(0,240,255,0.5)', marginLeft: 8 }}>
                            {'// EEE'}
                        </span>
                    </a>

                    {/* Desktop links */}
                    <div style={{ display: 'flex', gap: 4 }} className="hidden-mobile">
                        {navLinks.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={e => handleNavClick(e, link.href)}
                                style={{
                                    padding: '6px 14px',
                                    borderRadius: 8,
                                    fontSize: '0.85rem',
                                    fontWeight: 500,
                                    color: '#94A3B8',
                                    textDecoration: 'none',
                                    transition: 'all 0.2s',
                                    fontFamily: 'Inter, sans-serif',
                                }}
                                onMouseEnter={e => {
                                    (e.target as HTMLElement).style.color = '#00F0FF';
                                    (e.target as HTMLElement).style.background = 'rgba(0,240,255,0.06)';
                                }}
                                onMouseLeave={e => {
                                    (e.target as HTMLElement).style.color = '#94A3B8';
                                    (e.target as HTMLElement).style.background = 'transparent';
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="/Gokul_R_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                padding: '6px 16px',
                                borderRadius: 8,
                                fontSize: '0.85rem',
                                fontWeight: 600,
                                color: '#00F0FF',
                                textDecoration: 'none',
                                border: '1px solid rgba(0,240,255,0.3)',
                                background: 'rgba(0,240,255,0.06)',
                                transition: 'all 0.2s',
                                fontFamily: 'Inter, sans-serif',
                                marginLeft: 8,
                            }}
                            onMouseEnter={e => {
                                (e.target as HTMLElement).style.background = 'rgba(0,240,255,0.12)';
                                (e.target as HTMLElement).style.boxShadow = '0 0 16px rgba(0,240,255,0.2)';
                            }}
                            onMouseLeave={e => {
                                (e.target as HTMLElement).style.background = 'rgba(0,240,255,0.06)';
                                (e.target as HTMLElement).style.boxShadow = 'none';
                            }}
                        >
                            CV↗
                        </a>
                    </div>

                    {/* Hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="show-mobile"
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 8,
                            display: 'none',
                        }}
                    >
                        <div style={{ width: 22, height: 2, background: mobileOpen ? '#00F0FF' : '#94A3B8', marginBottom: 5, transition: 'all 0.2s', transform: mobileOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
                        <div style={{ width: 22, height: 2, background: '#94A3B8', transition: 'all 0.2s', opacity: mobileOpen ? 0 : 1 }} />
                        <div style={{ width: 22, height: 2, background: mobileOpen ? '#00F0FF' : '#94A3B8', marginTop: 5, transition: 'all 0.2s', transform: mobileOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            top: 64,
                            left: 0,
                            right: 0,
                            background: 'rgba(11,15,25,0.98)',
                            backdropFilter: 'blur(20px)',
                            borderBottom: '1px solid rgba(0,240,255,0.1)',
                            zIndex: 999,
                            padding: '16px 24px',
                        }}
                    >
                        {navLinks.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={e => handleNavClick(e, link.href)}
                                style={{
                                    display: 'block',
                                    padding: '12px 0',
                                    fontSize: '0.95rem',
                                    fontWeight: 500,
                                    color: '#94A3B8',
                                    textDecoration: 'none',
                                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
        </>
    );
}
