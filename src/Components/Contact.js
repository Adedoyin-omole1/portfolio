'use client';

import { motion } from 'framer-motion';
import Section, { reveal } from './Section';

const EMAIL = 'mofiyinfoba81@gmail.com';
const field = 'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white outline-none focus:border-primary placeholder:text-slate-500';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, subject, message } = Object.fromEntries(new FormData(e.currentTarget));
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}`)}`;
    };

    return (
        <Section id="contact" tag="Contact" title="Let's" highlight="Connect">
            <motion.form {...reveal} onSubmit={handleSubmit} className="glass max-w-2xl mx-auto rounded-2xl p-6 sm:p-10 space-y-5">
                <p className="text-center text-slate-400">
                    I&apos;m open to new opportunities. Have a question or just want to say hi?
                </p>
                <input name="name" aria-label="Your name" placeholder="Your name" required className={field} />
                <input name="subject" aria-label="Subject" placeholder="Subject" required className={field} />
                <textarea name="message" aria-label="Message" placeholder="Your message" rows={5} required className={`${field} resize-none`} />
                <button className="w-full rounded-xl bg-linear-to-r from-primary to-accent py-4 font-bold text-ink hover:shadow-lg hover:shadow-accent/30 transition-shadow">
                    Send message →
                </button>
            </motion.form>
        </Section>
    );
}