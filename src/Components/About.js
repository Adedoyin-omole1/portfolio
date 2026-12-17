'use client';

import { motion } from 'framer-motion';
import Section, { reveal } from './Section';

const lines = [
    ['whoami', "I'm Omole Joshua Adedoyin, an aspiring Full-Stack Developer with a passion for design and frontend development."],
    ['cat story.txt', "I'm fascinated by how digital products shape the way people interact with the world. What began as an interest in design evolved into frontend development, so I can both imagine and build meaningful experiences."],
    ['cat approach.txt', 'I bridge creativity and logic, turning user needs into responsive, functional interfaces that feel natural, purposeful and human.'],
];

export default function About() {
    return (
        <Section id="about" tag="About" title="About" highlight="Me">
            <motion.div {...reveal} className="glass max-w-3xl mx-auto rounded-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10 font-mono text-xs text-slate-400">
                    ~/joshua — terminal
                </div>
                <div className="p-6 sm:p-8 space-y-6">
                    {lines.map(([command, output]) => (
                        <div key={command}>
                            <p className="font-mono text-sm text-primary">$ {command}</p>
                            <p className="mt-2 text-slate-300 leading-relaxed">{output}</p>
                        </div>
                    ))}
                    <p className="font-mono text-primary">$ <span className="animate-pulse">█</span></p>
                </div>
            </motion.div>
        </Section>
    );
}