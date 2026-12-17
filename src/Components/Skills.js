'use client';

import { motion } from 'framer-motion';
import { FaHtml5, FaJs, FaJava, FaReact, FaFigma } from 'react-icons/fa';
import { SiTailwindcss, SiSpringboot, SiNextdotjs } from 'react-icons/si';
import Section from './Section';

const skills = [
    ['HTML', FaHtml5, 'Advanced'],
    ['Tailwind CSS', SiTailwindcss, 'Advanced'],
    ['React', FaReact, 'Proficient'],
    ['Next.js', SiNextdotjs, 'Proficient'],
    ['Figma', FaFigma, 'Proficient'],
    ['JavaScript', FaJs, 'Intermediate'],
    ['Java', FaJava, 'Learning'],
    ['Spring Boot', SiSpringboot, 'Learning'],
];

export default function Skills() {
    return (
        <Section id="skills" tag="Skills" title="My Tech" highlight="Stack">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {skills.map(([name, Icon, level], i) => (
                    <motion.div
                        key={name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        whileHover={{ scale: 1.05 }}
                        className="glass group rounded-2xl p-6 text-center hover:border-accent/60"
                    >
                        <Icon className="mx-auto text-4xl text-slate-300 group-hover:text-primary transition-colors" />
                        <p className="mt-4 font-semibold text-white">{name}</p>
                        <p className="font-mono text-xs text-slate-500 mt-1">{level}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}