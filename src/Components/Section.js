'use client';

import { motion } from 'framer-motion';

export const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6 },
};

export default function Section({ id, tag, title, highlight, children }) {
    return (
        <section id={id} className="scroll-mt-24 py-24 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div {...reveal} className="text-center mb-14">
                    <p className="font-mono text-sm text-primary mb-2">{`<${tag} />`}</p>
                    <h2 className="text-3xl sm:text-5xl font-bold text-white">
                        {title} <span className="text-gradient">{highlight}</span>
                    </h2>
                </motion.div>
                {children}
            </div>
        </section>
    );
}