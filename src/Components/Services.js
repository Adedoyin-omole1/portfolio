'use client';

import { motion } from 'framer-motion';
import { FaPaintBrush, FaCode } from 'react-icons/fa';
import Section, { reveal } from './Section';

const services = [
    {
        icon: FaPaintBrush,
        title: 'UI/UX Design',
        text: 'Intuitive, user-focused interfaces shaped by user behaviour and business goals.',
        items: ['User research', 'Wireframes', 'Prototypes'],
    },
    {
        icon: FaCode,
        title: 'Frontend Development',
        text: 'Clean, scalable code that brings designs to life with speed and responsiveness.',
        items: ['React & Next.js', 'Tailwind CSS', 'Animations'],
    },
];

export default function Services() {
    return (
        <Section id="services" tag="Services" title="What I" highlight="Do">
            <div className="grid md:grid-cols-2 gap-6">
                {services.map(({ icon: Icon, title, text, items }) => (
                    <motion.div key={title} {...reveal} whileHover={{ y: -8 }}
                        className="glass rounded-2xl p-8 hover:border-primary/50">
                        <div className="size-14 rounded-xl grid place-items-center bg-linear-to-br from-primary to-accent text-ink text-2xl">
                            <Icon />
                        </div>
                        <h3 className="text-2xl font-bold text-white mt-6 mb-3">{title}</h3>
                        <p className="text-slate-400 leading-relaxed">{text}</p>
                        <ul className="mt-6 space-y-2 font-mono text-sm">
                            {items.map((item) => (
                                <li key={item}><span className="text-primary">▹</span> {item}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}