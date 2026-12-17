'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaGithub, FaWhatsapp, FaLinkedin, FaInstagram } from 'react-icons/fa';

const titles = ['Frontend Developer', 'UI/UX Designer', 'Aspiring Full-Stack Dev'];

// Replace "#" with your real profile links
const socials = [
    { icon: FaGithub, href: '#', label: 'GitHub' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
];

function useTypewriter(words) {
    const [index, setIndex] = useState(0);
    const [length, setLength] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const word = words[index % words.length];

    useEffect(() => {
        const full = !deleting && length === word.length;
        const timer = setTimeout(() => {
            if (full) setDeleting(true);
            else if (deleting && length === 0) {
                setDeleting(false);
                setIndex((i) => i + 1);
            } else setLength((l) => l + (deleting ? -1 : 1));
        }, full ? 1800 : deleting ? 50 : 100);
        return () => clearTimeout(timer);
    }, [length, deleting, word]);

    return word.slice(0, length);
}

export default function Hero() {
    const text = useTypewriter(titles);

    return (
        <section className="relative min-h-screen flex items-center px-4 sm:px-6 pt-28 pb-16">
            <div className="absolute top-20 -left-32 size-96 rounded-full bg-accent/25 blur-3xl" />
            <div className="absolute bottom-10 -right-32 size-96 rounded-full bg-primary/20 blur-3xl" />

            <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">
                <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
                    <p className="font-mono text-primary mb-4">&gt; Hello, world. I&apos;m</p>
                    <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight">
                        Joshua Adedoyin <span className="text-gradient">Omole</span>
                    </h1>
                    <p className="font-mono text-lg sm:text-2xl mt-5 h-8 text-slate-200">
                        {text}<span className="animate-pulse text-primary">_</span>
                    </p>
                    <p className="mt-6 max-w-xl text-slate-400 leading-relaxed">
                        I bridge design and development, turning user needs into elegant
                        interfaces that are clear, usable and fast.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <a href="#projects" className="rounded-xl bg-linear-to-r from-primary to-accent px-6 py-3 font-semibold text-ink hover:shadow-lg hover:shadow-primary/30 transition-shadow">
                            View my work
                        </a>
                        <a href="#contact" className="glass rounded-xl px-6 py-3 font-semibold text-white hover:bg-white/10">
                            Hire me
                        </a>
                    </div>

                    <div className="flex gap-3 mt-8">
                        {socials.map(({ icon: Icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                aria-label={label}
                                whileHover={{ y: -4 }}
                                className="glass size-11 rounded-xl grid place-items-center hover:text-primary"
                            >
                                <Icon size={20} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Code editor window */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 w-full max-w-md mx-auto"
                >
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                        <span className="size-3 rounded-full bg-red-400" />
                        <span className="size-3 rounded-full bg-yellow-400" />
                        <span className="size-3 rounded-full bg-green-400" />
                        <span className="ml-3 font-mono text-xs text-slate-400">joshua.jsx</span>
                    </div>
                    <div className="relative h-80 sm:h-96 bg-linear-to-b from-accent/20 to-primary/10">
                        <Image src="/Image/pic1.png" alt="Joshua Adedoyin Omole" fill sizes="448px" className="object-contain" priority />
                    </div>
                    <pre className="p-4 font-mono text-xs sm:text-sm leading-6 border-t border-white/10 overflow-x-auto">
                        <span className="text-accent">const</span> developer = {'{'}{'\n'}
                        {'  '}design: <span className="text-primary">&quot;Figma&quot;</span>,{'\n'}
                        {'  '}build: <span className="text-primary">&quot;React + Next.js&quot;</span>,{'\n'}
                        {'};'}
                    </pre>
                </motion.div>
            </div>
        </section>
    );
}