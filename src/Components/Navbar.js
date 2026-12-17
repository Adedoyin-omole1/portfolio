'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const links = ['about', 'services', 'skills', 'projects', 'contact'];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);
            const current = links.filter((id) => {
                const el = document.getElementById(id);
                return el && el.getBoundingClientRect().top < window.innerHeight / 3;
            });
            setActive(current.at(-1) || '');
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-4 inset-x-4 z-50"
        >
            <nav
                className={`glass max-w-5xl mx-auto rounded-2xl px-5 transition-shadow ${scrolled ? 'shadow-lg shadow-primary/10' : ''
                    }`}
            >
                <div className="flex h-16 items-center justify-between">
                    <a href="#" className="font-mono font-bold text-white">
                        <span className="text-primary">&lt;</span>Joshua
                        <span className="text-accent">/&gt;</span>
                    </a>

                    <div className="hidden md:flex gap-1 font-mono text-sm">
                        {links.map((link) => (
                            <a
                                key={link}
                                href={`#${link}`}
                                className={`relative px-3 py-2 capitalize transition-colors ${active === link ? 'text-white' : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                {active === link && (
                                    <motion.span
                                        layoutId="pill"
                                        className="absolute inset-0 rounded-lg bg-white/10"
                                    />
                                )}
                                <span className="relative">{link}</span>
                            </a>
                        ))}
                    </div>

                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden text-white"
                        aria-label="Toggle menu"
                        aria-expanded={open}
                    >
                        {open ? <FaTimes size={22} /> : <FaBars size={22} />}
                    </button>
                </div>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="md:hidden overflow-hidden font-mono"
                        >
                            {links.map((link) => (
                                <a
                                    key={link}
                                    href={`#${link}`}
                                    onClick={() => setOpen(false)}
                                    className="block py-3 capitalize text-slate-300 hover:text-primary"
                                >
                                    {link}
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </motion.header>
    );
}